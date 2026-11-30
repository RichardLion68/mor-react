// Migrated from Twine passage "Events66" (tags: nobr).
import { audio, either, el, html, include, print, random, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'Events66', tags: ['nobr'] };

export default function p_Events66() {
  if (t.domnpc !== undefined) {
    text(' ');
    t.sex = t.domnpc.sex;
    text(' ');
  }
  if (t.event66 === -1) {
    text(' ');
    if (s.say66 === undefined) {
      t.deathevent = true;
      el('div', { class: 'red uppernocut' }, () => {
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' has perished!');
      });
      html('<br>');
      t.nobutts = true;
      t.nocont = true;
      delete s.activeslot;
      delete s.menus;
      show(t.domnpc.girlname, '_domnpc.girlname');
      text(' recently succumbed to ');
      if (t.domnpc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' injuries and is no longer a part of your household. ');
    }
    text(' ');
    if (s.say66 === 1) {
      text(' You give ');
      show(t.domnpc.girlname, '_domnpc.girlname');
      text(' a proper burial at a local temple dedicated to ');
      if (t.domnpc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' beliefs. ');
      if (s.event1b !== true) {
        text(' ');
        delete s.deathevent;
        text(' ');
        t.deathevent = true;
        text(' ');
        t.npc = t.domnpc;
        text(' ');
        t.clearslot = t.npc.actnpc;
        text(' ');
        t.clearslot += 1;
        text(' ');
        include('ClearSlot');
        text(' ');
        s.event1b = true;
        text(' ');
        delete t.deathevent;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.say66 === 2) {
      text(' You give the body a shallow grave somewhere in Marston Swamps. ');
      if (s.event1b !== true) {
        text(' ');
        delete s.deathevent;
        text(' ');
        t.deathevent = true;
        text(' ');
        t.npc = t.domnpc;
        text(' ');
        t.clearslot = t.npc.actnpc;
        text(' ');
        t.clearslot += 1;
        text(' ');
        include('ClearSlot');
        text(' ');
        s.event1b = true;
        text(' ');
        delete t.deathevent;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.event66 === 0) {
    text(' ');
    if (s.say66 === undefined) {
      t.escapeaction = true;
      el('div', { class: 'red' }, () => {
        if (t.domnpc.status <= 2) {
          text('ESCAPE!');
        } else {
          text('JOB TERMINATION!');
        }
      });
      html('<br>');
      t.nobutts = true;
      t.nocont = true;
      delete s.activeslot;
      delete s.menus;
      show(t.domnpc.girlname, '_domnpc.girlname');
      text(' ');
      if (t.domnpc.status <= 2) {
        text('tries to flee from the misery in your household');
      } else {
        text('has left your household');
      }
      html('! <br><br>');
      if (t.domnpc.status === 3) {
        text(' ');
        el('strong', {}, () => {
          show(t.domnpc.girlname, '_domnpc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text("I have another employer that's looking for a ");
          if (t.domnpc.sex === 0) {
            text('woman');
          } else {
            text('man');
          }
          text(' with my skills. Sorry.');
        });
        text(' ');
      }
      text(' ');
      if (t.domnpc.status === 4) {
        text(' ');
        el('strong', {}, () => {
          show(t.domnpc.girlname, '_domnpc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text("It's just not working, okay? Catch you later, Mr. ");
          show(s.pcLastName, '$pcLastName');
          text('. You know where to find me if things would change.');
        });
        text(' ');
      }
      text(' ');
      if (t.domnpc.status === 5) {
        text(' ');
        el('strong', {}, () => {
          show(t.domnpc.girlname, '_domnpc.girlname');
          text(':');
        });
        html(" <em>Commander. You haven't shown me the respect I deserve. I'll be gone early tomorrow. </em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.say66 === 1) {
      text(' ');
      if (t.domnpc.status <= 2) {
        text(' ');
        if (s.guardpool >= 2) {
          text('You command your guards to back down, allowing ');
          show(t.domnpc.girlname, '_domnpc.girlname');
          text(' to escape.');
        } else {
          text('You make no attempt at stopping your runaway slave.');
        }
        text(' ');
      }
      html('<br><br>');
      el('center', {}, () => {
        el('strong', {}, () => {
          show(t.domnpc.girlname, '_domnpc.girlname');
          text(' has left your household!');
        });
      });
      s.esc66 = 2;
      if (s.event1b !== true) {
        text(' ');
        delete s.escapeevent;
        text(' ');
        delete s.esc1;
        text(' ');
        t.npc = t.domnpc;
        text(' ');
        t.clearslot = t.npc.actnpc;
        text(' ');
        t.clearslot += 1;
        text(' ');
        include('ClearSlot');
        text(' ');
        s.event1b = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.say1 === 2) {
      text(' You let go. ');
    }
    text(' ');
  }
  text('  ');
  if (t.domnpc.status <= 3) {
    text(' ');
    if (t.event66 === 1) {
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          ' has shown an unusual amount of diligence today, which has not gone unnoticed.  <br><br>' +
            ' Your <strong>Influence (+5)</strong> has increased!<br>',
        );
        if (s.event66done !== 1) {
          text(' ');
          s.event66done = 1;
          text(' ');
          s.credit += 5;
          text(' ');
        }
      }
      text('  ');
      if (s.say66 === 1) {
        text(' You endorse ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' initiatives and tell ');
        if (t.domnpc.sex === 0) {
          text("her she's");
        } else {
          text("him he's");
        }
        html(' setting a good example for others. <br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>Happiness (+2)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>" +
            'Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.happiness += 2;
          text(' ');
          t.domnpc.willpower += 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        text(' You scold your slave, telling ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' that ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' attempts at sucking up for the household Master is just pathetic. <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Discipline (+1)</strong> and <strong>Affection (-5)</strong> toward you have decreased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.discipline += 1;
          text(' ');
          t.domnpc.masterlove -= 5;
          text(' ');
        }
        text(' ');
      }
      text('   ');
    }
    text(' ');
    if (t.event66 === 2) {
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          ' brought in some flowers to the living room earlier this morning, blessing it with a surprising opulence. <br>' +
            '<br> Your <strong>Influence (+1)</strong> has increased! ',
        );
        if (s.event66done !== 1) {
          text(' ');
          s.event66done = 1;
          text(' ');
          s.credit += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        text(' You give your slave a friendly hug and thank ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(' for the great initiative. <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>Happiness (+2)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>" +
            'Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.happiness += 2;
          text(' ');
          t.domnpc.willpower += 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        text(' You berate your servant, telling ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' that ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' task is to service you and not bring in weeds like a stray wrool cat kitten. <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>WILLPOWER (-1)</strong> and <strong>Affection (-5)</strong> toward you have decreased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.willpower -= 1;
          text(' ');
          t.domnpc.masterlove -= 5;
          text(' ');
        }
        text(' ');
      }
      text('   ');
    }
    text(' ');
    if (t.event66 === 3) {
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        if (s.event66done !== 1) {
          text(' ');
          s.event66roll = random(1, 5);
          text(' ');
          s.event66done = 1;
          text(' ');
          if (s.event66roll === 1) {
            s.cash -= 200;
          }
          text(' ');
          if (s.event66roll === 2) {
            s.cash -= 350;
          }
          text(' ');
          if (s.event66roll === 3) {
            s.cash -= 100;
          }
          text(' ');
          if (s.event66roll === 4) {
            s.cash -= 180;
          }
          text(' ');
          if (s.event66roll === 5) {
            s.cash -= 50;
            s.credit -= 20;
          }
          text(' ');
        }
        text(' ');
        if (s.event66roll === 1) {
          text('That clumsy ');
          show(t.domnpc.girlname, '_domnpc.girlname');
          html(
            ' broke a large window earlier today which cost you <strong>200 hard earned dollars</strong>' +
              ' to repair!',
          );
        }
        text(' ');
        if (s.event66roll === 2) {
          text('Fuck! ');
          show(t.domnpc.girlname, '_domnpc.girlname');
          html(
            ' dropped something heavy on the toilet earlier today, forcing you to get a new one from Westside Assembly plant <strong>' +
              '(-$350)</strong>. ',
          );
        }
        text(' ');
        if (s.event66roll === 3) {
          text('Damn! ');
          show(t.domnpc.girlname, '_domnpc.girlname');
          html(
            " caused some serious damage on your house's electrical system earlier today, forcing you to buy spare parts for<strong>" +
              ' $100</strong>!',
          );
        }
        text(' ');
        if (s.event66roll === 4) {
          show(t.domnpc.girlname, '_domnpc.girlname');
          html(
            ' broke some valuable kitchen equipment earlier today, forcing you to by a set of new ones from a nearby general store <strong>' +
              '(-$180).</strong> ',
          );
        }
        text(' ');
        if (s.event66roll === 5) {
          show(t.domnpc.girlname, '_domnpc.girlname');
          html(
            ' accidentally removed a large piece of plaster from your walls earlier today. It made your household look trashy for at least 12 hours before a couple of cement workers were able to fix it <strong>' +
              '(-20 Influence, -$50).</strong>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        text(' You tell ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' that accidents happen and that ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        html(' shouldn’t think any more about it. <br><br>');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>WILLPOWER (+1)</strong> and <strong>Affection (+2)</strong> toward you have increased! ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.willpower += 1;
          t.domnpc.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        text(' You scold ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(', telling ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(' that you don’t tolerate mistakes! <br><br>');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>Defiance (+5)</strong> and <strong>Fear (+4)</strong> have increased! ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.defcount += 5;
          text(' ');
          t.domnpc.afraid += 4;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 4) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.domnpc,
            'willpower',
            s.event66roll === 1,
            true,
            t.domnpc.willpower,
            1000000,
          )
        ) {
          t.domnpc.willpower += 1;
        }
        text(' ');
        if (s.event66roll === 2) {
          t.domnpc.willpower -= 1;
        }
        text(' ');
        if (s.event66roll === 3) {
          t.domnpc.happiness += 5;
        }
        text(' ');
        if (setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'aca', s.event66roll === 4, true, t.domnpc.aca, 1000000)) {
          t.domnpc.aca += 1;
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.domnpc,
            'lesbian',
            s.event66roll === 5 && t.domnpc.sex === 0,
            t.domnpc.sex === 0,
            t.domnpc.lesbian,
            1000000,
          )
        ) {
          t.domnpc.lesbian += 1;
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.domnpc,
            'str',
            s.event66roll === 5 && t.domnpc.sex === 1,
            t.domnpc.sex === 1,
            t.domnpc.str,
            1000000,
          )
        ) {
          t.domnpc.str += 1;
        }
        text(' ');
      }
      text(' ');
      show(t.domnpc.girlname, '_domnpc.girlname');
      text(' ');
      if (s.event66roll === 1) {
        text('has recently contemplated about ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' life and current situation, which has increased ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>WILLPOWER (+1)</strong> by a small degree.');
      }
      text(' ');
      if (s.event66roll === 2) {
        text('has recently had an existential crisis, which has decreased ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>WILLPOWER (-1)</strong> by a small degree.');
      }
      text(' ');
      if (s.event66roll === 3) {
        text('has recently managed to put a lot of ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' past behind ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text('. This has increased ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>Happiness (+5)</strong> and general well-being.');
      }
      text(' ');
      if (s.event66roll === 4) {
        text('has focused a lot on political events lately, which has increased ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>Academic skill (+1)</strong> by a small amount.');
      }
      text(' ');
      if (s.event66roll === 5 && t.domnpc.sex === 0) {
        html(
          'has recently experienced feminine beauty in ways that are strong enough to increase her <strong>' +
            'Lesbian Devotion (+1)</strong> by a small amount.',
        );
      }
      text(' ');
      if (s.event66roll === 5 && t.domnpc.sex === 1) {
        html(
          'has recently contemplated about how important it is to keep himself fit. This has increased his <strong>' +
            'STRENGTH (+1)</strong> by a small amount. ',
        );
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 5) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        t.domnpc.health -= 25;
        text(' ');
        t.domnpc.tempstamina -= 50;
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
      }
      text(" There's something wrong with ");
      show(t.domnpc.girlname, '_domnpc.girlname');
      text('. ');
      if (t.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text("'s been afflicted by a disease suspected to be ");
      if (s.event66roll === 1) {
        text('one of the old flu strains from Earth.');
      }
      text(' ');
      if (s.event66roll === 2) {
        text('Prometheus fever.');
      }
      text(' ');
      if (s.event66roll === 3) {
        text('"Ashen\'s Widow", a common fever.');
      }
      text(' ');
      if (s.event66roll === 4) {
        text('"The Whites", a bacterial infection.');
      }
      text(' ');
      if (s.event66roll === 5) {
        text(' the common Raanic flu.');
      }
      html('<br><br>');
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(' <strong>Health (-25)</strong> and <strong>Stamina points (-50)</strong> have decreased!  ');
    }
    text(' ');
    if (t.event66 === 6) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        s.repairfester += 4;
        text(' ');
      }
      text(' ');
      if (s.event66roll === 1) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' crashed through one of the steps in the main stairway earlier today');
        if (t.domnpc.aw <= 60) {
          text(' - despite ');
          if (t.domnpc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' petite figure');
        } else {
        }
        text('.');
      }
      text(' ');
      if (s.event66roll === 2) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' managed to break one of the door handles while going out on an errand earlier today.');
      }
      text(' ');
      if (s.event66roll === 3) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        if (t.domnpc.girlid === 18) {
          text(
            ', being the tribal and disorderly girl that she is, broke a delicate item in your household earlier today.',
          );
        } else {
          text(' managed to break a kitchen-related item earlier today. What a klutz! ');
        }
      }
      text(' ');
      if (s.event66roll === 4) {
        text('Your dear servant, ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(', managed to crack one of the windows on the upper floor earlier today.');
      }
      text(' ');
      if (s.event66roll === 5) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(
          ' somehow managed to crack a tile in your bathroom earlier today, creating an ugly eyesore for anyone in need of using your lavatoric facilities.',
        );
      }
      html("<br> Your Household's <strong>Disrepair (+4)</strong> has increased!  ");
    }
    text(' ');
    if (t.event66 === 7) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 4);
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.domnpc,
            'willpower',
            s.event66roll === 1,
            true,
            t.domnpc.willpower,
            1000000,
          )
        ) {
          text(' ');
          t.domnpc.discipline -= 1;
          text(' ');
        } else {
          t.domnpc.willpower += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event66roll === 1) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' has lost a small part of ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <em>drive</em> after contemplating the awful state of things on Raana. <br><br>');
        if (t.domnpc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>Discipline (-1)</strong> has decreased! ');
      }
      text(' ');
      if (s.event66roll >= 2) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s spirits have been fortified by an outside (and unknown) influence. <br><br>");
        if (t.domnpc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>WILLPOWER (+1)</strong> has increased! ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 8) {
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        s.event66done = 1;
        text(' ');
        s.goodfester += 1;
        text(' ');
        t.domnpc.willpower += 2;
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' A couple of hours before bedtime, ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          " presented some ideas about how to improve your household's routines. The idea was fairly unimportant (<strong>" +
            'Contentment (+1)</strong>) but gave your servant a noticeable boost in confidence (<strong>' +
            'WILLPOWER +2</strong>). ',
        );
      }
      text(' ');
      if (s.say66 === 1) {
        text(' You told ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' that you loved ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' ideas and that you appreciate servants and slaves who take their own initiatives. <br><br>');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>WILLPOWER (+2)</strong> and <strong>Affection (+2)</strong> toward you have increased! ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.willpower += 2;
          t.domnpc.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        text(' You scold ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(', telling ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(
          ' that you don’t appreciate lower class servants that come with ideas they don’t know anything about. <br>' +
            '<br>',
        );
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>WILLPOWER (-2)</strong> and <strong>Affection (-4)</strong> toward you have decreased! ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.willpower -= 2;
          text(' ');
          t.domnpc.masterlove -= 4;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 9) {
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66roll = random(1, 7);
        text(' ');
        s.event66done = 1;
        text(' ');
        if (setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'int', s.event66roll === 1, true, t.domnpc.int, 1000000)) {
          text(' ');
          t.domnpc.int += 1;
          text(' ');
        }
        text(' ');
        if (s.event66roll === 2) {
          t.domnpc.kind += 2;
          text(' ');
        }
        text(' ');
        if (s.event66roll === 3) {
          t.domnpc.likesadist += 2;
          text(' ');
        }
        text(' ');
        if (setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'per', s.event66roll === 4, true, t.domnpc.per, 1000000)) {
          t.domnpc.per += 1;
          text(' ');
        }
        text(' ');
        if (setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'tech', s.event66roll === 5, true, t.domnpc.tech, 1000000)) {
          text(' ');
          t.domnpc.tech += 1;
          text(' ');
        }
        text(' ');
        if (s.event66roll === 6) {
          text(' ');
          s.cash -= 100;
          text(' ');
          t.domnpc.traitmat += 1;
          text(' ');
        }
        text(' ');
        if (s.event66roll === 7) {
          text(' ');
          t.domnpc.discipline -= 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' has spent an awful amount of time out in the shed today, neglecting most of ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' usual chores. ');
      }
      text(' ');
      if (s.say66 === 1) {
        text(' You encourage ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' to nourish ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' own projects and you uncover that ');
        if (t.domnpc.sex === 0) {
          text("she's");
        } else {
          text("he's");
        }
        text(' ');
        if (s.event66roll === 1) {
          text('been busy writing down ');
          if (t.domnpc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' life story, which has boosted ');
          if (t.domnpc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' <strong>INTELLIGENCE (+1)</strong>.');
        }
        text(' ');
        if (s.event66roll === 2) {
          text('been taking care of an injured bird for the past couple of days, which has boosted ');
          if (t.domnpc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' <strong>Kindness (+2)</strong>.');
        }
        text(' ');
        if (s.event66roll === 3) {
          text('been busy reading through some old pornographic books belonging to your brother, which has increased ');
          if (t.domnpc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' <strong>Corruption (+2)</strong>.');
        }
        text(' ');
        if (s.event66roll === 4) {
          text('been practicing ');
          if (t.domnpc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' singing, which has increased ');
          if (t.domnpc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' <strong>Performance skill (+1)</strong>.');
        }
        text(' ');
        if (s.event66roll === 5) {
          text('been studying an old book from your brother\'s "forbidden" library. This has increased ');
          if (t.domnpc.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' <strong>Science skill (+1)</strong>.');
        }
        text(' ');
        if (s.event66roll === 6) {
          html(
            'used valuable equipment to create questionable art. <strong>Cash (-$100)</strong>' +
              ' has been removed from your Inventory! ',
          );
          show(t.domnpc.girlnames, '_domnpc.girlnames');
          html(' <strong>Materialistic Trait (+1)</strong> has increased!');
        }
        text(' ');
        if (s.event66roll === 7) {
          if (s.gooooga === true) {
            html(
              'been courted by Felix, one of your hired guards! Her <strong>WILLPOWER (+1)</strong> and <strong>' +
                'Affection (-5)</strong> toward you have changed.',
            );
          } else {
            text('been slacking and taking long naps. ');
            if (t.domnpc.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            html(' <strong>Discipline (-1)</strong> has decreased!');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        text(' You reprimand ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(', telling her that ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' place is inside your household – being attentive and ready for ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(" Master's orders. <br>");
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>WILLPOWER (-2)</strong> and <strong>Affection (-4)</strong> toward you have decreased! ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.willpower -= 2;
          text(' ');
          t.domnpc.masterlove -= 4;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 10) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66roll = random(1, 6);
        text(' ');
        if (t.ika.corruption >= 70) {
          s.event66roll += 1;
        }
        text(' ');
        if (t.ika.corruption <= 15) {
          s.event66roll -= 1;
        }
        text(' ');
        if (s.event66roll <= 3) {
          t.domnpc.likesadist -= 1;
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.domnpc,
            'likesadist',
            s.event66roll >= 4,
            true,
            t.domnpc.likesadist,
            1000000,
          )
        ) {
          t.domnpc.likesadist += 1;
        }
        text(' ');
        s.event66done = 1;
        text(' ');
      }
      text(' ');
      if (s.event66roll <= 3) {
        text(' ');
        if (t.ika.corruption <= 15) {
          text("It's not easy to stay unaffected during these orthodox times.");
        }
        text(' ');
        if (t.ika.corruption >= 16 && t.ika.corruption <= 69) {
          text(
            'Your servant has been slightly affected by the puritans – either from reading or hearing something out on the streets.',
          );
        }
        text(' ');
        if (t.ika.corruption >= 70) {
          text('Despite the decadent days ');
          if (t.domnpc.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' living in, ');
          show(t.domnpc.girlname, '_domnpc.girlname');
          text(' has been hit by a force of purity – probably from reading an old book or listening to someone.');
        }
        html('<br><br>');
        show(t.domnpc.girlnames, '_domnpc.girlnames');
        html(' <strong>Corruption (-1)</strong> has decreased! ');
      }
      text(' ');
      if (s.event66roll >= 4) {
        text(' ');
        if (t.ika.corruption <= 15) {
          text('Your servant has had some dirty thoughts lately, despite the current purist rule of Ikaanos.');
        }
        text(' ');
        if (t.ika.corruption >= 16 && t.ika.corruption <= 69) {
          text(
            'Your servant has recently indulged in some really dirty thoughts regarding a long list of depraved things.',
          );
        }
        text(' ');
        if (t.ika.corruption >= 70) {
          text("It's not easy to shut your eyes from all the depravity seen in Ikaanos today.");
        }
        html('<br><br>');
        show(t.domnpc.girlnames, '_domnpc.girlnames');
        html(' <strong>Corruption (+1)</strong> has increased! ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 11) {
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66roll = random(1, 3);
        text(' ');
        s.event66done = 1;
        text(' ');
        s.cash -= 60;
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' Earlier today, you caught ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          " giving away some of your household's hard-earned gold to a group of starving urchins.  <br><br>" +
            '<strong>60 dollars removed from Inventory!</strong> ',
        );
      }
      text(' ');
      if (s.say66 === 1) {
        text(' You praise ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' for ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' generosity');
        if (t.domnpc.kind <= 39) {
          text(' - although you suspect ');
          if (t.domnpc.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' had other reasons than kindness for giving the money away');
        }
        html('.  <br><br>');
        if (t.domnpc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' ');
        if (t.domnpc.kindness >= 40) {
          html('<strong>Kindness (+1)</strong> and <strong>Happiness (+2)</strong> have increased');
        } else {
          html('<strong>WILLPOWER (+2)</strong> has increased');
        }
        text('! ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          if (t.domnpc.kind >= 40) {
            text(' ');
            t.domnpc.kind += 1;
            text(' ');
            t.domnpc.happiness += 2;
            text(' ');
          } else {
            text(' ');
            t.domnpc.willpower += 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        text(' You scold ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(', telling ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' that you view ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' action as serious as theft. There will be consequences! <br><br>');
        if (t.domnpc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>Defiance (+5)</strong> has increased and ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>Affection (-3)</strong> toward you has decreased! ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.defcount += 5;
          text(' ');
          t.domnpc.masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text('  ');
  if (t.domnpc.status >= 4 && t.domnpc.status <= 6) {
    text(' ');
    if (t.event66 === 1) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.say66 === undefined) {
        text(' One of your mercenaries was severely injured after falling from the ');
        if (s.weatherroll <= 4) {
          text('south wall');
        } else if (s.weatherroll <= 7) {
          text('north guard tower');
          t.guardt = true;
        } else {
          text('north wall');
        }
        html(' earlier today.  <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text("'s ");
        el('strong', {}, () => {
          text('Health (');
          if (t.guardt === true) {
            text('-30');
          } else {
            text('-25');
          }
          text(')');
        });
        text(' has decreased! ');
        if (s.event66done !== 1) {
          text(' ');
          s.event66done = 1;
          text(' ');
          if (t.guardt === true) {
            t.domnpc.health -= 30;
            text(' ');
          } else {
            text(' ');
            t.domnpc.health -= 25;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 2) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          " has presented some new ideas regarding your household's domestic routines. Enacting them would raise <strong>" +
            'Efficiency (+20)</strong> and <strong>Demoralization (+15)</strong>.    ',
        );
        if (s.event66done !== 1) {
          text(' ');
          s.event66done = 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.say66 === 1) {
        html(
          " Your household's <strong>Efficiency (+20)</strong> and <strong>Demoralization (+15)</strong>" +
            ' have increased!  <br><br>',
        );
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Affection (+2)</strong> toward you has also increased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          s.workfester += 20;
          text(' ');
          s.hardfester += 15;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        html(' XXXX <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>WILLPOWER (-1)</strong> and <strong>Affection (-5)</strong> toward you have decreased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.willpower -= 1;
          text(' ');
          t.domnpc.masterlove -= 5;
          text(' ');
        }
        text(' ');
      }
      text('   ');
    }
    text(' ');
    if (t.event66 === 3) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.repairfester += 5;
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
      }
      text(' ');
      if (s.event66roll === 1) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(', that stupid klutz, broke one of the hinges in your old gate door earlier today!');
      }
      text(' ');
      if (s.event66roll === 2) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' somehow managed to turn over a large vat of an unknown liquid earlier today.');
      }
      text(' ');
      if (s.event66roll === 3) {
        text('Fuck! Earlier today, ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' somehow managed to damage the main entrance door while closing it.');
      }
      text(' ');
      if (s.event66roll === 4) {
        text('Damn! ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' took the liberty of using your kitchen earlier today, which ended in a total disaster.');
      }
      text(' ');
      if (s.event66roll === 5) {
        text('Earlier today, ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' fell through a very old plank wall and caused some damage that you need to repair immediately.');
      }
      html("<br><br> Your household's <strong>Disrepair (+5)</strong> has increased!  ");
    }
    text(' ');
    if (t.event66 === 4) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        t.domnpc.defcount += 3;
        text(' ');
        if (s.event66roll === 1) {
          s.foodstuff -= 2;
        }
        text(' ');
        if (s.event66roll === 2) {
          s.cash -= 25;
          text(' ');
        }
        text(' ');
        if (s.event66roll === 3) {
          s.repairfester += 5;
        }
        text(' ');
        if (s.event66roll >= 4) {
          s.badfester += 3;
        }
        text(' ');
      }
      text(' ');
      if (s.event66roll === 1) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' helped ');
        if (t.sex === 0) {
          text('herself');
        } else {
          text('himself');
        }
        html(
          ' to some extra food rations today, without even trying to hide it. <br><strong>' +
            '2 rations removed from Inventory!</strong>',
        );
      }
      text(' ');
      if (s.event66roll === 2) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          ' blatantly took <strong>$25</strong>' + ' from your coffers today and bought some weapon repair materials ',
        );
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' said was needed in the guard tower.');
      }
      text(' ');
      if (s.event66roll === 3) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          ' did some "repairs" earlier today, by modifying the internal structure of the guard tower. <br>' +
            "Your Household's <strong>Disrepair (+5)</strong> has increased!",
        );
      }
      text(' ');
      if (s.event66roll >= 4) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' has, unexpectedly, been affecting everything around ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(
          " with an exceptionally bad mood. <br>Your Household's <strong>Depravity (+3)</strong>" + ' has increased! ',
        );
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 5) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.repairfester -= 3;
        text(' ');
        if (s.repairfester <= 0) {
          s.repairfester = 0;
        }
        text(' ');
      }
      text(' After an unexpected bout of energy, ');
      show(t.domnpc.girlname, '_domnpc.girlname');
      text(' went about your household fixing and servicing everything ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        " could find was in need of a little touching up. <br> Your Household's <strong>" +
          'Disrepair (-3)</strong> has decreased!  ',
      );
    }
    text(' ');
    if (t.event66 === 6) {
      text(' ');
      t.crime66 = true;
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 6);
        text(' ');
        if (s.ownkelly === undefined) {
          s.event66roll = 2;
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' Just before bedtime, ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' caught  ');
        if (s.event66roll === 1) {
          text('an urchin girl who tried to steal food from one of your carts.');
        }
        text(' ');
        if (s.event66roll === 2) {
          text(' ');
          if (s.ownkelly === undefined) {
            text(' a young woman as she was trying to climb over your walls.');
            t.kelly = true;
          } else {
            s.event66roll = 3;
          }
        }
        text(' ');
        if (s.event66roll === 3) {
          text('an urchin boy who tried to steal supplies from your gate tower.');
        }
        text(' ');
        if (s.event66roll === 4) {
          text('a middle-aged man who tried to steal from a supply wagon heading into your yard.');
        }
        text(' ');
        if (s.event66roll === 5) {
          text('two thieves who tried to climb the south walls using a rope.');
        }
        text(' ');
        if (s.event66roll === 6) {
          text("a thief who'd managed to sneak into your courtyard during an unguarded moment.");
        }
        html("<br><br>Ignoring this event means you'll release the prisoner. ");
      }
      text(' ');
      if (s.say66 === 1) {
        text(' ');
        if (s.event66roll === 1) {
          text('After slapping the girl over her head, you chase her away out into the streets again.');
        }
        text(' ');
        if (s.event66roll === 2) {
          if (s.ownkelly === -1) {
            html('<strong>New POI (Redhaven) available!</strong>');
            s.ownkelly = 0;
            s.event66roll = 90;
          } else {
            s.event66roll = 3;
          }
          text(' ');
        }
        text(' ');
        if (s.event66roll === 3) {
          text("You chase the boy away with loud shouts and warnings that he'll be in serious trouble if he returns. ");
        }
        text(' ');
        if (s.event66roll === 4) {
          text('You give the elderly man a good beating before chasing him out onto the streets again.');
        }
        text(' ');
        if (s.event66roll === 5) {
          text('You decide to give the two thieves a good beating before throwing them out on the streets again.');
        }
        text(' ');
        if (s.event66roll === 6) {
          text(
            'After giving the thief a series of powerful blows, you chase the bleeding man out onto the streets again.',
          );
        }
        html('<br><br>');
        show(t.domnpc.girlnames, '_domnpc.girlnames');
        html(' <strong>Respect (+2)</strong> toward you has increased! ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.respect += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        text(' ');
        if (s.event66roll === 1) {
          text(
            'You marshal the girl to the Skyguard holding facility in north Redhaven and turn her over to one of the old guards. ',
          );
        }
        text(' ');
        if (s.event66roll === 2) {
          text(
            "After binding the woman's hands behind her back, you take her up to Hamilton Jail and turn her over to the authorities. ",
          );
        }
        text(' ');
        if (s.event66roll === 3) {
          text(
            "You command your mercenary to take the boy over to the Skyguard holding facility in Redhaven, where he'll face justice.",
          );
        }
        text(' ');
        if (s.event66roll === 4) {
          text('You order your mercenary to take the elderly man to the Skyguard holding facility in north Redhaven.');
        }
        text(' ');
        if (s.event66roll === 5) {
          text(
            'After binding the two thieves, you call upon a nearby Skyguard patrol and hand your "catch" over to the authorities.',
          );
        }
        text(' ');
        if (s.event66roll === 6) {
          text(
            "You decide to marshal the thief up to north Redhaven's Skyguard holding facility, where you turn him over to the authorities. ",
          );
        }
        html(
          '<br><br> Your <strong>Influence (+50)</strong> has increased!<br><strong>' +
            'Power value (Bandits):</strong><div class="red">-1.</div>',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          s.faction.bandit.power -= 1;
          text(' ');
          s.credit += 50;
          text(' ');
        }
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 7) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 6);
        text(' ');
        s.event3roll = random(1, 2);
        text(' ');
        if (s.event3roll === 1) {
          s.badfester += 1;
        }
        text(' ');
        if (s.event3roll === 2) {
          s.goodfester += 1;
        }
        text(' ');
      }
      text(' A couple of hours before bedtime, ');
      show(t.domnpc.girlname, '_domnpc.girlname');
      text(' got a surprise visit from  ');
      if (s.event66roll === 1) {
        text('some old colleagues.');
      }
      text(' ');
      if (s.event66roll === 2) {
        text('an old teacher.');
      }
      text(' ');
      if (s.event66roll === 3) {
        text('a group of old friends that ');
        if (t.domnpc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' hadn’t seen for years. ');
      }
      text(' ');
      if (s.event66roll === 4) {
        text('an old family member.');
      }
      text(' ');
      if (s.event66roll === 5) {
        text('a brother ');
        if (t.domnpc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' didn’t knew ');
        if (t.domnpc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' had.');
      }
      text(' ');
      if (s.event66roll === 6) {
        text('an old uncle that ');
        if (t.domnpc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' has a very complex relationship with.');
      }
      text(' ');
      if (s.event3roll === 1) {
        html(
          'Unfortunately, the turbulent meeting left a very negative mood in your household <strong>' +
            '(Depravity +1)</strong>.',
        );
      }
      text(' ');
      if (s.event3roll === 2) {
        html("The joyful meeting added to your household's good mood <strong>(Contentment +1)</strong>.");
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 8) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 2);
        text(' ');
        if (s.event66roll === 1) {
          t.domnpc.discipline -= 1;
          t.domnpc.happiness += 4;
          text(' ');
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.domnpc,
            'discipline',
            s.event66roll === 2,
            true,
            t.domnpc.discipline,
            1000000,
          )
        ) {
          t.domnpc.discipline += 1;
          t.domnpc.stress += 5;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event66roll === 1) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(' has become very comfortable living as a hired gun in your household.  <br><br>');
        if (t.domnpc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>Discipline (-1)</strong> and <strong>Happiness (+4)</strong> have been modified. ');
      }
      text(' ');
      if (s.event66roll === 2) {
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' appreciates your decision to assign ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' to your household and does ');
        if (t.domnpc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' very best to stay diligent and sharp. <br><br>');
        if (t.domnpc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>Discipline (+1)</strong> and <strong>Stress (+4)</strong> have been modified. ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 9) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      for (t.crawling of values(s.npc)) {
        text(' ');
        if (t.crawling.title === 5 && t.stopcrawl !== true) {
          text(' ');
          t.crawname = t.crawling.girlname;
          text(' ');
          t.crawcor = t.crawling.likesadist;
          text(' ');
          t.crawok = true;
          text(' ');
          t.crawler = t.crawling;
          text(' ');
          t.stopcrawl = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event66done === undefined) {
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        if (t.crawok === true) {
          text(' ');
          t.crawler.pussywear += 19;
          text(' ');
          t.crawler.virgin = false;
          text(' ');
          t.crawler.oralwear += random(10, 20);
          text(' ');
          t.crawler.tempstamina -= 10;
          text(' ');
          t.domnpc.happiness += 5;
          text(' ');
        }
        text(' ');
        s.event66done = 1;
        text(' ');
      }
      text(' ');
      if (
        t.crawok === true &&
        t.domnpc.likesadist >= 30 &&
        t.domnpc.age >= 18 &&
        t.domnpc.sex === 1 &&
        t.domnpc.usecrawl >= 1
      ) {
        text(' ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' has taken the liberty to spend the night pounding your floor crawler, ');
        show(t.crawname, '_crawname');
        text('.  ');
        if (s.event66roll === 1) {
          text(
            ' Your mercenary has focused on hour-long blowjobs and rough deepthroat sessions that leaves your girl completely exhausted.',
          );
        }
        text(' ');
        if (s.event66roll === 2) {
          text("She's been forced to take cock in all three holes, not being able to rest until the break of dawn.");
        }
        text(' ');
        if (s.event66roll === 3) {
          text(
            "He's forced the girl to deepthroat him for several hours while he's reading through old books and drinking beer.",
          );
        }
        text(' ');
        if (s.event66roll >= 4) {
          text(
            'It turns out to have been an unimaginably sloppy night with hour-long blowjobs and rough fucks that leave your girl drenched in cum and sweat.',
          );
        }
        text(' ');
        t.effects = true;
        text(' ');
        t.happinc = 5;
        text('  ');
      } else {
        text(' ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' has taken it really easy today, which improves ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>Stamina regeneration</strong> by a small degree. ');
        t.domnpc.tempstamina += 1;
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 10) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      t.cashgive = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        s.event3roll = either(800, 1500, 2000, 2000, 5000, 1900, 2500, 2000, 5000, 2300, 12000);
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        text(' contacts you about a delicate matter. ');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' needs  ');
        if (s.event66roll === 1) {
          text('to immediately send money to a distant relative.');
        }
        text('  ');
        if (s.event66roll === 2) {
          text("to bail out a brother who's just been arrested.");
        }
        text(' ');
        if (s.event66roll === 3) {
          text('a large sum of money to cover an old debt.');
        }
        text(' ');
        if (s.event66roll === 4) {
          text("money for a family project that's of a private nature.");
        }
        text(' ');
        if (s.event66roll === 5) {
          text("money to pay the lease for a forefather's tomb. ");
        }
        text(' If you could supply ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' with the cash ($');
        print(setup.formatNumber(s.event3roll));
        text('), ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>Affection (+10)</strong> toward you will increase significantly.  ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(" <strong>You:</strong> <em>Deal! Here's the cash.</em><br><br>");
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Affection (+10)</strong> toward you has increased!<br>");
        if (s.event66bdone === undefined) {
          text(' ');
          t.domnpc.masterlove += 10;
          text(' ');
        }
      }
      text(' ');
      if (s.say66 === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            "You can have it. Here's the cash. No need to make any adjustments to your salary.</em><br><br>",
        );
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Respect (+5)</strong> and <strong>Affection (+10)</strong> toward you has increased!<br>");
        if (s.event66bdone === undefined) {
          text(' ');
          t.domnpc.masterlove += 10;
          text(' ');
          t.domnpc.respect += 5;
          text(' ');
          s.event66bdone = 1;
          text(' ');
        }
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 11) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.action3 = false;
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 6);
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.domnpc,
            'str',
            s.event66roll === 1 && t.domnpc.str <= 99,
            true,
            t.domnpc.str,
            100,
          )
        ) {
          t.domnpc.str += 1;
          text(' ');
          s.action3 = true;
          text(' ');
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.domnpc,
            'dex',
            s.event66roll === 2 && t.domnpc.dex <= 99,
            true,
            t.domnpc.dex,
            100,
          )
        ) {
          t.domnpc.dex += 1;
          s.action3 = true;
          text(' ');
        }
        text(' ');
        if (s.event66roll === 3 && t.domnpc.maxstamina <= 99) {
          t.domnpc.maxstamina += 1;
          s.action3 = true;
          text(' ');
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.domnpc,
            'acro',
            s.event66roll === 4 && t.domnpc.acro <= 99,
            true,
            t.domnpc.acro,
            100,
          )
        ) {
          t.domnpc.acro += 1;
          s.action3 = true;
          text(' ');
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.domnpc,
            'survival',
            s.event66roll === 5 && t.domnpc.survival <= 99,
            true,
            t.domnpc.survival,
            100,
          )
        ) {
          t.domnpc.survival += 1;
          s.action3 = true;
          text(' ');
        }
        text(' ');
        if (
          setup.raanaTeenGrowthAttemptV1608(
            t.domnpc,
            'maxstamina',
            s.event66roll === 6 && t.domnpc.maxstamina <= 99,
            true,
            t.domnpc.maxstamina,
            100,
          )
        ) {
          t.domnpc.maxstamina += 1;
          s.action3 = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      show(t.domnpc.girlname, '_domnpc.girlname');
      text(' has ');
      if (s.action3 === true) {
        text('successfully');
      }
      text(' tuned one of ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' skills today!  <br><br>');
      if (s.action3 === true) {
        text(' ');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' ');
        if (s.event66roll === 1) {
          html('<strong>STRENGTH (+1)</strong> has increased!');
        }
        text(' ');
        if (s.event66roll === 2) {
          html('<strong>DEXTERITY (+1)</strong> has increased!');
        }
        text(' ');
        if (s.event66roll === 3) {
          html('<strong>STAMINA (+1)</strong> has increased!');
        }
        text(' ');
        if (s.event66roll === 4) {
          html('<strong>Acrobatics (+1)</strong> has increased!');
        }
        text(' ');
        if (s.event66roll === 5) {
          html('<strong>Survival (+1)</strong> has increased!');
        }
        text(' ');
        if (s.event66roll === 6) {
          html('<strong>STAMINA (+1)</strong> has increased!');
        }
        text(' ');
      } else {
        text(" Unfortunately, it's not enough to leave any lasting effects this time. ");
      }
      text('  ');
    }
    text('  ');
  }
  text('  ');
  if (t.domnpc.status === 10) {
    text(' ');
    if (t.event66 === 1) {
      text(' ');
      if (s.say66 === undefined) {
        html(
          ' Your wife decided to invite a couple of female acquaintances, whom she offered drinks and refreshments in the garden.   <br>' +
            "<br> Your <strong>Influence (+15)</strong> has increased!<br> Your wife's <strong>" +
            'WILLPOWER (+1)</strong> has increased! ',
        );
        if (s.event66done !== 1) {
          text(' ');
          s.event66done = 1;
          text(' ');
          s.credit += 15;
          text(' ');
          t.domnpc.willpower += 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.say66 === 1) {
        html(" You endorse your wife's initiative!  <br><br>");
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>Happiness (+2)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>" +
            'Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.happiness += 2;
          text(' ');
          t.domnpc.willpower += 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        html(
          ' You scold your wife, telling her that your household is not a café for her spoiled pack of friends. <br>' +
            '<br>',
        );
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>WILLPOWER (-2)</strong> and <strong>Affection (-5)</strong> toward you have decreased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.willpower -= 2;
          text(' ');
          t.domnpc.masterlove -= 5;
          text(' ');
        }
        text(' ');
      }
      text('   ');
    }
    text(' ');
    if (t.event66 === 2) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          " has presented some new ideas regarding your household's domestic routines. Enacting them would raise <strong>" +
            'Efficiency (+10)</strong> by a noticeable amount.    ',
        );
        if (s.event66done !== 1) {
          text(' ');
          s.event66done = 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.say66 === 1) {
        html(" Your household's <strong>Efficiency (+10)</strong> has increased!  <br><br>");
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>WILLPOWER (+2)</strong> and <strong>Affection (+2)</strong>" +
            ' toward you have also increased! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
          t.domnpc.willpower += 2;
          text(' ');
          s.workfester += 10;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 3) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        s.event66done = 1;
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        if (s.event66roll === 1) {
          text(
            "Earlier today, your wife suggested that the two of you should treat yourselves with a visit to one of Hamilton's luxurious coffee shops.",
          );
        }
        text(' ');
        if (s.event66roll === 2 || s.event66roll === 3) {
          text(
            'A couple of hours before bedtime, your wife suggested that the two of you should head over to Hamilton Square and treat yourselves with some luxury coffee.',
          );
        }
        text(' ');
        if (s.event66roll >= 4) {
          text(
            "Earlier today, your wife suggested that the two of you should spend your hard-earned dollars at one of Hamilton Square's expensive coffee houses.",
          );
        }
        text(' ');
      }
      text('  ');
      if (s.say66 === 1) {
        html(" You accept your wife's initiative and spend <strong>$150</strong> at a fancy place called ");
        if (s.event66roll === 1) {
          text("Rosemary's bean.");
        }
        text(' ');
        if (s.event66roll === 2) {
          text('Hamilton square.');
        }
        text(' ');
        if (s.event66roll === 3) {
          text("Larsen's coffee corner.");
        }
        text(' ');
        if (s.event66roll >= 4) {
          text("Dominic's coffee house.");
        }
        html('<br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Happiness (+2)</strong> and <strong>Affection (+2)</strong> toward you have increased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          s.cash -= 150;
          text(' ');
          t.domnpc.happiness += 2;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 4) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        s.event66done = 1;
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        html(
          ' Your wife suggests that the two of you could order some lavish food and sweets from a nearby pastry store <strong>' +
            '(-$250)</strong>. Ignoring ',
        );
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s wish will decrease her <strong>Affection (-2)</strong> toward you. ");
      }
      text(' ');
      if (s.say66 === 1) {
        html(
          " You accept your wife's initiative and spend <strong>$250</strong> on a 10,000-calorie bonanza. <br>" +
            '<br>',
        );
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>Happiness (+2)</strong>, <strong>Weight (+1kg)</strong> and <strong>" +
            'Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          s.cash -= 250;
          text(' ');
          t.domnpc.aw += 1;
          text(' ');
          t.domnpc.happiness += 2;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 5) {
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        s.event66done = 1;
        text(' ');
        s.cash -= 150;
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(
          ' A local merchant caught your wife while she was passing through the gates earlier today.  Unfortunately, he managed ',
        );
        if (s.event66roll === 1) {
          text('to persuade her into buying some useless decorations for your garden.');
        }
        text(' ');
        if (s.event66roll === 2) {
          text('to bestow some useless knickknacks for the bathroom.');
        }
        text(' ');
        if (s.event66roll === 3) {
          text('to trick her into buying a new set of totally unnecessary chinaware.');
        }
        text(' ');
        if (s.event66roll === 4) {
          text('to persuade her into buying an artifact that turned out to be fake.');
        }
        text(' ');
        if (s.event66roll >= 5) {
          text('to trick her into buying fake perfume that smells more like alcohol than anything sweet.');
        }
        html('<br><strong>$150 dollars removed from Inventory!</strong> ');
      }
      text(' ');
      if (s.say66 === 2) {
        html(' You reprimand your wife, telling her that such behavior is usually punished with the cane! <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Happiness (-2)</strong> and <strong>Defiance (+5)</strong> have been modified! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.happiness -= 2;
          text(' ');
          t.domnpc.defcount += 5;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(
          " You endorse your wife's initiative to make improvements in your household, even if it didn’t go well this time. <br>" +
            '<br>',
        );
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Happiness (+2)</strong> and <strong>Affection (+2)</strong> toward you have increased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.happiness += 2;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 6) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          " has presented some radical ideas that could strongly affect your household's routines. Enacting them would raise <strong>" +
            'Efficiency (+20)</strong> and <strong>Demoralization (+20)</strong> by noticeable amounts.    ',
        );
        if (s.event66done !== 1) {
          text(' ');
          s.event66done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(
          " Your household's <strong>Efficiency (+20)</strong> and <strong>Demoralization (+20)</strong>" +
            ' have increased!  <br><br>',
        );
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>WILLPOWER (+2)</strong> and <strong>Affection (+2)</strong>" +
            ' toward you have also increased! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
          t.domnpc.willpower += 2;
          text(' ');
          s.workfester += 20;
          text(' ');
          s.hardfester += 20;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 7) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        t.domnpc.masterlove -= 2;
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        s.event3roll = either(500, 575, 1000, 2000, 1500, 1200, 800, 750, 550, 650, 1400);
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' Your wife wants to ');
        if (s.event66roll === 1) {
          text('replace all the bedsheets and matrasses in your household.');
        }
        text('  ');
        if (s.event66roll === 2) {
          text('redecorate the western part of your yard.');
        }
        text(' ');
        if (s.event66roll === 3) {
          text('replace a large part of her wardrobe.');
        }
        text(' ');
        if (s.event66roll === 4) {
          text('buy a new set of chinaware for formal occasions.');
        }
        text(' ');
        if (s.event66roll === 5) {
          text('replace the worn rugs covering the bottom floor.');
        }
        text(' This endeavor would cost a total of $');
        print(setup.formatNumber(s.event3roll));
        html(".  <br><br> Ignoring your wife's wishes will decrease her <strong>Affection (-2)!</strong>. ");
      }
      text(' ');
      if (s.say66 === 1) {
        html(" You accept your wife's proposal! <br><br>");
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>WILLPOWER (+2)</strong> and <strong>Affection (+2)</strong>" +
            ' toward you have increased! <br><br>',
        );
        el('strong', {}, () => {
          text('$');
          print(setup.formatNumber(s.event3roll));
          text(' removed from your Inventory!');
        });
        text(' ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 4;
          text(' ');
          t.domnpc.willpower += 2;
          text(' ');
          s.cash -= s.event3roll;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 8) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' A couple of hours before bedtime, your wife was  ');
        if (s.event66roll <= 2) {
          text(' invited to a candlelit supper held by Mrs. Tillinghast for the "Wives of Redhaven" association. ');
        }
        text(' ');
        if (s.event66roll === 3) {
          html('invited to the household of another wife living nearby.<br>');
        }
        text(' ');
        if (s.event66roll === 4) {
          text('unexpectedly invited to a cheese-and-wine night held by the prominent Mr. Folcrum of Redhaven,');
        }
        text(' ');
        if (s.event66roll === 5) {
          text('invited by "The Tangerine Book Club" – a women-only association in south Redhaven.');
        }
        html('<br> Ignoring this event means that you <strong>do not allow</strong> your wife to participate.  ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(' You allow your wife to follow up on her invitation. <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>WILLPOWER (+3)</strong>, <strong>Happiness (+3)</strong> and <strong>" +
            'Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
          t.domnpc.happiness += 4;
          text(' ');
          t.domnpc.willpower += 3;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 9) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        if (t.domnpc.willpower <= 9) {
          text('In an unexpected surge of dominance, your willpower-weak wife');
        } else {
          text('Your wife, using her most kind voice,');
        }
        text(' asked if you could give her a massage about an hour before bedtime. ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(' <strong>You:</strong> <em>Of course, my dear!</em><br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>Stress (-3)</strong>, <strong>Happiness (+3)</strong> and <strong>Affection (+2)</strong>" +
            " toward you have been modified! <br> You've lost two <strong>Stamina points!</strong> ",
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
          t.domnpc.happiness += 3;
          text(' ');
          t.domnpc.stress -= 3;
          text(' ');
          s.stampoints -= 2;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 10) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(100, 500, 250, 150, 200);
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        if (t.domnpc.willpower <= 9) {
          text('Despite her meek mental state, your obedient wife');
        } else {
          text('Earlier today, your wife');
        }
        text(' asked if you could give her a batch of silver coins ');
        el('strong', {}, () => {
          text('($');
          show(s.event66roll, '$event66roll');
          text(')');
        });
        text(' for some "unexpected expenditures". ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(' <strong>You:</strong> <em>Absolutely. Here you go, dear.</em><br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>WILLPOWER (+3)</strong> and <strong>Affection (+2)</strong> toward you have increased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
          t.domnpc.willpower += 3;
          text(' ');
          if (s.event66roll >= 1) {
            s.cash -= s.event66roll;
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 11) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        html(
          ' To enliven the general mood and give everyone in your household an extra token of appreciation, your wife suggested that you could throw a late-night party where everyone not bound in bondage could participate. <strong>' +
            '(-$300)</strong>. ',
        );
      }
      text(' ');
      if (s.say66 === 1) {
        text(' ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.cash -= 300;
          text(' ');
          s.event66bdone = 1;
          text(' ');
          for (t.party of values(s.npc)) {
            text(' ');
            if (
              t.party.bondage <= 0 &&
              t.party.avatarunc !== true &&
              t.party.state >= 1 &&
              t.party.dayblock !== 25 &&
              t.party.dayblock !== 26 &&
              (t.party.dayblock <= 500 || t.party.dayblock === 999)
            ) {
              text(' ');
              t.party.happiness += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        html(" You accept your wife's proposal!<br><br> Everyone's <strong>Happiness (+1)</strong> has increased! ");
      }
      text('  ');
    }
    text('  ');
  }
  text('  ');
  if (t.domnpc.status === 9 && t.domnpc.sex === 0) {
    text(' ');
    if (t.event66 === 1) {
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        s.credit -= 15;
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' Your daughter has misbehaved lately –  ');
        if (s.event66roll === 1) {
          text('by acting rude against her father in front of a prominent Redhavenite.');
        }
        text(' ');
        if (s.event66roll === 2) {
          text("by repeating a misdemeanor that she's been scolded about before.");
        }
        text(' ');
        if (s.event66roll === 3) {
          if (t.mercs >= 2) {
            text('by acting rude against one of your hired mercenaries.');
          } else {
            text('by using obscene words in a very improper situation.');
          }
        }
        text(' ');
        if (s.event66roll === 4) {
          text('by drawing doodles and graffiti on the walls of a Redhaven neighbor.');
        }
        text(' ');
        if (s.event66roll === 5) {
          text('by making obscene gestures against one of the Tillinghasts.');
        }
        html('<br><br> Your <strong>Influence (-15)</strong> has decreased!<br>');
      }
      text('  ');
      if (s.say66 === 1) {
        html(" You tell your daughter that she's a strong-willed girl – a copy of her father. <br><br>");
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>Happiness (+2)</strong>, <strong>WILLPOWER (+3)</strong> and <strong>" +
            'Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.happiness += 2;
          text(' ');
          t.domnpc.willpower += 3;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        html(' You scold your daughter, threatening her with the cane if it ever happens again. <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>WILLPOWER (-2)</strong> and <strong>Affection (-5)</strong> toward you have decreased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.willpower -= 2;
          text(' ');
          t.domnpc.masterlove -= 5;
          text(' ');
        }
        text(' ');
      }
      text('   ');
    }
    text(' ');
    if (t.event66 === 2) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.say66 === undefined) {
        text(" Just when you were about to call it for today, your daughter asked if you'd like to go grab a coffee. ");
        if (s.event66done !== 1) {
          text(' ');
          s.event66done = 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.say66 === 1) {
        text(' You spend a couple of hours hanging out with ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(". It's fun – even if you're the one who ends up paying <strong>(-$45)</strong>. <br><br>");
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Affection (+2)</strong> toward you has increased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
          s.cash -= 45;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 3) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 4);
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        html(' Earlier today, your daughter approached you about a purchase she would like to make.  <br><br>');
        el('strong', {}, () => {
          show(t.domnpc.girlname, '_domnpc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.event66roll === 1) {
            html('I really, really want that jacket, okay? <strong>(-$150)</strong> ');
          }
          text(' ');
          if (s.event66roll === 2) {
            html('And I think that book would benefit the both of us! <strong>(-$350)</strong> ');
          }
          text(' ');
          if (s.event66roll === 3) {
            html("I'd look so good in that dress. Please, dad? <strong>(-$250)</strong> ");
          }
          text(' ');
          if (s.event66roll >= 4) {
            html("It's an entire set! I'll be the happiest girl in Ikaanos! <strong>(-$150)</strong> ");
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
      if (s.say66 === 1) {
        html(" You accept your daughter's proposal. <br><br>");
        if (s.event66roll === 1) {
          if (t.domnpc.charisma <= 79) {
            html(' Her <strong>CHARISMA (+1)</strong> has increased! ');
          }
        }
        text(' ');
        if (s.event66roll === 2) {
          if (t.domnpc.aca <= 79) {
            html(' Her <strong>Academic skill (+1)</strong> has increased! ');
          }
          text(' ');
        }
        text(' ');
        if (s.event66roll === 3) {
          if (t.domnpc.charisma <= 79) {
            html(' Her <strong>CHARISMA (+1)</strong> has increased! ');
          }
        }
        html('<br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Affection (+2)</strong> toward you has increased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
          s.cash -= 45;
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.domnpc,
              'charisma',
              s.event66roll === 1,
              true,
              t.domnpc.charisma,
              1000000,
            )
          ) {
            if (t.domnpc.charisma <= 79) {
              t.domnpc.charisma += 1;
            }
            text(' ');
            s.cash -= 150;
          }
          text(' ');
          if (setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'aca', s.event66roll === 2, true, t.domnpc.aca, 1000000)) {
            if (t.domnpc.aca <= 79) {
              t.domnpc.aca += 1;
            }
            text(' ');
            s.cash -= 350;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.domnpc,
              'charisma',
              s.event66roll === 3,
              true,
              t.domnpc.charisma,
              1000000,
            )
          ) {
            if (t.domnpc.charisma <= 79) {
              t.domnpc.charisma += 1;
            }
            text(' ');
            s.cash -= 250;
          }
          text(' ');
          if (s.event66roll >= 4) {
            text(' ');
            s.cash -= 150;
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 4) {
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 4);
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(
          ' Earlier today, your daughter physically injured an elderly man who tried to molest her on the streets. ',
        );
        if (s.event66roll === 1) {
          text('You suspect it was one of the "Tillinghast uncles".');
        }
        text(' ');
        if (s.event66roll === 2) {
          if (s.guardpool >= 10) {
            text('One of your guards later told you it was a retired Skyguard officer.');
          } else {
            text('You have no idea who the perpetrator was.');
          }
          text(' ');
        }
        text(' ');
        if (s.event66roll === 3) {
          text("You believe it was some drunk heading down toward Furry's.");
        }
        text(' ');
        if (s.event66roll >= 4) {
          text('You suspect it was one of the vagrants living between Redhaven and Marston Swamps.');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        html(
          " You scold your daughter, telling her that she can't take initiatives of that nature on her own.  <br>" +
            '<br>',
        );
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>WILLPOWER (-3)</strong> and <strong>Affection (-5)</strong> toward you have decreased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove -= 5;
          text(' ');
          t.domnpc.willpower -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(
          ' You encourage your daughter, telling her that she has the right to kill any man who lay his hands on her. <br>' +
            '<br>',
        );
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>WILLPOWER (+3)</strong> and <strong>Affection (+5)</strong> toward you have increased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 5;
          text(' ');
          t.domnpc.willpower += 3;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 5) {
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 4);
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        html(
          " You've caught your daughter stealing from the household coffers in order to buy herself a nice present.  <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.domnpc.girlname, '_domnpc.girlname');
          text(':');
        });
        html(' <em>I… I just thought I was worth it, okay?</em> ');
      }
      text(' ');
      if (s.say66 === 2) {
        html(' You slap your daughter across the face, telling her that stealing will not be tolerated! <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>WILLPOWER (-1)</strong> and <strong>Affection (-5)</strong> toward you have decreased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove -= 5;
          text(' ');
          t.domnpc.willpower -= 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(' You shake your head and smile at the whole situation. <em>"Dad\'s money is your money."</em><br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>Materialistic Trait Value (+10)</strong> and <strong>Affection (+5)</strong>" +
            ' toward you have increased! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 5;
          text(' ');
          t.domnpc.traitmat += 10;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 6) {
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 4);
        text(' ');
        t.domnpc.likesadist += 1;
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        if (t.domnpc.age <= 17) {
          text(' ');
          if (s.event66roll === 1) {
            text(
              ' Your daughter has been running around during the late hours together with a bunch of friends – in places a young girl shouldn’t venture.',
            );
          }
          text(' ');
          if (s.event66roll === 2) {
            text(
              "Just a couple of hours before bedtime, you're informed that your daughter has been fraternizing with another group of kids – in very unwholesome ways.",
            );
          }
          text(' ');
          if (s.event66roll === 3) {
            text(
              "You've just been informed that your daughter has been on an unsanctioned adventure in the dangerous borderlands of Marston Swamps.",
            );
          }
          text(' ');
          if (s.event66roll === 4) {
            text(
              "You've just been informed that your daughter has spent time with another group of kids that are at least five years older than her. ",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (s.event66roll === 1) {
            text(
              "You've just been informed that your daughter visited a very unwholesome party at Furry's a couple of days ago.",
            );
          }
          text(' ');
          if (s.event66roll === 2) {
            text(
              'Just a couple of hours before bedtime, a little bird told you that your daughter has been seen together with a group of depraved youngsters, probably doing un-Moonly things.',
            );
          }
          text(' ');
          if (s.event66roll === 3) {
            text(
              "Just before bedtime, you catch your daughter carrying a book from your brother's old collection, containing un-Moonly things that could be very disturbing to read.",
            );
          }
          text(' ');
          if (s.event66roll === 4) {
            text(
              "You've just been informed that your daughter visited a party held by a depraved group of youngsters a couple of days ago. That group is known for their unwholesome gatherings. ",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        html(' You scold your daughter, telling her such acts are not appropriate. <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>Corruption (+1)</strong> and <strong>Affection (-5)</strong>" +
            ' toward you have been modified! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove -= 5;
          text(' ');
          t.domnpc.likesadist += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(
          " You endorse your daughter and tell her about the importance of finding one's own path in life. <br>" +
            '<br>',
        );
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Corruption (+3)</strong> and <strong>Affection (+5)</strong> toward you have increased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 5;
          text(' ');
          t.domnpc.likesadist += 3;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 7) {
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 4);
        text(' ');
        t.domnpc.likesadist += 1;
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        if (t.domnpc.age <= 17) {
          text(' ');
          if (s.event66roll === 1) {
            text(
              "After a thorough investigation, you're able to conclude that your daughter has been taking small sips of alcohol from your brother's old whiskey cabinet.",
            );
          }
          text(' ');
          if (s.event66roll === 2) {
            text(
              "Earlier today, you found two empty beer bottles underneath your daughter's belongings and you're able to conclude that she's then one who's devoured them.",
            );
          }
          text(' ');
          if (s.event66roll === 3) {
            text(
              'You caught your daughter together with another neighborhood kid outside in the yard earlier today, smoking a cigarette laced with a mild psychedelic compound.',
            );
          }
          text(' ');
          if (s.event66roll === 4) {
            text(
              'An hour before bedtime, you catch your daughter drinking a cup of Fórza Coffee. Such a strong beverage, having an effect that resembles a mild dose of cocaine, should only be devoured by adults. ',
            );
          }
          text(' ');
        } else {
          text(' ');
          if (s.event66roll === 1) {
            text(
              "An hour before bedtime, a little bird presents you with a complicated problem. Two cigarettes laced with a strong compound known as changa have been discovered in your daughter's pouch. ",
            );
          }
          text(' ');
          if (s.event66roll === 2) {
            text('While saying good night to your daughter ');
            show(t.domnpc.girlname, '_domnpc.girlname');
            text(
              ", you discover two bottles of a very strong whiskey inside her designated chamber. She's technically an adult but those herb-enhanced bottles would almost be able to sink a fully-grown charuck. ",
            );
          }
          text(' ');
          if (s.event66roll >= 3) {
            text(
              'You\'ve heard from neighbor that your daughter\'s been seen drinking and smoking cigarettes together with a gang of youngsters. The situation looked "trashy" according to your informant. ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        html(" You scold your daughter, telling her that you won't tolerate substance abuse. <br><br>");
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>Pure Trait Value (+1)</strong> and <strong>Affection (-5)</strong>" +
            ' toward you have been modified! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove -= 5;
          text(' ');
          t.domnpc.traitpure += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(
          ' You confront your daughter and talk jovially about your own adventures when you were in her age.  <br>' +
            '<br>',
        );
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>Pure Trait Value (-3)</strong> and <strong>Affection (+5)</strong>" +
            ' toward you have been modified! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 5;
          text(' ');
          t.domnpc.traitpure -= 3;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 8 || t.event66 === 9) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 4);
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' ');
        if (t.domnpc.age <= 14) {
          text(' ');
          if (s.event66roll === 1) {
            text(
              "Your daughter asked if she could have a sleepover tonight, at a friend's place just a couple of blocks away.",
            );
          }
          text(' ');
          if (s.event66roll === 2) {
            text(
              'Three hours before bedtime, your daughter asked if she could join some friends on a "Red Run" – a Halloween-inspired Redhaven tradition that involves lanterns, costumes and innocent mischiefs.',
            );
          }
          text(' ');
          if (s.event66roll === 3) {
            text(
              'Around midday, your daughter asked if she could join a group of older kids on a scavenger tour into Marston Swamps.',
            );
          }
          text(' ');
          if (s.event66roll === 4) {
            text(
              'Around midday, your daughter asked if she could join one of her friends on an adventure that would take them down to the catacombs of Redhaven.',
            );
          }
          text(' ');
        } else {
          text(' ');
          if (s.event66roll === 1) {
            text(
              'Around midday, your daughter asked if she could venture out with one of her best friends to see some historical sights outside Ikaanos.',
            );
          }
          text(' ');
          if (s.event66roll === 2) {
            text(
              'Around midday, your daughter asked for your permission to go on a scavenger run in north Westside – through the ruins of Lumbric and Cysler Avenue. ',
            );
          }
          text(' ');
          if (s.event66roll >= 3) {
            text(
              'Right after breakfast, your daughter asked if it was okay for her to follow a friend out on a fishing trip to the Irendorian bay.',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        text(' ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66roll = random(1, 4);
          text(' ');
          if (t.domnpc.age <= 14) {
            text(' ');
            if (s.event66roll === 1) {
              t.domnpc.health -= 10;
              text(' ');
            }
            text(' ');
            if (s.event66roll === 2) {
              s.swag += 3;
            }
            text(' ');
            if (s.event66roll === 3) {
              t.domnpc.tempstamina = 5;
            }
            text(' ');
            if (s.event66roll === 4) {
              text(' ');
              t.domnpc.toughness += 1;
              text(' ');
              t.domnpc.willpower -= 1;
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.event66roll === 1) {
              t.domnpc.health -= 13;
            }
            text(' ');
            if (s.event66roll === 2) {
              t.domnpc.survival += 2;
            }
            text(' ');
            if (s.event66roll === 3) {
              t.domnpc.aca += 2;
            }
            text(' ');
            if (
              setup.raanaTeenGrowthAttemptV1608(
                t.domnpc,
                'maxstamina',
                s.event66roll === 4,
                true,
                t.domnpc.maxstamina,
                1000000,
              )
            ) {
              t.domnpc.willpower -= 1;
              text(' ');
              t.domnpc.maxstamina += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
        }
        text(' ');
        if (t.domnpc.age <= 14) {
          html(" <strong>You:</strong> <em>Of course, dear. Just be careful. You're still a kid.</em><br><br>");
          if (s.event66roll === 1) {
            html(
              'Unfortunately, something <div class="red">bad</div>' +
                ' happened that left your daughter injured! Her <strong>Health (-5)</strong> has decreased. ',
            );
          }
          text(' ');
          if (s.event66roll === 2) {
            html(
              'Your young daughter returns – with a present! <strong>' +
                '3 units of Merchandise added to Inventory!</strong>',
            );
          }
          text(' ');
          if (s.event66roll === 3) {
            html(
              "It turns out to have been a fun adventure – although very tiresome. Your daughter's <strong>" +
                'Stamina points (-15)</strong> are almost depleted. ',
            );
          }
          text(' ');
          if (s.event66roll === 4) {
            html(
              '<div class="red">Unfortunately</div>, a bad experience leaves your daughter shocked <strong>' +
                '(WILLPOWER -1),</strong> but also hardened <strong>(STAMINA +1).</strong>',
            );
          }
          text(' ');
        } else {
          html(' <strong>You:</strong> <em>Sure, just be careful!</em><br><br>');
          if (s.event66roll === 1) {
            html(
              '<div class="red">Unfortunately</div>' +
                ' you later find out that your daughter was involved in an accident during her trip! ',
            );
            show(t.domnpc.girlnames, '_domnpc.girlnames');
            html(' <strong>Health (-10)</strong> has decreased.');
          }
          text(' ');
          if (s.event66roll === 2) {
            text(
              "It later turns out that your daughter's trip was a fantastic experience that'll live with her for the rest of her life. ",
            );
            show(t.domnpc.girlname, '_domnpc.girlname');
            html("'s <strong>Survival (+2)</strong> has increased!");
          }
          text(' ');
          if (s.event66roll === 3) {
            text(
              "Your daughter's historical and geographical insights vastly improve thanks to her adventurous journey. ",
            );
            show(t.domnpc.girlnames, '_domnpc.girlnames');
            html(' <strong>Academic skill (+2)</strong> has increased!');
          }
          text(' ');
          if (s.event66roll === 4) {
            html(
              '<div class="red">Unfortunately</div>' +
                ", your daughter's trip turns out to have been a very strenuous experience, both mentally <strong>" +
                '(WILLPOWER -1)</strong> and physically <strong>(Stamina +1)</strong>.',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 10) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = 5;
        text(' ');
        if (t.domnpc.traitpure >= 80) {
          s.event66roll = 1;
        }
        text(' ');
        if (t.domnpc.traitpure <= 24) {
          s.event66roll = 2;
        }
        text(' ');
        if (t.domnpc.traitdom >= 64) {
          s.event66roll = 3;
        }
        text(' ');
        if (t.domnpc.traitextro >= 64) {
          s.event66roll = 4;
        }
        text(' ');
        if (s.event66roll === 1) {
          s.purefester += 3;
        }
        text(' ');
        if (s.event66roll === 2) {
          s.badfester += 3;
        }
        text(' ');
        if (s.event66roll === 3) {
          s.hardfester += 3;
        }
        text(' ');
        if (s.event66roll >= 4) {
          s.goodfester += 3;
        }
        text(' ');
      }
      html(" Your daughter's character has noticeably influenced your household today. <br><br>");
      if (s.event66roll === 1) {
        html('Household <strong>Purity (+3)</strong> has increased!');
      }
      text(' ');
      if (s.event66roll === 2) {
        html('Household <strong>Depravity (+3)</strong> has increased!');
      }
      text(' ');
      if (s.event66roll === 3) {
        html('Household <strong>Demoralization (+3)</strong> has increased!');
      }
      text(' ');
      if (s.event66roll >= 4) {
        html('Household <strong>Contentment (+3)</strong> has increased!');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 11) {
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 6);
        text(' ');
        if (setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'aca', s.event66roll === 1, true, t.domnpc.aca, 1000000)) {
          t.domnpc.aca += 1;
        }
        text(' ');
        if (setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'tech', s.event66roll === 2, true, t.domnpc.tech, 1000000)) {
          t.domnpc.tech += 1;
        }
        text(' ');
        if (setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'med', s.event66roll === 3, true, t.domnpc.med, 1000000)) {
          t.domnpc.med += 1;
        }
        text(' ');
        if (s.event66roll >= 4) {
          t.domnpc.happiness += 4;
        }
        text(' ');
      }
      text(' ');
      if (s.event66roll === 1) {
        html(
          ' Your daughter has dived deep into bookly arts today, which has increased her <strong>' +
            'Academic skill (+1)!</strong>',
        );
      }
      text(' ');
      if (s.event66roll === 2) {
        html(
          " Your daughter has thoroughly studied your household's electrical system today, which has increased her <strong>" +
            'Science skill (+1)</strong>.',
        );
      }
      text(' ');
      if (s.event66roll === 3) {
        if (s.npc.av13.state >= 1 && s.npc.av13.bondage <= 0 && s.npc.av13.avatarunc !== true) {
          text(
            "Your daughter received a very interesting medicine book from Caitlin today, which she's studied thoroughly up until bedtime.",
          );
        } else {
          text("Your daughter has thoroughly studied a medicine book today, found in your brother's old bookshelves. ");
        }
        html(' Her <strong>Medicine (+1)</strong> skill has increased!');
      }
      text(' ');
      if (s.event66roll >= 4) {
        html(
          "Your daughter spends the last hours before bedtime reading some (wholesome) comic books from your brother's old collection. They're hilarious, increasing her <strong>" +
            'Happiness (+4)</strong> by a noticeable amount.',
        );
      }
      text('  ');
    }
    text('  ');
  }
  text('  ');
  if (t.domnpc.status === 9 && t.domnpc.sex === 1) {
    text(' ');
    if (t.event66 === 1) {
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.event66roll = random(1, 5);
        text(' ');
        if (s.event66roll === 1) {
          s.cash -= 300;
        }
        text(' ');
        if (s.event66roll === 2) {
          s.credit -= 50;
        }
        text(' ');
        if (s.event66roll === 3) {
          s.cash -= 250;
        }
        text(' ');
        if (s.event66roll === 4) {
          s.credit -= 25;
        }
        text(' ');
        if (s.event66roll === 5) {
          s.credit -= 25;
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' Your son was involved in a mishap today. ');
        if (s.event66roll === 1) {
          text('He broke one of the hinges to the main gate, which ended up costing you $300 to repair.');
        }
        text(' ');
        if (s.event66roll === 2) {
          html(
            'He managed to insult a passing nobleman by throwing an obscene gesture one of his friends had taught him. <br>' +
              '<br>Your <strong>Influence (-50)</strong> has decreased!',
          );
        }
        text(' ');
        if (s.event66roll === 3) {
          html(
            'While visiting the bathroom, he managed to drop something heavy on the toilet seat, which had to be replaced <strong>' +
              '(-$250)</strong>!',
          );
        }
        text(' ');
        if (s.event66roll === 4) {
          html(
            'While walking past the Tillinghast house, he entered an argument with one of the fat grandkids occupying the basement. <br>' +
              '<br> Your <strong>Influence (-25)</strong> has decreased!',
          );
        }
        text(' ');
        if (s.event66roll === 5) {
          html(
            "He somehow got into an argument with an upper-class Redhavenite's son, which has negatively affected your <strong>" +
              'Influence (-25)</strong>!',
          );
        }
        text(' ');
      }
      text('  ');
      if (s.say66 === 1) {
        html(' You laugh together with your son over the incident. Boys will be boys! <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(
          "'s <strong>Happiness (+2)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>" +
            'Affection (+6)</strong> toward you have increased! ',
        );
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.happiness += 2;
          text(' ');
          t.domnpc.willpower += 1;
          text(' ');
          t.domnpc.masterlove += 6;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 2) {
        text(
          ' You scold your son, telling him that his behavior is not accepted if he wants to continue carry the name of ',
        );
        show(s.pcLastName, '$pcLastName');
        html('! <br><br>');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Respect (+2)</strong> and <strong>Affection (-5)</strong> toward you have been modified! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.respect += 2;
          text(' ');
          t.domnpc.masterlove -= 5;
          text(' ');
        }
        text(' ');
      }
      text('   ');
    }
    text(' ');
    if (t.event66 === 2) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.say66 === undefined) {
        text(" Just when you were about to call it for today, your son asked if you'd like to go grab a coffee. ");
        if (s.event66done !== 1) {
          text(' ');
          s.event66done = 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.say66 === 1) {
        text(' You spend a couple of hours hanging out with ');
        show(t.domnpc.girlname, '_domnpc.girlname');
        html(". It's fun – even if you're the one who ends up paying <strong>(-$45)</strong>. <br><br>");
        show(t.domnpc.girlname, '_domnpc.girlname');
        html("'s <strong>Affection (+2)</strong> toward you has increased! ");
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
          s.cash -= 45;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 3) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.say66 === undefined) {
        html(
          " Just when you were about to call it for today, your son asked if you'd like to participate in a game of chess. Doing so will cost you <strong>" +
            "5 Stamina Points</strong> due to a poor night's sleep. ",
        );
        if (s.event66done !== 1) {
          text(' ');
          s.event66roll = random(1, 6);
          text(' ');
          s.event66done = 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.say66 === 1) {
        text(" You pull out your brother's old pre-severance chess board and start a long game session together with ");
        show(t.domnpc.girlname, '_domnpc.girlname');
        html('. <br><br>');
        if (s.event66roll === 1) {
          html(" Your son's <strong>INTELLIGENCE (+1)</strong> has increased! ");
        }
        text(' ');
        if (s.event66roll === 6) {
          html('Your <strong>INTELLIGENCE (+1)</strong> has increased! ');
        }
        text(' ');
        if (s.event66roll >= 2 && s.event66roll <= 5) {
          html(" Your son's <strong>Affection (+2)</strong> toward you has increased! ");
        }
        text(' ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          if (s.event66roll >= 2 && s.event66roll <= 5) {
            t.domnpc.masterlove += 2;
          }
          text(' ');
          s.stampoints -= 5;
          text(' ');
          if (setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'int', s.event66roll === 1, true, t.domnpc.int, 1000000)) {
            t.domnpc.int += 1;
          }
          text(' ');
          if (s.event66roll === 6) {
            s.masterint += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 4) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.say66 === undefined) {
        text(
          ' A couple of hours before bedtime, your son asked if he could accompany some older friends on a scavenger run, hopefully returning with valuable goods for his household.  ',
        );
        if (s.event66done !== 1) {
          text(' ');
          s.event66roll = random(1, 6);
          text(' ');
          s.event66done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(' You accept and send your son away. <br><br>');
        if (s.event66roll === 1) {
          html('<div class="green">Successful scavenger roll!</div><strong>(+5 Merchandise)</strong> ');
        }
        text(' ');
        if (s.event66roll === 2) {
          html('<div class="green">Successful scavenger roll!</div><strong>(+1 Durasteel)</strong> ');
        }
        text(' ');
        if (s.event66roll === 3) {
          html(" Your son's <strong>Survival (+1)</strong> has increased!");
        }
        text(' ');
        if (s.event66roll >= 4) {
          html(
            '<div class="red">' +
              'Unfortunately, your son ended up in a fight with other scavengers (-10 Health Points)!</div>',
          );
        }
        text(' ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
          if (s.event66roll === 1) {
            s.swag += 5;
          }
          text(' ');
          if (s.event66roll === 2) {
            s.durasteel += 1;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.domnpc,
              'survival',
              s.event66roll === 3,
              true,
              t.domnpc.survival,
              1000000,
            )
          ) {
            t.domnpc.survival += 1;
          }
          text(' ');
          if (s.event66roll >= 4) {
            t.domnpc.health -= 10;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 5) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.say66 === undefined) {
        text(
          ' A couple of hours before bedtime, your son asked if he could head down alone to Red River and try to catch some fish. ',
        );
        if (s.event66done !== 1) {
          text(' ');
          s.event66roll = random(1, 6);
          text(' ');
          s.event66done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        html(' You accept and send your son away. <br><br>');
        if (s.event66roll === 1) {
          html('<div class="green">Successful scavenger roll!</div><strong>(+5 Food rations)</strong> ');
        }
        text(' ');
        if (s.event66roll === 2) {
          html('<div class="green">Successful scavenger roll!</div><strong>(+10 Food rations)</strong> ');
        }
        text(' ');
        if (s.event66roll === 3) {
          text(' ');
          show(t.domnpc.girlname, '_domnpc.girlname');
          html("'s <strong>Survival (+1)</strong> has increased!");
        }
        text(' ');
        if (s.event66roll >= 4) {
          html(
            '<div class="red">' +
              'Unfortunately, your son ended up in a fight with a group of other fishermen (-10 Health)!</div>',
          );
        }
        text(' ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.event66bdone = 1;
          text(' ');
          t.domnpc.masterlove += 2;
          text(' ');
          if (s.event66roll === 1) {
            s.foodstuff += 5;
          }
          text(' ');
          if (s.event66roll === 2) {
            s.foodstuff += 10;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.domnpc,
              'survival',
              s.event66roll === 3,
              true,
              t.domnpc.survival,
              1000000,
            )
          ) {
            t.domnpc.survival += 1;
          }
          text(' ');
          if (s.event66roll >= 4) {
            t.domnpc.health -= 10;
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 6) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.say66 === undefined) {
        text(' A couple of hours before bedtime, your son challenged you to a wrestling match. ');
        if (s.event66done !== 1) {
          text(' ');
          s.event66roll = random(1, 6);
          text(' ');
          s.event66done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        text(' ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.melee;
          text(' ');
          s.chance -= s.skillroll;
          text(' ');
          if (t.domnpc.age <= 11) {
            s.chance += 25;
          }
          text(' ');
          if (t.domnpc.age <= 16) {
            s.chance += 25;
          }
          text(' ');
          if (t.domnpc.melee <= 19) {
            s.chance += 25;
          }
          text(' ');
          if (t.domnpc.melee >= 35) {
            s.chance -= 15;
          }
          text(' ');
          if (t.domnpc.melee >= 45) {
            s.chance -= 10;
          }
          text(' ');
          if (t.domnpc.melee >= 60) {
            s.chance -= 15;
          }
          text(' ');
          if (t.domnpc.str >= 40) {
            s.chance -= 15;
          }
          text(' ');
          if (t.domnpc.str >= 60) {
            s.chance -= 15;
          }
          text(' ');
          s.event66bdone = 1;
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.domnpc,
              'melee',
              s.chance >= 1 && t.domnpc.melee <= 49,
              true,
              t.domnpc.melee,
              50,
            )
          ) {
            s.event66roll = 1;
            t.domnpc.melee += 1;
          }
          text(' ');
          if (s.chance >= 1 && t.domnpc.melee >= 50) {
            s.event66roll = 2;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'willpower', s.chance <= 0, true, t.domnpc.willpower, 1000000)
          ) {
            s.event66roll = 3;
            t.domnpc.willpower += 1;
          }
          text(' ');
        }
        text(' ');
        t.meleeskill = true;
        html(' You accept! <br><br>');
        if (s.chance >= 1) {
          include('Success');
        } else {
          include('Fail');
        }
        html('<br>');
        if (s.event66roll === 1) {
          text('Your son is no match for his father. ');
          show(t.domnpc.girlnames, '_domnpc.girlnames');
          html(' <strong>Melee skill (+1)</strong> has increased, however!');
        }
        text(' ');
        if (s.event66roll === 2) {
          text("It's a tough fight but you emerge victorious after ten minutes!");
        }
        text(' ');
        if (s.event66roll === 3) {
          text('Your son turns out to be more physically apt than his father. ');
          show(t.domnpc.girlnames, '_domnpc.girlnames');
          html(' <strong>WILLPOWER (+1)</strong> has increased!');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 7) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.say66 === undefined) {
        html(
          " A couple of hours before bedtime, your son asked if you wanted to go shoot some rounds down at Walton's. Accepting would deduct <strong>" +
            '$50</strong> in ammunition costs. ',
        );
        if (s.event66done !== 1) {
          text(' ');
          s.event66roll = random(1, 6);
          text(' ');
          s.event66done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        text(' ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.skillroll2 = random(1, 100);
          text(' ');
          s.skillroll -= s.ranged;
          text(' ');
          s.skillroll2 -= t.domnpc.ranged;
          text(' ');
          s.event66bdone = 1;
          text(' ');
          s.cash -= 50;
          text(' ');
          if (s.effect === true) {
            text(' ');
            audio('firerange', 'volume', 1.5, 'play');
            text(' ');
          }
          text(' ');
          if (s.skillroll >= 1) {
            s.ranged += 1;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'ranged', s.skillroll2 >= 1, true, t.domnpc.ranged, 1000000)
          ) {
            t.domnpc.ranged += 1;
          }
          text(' ');
        }
        html(" You accept your son's proposal! <br><br>");
        if (s.skillroll >= 1) {
          html('<div class="green">Success!</div> Your <strong>Ranged skill (+1)</strong> has increased! ');
        } else {
          html('<div class="red">Unfortunately</div>, you fail to increase your skill this time. ');
        }
        html('<br>');
        if (s.skillroll2 >= 1) {
          html('<div class="green">Success!</div>');
          show(t.domnpc.girlnames, '_domnpc.girlnames');
          html(' <strong>Ranged skill (+1)</strong> has increased! ');
        } else {
          html('<div class="red">Unfortunately</div>, ');
          show(t.domnpc.girlname, '_domnpc.girlname');
          text(' fail to increase his skill this time. ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 8) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.say66 === undefined) {
        text(
          ' A couple of hours before bedtime, your son asked if you wanted to follow him on a fishing trip to Red River. ',
        );
        if (s.event66done !== 1) {
          text(' ');
          s.event66roll = random(1, 12);
          text(' ');
          s.event66done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        text(' ');
        if (s.event66bdone !== 1) {
          text(' ');
          s.skillroll = random(5, 130);
          text(' ');
          t.domnpc.masterlove += 1;
          text(' ');
          s.chance = s.survival;
          text(' ');
          s.chance += t.domnpc.survival;
          text(' ');
          s.chance -= s.skillroll;
          text(' ');
          if (s.chance >= 1) {
            s.foodstuff += s.event66roll;
          }
          text(' ');
          s.event66bdone = 1;
          text(' ');
        }
        html(" You accept your son's proposal. <br><br>");
        if (s.chance >= 1) {
          html('<div class="green">Success!</div> You and ');
          show(t.domnpc.girlname, '_domnpc.girlname');
          text(' manage to catch ');
          show(s.event66roll, '$event66roll');
          text(' food rations! ');
        } else {
          html('<div class="red">Unfortunately</div>, you fail to catch anything today.');
        }
        html("<br> Your son's <strong>Affection (+1)</strong> toward you has increased! ");
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 9) {
      text(' ');
      t.buyask = true;
      text(' ');
      t.nosay66 = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66roll = random(1, 6);
        text(' ');
        s.event66done = 1;
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        text(' Your son came to you around midday today, asking if you could ');
        if (s.event66roll === 1) {
          html('buy him a fancy new gun holster <strong>(-$150)</strong>.');
          t.cash = 150;
          text(' ');
        }
        text(' ');
        if (s.event66roll === 2) {
          html('purchase a new set of adventure clothes for him <strong>(-$150)</strong>. ');
          t.cash = 150;
          text(' ');
        }
        text(' ');
        if (s.event66roll === 3) {
          html(
            'sponsor a small party he wants to throw for a group of neighborhood friends <strong>(-$200)</strong>' +
              '. ',
          );
          t.cash = 200;
          text(' ');
        }
        text(' ');
        if (s.event66roll === 4) {
          html('buy him new collection of magazines <strong>(-$250)</strong>. ');
          t.cash = 250;
          text(' ');
        }
        text(' ');
        if (s.event66roll === 5) {
          html('buy him a handheld computer <strong>(-$5,000)</strong>. ');
          t.cash = 5000;
          text(' ');
        }
        text(' ');
        if (s.event66roll === 6) {
          html('give him a new set of boots <strong>(-$150)</strong>. ');
          t.cash = 150;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        text(' ');
        if (s.event66bdone !== 1) {
          text(' ');
          t.domnpc.masterlove += 5;
          text(' ');
          if (setup.raanaTeenGrowthAttemptV1608(t.domnpc, 'tech', s.event66roll === 5, true, t.domnpc.tech, 1000000)) {
            t.domnpc.tech += 1;
          }
          text(' ');
          s.event66bdone = 1;
          text(' ');
        }
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          if (s.event66roll !== 3) {
            text("Of course, it's yours, son!");
          } else {
            text('Alright, but don’t make it too wild, okay?');
            if (t.domnpc.age <= 13) {
              text("You're only ");
              show(t.domnpc.age, '_domnpc.age');
              text(" years old for Moon's sake!");
            }
          }
        });
        html('<br><br>');
        show(t.domnpc.girlnames, '_domnpc.girlnames');
        html(' <strong>Affection (+5)</strong> toward you has increased! ');
        if (s.event66roll === 5) {
          html('<br><br>His <strong>Science (+1)</strong> has also increased! ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event66 === 10 || t.event66 === 11) {
      text(' ');
      t.acceptsay = true;
      text(' ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66roll = random(1, 6);
        text(' ');
        s.event66done = 1;
        text(' ');
      }
      text(' ');
      if (s.say66 === undefined) {
        html(
          ' Earlier today, your son asked if you wanted to go see a fight at the Crystal Hills Arena <strong>' +
            '(-$100)</strong>. ',
        );
        if (s.credit <= 1499) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.domnpc.girlname, '_domnpc.girlname');
            text(':');
          });
          html(
            ' <em>' +
              "I know a way over to Emerald Island, dad. A fisherman who's my friend. They won't let us scabbies over the bridge.</em>",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.say66 === 1) {
        text(' ');
        if (s.event66bdone !== 1) {
          text(' ');
          t.domnpc.masterlove += 5;
          text(' ');
          if (t.domnpc.traitaggro <= 99) {
            t.domnpc.traitaggro += 1;
          }
          text(' ');
          s.event66roll = random(1, 5);
          text(' ');
          s.cash -= 100;
          text(' ');
          s.event66bdone = 1;
          text(' ');
        }
        text(' ');
        include('RanGirl');
        text(" You accept your son's proposal ");
        if (s.event66roll === 1) {
          text('and end up seeing a spectacular match between Hermoine Fallard and Honey Cumbwater.');
        }
        text(' ');
        if (s.event66roll === 2) {
          text('and witness an interesting bout between Raven and ');
          show(t.name, '_name');
          text(' ');
          show(t.lastname, '_lastname');
          text('.');
        }
        text(' ');
        if (s.event66roll === 3) {
          text('and enjoy a bout between the notorious Bree Humble and ');
          show(t.name, '_name');
          text(' ');
          show(t.lastname, '_lastname');
          text('.');
        }
        text(' ');
        if (s.event66roll === 4) {
          text('and enjoy a bloody match between two well-known male gladiators.');
        }
        text(' ');
        if (s.event66roll === 5) {
          text(
            "and are lucky enough to witness the final fight in a long series that'll crown the next arena champion.",
          );
        }
        html('<br><br>');
        show(t.domnpc.girlnames, '_domnpc.girlnames');
        html(
          ' <strong>Bloodthirsty Trait (+1)</strong> and <strong>Affection (+5)</strong>' +
            ' toward you have increased! ',
        );
      }
      text('  ');
    }
    text('  ');
  }
  text('  ');
  if (t.event66 === 9999) {
    text(' ');
    if (s.say66 === undefined) {
      html(' XXX <br><br> Your <strong>Influence (+1)</strong> has increased! ');
      if (s.event66done !== 1) {
        text(' ');
        s.event66done = 1;
        text(' ');
        s.credit += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.say66 === 1) {
      text(' XXX ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html('<br><br>');
      show(t.domnpc.girlname, '_domnpc.girlname');
      html(
        "'s <strong>Happiness (+2)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>" +
          'Affection (+2)</strong> toward you have increased! ',
      );
      if (s.event66bdone !== 1) {
        text(' ');
        s.event66bdone = 1;
        text(' ');
        t.domnpc.happiness += 2;
        text(' ');
        t.domnpc.willpower += 1;
        text(' ');
        t.domnpc.masterlove += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.say66 === 2) {
      html(' XXXX <br><br>');
      show(t.domnpc.girlname, '_domnpc.girlname');
      html("'s <strong>WILLPOWER (-1)</strong> and <strong>Affection (-5)</strong> toward you have decreased! ");
      if (s.event66bdone !== 1) {
        text(' ');
        s.event66bdone = 1;
        text(' ');
        t.domnpc.willpower -= 1;
        text(' ');
        t.domnpc.masterlove -= 5;
        text(' ');
      }
      text(' ');
    }
    text('   ');
  }
}
