// Migrated from Twine passage "VirginCumEngine".
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'VirginCumEngine', tags: [] };

export default function p_VirginCumEngine() {
  s.descroll = random(1, 6);
  text('  ');
  s.descroll2 = random(1, 4);
  text(' ');
  if (s.arousal <= -8) {
    s.chance -= 10;
    text(' ');
  }
  text(' ');
  if (s.arousal <= -6) {
    s.chance -= 10;
    text('  ');
  }
  text(' ');
  if (s.arousal <= -5) {
    s.chance -= 10;
    text('  ');
  }
  text(' ');
  if (s.arousal <= -1) {
    s.chance -= 10;
    text('  ');
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 10;
    text('  ');
  }
  text(' ');
  if (s.arousal >= 3) {
    s.chance += 10;
    text(' ');
  }
  text(' ');
  if (s.arousal >= 6) {
    s.chance += 10;
    text('  ');
  }
  text(' ');
  if (s.arousal >= 8) {
    s.chance += 10;
    text(' ');
  }
  text(' ');
  if (s.likesadist >= 20) {
    s.chance += 20;
  }
  text(' ');
  if (s.sexfeel >= 4) {
    s.chance += 15;
  }
  text(' ');
  s.descroll3 = random(1, 6);
  text(' ');
  if (s.willpower <= 0) {
    s.descroll3 -= 2;
  }
  text(' ');
  if (s.willpower <= 9) {
    s.descroll3 -= 1;
  }
  text(' ');
  if (s.willpower <= 39) {
    s.descroll3 -= 1;
  }
  text(' ');
  if (s.willpower >= 40) {
    s.descroll3 += 1;
  }
  text(' ');
  if (s.willpower >= 60) {
    s.descroll3 += 1;
  }
  text(' ');
  if (s.willpower >= 80) {
    s.descroll3 += 2;
  }
  text(' ');
  if (s.action5 === true) {
    text(' ');
    if (s.hadvirgin === true) {
      text(' ');
      show(s.girlnames, '$girlnames');
      text(' tight virgin pussy has led you to an irreversible climax. Where do you place your load? ');
    }
    text(' ');
    if (s.hadanalvirgin === true) {
      text(' After you’ve fucked away ');
      show(s.girlnames, '$girlnames');
      text(
        ' anal virginity, her sore, tight anus has now managed to bring you to an irreversible climax. You must spray her ass right away! ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.action5 === false && s.analvirgincancel === false && s.virgincancel === false) {
    text(' ');
    if (s.asscum === true) {
      text(' ');
      t.npc.cumass += 1;
      text(' ');
      if (s.descroll === 1) {
        text('With a loud sigh of relief, you empty your load deep inside ');
        show(s.girlnames, '$girlnames');
        text(' ass, filling it with hot cum for the very first time in her life.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('After squirting five surprisingly large loads, you’ve filled ');
        show(s.girlnames, '$girlnames');
        text(
          ' virgin ass up completely with cum, and can briefly enjoy the sensation of having your cock bathe in the warm, sticky sludge that’s formed inside her rectal cavity.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('You thrust your cock really deep a couple of times before shooting a large load of cum deep into ');
        show(s.girlnames, '$girlnames');
        text(' intestines.');
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'You’re rocked by an overwhelming sensation of sexual relief as you shoot your hot batch of cum right up ',
        );
        show(s.girlnames, '$girlnames');
        text(
          " ass. It takes a surprisingly long time before your cock finally turns flaccid, and you leave the girl's butt with a sigh of satisfaction, looking at it as it's slowly closing itself after the long, exhausting intercourse.",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('You’re blessed with a divine relief as you shoot three large loads deep in between ');
        show(s.girlnames, '$girlnames');
        text(
          ' buttocks, a feeling that’s further enhanced as her anus involuntarily works its movements in unison with your throbbing cock.',
        );
      }
      text(' ');
      if (s.descroll === 6) {
        text('You grab ');
        show(s.girlnames, '$girlnames');
        text(
          ' neck and bend her hips upwards as your throbbing cock shoots her ass full with four large loads of hot cum - for the very first time in her life.',
        );
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        text(
          'Her cramping, tight sphincter then immediately starts to eject the semen, causing a white sludge to ooze out and trickle down between her pussy-lips. ',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'Gripped by a new, frightening sensation, the girl then immediately crawls into a fetal position and starts rubbing her buttocks with her hands. You notice a rivulet of cum slowly oozing out from her gaping sphincter.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'As you pull out, a long gush of white jizm follows your shaft and flows down between the girl’s inner thighs. ',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'After you’ve pulled your shaft out from her anus, a long string of white jizm briefly connects your cock with the girl’s ass before it snaps and lands over one of her thighs.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.pussycum === true) {
      text(' ');
      t.npc.cumpussy += 1;
      text(' ');
      t.npc.seload += 2;
      text(' ');
      if (s.descroll === 1) {
        text('After uttering a loud sigh of relief, you shoot three loads of semen directly over ');
        show(s.girlnames, '$girlnames');
        text(' cervix. Each squirt is a sensation of divinity as it marks the end of ');
        if (s.wsex >= 1) {
          text("your wife's");
        } else {
          text('the girl’s');
        }
        text(' holy initiation rite.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You immediately start filling ');
        if (s.wsex >= 1) {
          text("your virgin wife's");
        } else {
          show(s.girlnames, '$girlnames');
        }
        text(
          " tight pussy with hot, sticky semen. The ejaculation is truly divine as you get to fully enjoy the girl's shivering",
        );
        if (s.age <= 19) {
          text(', teenage ');
        }
        text(
          ' body by smelling her hair and hearing her moans, all while dropping the last batch of cum inside her vaginal cavity.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('You dump three large loads directly onto ');
        show(s.girlnames, '$girlnames');
        text(
          ' cervix as you reach the end of a truly divine intercourse. It’s impossible to hold back your arousal – the girl becomes shaken as you firmly grab her body and scream out loud from the  pleasure. ',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('After you’ve uttered a loud sigh, your throbbing penis immediately starts ejaculating inside ');
        show(s.girlnames, '$girlnames');
        text(
          ' pussy. Her tight vaginal walls are almost squeezing the jizm out by their own and the clamping sensation as you pull out makes you almost instantly craving for more tight, ',
        );
        if (s.age <= 19) {
          text('teenage');
        } else {
          text('welcoming');
        }
        text(' cunt.  ');
      }
      text(' ');
      if (s.descroll === 5) {
        text('For a couple of seconds, you become lost in a wave of sexual bliss. Each squirt you dump inside ');
        show(s.girlnames, '$girlnames');
        text(
          ' virgin pussy brings you higher and higher, before finally reaching the divine plane where you get to, for just one second, feel the true ecstasy of taking a virgin.',
        );
      }
      text(' ');
      if (s.descroll === 6) {
        text('You grab ');
        show(s.girlnames, '$girlnames');
        text(
          ' neck with brute determination and hold her hard against you as three large loads squirt directly into her shivering, tight pussy. The sensation is truly divine and it takes several minutes before your cock finally starts getting flaccid.',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action5 === false) {
    text('  ');
    if (s.analvirgincancel === true || s.virgincancel === true) {
      text(' ');
      if (s.asscum) {
        text(' ');
        if (s.descroll === 1) {
          text('Your sticky, hot load lands right over ');
          show(s.girlnames, '$girlnames');
          text(
            ' shivering buttocks and immediately flows down to her pussy. From there, long strings of slimy semen continue to drop on the surface below – adding to the extreme mess caused by her hasty actions.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'You squirt several loads of hot semen directly over her buttocks and lower back. It’s sticky, oozing and very uncomfortable for the girl.',
          );
        }
        text(' ');
        if (s.descroll >= 3) {
          text('A series of large squirts paint ');
          show(s.girlnames, '$girlnames');
          text(
            ' lower back and aching ass with hot, white semen. It’s a real mess, that quickly worsens as the girl’s initial shock causes her to fling back and forth. ',
          );
        }
        text(' ');
        s.buttsemen = 1;
        text(' ');
      }
      text(' ');
      if (s.pussycum) {
        text(' ');
        if (s.descroll === 1) {
          text('You empty four large loads of semen over ');
          show(s.girlnames, '$girlnames');
          text(
            ' pussy. The spunk quickly spreads itself out over her groin and enters every possible crevasse, causing an extremely messy predicament for the poor girl.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('You spray ');
          show(s.girlnames, '$girlnames');
          text(
            ' pussy, belly and breasts with five large loads of semen. With almost her entire body covered in a white mess, the girl quickly devolves into a state of shock and aversion.',
          );
        }
        text(' ');
        if (s.descroll >= 3) {
          text(
            'You dump a large load of manjuice right over the innocent girl’s belly. Your spunk then quickly trickles down to her loveline. Some justice is also restored as your cum finally reaches her pussy by running down into her tight vaginal crevasse.',
          );
        }
        text(' ');
        s.bodysemen = 1;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1) {
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>What a fucking mess! Was that really necessary?</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oww…. Eeew… Fuck…</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I… I really think I need to hit the shower. Can you, can you move? ');
            s.cumshowerevent = true;
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>MMh… nice… really… nice… (Ironic voice)</em>');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
