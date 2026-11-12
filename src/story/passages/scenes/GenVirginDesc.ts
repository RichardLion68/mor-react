// Migrated from Twine passage "GenVirginDesc".
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'GenVirginDesc', tags: [] };

export default function p_GenVirginDesc() {
  s.descroll = random(1, 6);
  text(' ');
  s.descroll2 = random(1, 5);
  text(' ');
  s.descroll3 = random(1, 3);
  text(' ');
  s.descroll4 = random(1, 3);
  text(' ');
  if (s.action13 === true) {
    text(' ');
    if (s.bedroom === 1) {
      text('You move sideways to make room for ');
      show(s.girlname, '$girlname');
      text(' to lay down on your tiny, stain-covered bed. ');
      if (s.descroll3 === 1) {
        text(
          'The echoes of a virgin’s cry have died out, the only sound remaining in the room comes for an old fan that’s in dire need of maintenance work.',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          'You’re uttering a sigh of relief and see a new, rich color in the otherwise gray and moldy roof above you. ',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('The small, dusty room holds a stale odor of body-fluids and mildew.');
      }
      text(' ');
    }
    text(' ');
    if (s.bedroom === 2) {
      text('You roll over to the left side of your bed, making room for the girl to lay herself beside you.');
    }
    text(' ');
    if (s.bedroom >= 3) {
      text('You do a complete roll over to the left side of your luxurious bed, making more than enough room for ');
      show(s.girlname, '$girlname');
      text(' to lay herself down beside you.  ');
      if (s.descroll3 === 1) {
        text(
          'Your humidity sensor has been activated and is working fast to create a dryer and cooler climate in the room after your intense session together. ',
        );
      }
      text(' ');
      if (s.descroll3 >= 2) {
        text('After clapping your hands, the automatic lights immediately create a cozier atmosphere in the room. ');
      }
      text(' ');
    }
    html('<br><br>');
    if (s.hadanalvirgin === true) {
      text(' ');
      if (s.descroll4 === 1) {
        text('You’re still feeling the sensation of ');
        show(s.girlnames, '$girlnames');
        text(' cramping sphincter around your cock as you soak the last remnants of this blissful experience.');
      }
      text(' ');
      if (s.descroll4 === 2) {
        text(
          'A sensation of pleasurable soreness grows steadily over your cock. Wow, that was a really tight asshole.',
        );
      }
      text(' ');
      if (s.descroll4 === 3) {
        text('You can still feel the sensation of ');
        show(s.girlnames, '$girlnames');
        text(' tight sphincter around the root of your cock. You’ve just fucked a really tight asshole.');
      }
      text(' ');
    }
    text(' ');
    if (s.hadvirgin === true) {
      text(' ');
      if (s.descroll4 === 1) {
        text('Screwing ');
        show(s.girlnames, '$girlnames');
        text(' pussy felt almost like fucking a girl’s asshole - wonderfully tight.');
      }
      text(' ');
      if (s.descroll4 === 2) {
        text('You can still feel the sensation of ');
        show(s.girlnames, '$girlnames');
        text(' tight, warm pussy as an imprint on your cock as it continues to turn flaccid.');
      }
      text(' ');
      if (s.descroll4 === 3) {
        text('The tightness of ');
        show(s.girlnames, '$girlnames');
        text(
          ' cunt still rocks you with waves of sexual pleasure and you have to strain yourself from grabbing and mercilessly throwing youself over the naked, exhausted body that lies beside you.',
        );
      }
      text(' ');
    }
    text(' ');
    s.action13 = false;
    text(' ');
  }
  text(' ');
  if (s.analvirgincancel === true && s.action13 === false) {
    text(' ');
    if (s.descroll === 1) {
      text('With a violent twist, the girl manages to eject your ');
      if (s.cock >= 3) {
        text('massive');
      }
      text(' shaft from her anus. ');
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'The girl can’t take it anymore. With one last cry of pain, she pushes you away, causing your shaft to slip out from her cramping anus. ',
      );
      if (s.cock >= 3) {
        text('You can see how your massive cock has made her butthole gaping like a teacup');
      }
      text('. ');
    }
    text(' ');
    if (s.descroll === 3) {
      text('With one ferocious twitch, the girl pushes you sideways. Your ');
      if (s.cock >= 3) {
        text('massive');
      }
      text(' cock is consequently ejected from her anus, which is left gaping and cramping from pain. ');
    }
    text(' ');
    if (s.descroll === 4) {
      text(
        'By arching her back, the girl manages to eject your cock from her ass, which is gaping and cramping violently as she throws herself down and turns over to face you:',
      );
    }
    text(' ');
    if (s.descroll === 5) {
      text(
        'The girl manages to spin around and eject your cock from her ass. She faces you with an expression of pain and anger:',
      );
    }
    text(' ');
    if (s.descroll === 6) {
      text(
        'Suddenly, the girl ejects your cock from her ass when she twitches sideways and crawls into a fetal position. She faces you and says:',
      );
    }
    html('<br><br>');
    if (s.willpower >= 1 && s.willpower <= 39) {
      text(' ');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Please! No more! This is enough!</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>No! I can’t take it anymore! My ass is burning!</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Noo (sobbing), it’s too much. I can’t take the pain!</em>');
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Why are you hurting me? I can’t stand the pain! Please, no more!</em>');
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('I’ve had enough, please ');
          show(s.callname, '$callname');
          text('! I’m gonna die if you continue!');
        });
      }
      text(' ');
      s.health -= 2;
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.willpower <= 79) {
      text(' ');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Ouch, fuck! What the fuck are you doing? It’s enough!</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>No! I can’t continue! I’m hurting too much!</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Fuck… We can’t continue, I’m so fucking sore. My ass is burning!</em>');
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>What are you doing? You’re fucking me too deep. We can’t go on. I’ve had enough!</em>');
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'What the hell do you think you’re doing? My ass is on fire! I… I can barely catch my breath! </em>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 80) {
      text(' ');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'Are you insane? What the hell are you doing? I’ll never let you take my ass again! Fuck this!</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>What the hell? Didn’t you fucking listen? Don’t do it like that! My ass is burning!</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Ouch! You fucking bastard! Don’t do… (cries) Don’t do it like that!</em>');
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Fuck! This ends right now!</em>');
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Ouch! My ass is burning! What the hell do you think you’re doing?</em>');
      }
      text(' ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(' has cancelled your session!');
    });
    html('<br><br>');
    t.stop = true;
  }
  text(' ');
  if (s.virgincancel === true && s.action13 === false && t.stop !== true) {
    text(' ');
    if (s.descroll === 1) {
      text('With a violent twist, the girl manages to eject your ');
      if (s.cock >= 3) {
        text('massive');
      }
      text(' shaft from her pussy.');
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'The girl suddenly shoves you away with both her feet. She’s holding her hands over her aching pussy as she utters:',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        'The girl shouts out loud and manages to pull your penis out from her pussy by crawling backwards. Her face is distorted by pain as she utters:',
      );
    }
    text(' ');
    if (s.descroll === 4) {
      text('The girl suddenly screams out in pain. She pushes you away with her left foot before shouting:');
    }
    text(' ');
    if (s.descroll >= 5) {
      text('The girl manages to pull out your ');
      if (s.cock >= 3) {
        text('huge, horse-like');
      }
      text(' penis with one of her hands. She’s trembling violently from pain as she yells:');
    }
    html('<br><br>');
    if (s.willpower >= 1 && s.willpower <= 39) {
      text(' ');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Please, please no, my snatch is so sore, I can’t continue!</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>No… no, please, I’ve had enough. I can't take it anymore!</em>");
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>I can’t go on. You’re too big. I’m only feeling pain! It’s not nice at all!</em>');
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('I’ve had enough, please, can’t we do something else? ');
          if (s.oralxp >= 15) {
            text('I can blow your cock instead? ');
            s.promisedoral = true;
          }
        });
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>No please, I’m burning down there. My snatch is too tight. I’m really, really sore!</em>');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.willpower <= 79) {
      text(' ');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>I don’t want you inside me anymore! It hurts too much!</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>This didn’t feel like I thought it would. I’ve had enough!</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>No, please, I can’t continue. I don’t want you inside me.</em>');
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>I’ve had enough! Fuck, this hurts!</em>');
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Fuck, I’m really, really sore. I can’t go on. My cunt has had enough.</em>');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 80) {
      text(' ');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'What the fuck did I tell you? Take it slower! Now, my snatch is out of reach for you, asshole!</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Fuck, this was really bad. You’re terrible!</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>What the fuck? You’re the most awful man I know! My pussy burns from pain!</em>');
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Are you fucking insane? You’ve trashed my cunt completely! You’re terrible!</em>');
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>This was fucking awful. I’ve had enough!</em>');
      }
      text(' ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(' has cancelled your session!');
    });
    text(' ');
  }
  text(' ');
  if (s.action3 === true && s.action13 === false && s.analvirgincancel !== true) {
    text(' ');
    if (s.fingerbutt === 1 && s.cock <= 2) {
      text(' ');
      if (s.descroll2 === 1) {
        text('You decide to slide your finger into ');
        show(s.girlnames, '$girlnames');
        text(' butthole, alongside your cock, thus expanding the girl’s virgin anus even more.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('You insert your finger into ');
        show(s.girlnames, '$girlnames');
        text(' anal cavity, which is already extremely tight and outstretched from having to take your cock.');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'With some difficulty, you start to twist your index-finger into the girl’s anus. After a few attempts, you manage to slide it in alongside your throbbing cock.',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text('Slowly, you start to push your finger through ');
        show(s.girlnames, '$girlnames');
        text(' anus, while still holding your cock pressed deep inside her.');
      }
      s.fingerbutt = 2;
      html('<br><br>');
      if (s.willpower <= 0) {
        text(' ');
        if (s.descroll <= 3) {
          text('Your obedient girl doesn’t object other than a faint shriek of discomfort.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text('A shiver of discomfort is all that your obedient girl gives in return to your sadistic act.');
        }
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1 && s.willpower <= 39) {
        text(' ');
        if (s.descroll <= 3) {
          show(s.girlname, '$girlname');
          text(' screams from pain as her sphincter is pulled out even further.');
        }
        text(' ');
        if (s.descroll >= 4) {
          show(s.girlnames, '$girlnames');
          text(
            ' sphincter expels a flash of intense pain. The girl screams out loud and gives you an irritated glare in return.',
          );
        }
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.willpower -= 1;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40) {
        text(' ');
        if (s.descroll <= 3) {
          show(s.girlname, '$girlname');
          text(' screams from pain and gives you an angry glare.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text('In return, ');
          show(s.girlname, '$girlname');
          html(
            ' twitches violently, obviously feeling very uncomfortable with her sphincter being abused like this. She looks at you with anger and yells: <br>' +
              '<br>',
          );
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuck! I’m gonna break! Pull it out!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No, no, no, that’s too far. Take it out!</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ooouch…. Shit… What the hell are you doing?</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ahhouch… Fuck, my ass is burning!</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No, no, please… It hurts!</em>');
          }
          text(' ');
        }
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.willpower -= 1;
        text(' ');
        s.masterlove -= 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.fingerbutt === 1 && s.cock >= 3) {
      text(
        ' You try to slide your finger inside the girl’s sore anus, which is already stretched to its limit by your grotesque cock. After a few failed attempts, you understand that it’s physically impossible to perform such an action. ',
      );
      s.fingerbutt = 0;
      text(' ');
      s.action3 = false;
      text(' ');
    }
    text(' ');
  }
}
