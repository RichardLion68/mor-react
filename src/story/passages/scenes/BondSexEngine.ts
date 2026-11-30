// Migrated from Twine passage "BondSexEngine".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'BondSexEngine', tags: [] };

export default function p_BondSexEngine() {
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 5);
  text(' ');
  s.descroll3 = random(1, 10);
  text(' ');
  include('DiceRolls');
  text(' ');
  s.chance = s.bondskill;
  text(' ');
  s.chance -= s.skillroll;
  text('  ');
  if (t.npc !== undefined && t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
    text(' ');
    if (s.masterwill < t.npc.willpower) {
      text(' ');
      s.chance -= 100;
      text(' ');
    } else if (s.masterwill < t.npc.willpower + 40) {
      text(' ');
      s.chance -= 30;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.bondboost === true) {
    s.chance += 30;
  }
  text(' ');
  if (s.mastercharm <= 20) {
    s.chance -= 10;
  }
  text(' ');
  if (s.mastercharm >= 70 && s.scarefactor <= 3) {
    s.chance += 10;
  }
  text(' ');
  if (s.manipulate >= 70) {
    s.chance += 10;
  }
  text(' ');
  if (s.arousal <= -14) {
    s.chance -= 12;
  }
  text(' ');
  if (s.arousal <= -10) {
    s.chance -= 12;
  }
  text(' ');
  if (s.arousal <= -8) {
    s.chance -= 12;
  }
  text(' ');
  if (s.arousal <= -7) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal <= -5) {
    s.chance -= 5;
  }
  text(' ');
  if (s.arousal <= -3) {
    s.chance -= 7;
  }
  text(' ');
  if (s.arousal <= -1) {
    s.chance -= 8;
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 2) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 4) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 6) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 8) {
    s.chance += 10;
  }
  text(' ');
  if (s.arousal >= 12) {
    s.chance += 12;
  }
  text(' ');
  if (s.likesadist <= 3) {
    s.chance -= 5;
  }
  text(' ');
  if (s.likesadist <= 5) {
    s.chance -= 15;
  }
  text(' ');
  if (s.likesadist >= 30) {
    s.chance += 15;
  }
  text(' ');
  if (s.likesadist >= 60) {
    s.chance += 15;
  }
  text(' ');
  if (s.likesadist >= 80) {
    s.chance += 15;
  }
  text(' ');
  if (t.npc.hate >= 3 && t.npc.likesadist <= 79) {
    s.chance -= 25;
  }
  text(' ');
  if (s.girlid === 54) {
    s.chance -= 40;
  }
  text(' ');
  if (s.masterlove <= 4) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 9) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 19) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 49) {
    s.chance -= 8;
  }
  text(' ');
  if (s.willpower >= 74) {
    s.chance -= 5;
  }
  text(' ');
  if (s.happiness <= 19) {
    s.chance -= 6;
  }
  text(' ');
  if (s.skillroll === 1) {
    s.chance += 60;
  }
  text(' ');
  if (s.skillroll === 100) {
    s.chance -= 60;
  }
  text(' ');
  if (s.traitperv >= 51 && s.masterlove >= 40) {
    s.chance += 25;
  }
  text(' ');
  if (s.action14 === true) {
    text(' ');
    if (s.bondage === 1) {
      text(' ');
      if (s.descroll === 1) {
        text('You walk up behind ');
        show(s.girlnames, '$girlnames');
        text(' outstretched body and grab her hips.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You grab ');
        show(s.girlnames, '$girlnames');
        text(' hanging and defenseless body by the hips and pull it toward you.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You place yourself behind ');
        show(s.girlnames, '$girlnames');
        text(' defenseless body and grab her ');
        if (s.body <= 2) {
          text('childishly thin');
        }
        text(' hips. ');
      }
      text(' ');
      if (s.descroll === 4) {
        text('You grab ');
        show(s.girlname, '$girlname');
        text(' firmly by her waist and pull her hanging body toward you.');
      }
      text(' ');
      if (s.descroll === 5) {
        text('You take a firm hold around ');
        show(s.girlnames, '$girlnames');
        text(' body and pull her ass toward you.');
      }
      text(' ');
    }
    text(' ');
    if (s.bondage === 2) {
      text(' ');
      if (s.descroll === 1) {
        text('You position yourself over ');
        show(s.girlnames, '$girlnames');
        text(
          ' outstretched body and work your swelling cock in between her buttocks, where you let it slide up and down between them like a sausage in a hotdog bun.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'You climb on top of the defenseless girl and grab her waist with rough determination. You see her wet anus and pussy unfolding as you pull it up.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('You humiliate ');
        show(s.girlname, '$girlname');
        text(
          " with dominant words and disgraceful groping before you climb on top of her. Then, you grab the girl's neck and start to stroke your swelling penis between her buttocks, which saturates her skin with sticky precum. ",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('You climb onto the bed, grab ');
        show(s.girlnames, '$girlnames');
        text(
          " hips, and pull the already outstretched girl further upward. Her body shivers from the strain, but seeing her anus and pussy spread open is enough to forget that you've acted disgracefully. ",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'You climb onto the bed and start to grope the tied and defenseless girl. Your fingers violate her anus, pussy, and her perineum – which imbues ',
        );
        show(s.girlname, '$girlname');
        text(
          " with strong feelings of humiliation. A second later, you're lying over her back and continue the degrading act by churning your cock back and forth over her butt.",
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.willpower <= 0 && s.likesadist <= 39 && s.chance <= 0) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          'The girl doesn’t object or resist you in any way. She’s totally motionless and absorbs everything you do to her.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'The girl is very obedient; she understands that her master wants to take her from behind and acts accordingly by sticking her butt out.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'The girl gives out a faint moan and takes a panicked breath in response to the feeling of getting violated like this. She doesn’t resist you physically, though, and accepts that she’s about to be penetrated.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('The girl begins to pant violently, but sticks her ass out and shows no signs of physical resistance. ');
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          "The girl moans from discomfort but doesn’t resist you in any way. Her body is motionless and ready to be taken whenever you're ready.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 39 && s.chance <= 0) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          "The girl makes a few half-hearted attempts at getting away from your grip but succumbs after realizing she's not going anywhere in her defenseless state.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'The girl kicks her legs a few times and moans from discomfort. After feeling your determined grip around her waist and that the ropes almost pull her harder as she tries to get away, ',
        );
        show(s.girlname, '$girlname');
        text(' realizes that she’s totally left at your mercy and succumbs.');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          "The girl's totally motionless and doesn’t object or resist you in any way. Only a silent sob is heard as you begin working your cock into one of her openings.",
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'A few panicked pulls on the ropes tell you that the girl doesn’t share your wish to indulge in hours of rough sex right now. But after feeling your firm hands around her waist, ',
        );
        show(s.girlname, '$girlname');
        text(" realizes that she's got no other option than to succumb and endure what's about to happen. ");
      }
      text(' ');
      if (s.descroll2 === 5) {
        html('The girl panics and cries out: <br><br>');
        if (s.gagged === false) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Noo! Ah-ah! ');
              if (s.cock <= 1) {
                text('Take it away!');
              } else {
                text('Take thar monstrous thing away from me!');
              }
            });
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No, I don’t want this. Please let me go!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Noo, please don’t fuck me. I’ll do anything if you just untie me! I’ll suck your cock! Please! ');
              s.promisedoral = true;
            });
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) Noo! Please just let me go!</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I beg you, please ');
              show(s.callname, '$callname');
              text(', untie me. I promise I’ll be a really, really good girl! ');
              s.willpower -= 1;
            });
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Scared pantings)</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Aaaa…. Mmmhhh!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Worried pantings)</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Uggggh…. Mmmh!</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.likesadist <= 39 && s.chance <= 0) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          "The girl utters a tirade of shouts and moans as she tries to kick herself free. Her attempt fails, however, as she's securely tied up by your rope.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('The girl begins to pull at the ropes as her loud screams echo out in the room:');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'The girl twitches violently and tries to get away – despite the obvious fact that she’s securely bound to ',
        );
        if (s.bondage === 1) {
          text('the ceiling');
        } else {
          text('the bed poles');
        }
        text('. You feel a tremor of anger and despair run through ');
        show(s.girlnames, '$girlnames');
        text(
          " body when she finally succumbs and realizes she's got no other option than to endure what's about to happen.",
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'The girl becomes infuriated and tries to break free from her bondage. When realizing that the ropes won’t loosen, she screams at you instead:',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          'The girl becomes extremely agitated and moves from side to side as she tries to get away from your grip. You feel like you’re holding a flapping fish in your arms as she slowly exhausts herself from the strain. After half a minute, she ',
        );
        if (s.bondage === 1) {
          text('hangs');
        } else {
          text('lies');
        }
        text(' still, and only lets out a continuous stream of sobs and pants.');
      }
      text(' ');
      if (s.descroll2 !== 3 && s.descroll2 !== 5) {
        html('<br><br>');
        if (s.gagged === false) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuck! Move away from me you sick pervert!</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('You’re disgusting! Get away from me! ');
              if (s.masterage >= 40) {
                text('You old, fucking perv!');
              }
            });
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('You fucking perv! Untie me and leave me alone! ');
              if (s.masterage >= 38) {
                text('Fucking old sicko!');
              }
            });
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Noo! Please, untie me! Untie me now!</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What the fuck are you doing? Get away from meee! HEELP! ANYONE!</em>');
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Scared pants)</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Aaaa…. Mmmhhh!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Worried pants)</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Uggggh…. Mmmh!</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.likesadist <= 39) {
      text(' ');
      t.bond = true;
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.descroll === 1) {
        text(
          'Something about the way you do things makes the girl go completely limp. You sense a shameful shiver of arousal and nervous anticipation running through her body. Is she actually turned on by this?',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "The girl remains silent for a few seconds before uttering a series of moans and sighs. But it's not from discomfort – you believe that the girl has been turned on and that she actually wants you to fuck her.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'Judging from the girl’s aroused shivers and accepting body posture, you sense that she actually wants you to fuck her. ',
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          'The girl seems genuinely aroused when she feels your throbbing penis against her buttocks. She doesn’t resist or object you in anyway – instead, the girl seeks contact with your body by stretching her ass out. A moan of sexual lust further confirms that you’ve managed to turn her on.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.likesadist >= 40) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          'Bondage sex is heaven for this girl! She sticks her ass out and moans lustfully as your cock saturates her buttocks with a curtain of slimy precum.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('The girl welcomes your penis with excited moans. You feel a shivering tremor of passion in ');
        show(s.girlnames, '$girlnames');
        text(" body as you grab her. It's like holding a purring pussycat. ");
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('A moan of sexual ecstasy tells you that the girl is more than ready to be penetrated and fucked.');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('The girl is clearly excited and shivers from lust as she feels your cock against her butt.');
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          'You feel a sensation of arousal running through the girl’s body. Her words also confirm her excitement: ',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        html('<br><br>');
        if (s.gagged === false) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmmmh…. Fuck me really hard…</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Yeah…. Oooh…. Take my ass. Please huuurt me really bad! ');
              if (s.body === 1) {
                text("I'm just a young teenager but I don’t want you to show any mercy. Fuck me like a whore.");
              }
            });
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You’re so perverted. Please show me! Please fuck me hard!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmmh…. Yeah… Promise you’ll fuck me really hard!</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Ooh…. Yeees, I want you to fuck my pussy really, really hard, ');
              show(s.callname, '$callname');
              text('!');
            });
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmm…. Yee…..</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Aaaa…. Mmmhhh!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Oooou…. Mmmh…!</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Uggggh…. Mmmh!</em>');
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
  if (s.bondsexrounds === 2) {
    text(' ');
    if (s.analnow === true) {
      text(' ');
      if (s.analvirgin === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You put the tip of your penis right over ');
          show(s.girlnames, '$girlnames');
          text(
            ' virgin anus and slowly press it inside her. The squeezing sensation when her cramping rectum welcomes your shaft is an overwhelmingly delightful experience. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You don’t show any mercy over the fact that ');
          show(s.girlnames, '$girlnames');
          text(
            " still an anal virgin. You press your shaft inside her ass with one, rough thrust; slapping her pussy with your ball-sack before she even realizes what you've done!",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('Pressing your cock through ');
          show(s.girlnames, '$girlnames');
          text(
            ' virgin anus is a divine experience. Her cramping sphincter almost causes your cock to explode in response to the new sensation.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'Taking an anal virgin in this way is seriously perverted. You fully enjoy penetrating her tight anus, however, and are almost lifted to a divine plane as her sphincter cramps around your shaft in a panicked response to the new sensation.',
          );
        }
        html('<br><br>');
        if (s.gagged === false) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Nooooo! My ass!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ouuuuch! Noooo it hurts!!!</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuuuck…. Ahhhh!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Shiiiit fuck!!!</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>God no! I’m still a virgin!!! Aaaaooouch!</em>');
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmm…. Yee…..</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Aaaa…. Mmmhhh!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Oooou…. Mmmh…!</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Uggggh…. Mmmh!</em>');
          }
          text(' ');
        }
        html('<br><br>');
        el('strong', {}, () => {
          text('You have taken ');
          show(s.girlnames, '$girlnames');
          text(' anal virginity!');
        });
        html('<br><br>');
        s.arousal -= 3;
        s.masterlove -= 15;
        s.happiness -= 15;
        s.analwear += 15;
        s.pain += 3;
        s.scarefactor += 1;
        s.analvirgin = false;
      }
      text(' ');
      if (s.analvirgin === false) {
        text(' ');
        if (s.cock >= 2 && s.analxp <= 20) {
          s.analwear += 2;
          s.pain += 1;
        }
        text(' ');
        if (s.descroll >= 4) {
          text(' ');
          if (s.descroll2 === 1) {
            html('<strong>You:</strong> <em>I’m gonna enjoy this. Fucking your sweet, little ass… Mmmh…</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            html('<strong>You:</strong> ');
            el('em', {}, () => {
              text('Oh yeah, it’s time to fuck your little ass, ');
              show(s.girlname, '$girlname');
              text('!');
            });
          }
          text(' ');
          if (s.descroll2 === 3) {
            html(
              '<strong>You:</strong> <em>' +
                'I’m gonna fuck your ass! If you do good, I might let you swallow my cum!</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            html(
              '<strong>You:</strong> <em>You’ve been a bad girl! I’m gonna have to fuck your ass really hard! </em>',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            html(
              '<strong>You:</strong> <em>' +
                "Your ass gonna get a good pounding. Stick it out and prepare yourself. You're gonna feel this!</em>",
            );
          }
          html('<br><br>');
        }
        text(' ');
        if (s.descroll === 1) {
          text('Without any chance of resisting, you plow through ');
          show(s.girlnames, '$girlnames');
          text(' anus and force the entire length of your cock deep into her rectal cavity. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You penetrate ');
          show(s.girlnames, '$girlnames');
          text(' anus with one hard push, not stopping until your ball-sack slaps against her pussy.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You slowly penetrate ');
          show(s.girlnames, '$girlnames');
          text(' anus with your ');
          if (s.cock >= 3) {
            text('massive');
          }
          text(
            ' cock, stopping half-way just to feel her cramping sphincter pulling around your shaft. Then, after a couple of divine seconds, you finally push it all in with one hard thrust.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('After overwhelming ');
          show(s.girlname, '$girlname');
          text(
            " with your sadistic words, you slowly open up the girl's anus with the head of your penis. And then, when you feel her sphincter embracing the top of your cock, you thrust the entire shaft deep inside until your balls smack against her pussy-lips with a loud sound.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text('You laugh out loud after speaking to the girl and begin to force your throbbing cock into her cavity.');
        }
        html('<br><br>');
        if (s.willpower <= 0 && s.likesadist <= 39 && s.chance <= 0) {
          text(' ');
          if (s.descroll2 === 1) {
            text('The girl twitches from pain in response but continues to ');
            if (s.bondage === 1) {
              text('stand');
            } else {
              text('lie');
            }
            text(' motionless – just like a good girl should do when her master wants to do something to her body.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'The girl screams out loud and starts to shiver. She continues to stick her ass out, though, and doesn’t resist you in any way.',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('The girl suppresses a moan of pain when you dive deep into her ass. She continues to ');
            if (s.bondage === 1) {
              text('stand');
            } else {
              text('lie');
            }
            text(
              " motionless, however, clearly accepting that her body belongs to you and that she's got no say on the matter.",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'The obedient girl doesn’t twitch or move away when you begin to fuck her anally. She even stretches her ass out a bit further when you start to hammer it from behind. ',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text(
              'Other than a reflexive twitch and biting her lips when you reach all the way inside, the girl doesn’t protest or resist in any way.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 39 && s.chance <= 0) {
          text(' ');
          if (s.descroll2 === 1) {
            text('The girl cries out as your cock plows deep inside her.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'The girl utters a moan of pain and shivers when the sensation of having your penis inside her ass becomes too overwhelming.',
            );
          }
          text(' ');
          if (s.descroll2 >= 3) {
            text('The girl screams out in pain and pleads:');
          }
          text(' ');
          if (s.descroll2 >= 3) {
            html('<br><br>');
            if (s.gagged === false) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Nooooo!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Ouuuuch! Noooo!</em>');
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Fuuuck…. Ahhhh!</em>');
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text("No, please, please! I'll do anything! I’ll blow your cock, just release me! ");
                  s.promisedoral = true;
                });
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>God no! My ass!</em>');
              }
              text(' ');
            }
            text(' ');
            if (s.gagged === true) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Mmm…. Yee…..</em>');
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Aaaa…. Mmmhhh!</em>');
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Oooou…. Mmmh…!</em>');
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Uggggh…. Mmmh!</em>');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40 && s.likesadist <= 39 && s.chance <= 0) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "The girl begins to shiver from anger and disgrace. The hopeless situation slowly overwhelms her, however, which pulls her into a state of acceptance; that's also strengthened by the firmly tied ropes around her wrists",
            );
            if (s.bondage === 1) {
              text(' and ankles');
            }
            text('.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'The girl screams out loud and musters all her strength in one last effort to break free. Your bond is unyielding, however, which the girl quickly realizes before drifting into a state of motionlessness. ',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("The girl screams out loud when her ass is pried open by your manhood. She's seething with fury!");
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text('Having her ass violated is more than ');
            show(s.girlnames, '$girlnames');
            text(
              ' ego can handle. She twitches violently and tries to pull herself free from the ropes while shouting:',
            );
          }
          text(' ');
          if (s.descroll2 >= 3) {
            html('<br><br>');
            if (s.gagged === false) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Fuck! You fucking asshole!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Noooo it hurts!!! Ooouch!</em>');
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Fuuuck you! Take it out! Take it out now!</em>');
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Take it out, take it out, take it OUT! Take it out now! Aaaaaouuch!</em>');
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>God no! It burns! My ass burns you fucking maniac!</em>');
              }
              text(' ');
            }
            text(' ');
            if (s.gagged === true) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Mmm…. Nooo….</em>');
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Aaaa…. Mmmhhh!</em>');
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Oooou…. Mmmh…!</em>');
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Uggggh…. Mmmh!</em>');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance >= 1 && s.likesadist <= 39) {
          html('<br><br>');
          t.bond = true;
          include('Success');
          html('<br><br>');
          if (s.descroll === 1) {
            text(
              'You turn the girl on with your rapist approach to her defenselessness - and she doesn’t object or resist you in any way. On the contrary, her buttocks welcome your penis as it begins to hammer her with brute determination. ',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "Your dominance turns the girl on and she cries out in a tirade of lustful moans. There's no resistance in her body, only a welcoming warmth that begs you to treat her badly. ",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text('A moan of excited pleasure tells you that you’ve managed to arouse the girl with your savagery. ');
            show(s.girlnames, '$girlnames');
            text(' ass shivers from arousal as your penis begins to hammer her away into bondage ecstasy.');
          }
          text(' ');
          if (s.descroll >= 4) {
            text(
              'Your sadistic domination turns the girl on and she welcomes your hardon with moaning pleasure and shivers of lust.',
            );
          }
          text(' ');
          s.arousal += 2;
          text(' ');
          if (s.arousal <= 0) {
            s.arousal = 2;
          }
          text(' ');
        }
        text(' ');
        if (s.likesadist >= 40) {
          text(' ');
          if (s.descroll2 === 1) {
            text('The girl moans from sexual ecstasy. Having her ass fucked raw is obviously a dream coming true.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('The girl starts to twitch violently as tremors of arousal rock her ');
            if (s.body <= 2) {
              text('little');
            }
            text(' body. Ecstatic moans and shrieks of lust further confirm that ');
            show(s.girlnames, '$girlnames');
            text(" looking forward to what's about to happen to her.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'The girl welcomes you with her entire ass by sticking it out and embracing your shaft with shivering relaxation. The sensation of having your cock sinking deep inside her causes a loud cry of lust that echoes out in the hallway.',
            );
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text('The girl screams out in ecstasy:');
          }
          text(' ');
          if (s.descroll2 >= 4) {
            html('<br><br>');
            if (s.gagged === false) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Fuck me! Fuck me really, really good now! That’s it!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Aooo…! Yees! Deeper!</em>');
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>MMh! Mmmh! (aroused shouts)</em>');
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('Fuck me, fuck me more ');
                  show(s.callname, '$callname');
                  text('! Fuck me harder!');
                });
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('God! Fuck me harder, ');
                  show(s.callname, '$callname');
                  text('!');
                });
              }
              text(' ');
            }
            text(' ');
            if (s.gagged === true) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Mmm…. Nooo….</em>');
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Aaaa…. Mmmhhh!</em>');
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Oooou…. Mmmh…!</em>');
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Uggggh…. Mmmh!</em>');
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
    }
    text(' ');
    if (s.pussynow === true) {
      text(' ');
      if (s.virgin === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You move your penis down and start to work your cockhead between ');
          show(s.girlnames, '$girlnames');
          text(
            ' pussy-lips before forcing yourself into her tight vagina. You instantly feel her hymen tearing apart from the brute push – a divine sensation you’ll only experience once with this poor girl.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You don’t show any mercy over the fact that ');
          show(s.girlnames, '$girlnames');
          text(
            ' still a virgin when you force your cock deep inside her tight pussy. Her hymen embraces your cock for a brief moment before it ruptures.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You forcibly thrust your cock through ');
          show(s.girlnames, '$girlnames');
          text(
            " pussy-lips and plow deeper into the girl's tight vagina. Your shaft ruptures her hymen like a train moving through a fence, and you park your cockhead at the gate of her cervix with a satisfying crash. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('Poor ');
          show(s.girlname, '$girlname');
          text(
            ' is shown no mercy when you open up her pussy with one rough thrust. The rupturing of her hymen is a short moment of bliss that fades into a more delicate sensation as her tightness embraces your shaft.',
          );
        }
        html('<br><br>');
        if (s.gagged === false) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Nooooo! What are you doing! I’m a virgin!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Ouuuuch! Noooo it hurts!!! I've never taken a man there before!</em>");
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuuuck…. It buuurns!!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Shiiiit fuck!!! I’m a virgin!</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>God no! I’m still a virgin!!! Aaaaooouch! Take it easy!</em>');
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmm…. Yee…..</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Aaaa…. Mmmhhh!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Oooou…. Mmmh…!</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Uggggh…. Mmmh!</em>');
          }
          text(' ');
        }
        html('<br><br>');
        el('strong', {}, () => {
          text('You have taken ');
          show(s.girlnames, '$girlnames');
          text(' virginity. ');
          s.arousal -= 2;
          text(' ');
          s.masterlove -= 15;
          text(' ');
          s.scarefactor += 1;
          text(' ');
          s.happiness -= 15;
          text(' ');
          s.pussywear += 8;
          text(' ');
          s.pain += 2;
          text(' ');
        });
      }
      text(' ');
      if (s.virgin === false) {
        text(' ');
        if (s.descroll === 5) {
          text(' ');
          if (s.descroll2 === 1) {
            html('<strong>You:</strong> <em>I’m gonna enjoy this. Time for a pussy-beating! Prepare yourself!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            html('<strong>You:</strong> ');
            el('em', {}, () => {
              text('I’m gonna fuck your little snatch raw, ');
              show(s.girlname, '$girlname');
              text('! Spread those legs!');
            });
          }
          text(' ');
          if (s.descroll2 === 3) {
            html('<strong>You:</strong> ');
            el('em', {}, () => {
              text('I’m gonna fuck your ');
              if (s.body <= 2) {
                text('little');
              }
              text(' pussy! Put that ass out really good or I’ll have to use the whip!');
            });
          }
          text(' ');
          if (s.descroll2 === 4) {
            html('<strong>You:</strong> ');
            el('em', {}, () => {
              text('You’ve been a bad slave! It’s time to punish your pussy! ');
              if (s.body <= 2) {
                text("Good thing I love hammerin' teenage cunt!");
              }
            });
          }
          text(' ');
          if (s.descroll2 === 5) {
            html(
              '<strong>You:</strong> <em>' +
                'You have no way of getting away from this. I’m gonna take you really, really hard!</em>',
            );
          }
          html('<br><br>');
        }
        text(' ');
        if (s.descroll === 1) {
          text('You lift ');
          show(s.girlnames, '$girlnames');
          text(' hips upward one more time before thrusting your cock into her pussy.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(' You grab ');
          show(s.girlnames, '$girlnames');
          text(' hair and pull her head back before pressing your cock deep inside her pussy. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text(' You plow through ');
          show(s.girlnames, '$girlnames');
          text(' pussy-lips with a violent thrust and bury your entire shaft all the way up to her cervix.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('A powerful thrust instantly breaks through ');
          show(s.girlnames, '$girlnames');
          text(
            ' pussy-lips. You manage to bury your entire shaft inside her vagina before she even has the time to figure out what’s going on.',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text('You quickly grab ');
          show(s.girlnames, '$girlnames');
          text(
            ' buttocks after yelling your humiliating words and spread them really far apart before thrusting your cock into her unfolded pussy.',
          );
        }
        html('<br><br>');
        if (s.willpower <= 0 && s.likesadist <= 39 && s.chance <= 0) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "The girl is totally unresponsive when you penetrate her. She's obediently holding her ass out, but only because she fears what might happen if she doesn’t offer herself to you.",
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'Apart from a series of uncomfortable tremors, the girl lies motionless and offers herself fully to you.',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'The girl moans out loud and squeezes her eyes shut during your degrading penetration. She offers no resistance or complaint, however, and lies totally motionless when you begin to fuck her tied-up body.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              ' The girl doesn’t resist you in any way. She utters a loud sigh the moment you penetrate her but lies otherwise motionless and silent when you continue your perverted act. ',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text(
              'She squeezes her eyes shut and utters a cry of pain as your penis penetrates her. The girl finally succumbs after a series of moans and fruitless rope-pulling, and enters an almost catatonic state of motionlessness. ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 39 && s.chance <= 0) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              'The girl utters a loud sigh and tries to pull her ass away. You hold her firmly in place, however, and are in no way interrupted when you begin to work her pussy.',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'The girl remains silent and doesn’t resist you when you begin to fuck her vaginally. Your degrading act pulls her body into a noticeable stiffness, which even makes your experience more uncomfortable as her pussy retracts in response to your hammering thrusts.',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'The girl moans and cries from discomfort and shame as you penetrate her. She pulls the ropes a few times before calming down and accepting that you’re in total control right now.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('A loud, pleading cry is heard when you begin to penetrate her:');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text(
              'The girl twitches from shock and disgrace as the sensation of your cock overwhelms her. She yells out:',
            );
          }
          text(' ');
          if (s.descroll2 >= 4) {
            html('<br><br>');
            if (s.gagged === false) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Nooooo! Please stop!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Ouuuuch! Noooo it hurts!!!</em>');
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Oow… I can’t take this, please!</em>');
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('Please stop! I’ll do any… Ouch! I’ll do anything! I’ll Ouugh… I’ll give you a blowjob! ');
                  s.promisedoral = true;
                });
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Aaaaooouch! Please stop…</em>');
              }
              text(' ');
            }
            text(' ');
            if (s.gagged === true) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Mmm…. Yee…..</em>');
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Aaaa…. Mmmhhh!</em>');
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Oooou…. Mmmh…!</em>');
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Uggggh…. Mmmh!</em>');
              }
              text(' ');
            }
            html('<br><br>');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40 && s.likesadist <= 39 && s.chance <= 0) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              'The girl cries out in disgrace as you penetrate her. She twitches from side to side and pulls at the ropes in an effort to get away from her degrading predicament. It’s all unsuccessful, however, as your securely tied ropes are holding her in place.',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'The girl starts to shiver and cry out in anger. A heinous act like this is not something she had in mind and it clearly shows from her seething breaths and tightening vagina.',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'The girl screams out loud as you penetrate her. She tries to pull her ropes and throws herself from side to side in an effort to get away. But it’s all in vain – your knots hold her securely in place.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('The girl becomes infuriated and yells out loud:');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('The girl screams from agony and discomfort as you penetrate her.');
          }
          text(' ');
          if (s.descroll2 >= 4) {
            html('<br><br>');
            if (s.gagged === false) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Fuck you! Get it out! I don’t want this! Stop raping me!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('You sick');
                  if (s.masterage >= 46) {
                    text(', old');
                  }
                  text(' pervert! Get your cock out from my pussy! Now!');
                });
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Fuck! What are you doing?! Stop it!</em>');
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Ouch! Stop it! Don’t fucking rape me you sicko!</em>');
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Nooo, STOP! This is too much!</em>');
              }
              text(' ');
            }
            text(' ');
            if (s.gagged === true) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Mmm…. Yee…..</em>');
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Aaaa…. Mmmhhh!</em>');
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Oooou…. Mmmh…!</em>');
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Uggggh…. Mmmh!</em>');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.likesadist >= 40) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "A sensation of sexual ecstasy runs through the girl as you begin to pound her pussy. This is something she really likes, and you're able to feel it in her entire body.",
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'The girl shivers from extreme arousal as your cock plows through her snatch and bury itself deep inside her body. Every part of her welcomes your shaft, which you become clearly aware of when her vagina starts producing a gush of warm secretions.',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('A continuous shiver of sexual ecstasy runs through ');
            show(s.girlname, '$girlname');
            text(
              ' as you penetrate the girl and begin to pound her body hard with ruthless thrusts. She fully welcomes them, and you can feel how her pussy starts to water almost unnaturally fast.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('You guide the small and innocent ');
            show(s.girlname, '$girlname');
            text(
              ' into a perverted world of bondage and sexual dominance. She loves it with all her spirit and quickly ascends to a heaven of pure ecstasy as you begin to fuck her.',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('The girl cries out in pure ecstasy as you begin to hammer her snatch with your shaft. ');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            html('<br><br>');
            if (s.gagged === false) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Yeees! Take my pussy!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('Ooooh… ');
                  show(s.callname, '$callname');
                  text(', fuck me raw! Promise me you’ll fuck me really hard!');
                });
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('Yes, that’s it! Fuck me, ');
                  show(s.callname, '$callname');
                  text('. Show me who’s my master.');
                });
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(
                  ' <em>' +
                    'Shiiiit! Never stop! Fuck me all day! Brutalize me. I am your whore! I’m your little whore!</em>',
                );
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('(Sobbing) Yes… please… please ');
                  show(s.callname, '$callname');
                  text(" fuck my little pussy. It wants your cock. My body's soo hungry!");
                });
              }
              text(' ');
            }
            text(' ');
            if (s.gagged === true) {
              text(' ');
              if (s.descroll === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
              }
              text(' ');
              if (s.descroll === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Mmm…. Yee…..</em>');
              }
              text(' ');
              if (s.descroll === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Aaaa…. Mmmhhh!</em>');
              }
              text(' ');
              if (s.descroll === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Oooou…. Mmmh…!</em>');
              }
              text(' ');
              if (s.descroll === 5) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Uggggh…. Mmmh!</em>');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance >= 1 && s.likesadist <= 39) {
          html('<br><br>');
          t.bond = true;
          include('Success');
          html('<br><br>');
          if (s.descroll === 1) {
            text(
              'Your savagery turns the girl on and she doesn’t object or resist you in any way. Her shivering body welcomes your penis when it starts to hammer her with brute determination.',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'The girl welcomes your brutality with open arms and embraces your cock with wet passionate shivers that you almost find frightening. ',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            show(s.girlname, '$girlname');
            text(
              ' screams out loud from ecstatic pleasure as you plow through her and you feel a welcoming warmth embracing your shaft as you land inside the wetness of her pussy.',
            );
          }
          text(' ');
          if (s.descroll >= 4) {
            text(
              'Your brutal determination turns the girl on and she trembles violently from lust and sexual pleasure when you begin to hammer her pussy. ',
            );
          }
          text(' ');
          s.arousal += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.virgin = false;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action15 === true) {
    text(' ');
    if (s.bondage === 1 && s.ballgag === false) {
      text(' ');
      if (s.descroll === 1) {
        text('You pull down the ropes that are holding ');
        show(s.girlname, '$girlname');
        text(
          ' tied to the ceiling – just enough so that she can kneel in front of you with her arms still pointing upward.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('You loosen the ropes that’s holding ');
        show(s.girlname, '$girlname');
        text(
          ' tied to the ceiling and force her down on her knees before stretching the rope again to secure her in her new posture.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'As you begin to adjust the ropes just enough for the girl to kneel down, you utter some sadistic words to put an extra touch to your scene:',
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text('After adjusting the ropes just enough for ');
        show(s.girlname, '$girlname');
        text(' to kneel down, you speak out in a dominating tone:');
      }
      html('<br><br>');
      if (s.descroll >= 3) {
        text(' ');
        if (s.descroll2 === 1) {
          html('<em>Time for a nice, little face-fuck. Open that mouth for your master now!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          html('<em>I’m gonna let you taste my cock now, bitch. I hope you’re thirsty!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          html(
            '<em>' +
              'You’ve been so good. I’m gonna reward you with something really sweet to eat. Open wide. Here comes your master’s cock!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          html('<em>Clear your throat. My cock’s going all the way down!</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          html(
            '<em>' +
              "Let’s try out a good ol' mouth fuck. I think you deserve it. Because you like your master's cock, right?</em>",
          );
        }
        html('<br><br>');
      }
      text(' ');
    }
    text(' ');
    if (s.bondage === 3 && s.ballgag === false) {
      text(' ');
      if (s.descroll === 1) {
        text('You place yourself in front of the stool-tied girl and grab her head. After putting your throbbing');
        if (s.masterfilth <= 19) {
          text(' and smelly');
        }
        text(' penis right in front of the girl’s mouth, you speak out in a sadistic tone:');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You place yourself in front of ');
        show(s.girlname, '$girlname');
        text(' and degrade the girl by letting your penis land right in her face.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You let ');
        show(s.girlname, '$girlname');
        text(' smell your throbbing cock as you put it right in front of her face.');
      }
      text(' ');
      if (s.descroll === 4) {
        text('You take a firm hold around ');
        show(s.girlnames, '$girlnames');
        text(' head and let the top of your penis tease her lips as you speak:');
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'After caressing the nervous girl, you take a firm hold around her head and start masturbating your cock barely an inch away from her lips. You make it really clear what’s coming up!',
        );
      }
      html('<br><br>');
      if (s.descroll <= 4) {
        text(' ');
        if (s.descroll2 === 1) {
          html(
            '<strong>You:</strong> <em>' +
              "Time for a nice little face-fuck! You like the taste of your master's cock?</em>",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          html('<strong>You:</strong> <em>I’m gonna let you drink some cum now, bitch! I hope you’re thirsty!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          html(
            '<strong>You:</strong> <em>' +
              "You’ve been so good! I’m gonna reward you with something really sweet to eat! Your master's cock!</em>",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          html('<strong>You:</strong> <em>Clear your throat. My cock’s going all the way down!</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          html(
            '<strong>You:</strong> <em>' +
              "Let’s try skull fucking you. I think you deserve it. You've been so good!</em>",
          );
        }
        html('<br><br>');
      }
      text(' ');
    }
    text(' ');
    if (s.masterfilth <= 49 && s.masterfilth >= 25) {
      html(' Your cock is unclean - it smells of sweat and bears a taint of urine.<br><br>');
    }
    text(' ');
    if (s.masterfilth <= 24 && s.masterfilth >= 5) {
      html(
        ' Your cock is very unclean - it smells of pungent body fluids – sweat, urine, pussy juice, and old semen.<br>' +
          '<br>',
      );
      s.descroll2 += 1;
    }
    text(' ');
    if (s.masterfilth <= 4) {
      html(
        " Your cock reeks of foulness! It's visually dirty from dried semen and other various body fluids - with slimy precum dripping from the head. <br>" +
          '<br>',
      );
      s.descroll2 += 2;
    }
    text(' ');
    if (s.oralgag === false) {
      text(' ');
      if (s.willpower <= 0 && s.likesadist <= 59 && s.chance <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          text('The girl obediently opens her mouth up after licking her lips.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'The girl opens her mouth and stretches her tongue out – so you can use it to slide your penis into her mouth.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'The girl moans obediently and opens her mouth. She tries to please you by licking her lips and waving her tongue – but a shiver of disgust and disgrace reveals that she’s only doing it because she fears you.',
          );
        }
        text(' ');
        if (s.descroll2 >= 4) {
          text('The girl squeezes her eyes shut and opens her mouth. You notice how ');
          show(s.girlnames, '$girlnames');
          text(' lips shiver from disgust.');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 59 && s.chance <= 0 && s.bondage === 3) {
        text(' ');
        if (s.descroll2 === 1) {
          text('You have to give ');
          show(s.girlname, '$girlname');
          text(
            ' a few slaps before she opens her mouth. She’s notably uncomfortable, however, and constantly rocked by tremors of disgust, spawned by the notion that’s she’s about to be face-fucked while simultaneously violated by two dildos. ',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'Despite the fact that the girl is sitting with two dildos deep inside her rectal and vaginal cavities, she tries to please you by opening her mouth and prepare herself for the triple-penetration. ',
          );
          show(s.girlnames, '$girlnames');
          text(' rocked by tremors of disgust and moans from despair as she inhales the scent of your penis.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          html(
            'Having been constantly violated by the two dildos in her ass and vagina, the girl now realizes that she also has to take your penis in her mouth. She refuses and you have to resort to threats: <br>' +
              '<br>',
          );
          if (s.descroll === 1) {
            html('<strong>You:</strong> <em>Open up bitch, or I’ll leave you on this stool overnight!</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            html('<strong>You:</strong> <em>You want a good whipping before we start? No? Well, open up!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            html(
              '<strong>You:</strong> <em>' +
                'Open up! I’m already gonna leave you on this chair for an extra hour because you disobeyed me, but if you continue, I’m gonna let you stay on this stool until fucking dawn!</em>',
            );
          }
          text(' ');
          if (s.descroll === 4) {
            html('<strong>You:</strong> <em>Open the fuck up or you’ll be sorry!</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            html('<strong>You:</strong> <em>Open your fucking mouth or I’ll bring my whip, bitch!</em>');
          }
          html('<br><br> After another tirade of pleading sighs, ');
          show(s.girlname, '$girlname');
          text(' succumbs to your words and opens her mouth. She’s retching from disgust. ');
        }
        text(' ');
        if (s.descroll2 >= 4) {
          text(
            'The girl tries to plead with you but quickly realizes that it’s fruitless. Her hips are trembling violently because of the massive dildos that’s currently forced inside her and you have to slap your cock in her face a few times before she finally opens up.',
          );
        }
        text(' ');
        s.willpower -= 1;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 59 && s.chance <= 0 && s.bondage === 1) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'Almost locked between her own outstretched arms, the girl does very little noticeable resistance. She opens her mouth and readies herself after taking a couple of deep breaths. ',
          );
          show(s.girlnames, '$girlnames');
          text(' eyes are squeezed shut the entire time.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'The girl takes a couple of deep breaths and tries to gather herself. She realizes that she’s got nowhere to go and that obeying would be her least horrifying alternative. ',
          );
          show(s.girlname, '$girlname');
          text(" opens her mouth really good and waits for her master's next move.");
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'The girl refuses at first, but after a series of further threats from you, she succumbs and opens her mouth. ',
          );
          show(s.girlnames, '$girlnames');
          text(' lips are shivering and you see gulps of disgust moving up and down her throat.');
        }
        text(' ');
        if (s.descroll2 >= 4) {
          text(
            'The girl tries to pull her face away but a combination of securely tied ropes and your firm hand makes her escape impossible. After moaning ad pleading for almost a minute, she succumbs and opens her mouth.',
          );
        }
        text(' ');
        s.willpower -= 1;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40 && s.likesadist <= 59 && s.chance <= 0) {
        text(' ');
        if (s.descroll2 <= 2) {
          text('The girl refuses! She screams at you and continues to have her mouth closed!');
        }
        text(' ');
        if (s.descroll2 >= 3) {
          text('The girl refuses! She utters a tirade of threats and curses:');
        }
        text(' ');
        if (s.descroll2 >= 3) {
          html('<br><br>');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No way! I’m never gonna take that filthy thing in my mouth.</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>NO! I refuse to take that… that thing in my mouth!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Glaring eyes) If you stick that inside my mouth, I’m gonna bite it off. ');
              if (t.npc.status === 10) {
                text("I don't care if we're married.");
              }
            });
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>NO! Get it away from me!</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) This is crazy. I don’t want that thing in my mouth! Get it away!</em>');
          }
          html('<br><br>');
          s.refuse3 = true;
          html('<strong>You have to use an oral gag to continue or try to persuade her another time!</strong> ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance >= 1 && s.likesadist <= 59) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'The girl opens her mouth willingly – she’s obviously aroused by the thought of having to blow your cock in her current defenseless state.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'Either out of love, her curiosity in bondage, or because of your skilled persuasion attempt, the girl willingly opens her mouth and wait for your next move.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'You manage to persuade the girl. She’s obviously liking the concept of having to blow your cock bound like this.',
          );
        }
        text(' ');
        if (s.descroll2 >= 4) {
          text(
            'A faint shiver of arousal runs through the girl’s defenseless body as she opens up her mouth to take your cock.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.likesadist >= 60) {
        text(' ');
        if (s.descroll2 === 1) {
          text('The girl willingly accepts your cock and opens her mouth without a sign of hesitation');
          if (s.arousal <= -5) {
            text(' - despite her current ordeal');
          }
          text('. Her shivering lips and twitching tongue almost try to summon your penis.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('The girl moans from aroused excitement and willingly opens her mouth.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "The girl’s body shivers when she thinks about her coming degrading treatment – having to blow her master's cock while bound like this is just another step in the right direction toward ultimate sexual degradation.",
          );
        }
        text(' ');
        if (s.descroll2 >= 4) {
          text(
            'The girl moans out loud as she willingly opens her mouth. She tries to arouse you by licking her lips and rolling her tongue in a welcoming dance.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.oralgag === true) {
      text(' ');
      if (s.willpower <= 0 && s.likesadist <= 59 && s.chance <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          text('The girl is expressionless. She rolls her tongue around in her forcibly pried open mouth.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('The girl shivers but is otherwise holding her gaping, oral-gagged mouth out to greet your penis.');
        }
        text(' ');
        if (s.descroll2 >= 3) {
          text(
            'Your obedient slave meets your cock with her pried opened mouth – even summoning it with her tongue to arouse you further. However, two trickling tears reveal the dishonesty of her beckoning dance.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 59 && s.chance <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          text('The girl moans from disgust and discomfort but cannot object or resist you in any way.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'The girl realizes that she’s totally defenseless and pulls her shivering mouth closer to your penis. She might as well do it and get it over with as fast as possible.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'The girl moans from disgust as your cock paints her lips with slimy precum and leaves a string of hit dangling against her chin. However, ',
          );
          show(s.girlname, '$girlname');
          text(
            ' realizes that she’s totally at your mercy and doesn’t try to escape or force your cock away – it would only be futile. ',
          );
          s.willpower -= 1;
          text(' ');
        }
        text(' ');
        if (s.descroll2 >= 4) {
          text(
            "The girl shivers from disgust but still holds her pried-open mouth out to greet your cock. Obeying is of course a better alternative than getting whipped or punished in another way that's much worse than oral sex. ",
          );
          s.willpower -= 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40 && s.likesadist <= 59 && s.chance <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          text('The girl screams out loud in anger. However, ');
          show(s.girlnames, '$girlnames');
          text(
            ' bonds make her totally defenseless, and she has no other alternative than to feel the head of your penis painting her lips and teeth with slimy precum.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'The girl tries to turn her head away from your cock and musters all her remaining strength in one last attempt at breaking free from the ropes. However, ',
          );
          show(s.girlnames, '$girlnames');
          text(
            ' exhausted pretty fast and you can freely grab her head and move her saliva-dripping mouth toward your penis.',
          );
        }
        text(' ');
        if (s.descroll2 >= 3) {
          text(
            " The girl pants and screams as she tries to twist her head away from your penis. But it's futile – she’s securely tied and her mouth is pried open by an oral gag that offers nothing else than a wide-open hole for her master to indulge himself in. The terrified girl cannot find herself in a more defenseless state than this. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.chance >= 1 && s.likesadist <= 59) {
        text(' ');
        t.bond = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll2 === 1) {
          text(
            "The girl's exposed predicament genuinely turns her on. With a summoning tongue, she sticks her pried open mouth out willingly to greet your cock.  ",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'A series of moans and a welcoming tongue reveal that the girl is actually turned on by the thought of having your cock deep down her throat. ',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'A moan of aroused pleasure welcomes your cock. It might be a hidden affection for you, a hidden lust for degrading sex, or perhaps just your skilled words, in either way, the girl is currently very eager for having her mouth violated.',
          );
        }
        text(' ');
        if (s.descroll2 >= 4) {
          text(
            'Judging from the girl’s suggestive body language and her welcoming, protruding mouth, she’s extremely turned on by the thought of having your cock in her mouth right now. ',
          );
        }
        text(' ');
        s.arousal += 2;
        text(' ');
      }
      text(' ');
      if (s.likesadist >= 60) {
        text(' ');
        if (s.descroll2 === 1) {
          text('The girl welcomes your cock with aroused moans, suggestive body language and hungry lips.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'The girl signals that she wants to be face-fucked by doing a welcoming dance with her tongue, while trying to wiggle suggestively with the parts of her body that’s not tied down.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'This is obviously something the girl has been looking forward to. She sticks her mouth out and welcomes your penis with passionate lust.',
          );
        }
        text(' ');
        if (s.descroll2 >= 4) {
          text(
            "A series of lustful moans reveal that the girl's extremely excited for her coming abuse. She sticks her mouth out and wiggles her tongue in a suggestive way, letting you know that her mouth can gladly be used as your cum-bucket!",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.bondsexrounds === 2 && s.oralnow === true) {
    text('  ');
    if (t.cumaddict === true) {
      text(' ');
      s.chance += 60;
      text(' ');
      if (t.npc.traitaddictgood <= 0) {
        s.chance += t.npc.traitaddictstr;
      }
      text(' ');
    }
    text(' ');
    if (s.descroll2 === 1) {
      text('You slide your cock all the way inside ');
      show(s.girlnames, '$girlnames');
      text(' mouth with one push and don’t stop until your cockhead tickles the back of her throat.');
    }
    text(' ');
    if (s.descroll2 === 2) {
      text('You let your cock slide slowly over ');
      show(s.girlnames, '$girlnames');
      text(' tongue and continue all the way to the back of her throat. ');
    }
    text(' ');
    if (s.descroll2 === 3) {
      text('You start easy by inserting your ');
      if (s.cock >= 3) {
        text('massive');
      }
      text(' cock halfway – to let the head rub ');
      show(s.girlnames, '$girlnames');
      text(
        ' palate for a couple of seconds. Finally, you thrust it deeper inside and let your upper shaft rest over her tongue.',
      );
    }
    text(' ');
    if (s.descroll2 === 4) {
      text(
        'After rubbing her lips with the head of your cock for a minute or two, you start pressing your penis deeper and deeper inside ',
      );
      show(s.girlnames, '$girlnames');
      text(' mouth, reaching all the way down to the back of her throat.');
    }
    text(' ');
    if (s.descroll2 === 5) {
      text('You push your cock halfway inside ');
      show(s.girlnames, '$girlnames');
      text(
        ' mouth in order to let her taste your throbbing member and its secretions. Then, after sliding your shaft back and forth over her tongue for a while, you press it in deep enough to touch her uvula with the head.',
      );
    }
    html('<br><br>');
    if (s.willpower <= 0 && s.likesadist <= 59 && s.chance <= 0) {
      text(' ');
      if (s.descroll === 1) {
        text('The girl retches terribly from the degrading sensation but maintains her focus in order to serve you.');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'The girl retches from the sensation of having her throat violated. Tremors of disgust goes down over her chest and makes her stomach cramp in erratic movements. She regains her posture after a few seconds and tries to please you by slowly moving her tear-smeared head back and forth to stimulate your cock.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'The girl moans from disgust and retches from the sensation of having her throat violated by your cock. You can feel her teeth scraping your head, but other than that, she does a good job in maintaining her posture.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'The violation makes her stomach cramp from disgust. She throws up a large load of saliva that smears your cock and streams down over your ball-sack.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'Other than a retch of shock and disgust, the girl does a good job at maintain her posture so that you can throat fuck her more easily. You notice tears running down ',
        );
        if (s.blindfold) {
          text('from behind her blindfold');
        } else {
          text('her cheeks');
        }
        text(', a trickle that increases for each thrust and pull you make down her throat. ');
      }
      text(' ');
      if (t.cumaddict === true) {
        html('<br><br> Some part of ');
        show(s.girlnames, '$girlnames');
        text(
          ' shivering body produces an almost craving emotion that greatly helps maintaining your shaft in her mouth.  ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 59 && s.chance <= 0) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'The girl moans as you begin to orally abuse her. A mix of sweat, tears and saliva cover her face after less than 30 seconds.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'The girl moans as you begin to fuck her orally. Her body convulses in disgust and shock for each thrust you perform and large loads of saliva stream down over her belly after only a couple of minutes.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'The girl retches in disgust as she tastes your large penis and cries out in shock as you force it inside her mouth.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'The girl retches violently as you penetrate her mouth and begin to brutally throat-fuck her in a way that leaves no thought on ',
        );
        show(s.girlnames, '$girlnames');
        text(
          " bodily integrity or emotions. Large loads of saliva stream down over her body and smears your entire ball-sack. It's a stick mess, to say the least.",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('The girl tries to be a good ');
        show(t.callit, '_callit');
        text(
          ' and maintains her posture, even if steady tears, loud retching and general despair signal that she’s suffering in the hands of her master.',
        );
      }
      text(' ');
      if (t.cumaddict === true) {
        html(
          '<br><br> Despite her obvious distressed state, her craving for cum causes the girl to continue <em>' +
            'wanting</em> your cock inside her, regardless of how disgusting it makes her feel.   ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.likesadist <= 59 && s.chance <= 0 && s.oralgag === false) {
      text('  ');
      if (t.cumaddict === true && s.descroll >= 4) {
        s.descroll = 3;
      }
      text(' ');
      if (s.descroll === 1) {
        text('The girl moves her head swiftly backwards, in turn ejecting your cock from her mouth. ');
        if (s.blindfold === false) {
          text('She retches terribly and stares at you with disapproval and anger.');
        } else {
          text(
            'She screams out loud in despair and you can almost see her glare through the blindfold that covers her eyes.',
          );
        }
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'The girl lets out a terrible retch as you push your penis down her throat and starts to shake her head violently in order to signal that she wants to end this right now.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "The girl twitches her head from side to side, keeping her mouth shut, making any forced entry impossible. It's obvious she doesn't like what you're doing. ",
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        html(
          'After uttering a loud moan, the girl bites down on your cock, forcing you to immediately pull it out.  <br>' +
            '<br> Your <strong>HEALTH (-5)</strong> has decreased! ',
        );
        s.masterhealth -= 5;
        html('<br><br> She looks at you while saying: ');
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Ahhh, fuck, not like that! This ends now. Set me free!</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            "Why did you push it in like that? I almost threw up! Not okay. Untie me now or you'll be sorry.</em>",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>(Coughing) Aww, fuck! What the hell was that?</em>');
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>(Coughing) What… what the hell are you doing?</em>');
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>(Sobbing) Please, no more! (Coughing). You wanna suffocate me to death?</em>');
      }
      html(
        '<br><br><strong>The girl refuses to continue!  <br><br>' +
          ' You have to use an oral gag or try to persuade her another time.</strong> ',
      );
      s.refuse3 = true;
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.likesadist <= 59 && s.chance <= 0 && s.oralgag === true) {
      text(' ');
      if (s.descroll === 1) {
        text(
          ' The girl begins to gag and moan as you start fucking her mouth, her body trembling under the discomfort of having to take your cock with no means to stop it. ',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "The girl starts to jerk her head from side to side, forcing you to grab her head to save your cock from receiving painful scrape marks from the sides of the oral ring. A scene filled with oozing saliva and panicked breathing follows before you're able to keep her neck steady.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'The girl becomes agitated as you press your cock too deep inside her throat but the ropes transform her anger into nothing else than a sad display of helplessness. ',
        );
        s.willpower -= 1;
      }
      text(' ');
      if (s.descroll >= 4) {
        show(s.girlnames, '$girlnames');
        text(
          " mouth cramps as it tries to eject both your cock and the gag holding her jaws in an open position. Large loads of saliva stream down over her belly and onto the floor while she's frantically twisting her head from side to side.",
        );
      }
      html('<br><br>');
      s.refuse3b = true;
      s.masterlove -= 1;
      s.arousal -= 1;
      s.humiliation += 1;
    }
    text(' ');
    if (s.likesadist >= 60 || s.chance >= 1) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'The girl moans from lust as you begin to fuck her mouth with deep, sensual thrusts. She moves her head in unison with your strokes and works actively with her tongue in order to please you.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'The girl welcomes your cock with both her tongue and vocal vibrations. The sensation is overwhelming as she plays away with your shaft and stimulates your head with a swallowing motion.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'Your cock is royally greeted by her dancing tongue, her cramping larynx and well-placed vocal vibrations – sensations that, when working in unison, ascend you to a higher plane of ecstasy.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'The girl eagerly lets her tongue play with your cock, even when her mouth is overly filled by your large shaft as you move it in and out with deep, choking thrusts.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'A prolonged moan of delight reveals that the girl welcomes your oral domination. She presses her tongue hard against your shaft as you move it in and out – almost making you ejaculate prematurely.',
        );
        s.fuckcount -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.fuckcount <= 0) {
      html('<br><br><strong>Fuck! You need to cum right now!</strong> ');
    }
    text(' ');
  }
}
