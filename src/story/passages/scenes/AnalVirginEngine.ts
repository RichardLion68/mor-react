// Migrated from Twine passage "AnalVirginEngine".
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'AnalVirginEngine', tags: [] };

export default function p_AnalVirginEngine() {
  s.descroll = random(1, 8);
  text(' ');
  s.descroll2 = random(1, 8);
  text(' ');
  if (s.virginrounds === 0) {
    text(' After undressing, ');
    show(s.girlname, '$girlname');
    text(' places herself over your ');
    if (s.bedroom === 1) {
      text('dirty');
    }
    html(
      ' bed sheets with a nervous stiffness.  <br><br>' +
        ' Then, while using gentle but determined shoves, you turn the girl over and slowly move yourself into position behind her. The sight of her naked, virgin asshole is truly arousing - and it’s there, right in front of you, ready to be penetrated. <br>' +
        '<br>',
    );
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (s.willpower >= 9) {
        text(' ');
        if (s.descroll === 1) {
          text('T… Take it really easy now, okay. You wouldn’t believe how tight I am.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Okay… Go easy with that big thing of yours. Please. Don’t push it in too hard.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Oh… Fuck… I don’t know why I agreed to do this…');
        }
        text(' ');
        if (s.descroll === 4) {
          text('Okay. Slowly now, please.');
        }
        text(' ');
        if (s.descroll === 5) {
          text("Woow… That thing of yours… It's really big. Be really careful now, okay?");
        }
        text(' ');
        if (s.descroll >= 6) {
          text('Oow… Shit. Go easy on me now, okay? My ass is really tight.');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          text("I… I hope you'll enjoy yourself, ");
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('My… My ass is ready for you, Sir.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('I… I hope this will be… a pleasurable experience for you, ');
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (s.descroll === 4) {
          text("J… Just tell me if I'm not sticking my ass out enough, okay, ");
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (s.descroll === 5) {
          text("I… I can't wait to feel your manhood inside me (faint shiver).");
        }
        text(' ');
        if (s.descroll >= 6) {
          text("(Shivering voice) I've been waiting for this day, ");
          show(s.callname, '$callname');
          text('. Please be gentle…');
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br><b>NOTE!</b> Your choice of dominance, gentleness and successful skill rolls will form ');
    show(s.girlnames, '$girlnames');
    text(' disposition toward anal sex. ');
  }
  text(' ');
  if (s.virginrounds === 1) {
    text(' ');
    if (s.cock >= 3 && s.analxp <= 5) {
      text(' You move your massive cock to ');
      show(s.girlnames, '$girlnames');
      text(' untrained anus and start to press the huge shaft against her pinkish sphincter. The ');
      if (s.body <= 2) {
        text('small girl');
      } else {
        text('girl');
      }
      text(
        ' sighs and whines during your assiduous efforts - but after several fruitless attempts, you understand that your cock will never be able to penetrate ',
      );
      show(s.girlnames, '$girlnames');
      html(
        ' anus in its current, untrained state.  <br><br>' +
          ' She must either use anal plugs, dildos or have sex with other men before her ass will be relaxed enough to take your manhood.<br>',
      );
      s.analvirgincancel = true;
      s.toobig = true;
    }
    text(' ');
    if (s.cock <= 2 || s.analxp >= 6) {
      text(' ');
      if (s.action7b !== true) {
        s.mctakeanalvirgin += 1;
        s.action7b = true;
      }
      text(' ');
      s.analwear += 10;
      text(' ');
      if (s.descroll === 1) {
        text("You're working with the head of your penis around ");
        show(s.girlnames, '$girlnames');
        text(
          ' anal opening a good while before finally thrusting it inside her. The girl answers with a violent shiver - creating a vibration that stimulates you with surprising intensity.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('After working ');
        show(s.girlnames, '$girlnames');
        text(
          ' anal opening with your fingers, you press your cock against her sphincter and give it a steady push. Your penis slips past her anus with an unexpected quickness, making her slam her knees together in pain. The girl’s cramping ass also causes a reaction that almost squeezes every drop of blood away from your cock. The tightness is almost divine.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "During a minute or two, you caress the girl's anus with your cock head - moving it up and down between her outspread buttocks with an almost sadistic slowness. After you've made ",
        );
        show(s.girlname, '$girlname');
        text(
          ' really wet with precum and lubricants, you carefully press your cock through her tight butthole. The cramping reaction from her anal muscles squeezes your cock really tight, while the girl moans out loud:',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('You start to work ');
        show(s.girlnames, '$girlnames');
        text(
          ' anus with your finger, making it really wet with lubricants. After about a minute, you resolutely place your cock against her opening and press its entire length inside her. You lock the flailing and whimpering girl with your arms as you feel waves of stimulating muscle cramps run through her anus and your cock - a sensation you only get to experience once with every virgin girl.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('After a couple of hard pushes with your cock head against ');
        show(s.girlnames, '$girlnames');
        text(
          " tight anus, you run your entire shaft in between her buttocks with one quick push. Her screams and trembling reactions don’t disturb you from experiencing a fantastically tight sensation, however, that you'll carry with you for weeks after this session is over.",
        );
      }
      text(' ');
      if (s.descroll === 6) {
        text(
          'You almost tease the girl - making her wait for her inevitable fate by running your shaft alongside her anus and letting it rest between her buttocks like a hotdog. Finally, and at a surprise for the poor girl, you snap her anus open and run your shaft inside her with one, quick push.',
        );
      }
      text(' ');
      if (s.descroll >= 7) {
        text('Your entry into ');
        show(s.girlnames, '$girlnames');
        text(
          " virgin ass is prolonged by its tightness and becomes an uncomfortable, painful experience for the poor girl. Once you're inside her cramping ass, the girl arches her back up and down, almost fucking your cock back unintentionally. Her sphincter squeezes your penis in a series of cramps, almost making you cum at once!",
        );
        s.analwear += 5;
        s.fuckcount -= 1;
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Noooo!!! Ouch!! Careful!</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>OUCH!! Fuuuuck!</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Careful, careful! Ahhh!!</em>');
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>Nooo! I'm cracking!</em>");
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>I'm gonna break! OUCH!</em>");
      }
      text(' ');
      if (s.descroll2 === 6) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>No... no! Careful!</em>');
      }
      text(' ');
      if (s.descroll2 === 7) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>OUCH! Nooo!!!</em>');
      }
      text(' ');
      if (s.descroll2 === 8) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Please! No! Ahh!</em>');
      }
      text(' ');
      s.analwear += 2;
      text(' ');
      if (s.cock >= 4) {
        s.analwear += 3;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.virginrounds >= 2) {
    text(' ');
    s.descroll = random(1, 5);
    text(' ');
    s.descroll2 = random(1, 4);
    text(' ');
    s.descroll4 = random(1, 8);
    text(' ');
    s.skillroll = random(1, 120);
    text(' ');
    s.chance = s.fuckskill;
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
    if (s.mastercharm <= 20) {
      s.chance -= 10;
    }
    text(' ');
    if (s.mastercharm >= 70) {
      s.chance += 10;
    }
    text(' ');
    if (s.arousal <= -8) {
      s.chance -= 8;
    }
    text(' ');
    if (s.arousal <= -7) {
      s.chance -= 10;
    }
    text(' ');
    if (s.arousal <= -5) {
      s.chance -= 9;
    }
    text(' ');
    if (s.arousal <= -3) {
      s.chance -= 10;
    }
    text(' ');
    if (s.arousal <= -1) {
      s.chance -= 8;
    }
    text(' ');
    if (s.arousal >= 2) {
      s.chance += 5;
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
      s.chance += 12;
    }
    text(' ');
    if (s.likesadist <= 3) {
      s.chance -= 5;
    }
    text(' ');
    if (s.likesadist >= 5) {
      s.chance += 5;
    }
    text(' ');
    if (s.likesadist >= 35) {
      s.chance += 10;
    }
    text(' ');
    if (s.likesadist >= 60) {
      s.chance += 35;
    }
    text(' ');
    if (s.likesadist >= 80) {
      s.chance += 35;
    }
    text(' ');
    if (s.masterlove <= 0) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterlove <= 19) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterlove <= 49) {
      s.chance -= 12;
    }
    text(' ');
    if (s.masterlove >= 75) {
      s.chance += 20;
    }
    text(' ');
    if (s.masterlove >= 95) {
      s.chance += 20;
    }
    text(' ');
    if (s.masterlove >= 110) {
      s.chance += 20;
    }
    text(' ');
    if (s.masterage >= 46) {
      s.chance -= 3;
    }
    text(' ');
    if (s.willpower >= 74) {
      s.chance -= 8;
    }
    text(' ');
    if (s.happiness <= 19) {
      s.chance -= 6;
    }
    text(' ');
    if (s.girlid === 215) {
      text(' ');
      s.chance += 100;
      text(' ');
      s.likeanal += 3;
      text(' ');
    }
    text(' ');
    if (s.skillroll === 1) {
      s.chance += 60;
    }
    text(' ');
    if (s.skillroll === 120) {
      s.chance -= 60;
    }
    text(' ');
    if (s.cock >= 4) {
      s.chance -= 25;
    }
    text('  ');
    if (s.action2 !== true || s.likesadist >= 60) {
      text(' ');
      t.mcvirgin = 0;
      text(' ');
      t.mcvirgin += s.mctakevirgin;
      text(' ');
      t.mcvirgin += s.mctakeanalvirgin;
      text(' ');
      if (t.mcvirgin >= 15) {
        s.chance += 30;
      }
      text(' ');
    }
    text(' ');
    if (s.action1 === true) {
      text(' ');
      s.descroll3 = random(0, 5);
      text(' ');
    }
    text(' ');
    if (s.action1 === false && s.action2 === false) {
      text(' ');
      s.descroll3 = random(1, 8);
      text(' ');
    }
    text(' ');
    if (s.action2 === true) {
      text(' ');
      s.descroll3 = random(4, 9);
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.descroll2 -= 1;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      s.arousal += 1;
      text(' ');
      s.descroll2 += 1;
      text(' ');
      if (s.cock >= 4) {
        s.arousal += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      s.descroll2 -= 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= -10) {
      text(' ');
      s.descroll2 -= 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= -30) {
      text(' ');
      s.descroll2 -= 1;
      text(' ');
      s.arousal -= 1;
      text(' ');
    }
    text(' ');
    if (s.descroll3 <= 1) {
      text(
        'You continue to fuck the girl’s tight ass with tender thrusts, using as much care and respect as you possibly can.',
      );
    }
    text(' ');
    if (s.descroll3 === 2) {
      text(
        'You fuck the girl’s ass with determined thrusts, moving your throbbing cock all the way in and all the way out, not missing out anything from the experience of taking her virginity. You do it with care and tenderness, however, not wanting to cause too much pain for the girl.',
      );
    }
    text(' ');
    if (s.descroll3 === 3) {
      text(
        'You continue to fuck the girl’s ass with slow yet thorough pushes. You’re holding your hands really tight around her waist, use your position as a leverage to make your thrusts go as deep inside her as they possibly can.',
      );
    }
    text(' ');
    if (s.descroll3 === 4) {
      text('With fast, determined thrusts, you continue to hammer the girl’s poor ass with your throbbing hardon.');
    }
    text(' ');
    if (s.descroll3 === 5) {
      text(
        'You continue to fuck the girl’s tight ass with determined thrusts, making sure you’re the one that’s enjoying yourself as much as possible.',
      );
    }
    text(' ');
    if (s.descroll3 === 6) {
      text('With rough, determined pulls, you continue to fuck ');
      show(s.girlnames, '$girlnames');
      text(
        ' ass – sometimes pulling yourself out before going inside again - just to make her experience the forceful penetration over and over again.',
      );
    }
    text(' ');
    if (s.descroll3 === 7) {
      text('  ');
      if (s.descroll === 1) {
        html('<strong>You:</strong> <em>Oh God! Your ass is so tight! I’m in fucking heaven!</em>');
      }
      text(' ');
      if (s.descroll === 2) {
        html("<strong>'You:</strong> <em>This is a fucking great day! Yeees! You’re so tight!</em>");
      }
      text(' ');
      if (s.descroll === 3) {
        html("<strong>You:</strong> <em> Come on. Stick your ass up for me. That's it. I want to go deeper!</em>");
      }
      text(' ');
      if (s.descroll === 4) {
        html(
          '<strong>You:</strong> <em>' +
            "Oh fuck! You're squeezing my cock really hard. You're a tight little piece of ass!</em>",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            'Yeah, take my cock! You’ve just lost your innocence. Oh yeah, this is fucking heaven!</em>',
        );
      }
      html(
        '<br><br>' +
          ' You utter your words as you continue to fuck the girl with hard thrusts. You’re fully enjoying her virginity, as the girl is rocking back and forth from the force of impact as you slam her buttocks with your hips. ',
      );
      if (s.likesadist >= 60 && s.arousal >= 1) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text("Yeah, I'm so tight! Your hardon is my new… Master!");
          }
          text(' ');
          if (s.descroll === 2) {
            text('Mmh… Fuck me… Don’t stop. Please!');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Mmh… Am I a good little slut, ');
            show(s.callname, '$callname');
            text("? You like my ass? I've been waiting for you to fuck it.");
          }
          text(' ');
          if (s.descroll === 4) {
            text("YES… And I'm all yours, ");
            show(s.callname, '$callname');
            text('. Fuck me!');
          }
          text(' ');
          if (s.descroll === 5) {
            text('Mmmh… I love it, ');
            show(s.callname, '$callname');
            text('. Fuck me harder! Please!');
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.descroll3 >= 8) {
      text('You’re holding ');
      show(s.girlname, '$girlname');
      text(
        " in a firm grip as you push your entire body over the girl's back and plowing your throbbing hardon deep inside her ass.",
      );
    }
    text(' ');
    if (s.fingerbutt >= 2) {
      text(' ');
      s.fingerbutt += 1;
      text(' ');
      if (s.descroll3 <= 3) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            'The sadistic part of you is however expanding the girl’s anus by having your finger lodged inside it, together with your cock.',
          );
        }
        text(' ');
        if (s.descroll >= 3) {
          text(
            'The kindness you’re showing is however perversely twisted due to having your finger pressed inside her anus. ',
          );
        }
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (s.descroll3 >= 4 && s.descroll3 <= 6) {
        text(' The finger you’re holding inside ');
        show(s.girlnames, '$girlnames');
        text(' anus adds further to the expanding sensation she’s feeling. ');
      }
      text(' ');
      if (s.descroll3 >= 7) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            'To add too her predicament, your finger is constantly stretching the girl’s anus to the point of ripping it open.',
          );
        }
        text(' ');
        if (s.descroll >= 3) {
          text(
            'Your sadistic choice of fucking her with one of your fingers lodged inside her anus intensifies the horrible ordeal even more.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    html('<br><br>');
    if (s.arousal <= -8) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(
          ' is screaming from extreme pain as your shaft thrashes her virgin anus. You’re also feeling shivers of discomfort rocking her body each you’re your ballsack touches her pussy lips.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        text(
          ' utters a cacophony of moans and cries. The stretching of her virgin ass is an experience of pure agony – it’s like she’s having a rocket thrusting her ass, ready to explode anytime.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(
          ' tries to twist her butt away from the painful experience, but your penis manages to remain deep inside her – almost squeezed into position by the tightness of her anus. ',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        show(s.girlname, '$girlname');
        text(
          ' is in great pain, yelling and crying from agony as your shaft almost snaps her anus wide open. She gains a short respite when you manage to find a more monotonous drive for a couple of minutes, but every time you move sideways just a fraction of an inch, the girl screams out in pain again. ',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        html('<br><br>');
        if (s.descroll4 === 1) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Nooo! I’m breaking! Please stop!!!</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oooouch! It burns! IT BURNS!</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Please, stop, ');
            show(s.callname, '$callname');
            text('! It really hurts!');
          });
        }
        text(' ');
        if (s.descroll4 === 4) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Nooo! I’m gonna die! It hurts too much!</em>');
        }
        text(' ');
        if (s.descroll4 === 5) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              "No, please! I'll do anything, if you just stop! I’ll… I’ll suck your cock really good! Please! (sobbing)</em>",
          );
          s.promisedoral = true;
        }
        text(' ');
        if (s.descroll4 === 6) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ouch! It’s too fast! I think I’m hurt! My ass is on fire!</em>');
        }
        text(' ');
        if (s.descroll4 === 7) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oowww... It stings! Please! Please stop!</em>');
        }
        text(' ');
        if (s.descroll4 === 8) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Nooo! I can’t take this anymore!</em>');
        }
        text(' ');
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.analwear += 5;
      text(' ');
      s.likeanal -= 5;
      text(' ');
      s.happiness -= 1;
      text(' ');
      if (s.cock >= 4) {
        s.analwear += 3;
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= -7 && s.arousal <= -4) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(
          ' is extremely uncomfortable! She’s only getting a short break from the pain when you occasionally decide to hold your shaft still inside her. Each time you start fucking her again, a violent tremor of agony is felt throughout her shivering body.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' is in serious pain, obviously not enjoying a single second of this horrible ordeal! She screams out loud:',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('Painful whimpers and tremors of discomfort reveal that ');
        show(s.girlname, '$girlname');
        text(
          " is in serious agony. You're also able to feel how her sphincter is constantly cramping as your shaft violates it over and over again – in a never-ending exhibition of agony.",
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        show(s.girlname, '$girlname');
        text(
          " cries out from discomfort and can't stop whimpering as you're plowing through her ass. The girl's voice becomes fainter when you find a better angle – fucking her from a more downwards position seems to ease her cramping sphincter somewhat. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        html('<br><br>');
        if (s.descroll4 === 1) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ouch... Nooo... </em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Please, it's enough! I'm gonna crack!</em>");
        }
        text(' ');
        if (s.descroll4 === 3) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Please, stop, ');
            show(s.callname, '$callname');
            text('! It really hurts!');
          });
        }
        text(' ');
        if (s.descroll4 === 4) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Ahhh! No, please, don't do it like that!</em>");
        }
        text(' ');
        if (s.descroll4 === 5) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>No, please! I can blow you instead of this! I'll do anything!</em>");
          s.promisedoral = true;
        }
        text(' ');
        if (s.descroll4 === 6) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Ouch! You're fucking me too fast. It hurts!</em>");
        }
        text(' ');
        if (s.descroll4 === 7) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oowww... It stings! Please, be more careful.</em>');
        }
        text(' ');
        if (s.descroll4 === 8) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>That's too deep! Noo, go easy!</em>");
        }
        text(' ');
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.analwear += 4;
      text(' ');
      s.likeanal -= 2;
      text(' ');
      s.happiness -= 1;
      text(' ');
      if (s.cock >= 3) {
        s.analwear += 2;
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= -3 && s.arousal <= -1) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(
          ' gives out a loud, painful cry when you manage to thrash her ass after changing to a more uncomfortable position. You can feel her sphincter cramping in waves as a response – a sensation that brings at least you closer to orgasm! ',
        );
        s.fuckcount -= 1;
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        text(
          ' is mostly silent and squeezes her eyes tightly shut during the entire act. Faint mumblings of discomfort tell you that she’s not enjoying herself very much though.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(
          ' has trouble finding a comfortable position with her butt. She twitches from side to side and tries to push you away when you go too deep inside. ',
        );
        if (s.willpower >= 1) {
          text('The girl is obviously uncomfortable and begs you:');
        }
      }
      text(' ');
      if (s.descroll2 >= 4) {
        show(s.girlname, '$girlname');
        text(
          ' is very stiff and doesn’t respond with any passion at all. Frowns, uncomfortable mumblings and her rigidity tell you that she’s not enjoying herself.',
        );
      }
      text(' ');
      if (s.descroll2 === 3 && s.willpower >= 1 && s.willpower <= 39) {
        html('<br><br>');
        if (s.descroll4 === 1) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No. No, not like that, please.</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>You have to take it slower! I’m getting really sore!</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ouch, it hurts! Please be gentler! </em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Nooo! You have to take it easy on me, please!</em>');
        }
        text(' ');
        if (s.descroll4 === 5) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No, please! Go slower, I beg you!</em>');
        }
        text(' ');
        if (s.descroll4 === 6) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ouch! It’s too fast! Slow down, please!</em>');
        }
        text(' ');
        if (s.descroll4 === 7) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oowww... It stings! Please! Please be more careful!</em>');
        }
        text(' ');
        if (s.descroll4 === 8) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Noo… easier, please! Take it easier!</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 3 && s.willpower >= 40) {
        html('<br><br>');
        if (s.descroll4 === 1) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No. No, not like that! Go slower or I won’t let you  continue!</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Fuck! What did I say? Take it slower!</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ouch, it hurts! Stop doing me too hard! I’ll stop this right away if you continue!</em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Nooo! Fuck, it hurts! I said, take it easy on me!</em>');
        }
        text(' ');
        if (s.descroll4 === 5) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No! Stop it! I won’t let you continue if you do it like this.</em>');
        }
        text(' ');
        if (s.descroll4 === 6) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ouch! It’s too fucking fast! Slow down!</em>');
        }
        text(' ');
        if (s.descroll4 === 7) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oowww... It fucking stings! Take it easier or I won’t let you continue!</em>');
        }
        text(' ');
        if (s.descroll4 === 8) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Noo! Fuck, this hurts too much! I will not let you do this!</em>');
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.analwear += 3;
      text(' ');
      s.likeanal -= 1;
      text(' ');
    }
    text(' ');
    if (s.arousal === 0) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlnames, '$girlnames');
        text(
          ' cramping sphincter tells you that she’s not quite comfortable. You also notice how she twitches and gives out several faint moans each time you slam the bottom of her ass.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' is completely silent. She’s holding her eyes shut and gives away nothing that will reveal if she’s liking this or not.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('Except a few unreadable moans, ');
        show(s.girlname, '$girlname');
        text(
          ' is totally motionless and silent. She lets you fuck her ass freely, but doesn’t do anything herself to enhance the act.',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        show(s.girlname, '$girlname');
        text(
          ' is silent – at first trying to escape the somewhat uncomfortable intercourse by shutting her eyes and looking away. A few times though, your cock strikes her right on the g-spot, which makes her utter a few pleasant moans.',
        );
        s.likeanal += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= 1 && s.arousal <= 3) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(
          ' doesn’t seem to be in too much unpleasantness – she actually utters a few moans of arousal as your shaft continues to ram her virgin ass over and over. After fucking her for several minutes, you go in a bit too deep though, forcing her to scream out in pain.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' seems to actually enjoy getting her anal virginity taken. She moans from arousal on several occasions and caress her pussy and breasts - obviously trying to stimulate herself more. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(
          ' gives out several faint moans. You’re also feeling her body shiver from the tenseness that’s slowly escaping the girl as you ram her tight ass more and more. A few times, the girl almost screams out her pleasure! She’s enjoying this!',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        show(s.girlname, '$girlname');
        text(
          ' cries out several times during the act. It’s not cries from pain though, instead it’s a screech of lustful arousal. After ramming her butt for a couple of minutes, another bout of passionate screams is followed by a tremor of sexual ecstasy that goes all the way from the girl’s groin up to the back of her neck.',
        );
      }
      text(' ');
      s.likeanal += 2;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 4 && s.arousal <= 7) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(
          ' is very aroused – she utters several lustful moans and trembles violently as your cock rams her tight anus. Sometimes you do it a bit too rough though – the girl is already very sore. ',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('You can clearly tell that ');
        show(s.girlname, '$girlname');
        text(' is extremely aroused by her shivering ecstasy. The girl’s words also confirm her lustfulness: ');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('After giving out a cacophony of aroused screams, the girl utters:');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        show(s.girlname, '$girlname');
        text(
          ' is transferred into a divine dance of sexual bliss as your shaft touches her ass just in the right spot. She’s almost completely silent but her violent tremors and relaxed sphincter clearly reveals her intense passion. ',
        );
      }
      text(' ');
      if (s.descroll2 === 2 || s.descroll2 === 3) {
        html('<br><br>');
        if (s.descroll4 === 1) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ohh… yeah, fuck my ass! It feels so good!</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oooouch! Yeah, that’s it! It burns, but I’m feeling soo good!</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Please, go on, go on! Take me a little bit harder!</em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Yeah, that’s it! Do it like that, yeah, just like that!</em>');
        }
        text(' ');
        if (s.descroll4 === 5) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oooh, please! Fuck me harder!</em>');
        }
        text(' ');
        if (s.descroll4 === 6) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Ouch! I love you! Yeees, please, go on, fuck me! Fuck my ass! ');
            s.masterlove += 5;
          });
        }
        text(' ');
        if (s.descroll4 === 7) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oowww... Yeeah… go on, please! Go on!</em>');
        }
        text(' ');
        if (s.descroll4 === 8) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>This is… this is wonderful! Go on! Fuck me!</em>');
        }
        text(' ');
      }
      text(' ');
      s.masterlove += 1;
      text(' ');
      s.happiness += 1;
      text(' ');
      s.analwear += 1;
      text(' ');
      s.likeanal += 5;
      text(' ');
      s.likesadist += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 8) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(
          ' is caught in a world of sexual ecstasy for several minutes. She’s stretching her ass out really good all the time – the girl’s buttocks are almost begging you to take them harder and deeper! That’s also something you eventually do a bit too much, making her snap out from her trance in a shout of pain.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' is moaning from pure, sexual delight. Her tight asshole is almost blowing your cock with its spasmodic movements – a sensation that’s also transferring you into the same lustful heaven that the girl’s currently in. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(
          ' is rocking her body back and forth as your shaft goes in and out from the girl’s virgin asshole. She’s caught in a long wave of pure sexual bliss and moans out loud from the extremely arousing sensation that’s ascending her right now.',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        show(s.girlname, '$girlname');
        text(
          ' is shouting and screaming from pure sexual lust. She’s holding her eyes tightly shut – unable to grasp the extremely arousing situation that she’s currently experiencing. The girl is very close to an orgasm and her trembling body forces you to take it easier – else you would most certainly ejaculate immediately!',
        );
      }
      text(' ');
      s.masterlove += 2;
      text(' ');
      s.happiness += 2;
      text(' ');
      s.analwear += 1;
      text(' ');
      s.likeanal += 7;
      text(' ');
      s.likesadist += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal <= -8) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal -= 1;
      }
      text(' ');
      if (s.descroll2 >= 4) {
        s.arousal = -7;
        text(' ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel -= 2;
      text(' ');
    }
    text(' ');
    if (s.arousal >= -7 && s.arousal <= -4) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal = -8;
        text('  ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(' ');
        s.arousal = -3;
        text(' ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel -= 2;
      text(' ');
    }
    text(' ');
    if (s.arousal >= -3 && s.arousal <= -1) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(' ');
        s.arousal = -4;
        text(' ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(' ');
        s.arousal = 0;
        text(' ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel -= 2;
      text(' ');
    }
    text(' ');
    if (s.arousal === 0) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal = -1;
        text('  ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        s.arousal = 1;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 1 && s.arousal <= 3) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal = 0;
        text('  ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        s.arousal = 4;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 4 && s.arousal <= 7) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(' ');
        s.arousal = 3;
        text(' ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        s.arousal = 8;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 8) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal = 7;
        text('  ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        s.arousal += 1;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel += 2;
      text(' ');
    }
    text(' ');
    if (s.fuckcount <= 2 && s.fuckcount >= 1 && s.arousal <= 8) {
      html('<br><br><strong>You’re extremely aroused and will cum any second!</strong> ');
    }
    text(' ');
    if (s.stampoints <= 0) {
      html(' <strong>You’re too exhausted and cannot continue!</strong> ');
    }
    text(' ');
    if (s.arousal >= 9) {
      html('<br><br>');
      el('em', {}, () => {
        text('Suddenly, ');
        show(s.girlname, '$girlname');
        text(
          " burst out in a loud scream as she's ridden by an intense orgasm! You can feel her sphincter pulling together in delicious cramps as it tightens around your shaft.",
        );
      });
      text(' ');
      if (s.fuckcount <= 0) {
        html('<em>You also manage to time her orgasm with your ejaculation!</em>');
      }
      html('<br><br><strong>Her disposition towards you and anal sex has increased!</strong> ');
      s.masterlove += 4;
      text(' ');
      s.likeanal += 10;
      text(' ');
      s.arousal = 0;
      text(' ');
      s.sexfeel += 3;
      text(' ');
      s.likesadist += 2;
      text('  ');
      if (t.npc.orgtoday === undefined) {
        t.npc.orgtoday = 0;
      }
      text(' ');
      if (t.npc.orgtot === undefined) {
        t.npc.orgtot = 0;
      }
      text(' ');
      t.npc.orgtoday += 1;
      text(' ');
      t.npc.orgtot += 1;
      text(' ');
      t.npc.orgtoday += 1;
      text(' ');
      t.npc.orgtot += 1;
      text(' ');
    }
    text(' ');
    s.analvirgin = false;
    text(' ');
  }
}
