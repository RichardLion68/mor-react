// Migrated from Twine passage "BondOral" (tags: nobr).
import { action, el, html, include, popup, random, s, show, t, text } from '../../api';

export const meta = { name: 'BondOral', tags: ['nobr'] };

export default function p_BondOral() {
  s.descroll3 = random(1, 10);
  s.descroll = random(1, 5);
  s.descrolle = random(1, 5);
  s.descroll2 = random(1, 5);
  include('DiceRolls');
  text(' ');
  s.chance = s.mastercharm;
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
  if (s.likesadist >= 40) {
    s.chance += 80;
  }
  text(' ');
  if (s.likesadist >= 15) {
    s.chance += 8;
  }
  text(' ');
  if (s.likesadist >= 25) {
    s.chance += 15;
  }
  text(' ');
  if (s.likesadist <= 9) {
    s.chance -= 15;
  }
  text(' ');
  if (s.sadistevent === 1) {
    s.chance += 30;
    s.likesadist += 1;
  }
  text(' ');
  if (s.sadistevent === 2) {
    s.chance += 20;
    text(' ');
    s.likesadist += 1;
  }
  text(' ');
  if (s.sadistevent === 3) {
    s.chance += 15;
  }
  text(' ');
  if (t.npc.traitpure >= 75) {
    s.chance -= 15;
  }
  text(' ');
  if (s.likeoral <= 69 && s.likesadist <= 29) {
    s.chance -= 30;
  }
  text(' ');
  if (s.masterlove <= 69) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 29) {
    s.chance -= 20;
  }
  text(' ');
  if (s.arousal <= -15) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal <= -10) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal <= -6) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal <= -2) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal <= 0) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal <= 2) {
    s.chance -= 10;
  }
  text(' ');
  if (s.girlid === 54) {
    s.chance -= 40;
  }
  text(' ');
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
  if (t.npc.traitpain >= 75 && t.npc.pain >= 4) {
    text(' ');
    s.chance += t.npc.pain * 4;
    text(' ');
  }
  text(' ');
  if (s.arousal >= 7) {
    s.chance += 10;
  }
  text(' ');
  if (s.likeoral >= 80) {
    s.chance += 10;
  }
  text(' ');
  if (s.traitfem >= 90 && s.willpower >= 40 && s.likesadist <= 39) {
    s.chance -= 20;
  }
  text(' ');
  if (s.humiliation <= 10 && s.likesadist <= 29 && s.descroll2 === 1) {
    s.humiliation += 1;
  }
  text(' ');
  if (t.npc.traitanal >= 51) {
    text(' ');
    s.chance -= 30;
    text(' ');
  }
  text(' ');
  if (s.fuckcount >= 1) {
    text(' ');
    if (s.action1 === true) {
      text(' ');
      include('Mods');
      text(' ');
      if (s.descroll3 === 1) {
        text('You continue to thrust your cock deep into ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth with determined and mechanical strokes. Your cock smears her palate and throat as it moves in and out from her tightly secured head.',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('As you continue to have your way orally with ');
        show(s.girlname, '$girlname');
        text(
          ', you decide to focus on aiming your cock a bit higher up in her mouth, making your head scrape against her rugged palate, which in turn gives you more stimulation.',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('You’re holding your cock just a few inches inside ');
        show(s.girlnames, '$girlnames');
        text(
          " mouth in order to let her stimulate the head with her tongue, while you're occupied with churning it around.",
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('You scrape your cock on the inside of ');
        show(s.girlnames, '$girlnames');
        text(
          ' cheeks and smear the cockhead all around inside her mouth in order to catch as many stimulating possibilities as you can.',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text('You face-fuck ');
        show(s.girlname, '$girlname');
        text(
          ' with determined thrusts that are slow and thoroughly, going all the way into her soft palate before pulling it out again.',
        );
      }
      text(' ');
      if (s.descroll3 === 6) {
        text(
          'You let your cock rest deep inside her mouth. Her uvula tickles the head of your penis as you speak some dominant words:',
        );
      }
      text(' ');
      if (s.descroll3 === 7) {
        text('You alternate ');
        show(s.girlnames, '$girlnames');
        text(
          ' oral experience by shifting your thrusts between a faster and slower pace, while occasionally pulling your cock all the way out and slap her face with it.',
        );
      }
      text(' ');
      if (s.descroll3 === 8) {
        text('You’re holding ');
        show(s.girlnames, '$girlnames');
        text(' head in a firm grip and face-fuck her with determined thrusts that are both agonizing and degrading.');
      }
      text(' ');
      if (s.descroll3 === 9) {
        text('As you’re thrusting your cock into ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth, you also force her head against you with rough pulls, causing over a dozen accidental deep throats that summon large amounts of saliva and bouts of panicked coughing.',
        );
      }
      text(' ');
      if (s.descroll3 === 10) {
        text('You fuck ');
        show(s.girlnames, '$girlnames');
        text(
          ' face by thrusting your cock past her mouth and down her throat with every push. You’re also holding her ',
        );
        if (s.body === 1) {
          text('little');
        }
        text(
          ' head really tight and force it against you, just to increase her degradation and to reach depths within ',
        );
        show(s.girlname, '$girlname');
        text(' you never thought were there.');
        s.oralwear += 1;
      }
      text(' ');
      if (s.descroll3 === 3 || s.descroll3 === 6) {
        html('<br><br>');
        if (s.descroll === 1) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text('Come on ');
            show(s.girlname, '$girlname');
            text(', taste it! Lick it really good.');
          });
        }
        text(' ');
        if (s.descroll === 2) {
          html("<strong>'You:</strong> <em>Work it with your tongue. Come on, yeah!</em>");
        }
        text(' ');
        if (s.descroll === 3) {
          html('<strong>You:</strong> <em>Ooh… yeah, work it good. Play with my shaft. Come on!</em>');
        }
        text(' ');
        if (s.descroll === 4) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text('That’s it. Suck it harder. Come on ');
            show(s.girlname, '$girlname');
            text('. You’re my cum slave. Gobble it! Yeah. That’s it…');
          });
        }
        text(' ');
        if (s.descroll === 5) {
          html(
            '<strong>You:</strong> <em>' +
              'Be a good girl and work it really well… More tongue. More tongue. Good girl…</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 7 && s.descroll <= 2) {
        html('<br><br>');
        if (s.descroll === 1) {
          html(
            '<strong>You:</strong> <em>' +
              'You like having my cock in your face? You want me to fuck your mouth again?</em>',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            "<strong>'You:</strong> <em>" +
              'Yeah! Taste it. Taste it really good. I’m going in again! Give it a kiss…</em>',
          );
        }
        text(' ');
      }
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl is utterly disgusted and retches constantly, desperately trying to catch her breath between each thrust.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl alters between catching her breath and uttering cries of disgust when you pull out your penis. She’s obviously feeling extremely degraded and doesn’t like her current state at all.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl pants heavily and tries to catch her breath during every short pause you give her when pulling your dick out. She's constantly moaning and shivering, obviously feeling very agitated over what she's currently going through.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "The girl ejects a stream of saliva mixed with precum each time you pull your penis out and the mess flows down over her naked body before hitting the floor. She's extremely uncomfortable and cannot control the constant gag attacks caused by her body as it desperately gulps for air.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            "The girl actually stimulates you with her constant coughing. It's unintentional, however, as she looks almost dazed by the rawness you're putting her through. ",
          );
        }
        text(' ');
        if (s.bondsexrounds <= 5) {
          html('<br><br>');
          if (s.masterfilth <= 4) {
            text(
              'Your extremely filthy cock sickens her even more and adds another layer of terrible foulness to the ordeal.',
            );
            s.masterlove -= 2;
            s.likeoral -= 1;
          }
          text(' ');
          if (s.masterfilth >= 5 && s.masterfilth <= 24) {
            text(
              'Your filthy cock, reeking from sweat and other body fluids, adds another layer of disgust to her terrible predicament.',
            );
            s.masterlove -= 1;
          }
          text(' ');
          if (s.masterfilth >= 25 && s.masterfilth <= 39) {
            text(
              'The fact that you haven’t showered for a while also adds another layer of disgust for the poor girl.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.willpower <= 0) {
          html('<br><br>');
          if (s.descroll2 <= 3) {
            text(
              'But however degrading and horrible your treatment is, the obedient girl tries her best to please you with both her lips and tongue.',
            );
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text(
              'Despite the horror and degradation, your obedient girl does her best to please you and even tries to pretend that she’s liking it by uttering false, aroused moans.',
            );
          }
          text(' ');
        }
        text(' ');
        s.arousal -= 1;
        text(' ');
        if (s.descroll3 <= 3) {
          s.scarefactor += 1;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        if (t.npc.traitjaded <= 49) {
          s.happiness -= 1;
        }
        text(' ');
        s.oralwear += 2;
        text(' ');
        s.likeoral -= 2;
        text(' ');
        s.sadistevent = 0;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl actually seems to like it. Aroused moans and a cock-hungry tongue that tries to stimulate your head add a fantastic layer of delight to your experience, that in itself brings you dangerously close to an orgasm.',
          );
          s.fuckcount -= 1;
        }
        text(' ');
        if (s.descroll === 2) {
          text('Moans of sexual lust, accompanied by a busy tongue that swirls all over your shaft, reveal that ');
          show(s.girlnames, '$girlnames');
          text(" enjoying every second of what you're doing to her. ");
          if (t.cumaddict === true) {
            text('The craving almost seems unnatural, her mouth working your cock like an addict.');
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl's turned on by your sadistic treatment and you can feel her tongue shiver from arousal as it searches your penis for the taste of manhood each time you lodge it inside. ",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'The girl wiggles her tied body in a suggestive way – telling you that it wants you to throat-fuck her and treat her like a cum-bucket. She’s obviously very aroused and enjoys each thrust into her mouth.',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            "The girl's really turned on; her hungry tongue constantly greets your penis when you force it inside, and you start an explosion of lustful shivers each time you bump your cockhead against the back of her throat.",
          );
        }
        html('<br><br>');
        if (s.masterfilth <= 4) {
          text('She’s doing all this despite the fact that your cock is extremely filthy and tastes like garbage.');
        }
        text(' ');
        if (s.masterfilth >= 5 && s.masterfilth <= 24) {
          text('It’s almost sexy that she enjoys your cock, despite its bitter and sweaty taste.');
        }
        text(' ');
        if (s.masterfilth >= 25 && s.masterfilth <= 39) {
          text(
            ' She obviously doesn’t mind that you haven’t washed yourself properly. The girl gulps down your cock anyways. ',
          );
        }
        text(' ');
        if (s.chance >= 15 || s.skillroll === 1 || s.skillroll === 69 || s.skillroll === 55) {
          text(' ');
          s.arousal += 1;
          text(' ');
        }
        text(' ');
        s.sadistevent += 1;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.action2 === true) {
      text(' ');
      if (s.descroll3 === 1) {
        text('You continue to brutalize ');
        show(s.girlname, '$girlname');
        text(
          ' by pushing your throbbing cock deep down her throat, over and over again. With each thrust, you pull her trembling head toward you and bang your balls hard against her chin.',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('With determined thrusts, you go all the way down ');
        show(s.girlnames, '$girlnames');
        text(
          ' throat, not stopping until your pubic hair buries itself around her nose. You let it throb against her windpipe for several seconds before pulling out, and you only give your ',
        );
        show(t.callit, '_callit');
        text(' a few seconds to catch her breath before repeating the drive.');
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('You fuck ');
        show(s.girlnames, '$girlnames');
        text(' mouth like it’s a vagina – going down and out, down and out with reckless, brutal thrusts.');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('You decide to try out ');
        show(s.girlnames, '$girlnames');
        text(
          ' constitution. After inserting your cock all the way down her throat, you leave it there for several seconds. The seconds turn to 10, to 15, to 30 and almost to 45 before you finally pull it out from her gasping and oxygen-hungry mouth. ',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text(' With painful slowness, you go up and down her throat and let ');
        show(s.girlname, '$girlname');
        text(
          " taste the entire length of your cock properly. After pulling it up from the girl's gullet, you pause and let it rest on her tongue for a while before slowly moving it back through her palate and down to her vocal cords again. ",
        );
      }
      text(' ');
      if (s.descroll3 === 6) {
        text('You force your cock down ');
        show(s.girlnames, '$girlnames');
        text(
          ' throat like it’s a medical instrument and remove the entire shaft from her mouth when you pull it out, just to let the girl taste the cockhead with her lips.',
        );
      }
      text(' ');
      if (s.descroll3 === 7) {
        text('You’re holding a firm grip around ');
        show(s.girlnames, '$girlnames');
        text(
          " chin and hair with both of your hands as you slide your cock down and out from her trembling throat in over 30 consecutive thrusts – a degrading action that'll leave not even the hardiest cockmaids untouched.",
        );
        s.oralwear += 1;
        if (s.willpower <= 19 && s.girlid === 1) {
          s.willpower -= 1;
          text(' ');
        }
      }
      text(' ');
      if (s.descroll3 >= 8) {
        text('You’re holding a firm grip around ');
        show(s.girlnames, '$girlnames');
        text(
          " hair and make sure you get your cock all the way down her throat with every thrust you execute. To add further to the degrading ordeal, you're pushing your shaft down swiftly each time, but pull it out really slowly, just to let her properly taste and feel the shaft of your throbbing penis.",
        );
      }
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        if (s.descroll === 1) {
          html(
            "The girl's constantly retching and coughing due to the degrading <em>fuck</em>" +
              ' you’re putting her through. ',
          );
          if (t.cumaddict === true) {
            text(
              "Despite the obnoxious ordeal, her mouth still welcomes it, as if it's craving your cum for some reason.",
            );
          }
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The degrading abuse you’re putting her through seems to completely break her spirit and brings her close to unconsciousness. ',
          );
          if (t.cumaddict === true) {
            text("It's only her unnatural craving for cum that seems to keep her going.");
          }
          text(' ');
          s.willpower -= 1;
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl cries out loud – obviously overwhelmed with disgust and nausea. She’s physically and mentally destroyed by your abuse and constantly shivers as you violate her throat.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'The messy ordeal completely breaks the girl – getting herself violated like this overwhelms her with extreme disgust and propels ',
          );
          show(s.girlname, '$girlname');
          text(' into a state of petrified depression.');
          s.happiness -= 2;
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            "A tirade of cries, moans and bouts of violent coughing signal that the girl's currently going through a hellish experience. Your sadistic abuse breaks her spirit and forces ",
          );
          show(s.girlname, '$girlname');
          text(' into a temporary catatonic state. ');
          if (s.willpower <= 24) {
            s.willpower -= 1;
            text(' ');
          }
        }
        text(' ');
        if (s.bondsexrounds <= 5) {
          text(' ');
          if (s.masterfilth <= 4) {
            html(
              '<br><br>' +
                'Your filthy cock sickens her even more and adds another layer of terrible foulness to the ordeal.',
            );
            s.masterlove -= 2;
            s.likeoral -= 1;
            if (s.cock >= 2 && s.descroll === 1) {
              s.willpower -= 1;
            }
          }
          text(' ');
          if (s.masterfilth >= 5 && s.masterfilth <= 24) {
            html(
              '<br><br>' +
                'Your filthy cock, reeking from sweat and body fluids, adds another layer of disgust to her terrible experience.',
            );
            s.masterlove -= 1;
          }
          text(' ');
          if (s.masterfilth >= 25 && s.masterfilth <= 39) {
            html(
              '<br><br>' +
                'The fact that you haven’t showered for a while also adds another layer of disgust for the poor girl.',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.npc.deepxp <= 99 && s.descroll3 <= 2) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Deepthroat skill (+1)</strong> has increased! ');
          t.npc.deepxp += 1;
          text(' ');
        }
        text(' ');
        if (
          t.npc.belted >= 2 &&
          t.npc.willpower >= 10 &&
          t.npc.likesadist <= 39 &&
          s.descroll3 >= 7 &&
          s.arousal <= 0
        ) {
          html('<br><br><strong>Dildo belt perversion effect!</strong><br> Being ');
          action('penetrated in all three holes', () => {
            s.tutorial = 376;
            popup('QuestTexts');
          });
          text(' at once completely overwhelms ');
          show(s.girlname, '$girlname');
          html(", who can't believe what you're forcing her to go through. <br><br> Her ");
          if (s.faction.ikaanos.corruption <= 59) {
            html('<strong>Hate (+1)</strong>, ');
            t.npc.hate += 1;
          }
          html('<strong>WILLPOWER (-1)</strong>');
          if (s.faction.ikaanos.corruption <= 59) {
            html(', <strong>Anger (+1)</strong>');
            s.scarefactor += 1;
          }
          html(' and <strong>Affection (-2)</strong> toward you have been modified! ');
          s.willpower -= 1;
          text(' ');
          s.masterlove -= 2;
          text('  ');
        }
        text(' ');
        if (s.afraid <= 9 && s.descroll <= 3 && s.likesadist <= 39) {
          s.afraid += 1;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        if (t.npc.traitjaded <= 49) {
          s.happiness -= 2;
        } else {
          s.happiness -= 1;
        }
        text(' ');
        s.likeoral -= 3;
        text(' ');
        s.oralwear += 2;
        text(' ');
        s.sadistevent = 0;
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll === 1) {
          text(
            "Your dominant action has turned the girl on and she moans from sexual excitement each time you press your shaft all the way down. You notice that her tongue's constantly busy around your cockhead, as if she's worshipping it and begging for a release of manly juices in her mouth.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlnames, '$girlnames');
          text(
            ' moaning from sexual lust and swirls her tongue all over your shaft as it plunges into the depths of her oral cavity. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "Your oral domination turns the girl on and she finds her submissive stance both arousing and pleasant – getting used as a cum-bucket who's only purpose is serving ",
          );
          if (s.masterage >= 40) {
            text('an old man');
          } else {
            text('a master');
          }
          text(' is actually a thrilling predicament if you think about it. ');
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'The girl wiggles her tied-up body in a suggestive way – telling you that it wants you to throat-fuck her and treat her like a cum-bucket. She’s obviously aroused and enjoys each thrust you bury deep down her throat.',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            "The girl constantly shivers in response to your actions – but it's not shivers of agony or discomfort, it's the sensation of sexual excitement and the thrill of getting dominated. ",
          );
          if (t.cumaddict === true) {
            text('Her unnatural craving for your cum also adds another layer of arousal to the scene.');
          }
        }
        text(' ');
        s.oralwear += 1;
        text(' ');
        s.sadistevent += 1;
        text(' ');
        if (t.npc.deepxp <= 99 && s.descroll3 <= 2) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Deepthroat skill (+1)</strong> has increased! ');
          t.npc.deepxp += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.fuckcount <= 0) {
    html(
      ' Suddenly, you feel a large load of cum shooting up through your cock!  <br><br><strong>' +
        'You need to cum right now!</strong> ',
    );
  }
  text(' ');
  t.oralorg = true;
  text(' ');
  include('OrgEngine');
}
