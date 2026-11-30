// Migrated from Twine passage "M3ScavingTexts" (tags: nobr).
import {
  action,
  audio,
  either,
  el,
  hovertip,
  html,
  include,
  link,
  linkReplace,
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
import { addhours, addmins, date } from '../../widgets';

export const meta = { name: 'M3ScavingTexts', tags: ['nobr'] };

export default function p_M3ScavingTexts() {
  if (s.m3scaving === 1) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " Just as you're about to head out, one of your soldiers notifies you that an official senate envoy has arrived at the gates. <br>" +
          '<br>' +
          " As you make your way to greet the courier, you notice that he's accompanied by two heavily-armored space marines carrying high-tech rifles. <br>" +
          '<br><strong>Envoy:</strong> ',
      );
      el('em', {}, () => {
        text('Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('?');
      });
      html(
        "<br><br><strong>You:</strong> <em>Yes, that's me.</em><br><br><strong>Envoy:</strong> <em>" +
          "I've come to inform you that our esteemed High Chancellor Mordecai Adler wants to see you up at USS Seneca. Your appointment is scheduled for tomorrow. There will be a shuttle waiting for you at The Palace Hangar around 9 o' clock. Don't be late.  <br>" +
          "<br> Here's a signed summoning letter. Show it to the pilot and he'll know who you are.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Oh. Alright. You know what The Chancellor wants?</em><br><br><strong>' +
          'Envoy:</strong> <em>' +
          "No, I'm just a messenger. The personal doings of The High Chancellor is way above my rank. … Again, don't be late. Alright. That's all. Have a nice day.</em>" +
          '<br><br>',
      );
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 2) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " As you make your way through the brightly-lit corridors of USS Seneca's third deck, a young woman suddenly steps out from an alcove and greets you with a professional smile. <br>" +
          '<br>' +
          ' Her presence is almost glowing – much thanks to her unusually well-kept skin and a powerfully colored dress. <br>' +
          '<br><strong>Woman:</strong> ',
      );
      el('em', {}, () => {
        text('Ah. Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. ');
        if (s.quest_smrlate === true) {
          text('We expected you here yesterday. You never showed up for the shuttle?');
        } else {
          text("You're expected.");
        }
      });
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        if (s.quest_smrlate === true) {
          text(
            "I'm really sorry about that, Miss…? I had an emergency. I hope The Chancellor isn’t too upset about my absence. He wanted to see me? You know why?",
          );
        } else {
          text(
            "Yes, I came as fast as I could... Miss…? I've been informed that The Chancellor wants to see me? You know why?",
          );
        }
      });
      html('<br><br><strong>Woman:</strong> ');
      el('em', {}, () => {
        text("Oh, I'm Miss Eleonora Wayland, one of The Chancellor's personal scribes. ");
        if (s.quest_smrlate === true) {
          text(
            "Well, he is a busy man too, so keeping appointments is vital for his schedule. He's ready for you soon, though, despite your emergency.",
          );
        } else {
        }
        text(
          " The Chancellor will inform you about why in a minute or two. Wait here with me and I'll escort you in when it's time.",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          'A scribe you say? Must be an interesting job. You live and work up here on the USS Seneca?</em><br>' +
          '<br><strong>Miss Wayland:</strong> <em>' +
          "(Smile) Yes, it's a very interesting occupation. I've been working with the Chancellor for the past 35 years. I know every bit of Ikaanos and even what lies beyond our great republic.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      html(
        ' <strong>You:</strong> <em>35 years? You don’t look a day older than 25, Miss Wayland.</em><br><br>' +
          ' Miss Wayland smiles and walks up to one of the windows, where she gazes out, eyes fixed on a distant star. <br>' +
          '<br><strong>Miss Wayland:</strong> <em>' +
          "USS Seneca offers many ways to keep the human body young and productive. We all stem from a civilization that could do marvels beyond our wildest imagination. Some of those marvels are still available if you prove yourself valuable in the fight against the forces that want to upend our society. I'm honored to be a part of that fight.  </em>" +
          '<br><br>' +
          ' Miss Wayland turns silent and continues to gaze out across the stars. The moment is suddenly interrupted by an electronic beep from a nearby door. <br>' +
          '<br>',
      );
      el('em', {}, () => {
        html(
          " Oh, I think the Chancellor is ready for you. Wait another minute and I'll tell the guards to open the blast doors.  <br>" +
            '<br> A pleasure talking to you, Mr. ',
        );
        show(s.pcLastName, '$pcLastName');
        text('.  ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      html(
        " You have to wait another ten minutes before you're given permission to enter the bridge of USS Seneca. <br>" +
          '<br><strong>Miss Wayland:</strong> ',
      );
      el('em', {}, () => {
        if (s.quest_smrlate === true) {
          text(
            "The High Chancellor's ready now. Sorry to have kept you waiting. Even if the Chancellor himself had to wait 24 hours for you, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text(' (wry smile).');
        } else {
          text('Sorry to keep you waiting. The Chancellor is a busy man.');
        }
        text(' Follow me. Don’t touch anything.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      s.gateopen = true;
      html(
        ' The bridge of USS Seneca, spoken of in legends as <em>the crown</em>' +
          " of Raana's human civilization, is everything and more you've ever fantasized about. The low humming of high-tech machinery, the near-magic glow of the holographic planetary matrix and the view of Raana outside the windows create an atmosphere that not even your wildest dreams could match. <br>" +
          '<br>' +
          ' You spot two heavily armed guards wearing HULC armors and at least three men sitting at computers performing tasks that require refined skills passed on from the era of The Great Builders. <br>' +
          '<br> Your <strong>Science skill (+2)</strong> and <strong>WILLPOWER (+2)</strong> have increased! ',
      );
      s.masterwill += 2;
      s.tech += 2;
      html(
        '<br><br> Unfortunately, The Chancellor is nowhere to be found. <br><br><strong>' +
          'Miss Wayland:</strong> <em>' +
          'Give it another five minutes and the Chancellor should be right with you.</em> ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      s.disp_mord = 5;
      text(' ');
      if (s.quest_smrlate === true) {
        s.disp_mord = 3;
      }
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' You spend another five minutes taking in the scenery in front of you, while the two HULC-wearing guards monitor your every move. <br>' +
          '<br>' +
          " Suddenly, a cloak-clad man that looks to be in his late 40s emerges from a nearby door. The face is very familiar, appearing on posters and books down in Ikaanos. It's the High Chancellor Mordecai Adler. <br>" +
          '<br>' +
          " The man approaches you with a confident gaze, walking across the durasteel floor with naked feet, sporting a loose-fitting cloak of the same type worn by men who've just gotten out of bed.  <br>" +
          '<br><strong>Mordecai Adler:</strong> ',
      );
      el('em', {}, () => {
        if (s.quest_smrlate === true) {
          text('Well, well, well. Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            " himself. I was expecting you yesterday. I'm pleased you finally found time in your busy schedule to meet with me (smile).",
          );
        } else {
          text("Finally I'm able to meet you in person, Mr. ");
          show(s.pcLastName, '$pcLastName');
          text('. ');
        }
        text(" I hope the ride up wasn't too uncomfortable?");
      });
      text('    ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('It was most pleasant, My Lord. ');
        if (s.quest_smrlate === true) {
          text(
            "I'm really sorry I didn’t make it in time. The shuttle had just left when I tried to board it the other day.",
          );
        } else {
          text('I even had a few words with one of the pilots. They knew I was a special kind of cargo (chuckle).');
        }
      });
      html(
        '<br><br><strong>Mordecai Adler:</strong> <em>' +
          "I'm glad you made it. And that they took care of The Chancellor's personal guest … Come here.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 7) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          '(Laughs) I did fear for my life a couple of times but it got me here, eventually. I should be grateful for that.',
        );
        if (s.quest_smrlate === true) {
          text(' One of the reasons I didn’t make it in time. Those pilots really keep to their schedules.');
        } else {
          text(' At least you got some top-ace pilots in your payroll.');
        }
      });
      html('<br><br><strong>Mordecai Adler:</strong> ');
      el('em', {}, () => {
        text('(Loud laughter) Oh, I know, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          '. One of the reasons I seldom visit the surface anymore myself. That, and being way too busy for spending over three hours each day in a dilapidated shuttle. … Come here.',
        );
      });
      text(' ');
      s.disp_mord += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6 || s.adpos === 7) {
      html(
        '<br><br>' +
          " The Chancellor motions for you to follow him up to the planetary matrix, where he gestures toward the holographic image that's supposedly a display over Raana – the same planet seen from the windows behind him. <br>" +
          '<br><strong>Mordecai Adler:</strong> <em>' +
          'Look how beautiful she is. So untouched. Brimming with forces and beauty unmatched by any other planet our ancestors discovered before The Great Severance.</em>' +
          '<br><br>' +
          " You're almost forced to hold back a gasp as Mordecai spins the hologram around with a slight hand gesture. <br>" +
          '<br><strong>Mordecai Adler:</strong> <em>' +
          "It's unbelievable some people want to destroy what we've built here, not knowing how vulnerable we are to the invisible energies of Raana. I wanted to thank you in person for your accomplishments with our latest enemy, The Swallow. You did great work with her, staying true to the refined techniques of the esteemed Kymanto Syndicate. Techniques developed over centuries.</em>" +
          '<br><br>' +
          ' The Chancellor turns silent and spins the hologram again, landing on the faraway continent of Gandaria.  ',
      );
      s.adpos2 = 0;
      text(' ');
      s.adpos4 = 0;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            'Where is Aria now? (Smile) Crawling underneath your table? Warming your bed at night?</em><br><br>' +
            '<strong>Mordecai Adler:</strong> <em>' +
            "(Laughs) Oh, no, I don’t indulge personally with The Swallow. She's part of my collection – but the collection keeps itself busy, if you know what I mean. I've moved beyond the carnal and animalistic powers we humans have been so attached since the dawn of our race. There are greater mysteries occupying my mind. <br>" +
            '<br>' +
            " Aria is doing well, servicing my other girls, driving them to brief moments of bodily pleasure with her mouth, which she's become so great at using. Doing that is her sole purpose. … I enjoy watching her, sometimes I can observe the girl for hours but I'd never indulge myself physically with the body of my sworn enemy. <br>" +
            '<br>' +
            " I'll give you access to my harem if you want to meet her again. You've earned yourself that. </em>" +
            '<br><br>',
        );
        s.missiontake = true;
        html('<center> <strong>NEW POI UNLOCKED!<br> (Harem of Mordecai Adler) </strong> </center>');
        s.quest_smr = 10;
        s.adpos2 = 2;
      }
      text(' ');
      if (s.adpos3 === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            "I hope you don’t mind me asking… Why are you barefoot? I've never seen you dressed in anything else than a loose robe.</em>" +
            '<br><br><strong>Mordecai Adler:</strong> ',
        );
        el('em', {}, () => {
          text('(Loud laughter) I love your frankness, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". For me, the reason is obvious. A person becomes disconnected with his surroundings if wearing shoes. I like to ground myself. I want to CONNECT with the earth, or the cold durasteel of USS Seneca. It makes me one with whatever body I'm currently in. A pair of shoes dress the world in a hard veil of leather, obscuring that sacred connection.",
          );
        });
        text(' ');
        s.adpos3 = 2;
        text(' ');
        s.disp_mord += 1;
        text(' ');
      }
      text(' ');
      if (s.adpos4 === 1) {
        text(' ');
        if (s.action11 === true) {
          html(
            ' <strong>You:</strong> <em>' +
              "I'd like to extend my deepest gratitude for having been given the task of molding Aria into who she is today. If you need any other help, I'm here, ready to serve you, Chancellor (respectful nod).</em>" +
              '<br><br><strong>Mordecai Adler:</strong> ',
          );
          el('em', {}, () => {
            text("You've already earned my respect and I might have more use for you, Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('. While I\'m not short on servants, a "man of the people" might come in handy sometimes.');
          });
          text(' ');
        } else {
          html(
            ' <strong>You:</strong> <em>' +
              "Let me know if you need any additional help, Chancellor. I'd also like to mention I have additional qualities than just training slaves. Anything, really, just send and envoy and I'll respond. I might be a simple planet-dweller but I know my way around Ikaanos and I do have more connections than what you might think.</em>" +
              '<br><br><strong>Mordecai Adler:</strong> ',
          );
          el('em', {}, () => {
            text('Ah. ');
            if (s.adpos3 === 2) {
              text('More of that frankness. I love it.');
            } else {
            }
            text(
              " (Grabs your shoulder) You do realize I already have a pretty good stable of servants standing ready to do anything I command them, even if they'd get killed doing it?",
            );
          });
          html('<br><br><strong>You:</strong> ');
          el('em', {}, () => {
            if (s.manipulate >= 80) {
              html(
                '<div class="green">Successful Manipulate check!</div>' +
                  " (Laughs) Well, I'm not ready to do that just yet, Chancellor. Although, now that the topic is on the table, I am quite familiar with actual killing, in all sorts of ways.",
              );
              s.disp_mord += 1;
            } else {
              el('div', { class: 'red' }, () => {
                text('Failed Manipulate check (');
                show(s.manipulate, '$manipulate');
                text('/80)!');
              });
              text(
                " I… I… I do realize that, High Chancellor. I know I'm just another fly on the wall in your eyes but please, at least consider my offer. I'll heed your call if you summon me. ",
              );
              if (s.quest_smrlate === true) {
                text("And I won't be late this time.");
              }
            }
          });
          html('<br><br><strong>Mordecai Adler:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.manipulate >= 80) {
              text(
                "(Laughs) Ah. You're so rustic. I'm hard to entertain but your company is indeed a breath of fresh air. And yes, I might actually summon you again.",
              );
            } else {
              text(
                "That's good to know. I might summon you again. Planet-dwelling warlords of your sort is in fact surprisingly useful.",
              );
            }
            text(' ');
          });
          text(' ');
          s.disp_mord += 1;
          text(' ');
        }
        html(
          ' <em>' +
            ' I don’t have anything I need you for at the moment. Today, I am the giver. Please, indulge yourself in whatever pleasantries that might suit you here aboard the USS Seneca. Girls, knowledge, weaponry… We have everything for a distinguished planet-dweller such as yourself. <br>' +
            '<br>' +
            " Actually, I do have a favor to ask. One of my sons, Kansas, is back on USS Seneca after an unfortunate adventure down on the surface. He's still caught in this romantic idea that he wants to live the life of a free-roaming adventurer, ending up in all sorts of mishaps with mercenaries and other low-lives. If you'd take him in, as a soldier or anything that'd suit his tastes, I would be more than pleased. You're able to find him down in the rec-rooms. It's not extremely urgent but my wish is to get him off the ship as soon as possible. </em>" +
            '<br><br><strong>New POI Available (Armory)!<br> New NPC Location Available (Kansas Adler)! </strong>' +
            ' ',
        );
        include('Kansas');
        s.quest_smr = 10;
        html('<br><br>');
        include('Journal');
        text(' ');
        s.adpos4 = 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.m3scaving === 3) {
    html(
      ' The Republic Library is a treasure-trove of Pre-Severance books, odd collections and unique volumes not found elsewhere outside Em City. <br>' +
        '<br>' +
        " Due to your unique connections with the governing body of The Second Republic, you're able to permanently <em>" +
        'lend</em> books from this location, for a fee. <br><br>',
    );
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft' }, () => {
        if (s.bondbook5 <= 0 && s.event !== 206) {
          el('div', { class: 'ulvendor' }, () => {
            link('The mare', 'M3Scaving', () => {
              s.event = 206;
              s.action = 2;
            });
          });
        }
        text(' ');
        if (s.event === 206 && s.bondbook5 <= 0) {
          html('<p class="ulvendoriown">the mare</p>');
        }
        text(' ');
        if (s.bondbook5 >= 1) {
          html('<p class="ulvendorown">the mare</p>');
        }
        html('<br>');
        if (s.manibook5 <= 0 && s.event !== 207) {
          el('div', { class: 'ulvendor' }, () => {
            link('sundering minds', 'M3Scaving', () => {
              s.event = 207;
              s.action = 2;
            });
          });
        }
        text(' ');
        if (s.event === 207 && s.manibook5 <= 0) {
          html('<p class="ulvendoriown">sundering minds</p>');
        }
        text(' ');
        if (s.manibook5 >= 1) {
          html('<p class="ulvendorown">sundering minds</p>');
        }
        html('<br>');
      });
      html('<div class="vendorleft"> </div>');
    });
  }
  text(' ');
  if (s.m3scaving === 4) {
    html(' <strong>Town Magistrate:</strong> ');
    el('em', {}, () => {
      text(' ');
      if (s.warpoints >= 1) {
        text('Thank you for your war efforts, ');
        show(s.mctitle, '$mctitle');
        text('. Let us know if you need anything.');
      } else if (s.courtlevel >= 5) {
        text("High Senator! Let me know if there' anything you need in the fight against the enemies of The Republic.");
      } else {
        if (s.action3 !== true) {
          text('How can I help you ');
          show(s.mctitle, '$mctitle');
          text('? I don’t think I have anything for you at the moment.');
        } else {
          text('Here you go, Sir, fresh from USS Seneca. Let us know if you need anything else.');
        }
      }
      text(' ');
    });
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft' }, () => {
        html('<center><strong>x10 TENDSTIMS</strong></center>');
        if (s.warpoints >= 2) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-2)', 'M3Scaving', () => {
              s.action = 3;
              s.warpoints -= 2;
              s.removebutt = true;
              s.ownstimb += 10;
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-2)</p>');
        }
        html('<div class="tex10px"><br></div><center><strong>x10 COM. TENDSTIMS</strong></center>');
        if (s.warpoints >= 10) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-10)', 'M3Scaving', () => {
              s.action = 3;
              s.warpoints -= 10;
              s.removebutt = true;
              s.ownstima += 10;
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-10)</p>');
        }
        html('<div class="tex10px"><br></div><center><strong>x10 DOCTOR\'S KITS</strong></center>');
        if (s.warpoints >= 10) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-10)', 'M3Scaving', () => {
              s.action = 3;
              s.warpoints -= 10;
              s.removebutt = true;
              s.owndoctor += 10;
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-10)</p>');
        }
        html('<div class="tex10px"><br></div><center><strong>x100 MAG PRO</strong></center>');
        if (s.warpoints >= 4) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-4)', 'M3Scaving', () => {
              s.action = 3;
              s.warpoints -= 4;
              s.removebutt = true;
              s.acoil += 100;
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-4)</p>');
        }
      });
      el('div', { class: 'vendorleft' }, () => {
        html('<center><strong>x100 ENERGY CELLS</strong></center>');
        if (s.warpoints >= 7) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-7)', 'M3Scaving', () => {
              s.action = 3;
              s.warpoints -= 7;
              s.removebutt = true;
              s.aenergy += 100;
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-7)</p>');
        }
        html('<div class="tex10px"><br></div><center><strong>x1,000 7.62 AMMO</strong></center>');
        if (s.warpoints >= 15) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-15)', 'M3Scaving', () => {
              s.action = 3;
              s.warpoints -= 15;
              s.removebutt = true;
              s.a556 += 1000;
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-15)</p>');
        }
        html('<div class="tex10px"><br></div><center><strong>x1,000 50. cal AMMO</strong></center>');
        if (s.warpoints >= 18) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-18)', 'M3Scaving', () => {
              s.action = 3;
              s.warpoints -= 18;
              s.removebutt = true;
              s.a50 += 1000;
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-18)</p>');
        }
        html('<div class="tex10px"><br></div><center><strong>x50 DURASTEEL</strong></center>');
        if (s.warpoints >= 8) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-8)', 'M3Scaving', () => {
              s.action = 3;
              s.warpoints -= 8;
              s.removebutt = true;
              s.durasteel += 50;
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-8)</p>');
        }
      });
      el('div', { class: 'vendorleft' }, () => {
        html('<center><strong>x1 WEGA ARMOR (NPC)</strong></center>');
        if (s.warpoints >= 25) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-25)', 'M3Scaving', () => {
              s.action = 3;
              s.warpoints -= 25;
              s.removebutt = true;
              s.ownslwega += 1;
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-25)</p>');
        }
        html('<div class="tex10px"><br></div><center><strong>x10 WEGA AMMO</strong></center>');
        if (s.warpoints >= 17) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-17)', 'M3Scaving', () => {
              s.action = 3;
              s.warpoints -= 17;
              s.removebutt = true;
              s.awega += 10;
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-17)</p>');
        }
        html('<div class="tex10px"><br></div>');
        if (s.mctraitwarmedal === undefined) {
          s.mctraitwarmedal = 0;
        }
        html('<center><strong>WAR MEDAL</strong></center>');
        if (s.warpoints >= 5) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-5)', 'M3Scaving', () => {
              s.action = 3;
              s.warpoints -= 5;
              s.removebutt = true;
              s.mctraitwarmedal += 1;
              s.missiontake = true;
              s.applaud = true;
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-5)</p>');
        }
        html('<div class="tex10px"><br></div>');
        include('Art');
        html('<center><strong>BOFORS GUN</strong></center>');
        if (s.warpoints >= 75 && s.npc.av49.state !== 1) {
          el('div', { class: 'ulsmall' }, () => {
            link('claim (-75)', 'RoamAdd', () => {
              s.c_npc = 'av49';
            });
          });
        } else {
          html('<p class="ulsmallused">claim (-75)</p>');
        }
      });
    });
    el('center', {}, () => {
      el('div', { class: 'storybottom tex17px' }, () => {
        html('<strong>AVAILABLE WAR SUPPLIES:</strong> ');
        if (s.warpoints >= 1) {
          el('div', { class: 'green' }, () => {
            show(s.warpoints, '$warpoints');
            text('.');
          });
        } else {
          show(s.warpoints, '$warpoints');
        }
      });
    });
  }
  text(' ');
  if (s.m3scaving === 5) {
    text(' ');
    delete s.mcsenate;
    text(' ');
    t.nogo = true;
    text(' ');
    if (s.adpos === 0) {
      html(
        " Just when The Legislators of Ikaanos is about to leave the court, The High Senator calls on everyone's attention. <br>" +
          '<br><strong>High Senator:</strong> ',
      );
      el('em', {}, () => {
        html(
          'Legislators and Senators! I have another big announcement to make. <br><br>' +
            ' After thorough discussions with the other senators of our great court, I have come to the decision to formally leave my post as High Senator, since my presence is needed elsewhere.  <br>' +
            '<br> Due to his diligence, experience and popularity within The High Court, I declare ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text(
          " as my successor. This proposition has been ratified by the other 23 senators and is active immediately. Let it also be known that we've been given Chancellor ",
        );
        if (s.quest_aria >= 25 && s.quest_aria <= 98) {
          text("Aria Bianchi's");
        } else {
          text("Mordecai Adler's");
        }
        html(
          ' blessing to enact this change. <br><br>' +
            ' I thank you for the honor of serving you, great people of Ikaanos.  ',
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 === 0) {
        html(
          ' You nod at The High Senator, who steps away, allowing you to take his place at The Eagle Seat. Silently, he removes his crown, The Silver Circlet, and places the sanctified coronet on your head. <br>' +
            '<br><strong>Former Head Senator:</strong> ',
        );
        el('em', {}, () => {
          text('All hail High Senator ');
          show(s.pcLastName, '$pcLastName');
          text('!');
        });
        text(' ');
      }
      text(' ');
      if (s.adpos2 >= 1) {
        text(' ');
        s.applaud = true;
        html(
          ' <strong>You:</strong> <em>' +
            'I thank the High Senator and The Court of The Legislators for this great honor. I will serve Ikaanos to the best of my ability and continue to guide our beloved state into prosperity. </em>' +
            ' ',
        );
      }
      html('<br><br>');
      if (s.adpos2 === 1) {
        html(
          " You continue with a long speech that involves rationalizing and overhauling The Republic's <strong>" +
            'economy</strong> with a civilian focus. <br><br> Palace Rating and Influence costs for <strong>' +
            'Pro Prosperity, Market (+)</strong> and <strong>Military (-)</strong> receive a -20% modifier. <br>' +
            '<br><strong>Anti Prosperity</strong> and <strong>Military (+)</strong> costs are increased by +50%. ',
        );
        s.mcsenatefocus = 1;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 2) {
        html(
          " You continue with a long speech that involves strengthening Ikaanos' military forces, putting might before prosperity – if needed.  <br>" +
            '<br> Palace Rating and Influence costs for <strong>Anti Prosperity, Pro Control</strong>' +
            ' and <strong>Military (+)</strong> receive a -20% modifier. <br><br><strong>' +
            'Pro Prosperity, Anti Control</strong> and <strong>Military (-)</strong>' +
            ' costs are increased by +50%. ',
        );
        s.mcsenatefocus = 2;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 3) {
        html(
          ' You continue with a long speech that involves a cultural overhaul, featuring topics such as sexual liberty and pro-decadent festivals, and a focus on expanding the slave caste of Ikaanos.  <br>' +
            '<br> Palace Rating and Influence costs for <strong>Pro Corruption</strong> and <strong>' +
            'Anti Liberty</strong> receive a -20% modifier. <br><br><strong>Anti Corruption</strong> and <strong>' +
            'Pro Liberty</strong> costs are increased by +50%. ',
        );
        s.mcsenatefocus = 3;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 4) {
        html(
          " You continue with a long speech that involves decentralizing the government's power and handing over power to local authorities. <br>" +
            '<br><strong>Pro Control</strong> and <strong>Military (+)</strong> costs are increased by +50%. <br>' +
            '<br><strong>Anti Control</strong> costs receive a -20% modifier. <br><br><li><strong>' +
            'Power (House Cyker):</strong> <div class="green">+1,500.</div></li><li><strong>' +
            'Power (Kymanto Syndicate):</strong> <div class="green">+1,000.</div></li><li><strong>' +
            'Power (Aesir Tribe):</strong> <div class="green">+500.</div></li><li><strong>Power (CTM):</strong>' +
            ' <div class="green">+1,000.</div></li><li><strong>Power (Bellemme):</strong> <div class="green">' +
            '+1,500.</div></li><li><strong>Power (Bandits):</strong> <div class="green">+1,500.</div></li><li>' +
            '<strong>Power (Teresto):</strong> <div class="green">+1,000.</div></li><br> Your <strong>' +
            'Standings (+2)</strong> with the factions above have increased! ',
        );
        s.faction.bandit.standing += 2;
        text(' ');
        s.faction.moon.standing += 2;
        text(' ');
        s.faction.viking.standing += 2;
        text(' ');
        s.faction.cyker.standing += 2;
        text(' ');
        s.faction.bel.standing += 2;
        text(' ');
        s.faction.ter.standing += 2;
        text(' ');
        s.faction.kymanto.standing += 2;
        text(' ');
        s.faction.kymanto.power += 1000;
        text(' ');
        s.faction.bandit.power += 1500;
        text(' ');
        s.faction.moon.power += 1000;
        text(' ');
        s.faction.viking.power += 500;
        text(' ');
        s.faction.cyker.power += 1500;
        text(' ');
        s.faction.bel.power += 1500;
        text(' ');
        s.faction.ter.power += 1000;
        text(' ');
        s.mcsenatefocus = 4;
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 5) {
        html(
          ' You continue with a long speech that involves a lot of flattery and big words about The Republic and its future. <br>' +
            '<br> No promises are made but this very unique event has increased your <strong>' +
            'CHARISMA (+1)</strong> and <strong>WILLPOWER (+2)</strong>! ',
        );
        s.masterwill += 2;
        text(' ');
        s.mastercharm += 1;
        text('  ');
      }
      text(' ');
      if (s.adpos2 >= 1) {
        delete t.nogo;
        html('<br><br><div class="blink_me"><strong>New Rank gained:</strong> High Senator of Ikaanos.</div>');
        s.missiontake = true;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 6) {
    text(' ');
    if (s.mcsenateask === 1) {
      html(
        ' An envoy belonging to a monastic society tied to, but officially not affiliated with, the Church of The Two Moons asks for a short moment of your time. <br>' +
          '<br><strong>Envoy:</strong> ',
      );
      el('em', {}, () => {
        text('Moons bless you, ');
        if (s.courtlevel >= 4) {
          text('Senator');
        } else {
          text('Mr. ');
          show(s.pcLastName, '$pcLastName');
        }
        text('.');
      });
      html(
        '<br><br>' +
          " After a short discussion, the envoy explains with careful words that it would be to everyone's best interest if you could push a <strong>" +
          'Pro CTM</strong> cause in The Court of The Legislators and bring that up to The Senate. <br><br>' +
          ' A successful <strong>Pro CTM</strong> proposal will reward you with <strong>' +
          '+2 Standing (CTM)</strong> and <strong>250 units of Gold</strong>. <br><br><strong>Envoy:</strong>' +
          ' <em>Thank you for your time, good Sir.</em> ',
      );
    } else if (s.mcsenateask === 2) {
      text(' ');
      include('RanMale');
      text(' ');
      show(t.name, '_name');
      text(' ');
      show(t.surname, '_surname');
      html(
        ', a Captain belonging to a glorified warlord in the outskirts asks for a short moment of your time. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.name, '_name');
        text(':');
      });
      html(
        ' <em>Greetings, Sir. I have a proposition that would benefit both of our causes.</em><br><br>' +
          ' A successful <strong>Military (-)</strong> proposal will reward you with $40,000. <br><br>',
      );
      el('strong', {}, () => {
        show(t.name, '_name');
        text(':');
      });
      html(
        ' <em>' +
          'By the way, I wasn’t here. But remember; my Commander is watching you. Do as he say and everyone will be happy and safe (wink).</em>' +
          ' ',
      );
    } else if (s.mcsenateask === 3) {
      html(
        " A merchant belonging to Ikaanos' Free Trade Organization approaches you with a suggestion. <br><br>" +
          '<strong>Merchant:</strong> <em>' +
          'We are many who want to speak but only a few ever reach the Court of The Legislators. Why not becoming our guardian? We would of course compensate you. Generously.</em>' +
          '<br><br> A successful <strong>Market (+)</strong> proposal will reward you with $20,000. <br><br>' +
          '<strong>Merchant:</strong> <em>A good day to you, Sir.</em> ',
      );
    } else if (s.mcsenateask === 4) {
      html(
        ' A mysterious envoy, guarded by two sword-wearing females, asks for a short moment of your time. The man presents himself as "The Leaf", a carrier of <em>' +
          "wishes</em> from one of The Elder Cult's mystic leaders. <br><br><strong>Envoy:</strong> ",
      );
      el('em', {}, () => {
        text('The wind has sent me here on a sacred mission. You are a man of power, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ', a well-known figure at the worldly court of Ikaanos. My leader offers a trade – push for the right cause and we will make sure that you are rewarded. Let me explain everything in detail…',
        );
      });
      html(
        '<br><br> A successful <strong>Anti CTM</strong> proposal will reward you with <strong>' +
          '+2 Standing (Cult of The Elder)</strong> and <strong>3 Embryl Stones</strong>. <br><br><strong>' +
          'Envoy:</strong> <em>' +
          'One stone for each star in The Eye of The Elder. Thank you for your time, Sir.</em> ',
      );
    } else if (s.mcsenateask === 5) {
      html(
        ' An envoy belonging to "The Society of Wholesomeness" approaches you and asks for a short moment of your time. <br>' +
          '<br><strong>Envoy:</strong> <em>' +
          'Our organization isn’t big but we have powerful friends. Not only within the Church, who strives for the same cause as us, but we also have friends among the people. You want to become our friend? Let me explain…</em>' +
          '<br><br> A successful <strong>Anti Corruption</strong> proposal will reward you with <strong>' +
          '15 unique artifacts</strong>. <br><br><strong>Envoy:</strong> <em>' +
          'We are collectors of old-world memorabilia. It reminds us of a time when everything was decent.</em>' +
          ' ',
      );
    } else if (s.mcsenateask === 6) {
      html(
        " An incense-scented man wearing a Pre-Severance coat approaches you as you're about to make it into your yard. He asks for a short moment your time, saying he belongs to one of Ikaanos' many pro-decadence orientated organizations. <br>" +
          '<br> The surprisingly charismatic man concludes his statement after a short discussion: <br><br>' +
          '<strong>Envoy:</strong> <em>… So, what do you say? Want to become one of us?</em><br><br>' +
          ' A successful <strong>Pro Corruption</strong> proposal will reward you with <strong>' +
          '50 tendstims</strong> and <strong>200 ointment doses</strong>. ',
      );
    }
    html('<br><br><div class="blink_me"><strong>NEW TASK ADDED!</strong></div>');
    s.mcsenateask2 = true;
    s.missiontake = true;
    s.mcsenateask3 = 14;
    html(
      '<br><strong>Note!</strong>' +
        " This Event will terminate if you don't push a successful proposition within 14 days!  ",
    );
  }
  text(' ');
  if (s.m3scaving === 7) {
    text(' ');
    delete s.mclowsenate;
    html(
      ' Just when you were about to leave The Court of The Legislators, the eminent High Senator suddenly calls on your attention. <br>' +
        '<br><strong>High Senator:</strong> ',
    );
    el('em', {}, () => {
      text('Legislator ');
      show(s.pcLastName, '$pcLastName');
      text('. A word.');
    });
    html(
      '<br><br><strong>You:</strong> <em>Of course, my Lord.</em><br><br><strong>High Senator:</strong>' +
        ' <em>' +
        "The honorable Senator Budahas will be retired as of tomorrow. I've spoken to the other senators and we have all, well, almost all, have agreed that you'd be the perfect man to fill his seat. Your activity at our great court has not gone unnoticed and we need men of your caliber here, at the heart of our republic, deciding on future propositions and edicts.  </em>" +
        '<br><br><strong>You:</strong> <em>It would be an honor, High Senator.</em><br><br><strong>' +
        'High Senator:</strong> <em>' +
        "(Smile) Then by the power vested in me by the republic, I hereby declare you a Senator of Ikaanos. May your new powers be used in ways that benefit the people of Ikaanos and the future of our great nation. We don't usually hold any ceremonies but you'll enjoy the respect and other privileges that come with your new title. <br>" +
        '<br> Congratulations. See you in three days… Senator.</em><br><br> Your <strong>' +
        'WILLPOWER (+2)</strong> has increased! ',
    );
    s.masterwill += 2;
    html('<br><br><div class="blink_me"><strong>New Rank gained:</strong> Senator of Ikaanos.</div>');
    s.missiontake = true;
  }
  text(' ');
  if (s.m3scaving === 8) {
    text(' ');
    t.nogo = true;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      include('Ellen');
      text(
        " As you make it through the narrow streets between Hamilton's Moon Temple and the apartment-dense Bellemme Estate, your walk is suddenly interrupted by a heated argument between a young woman and a man in his late 30s. ",
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>I wonder if the Baron ever comes for a visi…</em> ');
      }
      html(
        '<br><br><strong>Young woman:</strong> <em>' +
          "…Yeah, I know, okay? I'm a few months behind but I'll sort it out. You can trust me.</em><br><br>" +
          '<strong>Man:</strong> ',
      );
      el('em', {}, () => {
        text("No. It's over, Miss ");
        show(s.npc.av50.last, '$npc.av50.last');
        text(
          ". You've lost all credibility here. Sir Goodwind doesn't want you around. Pack your things and leave immediately.",
        );
      });
      html(
        '<br><br><strong>Young woman:</strong> <em>' +
          "Please, just give me one more month, okay? I'll get the cash. I promise!</em><br><br><strong>" +
          'Man:</strong> <em>' +
          "Are you deaf? You're out. And since you refuse to pay in other ways, the door to this mansion is permanently closed. Don’t make me call the guards.</em>" +
          '<br><br><strong>Young woman:</strong> <em>' +
          "Alright, bastard. Have it your way. This place's a dump anyway.</em><br><br>" +
          ' The man laughs and leaves the woman alone out on the street, closing the door behind him with an amused headshake.  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>What was that all about?</em><br><br>' +
          " The young woman, who's just about to pick up a duffle bag thrown out on the streets by the janitor, gives you a surprised gaze as you approach her. She looks both worried and exhausted.    <br>" +
          '<br><strong>Young woman:</strong> ',
      );
      el('em', {}, () => {
        text('Oh, hello, Sir. ');
        if (s.mcpower >= 500) {
          text(" (Long pause) It's you, ");
          show(s.mctitle, '$mctitle');
          text('. Of Redhaven. Sorry about that, my Lord. Just a disagreement regarding my rent.');
        } else {
          text('Nothing you need to bother about. Just a disagreement regarding unpaid rents.  You know how it is.');
        }
        text(' ');
      });
      text(' ');
      if (t.ariach === true) {
        html(
          '<br><br><em>' +
            "Wait… M… Miss Bianchi? The Chancellor? It's an honor to meet you. Not the place I'd expect bumping into the ruler of Ikaanos.</em>" +
            '<br><br><strong>Aria:</strong> <em>' +
            "Oh, don't mind me. I'm just here doing an inspection run (smile).</em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (t.ariach === true) {
          text("Yeah. She's with me. Don’t mind her (smile). Anyway, yeah.");
        } else {
          text('Oh.');
        }
        html(
          ' Tell me about it. I know all too well how expensive living can be, especially around the Whitehaven-Hamilton area. <br>' +
            '<br> By the way, who are you? I don’t think I’ve seen you around here before. ',
        );
      });
      html(
        '<br><br> The girl swings her big duffle bag over her shoulder and gives you a confident smile: <br>' + '<br>',
      );
      el('em', {}, () => {
        text(" I'm Ellen. Ellen ");
        show(s.npc.av50.last, '$npc.av50.last');
        text(". I'm just your usual unlucky Ikaanian girl");
        if (s.mcpower >= 500) {
          text(', ');
          show(s.mctitle, '$mctitle');
        }
        html('. Homeless on top of everything. Well, what can you do…  <br><br><strong>You:</strong> ');
      });
      html(
        'Yeah. Ikaanos can be a tough place.<em> <br><br>' +
          ' Oh, I know. Trust me. I\'m planning to try my luck over in Westside, even though I’m not thrilled about the idea of working at The Assembly Plant. The conditions are awful, and on top of that, I get more than my share of "offers," if you catch my drift. And half of those so-called white knights don’t seem to understand what "no" means. <br>' +
          '<br> Anyway. Be safe, Sir.  </em> ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          "Wait. Maybe you want to come and work for me? It's a lot better than getting your face burned off by acid. I manage a household just a few blocks south, and there might be an opening if you're interested. ",
        );
        if (s.mcpower <= 499) {
          text("I'm ");
          show(s.mctitle, '$mctitle');
          text(', by the way.');
        }
      });
      html(
        '<br><br><strong>Ellen:</strong> <em>' +
          'Oh. (Long pause) Well, sure, why not. I don’t want you to give it to me out of kindness, though. That often comes with "privileges". <br>' +
          '<br>' +
          " I'm a former SGPD officer - pretty good with a handgun. I can work as a guard, a hunter, or whatever else you need, really. I don’t have many demands… or expectations, for that matter. </em>" +
          "<br><br><strong>You:</strong> <em>Well, alright, I'll see what I can do.</em><br><br>" +
          ' The girl gives you a nod of appreciation, still surprised about the offer. Maybe her luck has finally turned. <br>' +
          '<br><strong>Ellen:</strong> ',
      );
      el('em', {}, () => {
        text("Tell me when you're ready, ");
        show(s.mctitle, '$mctitle');
        text(
          ". I'll be over there, at The Historic Inn. The head maid is kind enough to let me stay in the main hall during opening hours.",
        );
      });
      html(
        '<br><br> The girl points toward an adjacent building and nods at you one more time. <br><br><em>' +
          'Have a great day, Sir.</em><br><br><div class="blink_me"> <center><strong>' +
          'NEW NPC POI ADDED!</strong><br>(Hamilton Square)</center> </div>',
      );
      s.missiontake = true;
      s.quest_ellen = 0;
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 9) {
    text(' ');
    if (s.adpos === 0) {
      text(" There's no question Ellen ");
      show(s.npc.av50.last, '$npc.av50.last');
      html(
        " didn’t leave the department without stirring some commotion. Walking into the SGPD's headquarters feels like passing through a minefield, with confused and angry looks from her old associates. <br>" +
          '<br>' +
          " After talking to a desk officer in the lobby about your intention to speak with Lt. Heyes, you're guided to the third floor, after handing over your weapons, where a muscular man in his early 40s meets you inside a decorated office after the desk clerk states your wish to speak with him. <br>" +
          '<br><strong>Lt. Heyes:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.quest_ai >= 10) {
          text(' Oh. ');
          show(s.mctitle, '$mctitle');
          text('. We meet again. The Amir incident left… ');
        } else {
          text(' Yes? You wanted to see me? ');
          show(s.mctitle, '$mctitle');
          text(' was it? ');
          if (s.courtlevel >= 4) {
            text("It's an honor, Senator.");
          }
          text(' How can I… ');
        }
        text(' ');
      });
      html('<br><br> The Detective suddenly notices Ellen standing behind you. <br><br>');
      el('em', {}, () => {
        text(' Officer ');
        show(s.npc.av50.last, '$npc.av50.last');
        text(
          "? What are you doing here? And why are you still in a uniform? You better hand that in or you'll be in even more trouble than before. ",
        );
      });
      html(
        '<br><br><strong>Ellen:</strong> <em>Heyes! Come on. Are you part of the beat too now?</em><br><br>' +
          '<strong>Lt. Heyes:</strong> <em>' +
          'No Ellen, I care for you. You know that. Your father was a dear friend of mine.</em><br><br><strong>' +
          'Ellen:</strong> ',
      );
      el('em', {}, () => {
        text("That's why I need your help. ");
        show(s.mctitle, '$mctitle');
        text(
          " here is assisting me in putting things straight. I need an update about those forgers. I NEED to clear my name. It's killing me.",
        );
      });
      html(
        '<br><br><strong>Lt. Heyes:</strong> <em>' +
          "Oh, Ellen. I'm really sorry about what happened but we discussed this. They belong to… call it \"institutions\", that are out of our reach. Your father knew that too but he insisted, just like you're doing now. And look what happened to him. I mean I'll crack down on any destabilizing factors in a heartbeat but this… no, this is way beyond our sphere of influence. I'm sorry, girl. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("Detective. Ellen's with me and she's protected by House ");
        show(s.pcLastName, '$pcLastName');
        text(
          ". It is my desire to look into this and purge the city from their operations. You'd do everyone a favor if you cooperated. I know you want what's best for Ikaanos.",
        );
      });
      html('<br><br>');
      if (s.mcpower >= 50) {
        el('center', {}, () => {
          el('div', { class: 'green tex18px' }, () => {
            text('Sufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/50)!');
          });
        });
        html(
          '<br><strong>Lt. Heyes:</strong> <em>' +
            "(Long Pause). Well, as long as you can guarantee Ellen won't be in any MORE trouble than what she already is. I'll keep quiet about this over at HQ. That should at least give you some time. I can't officially help you in any way, however. I'm doing this for Elijah. </em>" +
            ' ',
        );
      } else {
        el('center', {}, () => {
          el('div', { class: 'red tex18px' }, () => {
            text('Insufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/50)!');
          });
        });
        html(
          '<br><strong>Lt. Heyes:</strong> <em>' +
            "(Shakes his head) Sure, I can give you the details but my hands are tied. I hope you understand. I can't be involved or help you in any way. I know I sound like a coward but getting killed because of this won't help the 100-or-so other cases I'm working my ass off to solve right now.</em>" +
            ' ',
        );
      }
      text(' ');
      el('em', {}, () => {
        html('<br><br> Alright.  Detective ');
        show(s.npc.av50.last, '$npc.av50.last');
        text(
          " investigated a group consisting of a union of expert forgers related to but not affiliated with House Cyker. They're still protected by the Cyker umbrella but they work independently. My guess is that their goal is to take out and weaken The Kymanto Syndicate by indenturing workers from their plants and manipulating the slave market. There's a war going on between those two titans, ",
        );
        if (s.disp_kym <= 13) {
          text(
            "not an open war, yet, but they're pushing each other's heads with assassinations, schemes and every other gun they have in their diplomatic arsenals",
          );
        } else {
          text('a war that just got worse after an incident down at The Docks');
        }
        html(
          '.  <br><br>' +
            " The ring of Cyker-protected forgers target innocent families from the lower classes, selling off young daughters to the pleasure houses and transferring honest-working husbands to Cyker mines in New Klamath. I've seen it myself. It's terrible. Breaking up families, destroying lives. <br>" +
            '<br>' +
            " The chief of police is aware of it but he lacks evidence to properly shut it down. They also have powerful allies, Orators in the Senate. Even Lawmakers. They pull their strings as soon as they notice anyone nosing around. That's what happened to Detective ",
        );
        show(s.npc.av50.last, '$npc.av50.last');
        text('. And eventually Ellen.  ');
      });
      html(
        '<br><br><strong>Ellen:</strong> <em>' +
          "Yeah. Someone fabricated lies about me, saying I was selling my body in exchange for denaar. I mean, what the fuck. Come on. That's not even a GOOD lie.</em>" +
          '<br><br><strong>Lt. Heyes:</strong> <em>' +
          "I know. It's dirty. Everything surrounding this scheme is. Anyway. They have a new location in the Procoms. I can give you the address. You probably won't be able to secure any evidence without doing a proper investigation BEFORE taking them out. Do not go in with guns blazing – it won't do anyone any good, and it certainly won't help Ellen restore her family's honor. Do this carefully, guys. <br>" +
          '<br>' +
          " There's a Skyguard patrol going through Procoms at 9 pm, just so you know, if you wanna do a stakeout. Be careful though. Those officers are no match for the brutes guarding the place.  <br>" +
          '<br>' +
          " Again, my best advice is to stay out of this. But I admire you for even contemplating on removing their operation. We're talking about pure evil. </em>" +
          '<br><br>',
      );
      s.quest_ellen = 2;
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 10) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(' You and Ellen decide to head into the lobby of House Kymanto. <br><br><strong>Ellen:</strong> ');
      el('em', {}, () => {
        text('(Whisper) Contacting House Kymanto was a great idea, ');
        show(s.mctitle, '$mctitle');
        text('. Maybe they can assist us. We sure could use the extra help.');
      });
      html(
        '<br><br>' +
          ' After stating your business with the lobby guards, who eyes Ellen with suspicion considering her official SGPD attire, it takes about ten minutes before Mr. Derwin comes down through an old Pre-Severance elevator that stops with a suspicious metallic sound as it reaches the ground floor. <br>' +
          '<br><strong>Mr. Derwin:</strong> ',
      );
      el('em', {}, () => {
        text('Welcome, ');
        show(s.mctitle, '$mctitle');
        text(
          ". How can I help you? You're lucky you caught me. We just had a meeting on the top floor and I'm about to head out. ",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "Mr. Derwin (nod). I'm here about a very sensitive matter, regarding House Cyker. I need to discuss this with the Chairman of Kymanto.</em>" +
          '<br><br><strong>Mr. Derwin:</strong> <em>' +
          "(Suspicious gaze) Okay. Hmm, but what's a police officer doing here?</em><br><br><strong>" +
          'You:</strong> <em>' +
          "Nothing you have to worry about. She's with me. We don’t have time for this. I have some evidence I need to present.</em>" +
          '<br><br><strong>Mr. Derwin:</strong> <em>' +
          '(Scornful laugh) You have to tell me a little bit more than that. Mr. Kiduro is a busy man. I can probably hand this "matter" over to him. You can tell me, go on.</em>' +
          '<br><br><strong>You:</strong> <em>' +
          'Mr. Derwin. If I say I want to talk to "the Chairman", I mean it. This is a matter of life and death, especially for House Kymanto. It\'s something that disrupts your livelihood – no, your very existence.</em>' +
          '<br><br> Mr. Derwin sighs and looks at you with a condescending gaze',
      );
      if (s.senatexp >= 200) {
        text(" - completely disregarding that he's talking to a powerful Senator");
      }
      html(
        '. <br><br><strong>Mr. Derwin:</strong> <em>' +
          "Well, alright, but I can't guarantee he'll see you. Wait here.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
      s.elevator = true;
      html(
        ' Mr. Derwin heads back up through the elevator, leaving you alone down in the lobby for at least 15 minutes. <br>' +
          '<br><strong>Ellen:</strong> <em>' +
          "I see that the rot of bureaucracy has reached far, even into the great houses of Ikaanos. What's the matter with that guy? </em>" +
          '<br><br>' +
          ' Mr. Derwin eventually returns down to the lobby and signals, with an irritating gaze, for you to step into the elevator, which takes you up to the eighth floor, but not before playing an orchestra of metallic soundscapes. <br>' +
          '<br><strong>Mr. Derwin:</strong> ',
      );
      el('em', {}, () => {
        text('This better be good, ');
        show(s.mctitle, '$mctitle');
        text('.');
      });
      html(
        '<br><br>' +
          ' After stepping out of the elevator, Derwin takes you through a long hallway before heading into a wide-open door that reveals a large office.  <br>' +
          '<br>' +
          " There's a man of Asian heritage in his late 50s standing behind an office table in the center of the room. The smell of expensive Prometheus tobacco hangs heavy in the air, hitting you like a choking mist as you enter the chamber. <br>" +
          '<br>' +
          ' You recognize the man behind the desk, Major Eiken Kiduro, a decorated war-hero of The Republic who fought in the Empress Wars before getting an honorary discharge when he assumed the throne of Kymanto. ',
      );
      if (s.ranged >= 75 && s.aca >= 90) {
        html(
          '<div class="green">Ranged weapon and Academic skill checks passed!</div>' +
            ' You notice a rare World War 2 relic lying on his office table – a 94 Shiki Kenju pistol. While it carries the signs of being over half-a-millennia old, the weapon seems to still be in working condition. It must be worth a fortune.',
        );
      }
      html('<br><br><strong>Mr. Kiduro:</strong> ');
      el('em', {}, () => {
        text('Derwin. Close the door and leave us. Welcome, ');
        show(s.mctitle, '$mctitle');
        text('. Have a seat.');
      });
      html(
        "<br><br><strong>Mr. Derwin:</strong> <em>Maybe it's best if I stay, Eiken, I can pr…</em><br><br>" +
          '<strong>Mr. Kiduro:</strong> <em>' +
          'I said leave us, Derwin. I will speak to this man about his matter. And you address me as Mr. Kiduro (irritated gaze).</em>' +
          "<br><br><strong>Mr. Derwin:</strong> <em>Yes, Mr. Kiduro. I'll be right outside.</em><br><br>" +
          '<strong>Mr Kiduro:</strong> ',
      );
      el('em', {}, () => {
        show(s.mctitle, '$mctitle');
        text(
          '. Nice to meet you. I have important matters to handle so I would appreciate if we could skip the courtesy game this time. I see you brought a police officer with you. Am I under arrest?',
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      html(
        ' <strong>You:</strong> <em>' +
          "(Laughs) No, Mr. Kiduro. She's here to help. I'll let her do the talking.</em><br><br>" +
          " Ellen immediately steps in and presents the case regarding the Procoms forgers. She provides the full story to Mr. Kiduro, about her father's investigations, the many clues recovered during her own research and lastly the evidence provided by Detective Heyes. <br>" +
          '<br><strong>Ellen:</strong> <em>' +
          "So you see, honorable Chairman, this is something that aims to undermine your entire operation and take you out of business. And it's done in ways that'll spare no one. It's despicable. I know House Kymanto is a slaver guild but at least you play it by the book – you bring in REAL criminals who more or less deserve it. Cyker is fooling their own workers and oversaturating the slave markets with slaves that are in fact NOT slaves. They're innocent, hard-working people.  <br>" +
          '<br>' +
          " And on top of that, investigating this made me lose my job. Someone planted false evidence against me, resulting in a dishonorable termination from the force. That's probably why I'm talking so vividly about all this.  </em>" +
          '<br><br>' +
          " Mr. Kiduro lets out a surprising sigh, waving away Ellen's excuse for sounding unprofessional. It's the first time you see flaring emotions in his otherwise stone-cold face. <br>" +
          '<br><strong>Mr. Kiduro:</strong> <em>' +
          'This is indeed troublesome. And it has happened right under our noses. Our revenue these last couple months proves it. It is a hard fact that something is going on. This is the missing piece our economists haven’t taken into consideration.</em>' +
          '<br><br><strong>Ellen:</strong> <em>' +
          'Can you help us in any way? Can you help the innocent people of Ikaanos? Can you help me clearing my family name?</em>' +
          '<br><br>' +
          ' Mr. Kiduro slumps down on his chair and sits still for almost a minute before responding: <br><br>',
      );
      el('em', {}, () => {
        html(
          "You are asking quite a lot, Miss Shaw. (Long pause) Yes. This calls for quick and decisive action. We must strike. The evidence is, as you say, not enough to involve Skyguard. And I wouldn't be surprised if Cyker had contacts that would stop this even if it reached the justiciars. <br>" +
            '<br>',
        );
        show(s.mctitle, '$mctitle');
        text('. ');
      });
      html('<br><br><strong>You:</strong> <em>Yes, Chairman?</em><br><br><strong>Mr. Kiduro:</strong> ');
      el('em', {}, () => {
        if (s.disp_kym >= 14) {
          text("I know you are a man of power and you've done us great deeds of this nature before.");
        } else {
          text(
            "I know you've just started working for us but I also KNOW you're a man of many skills, that I think could help us.",
          );
        }
        html(
          " It wouldn't be advantageous for Kymanto to get officially involved since the men working in Procoms are, according to Miss Shaw, an independent organization and there's no real evidence that could support direct military action. There is an old law from the dark ages that gives certain institutions the right to use direct force if they're under threat. We cannot utilize that law in the matter we're discussing, however. <br>" +
            '<br>' +
            ' But our house has a raider contact in Marston Swamps. They are not powerful enough to launch an attack in the metro area but they could take the blame if we paid them. I will send an envoy to them right away, telling them what is about to happen. <br>' +
            '<br> You, ',
        );
        show(s.mctitle, '$mctitle');
        html(
          ', and your team, including this young woman, will be the real raiders. Take them out, collect enough evidence and cover your tracks. <br>' +
            '<br> I have contacts within the administration that have enough influence to clear Miss ',
        );
        show(s.npc.av50.last, '$npc.av50.last');
        html(
          "'s name. If you take out the forgers, I will make sure your friend here is back in the force within 24 hours.  <br>" +
            '<br> Everything clear? ',
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(' <strong>You:</strong> <em>Understood, Chairman.</em><br><br><strong>Mr. Kiduro:</strong> ');
      el('em', {}, () => {
        text(
          'I know I can count on you. (Long pause) Your brother was a dear friend of mine. You seem to share his devotion in… doing a solid job, whatever job that might be. ',
        );
        if (s.quest_aria >= 99) {
          text('The training of Aria Bianchi being one of your many feats (smile).');
        }
        html(
          '<br><br>' +
            " Drop the evidence at your guard tower when you return home. I'll have an unmarked courier picking it up. <br>" +
            '<br> Oh, and leave no one alive. House Cyker must believe this was an unrelated raider attack. ',
        );
      });
      s.quest_ellen = 3;
      html('<br><br>');
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 11) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.missiontake = true;
      html(
        " Just when you're about to start your day after getting out of bed, Ellen approaches you in the living room, fully geared up in her police uniform. <br>" +
          '<br><strong>Ellen:</strong> ',
      );
      el('em', {}, () => {
        text('Thanks again, ');
        show(s.mctitle, '$mctitle');
        text(', for helping me. ');
        if (s.npc.av50.status === 10) {
          text('Or should I say husband. Sorry for being so formal (smile).');
        }
        html(
          " I can't express enough how grateful I am. I'm having trouble keeping my tears away here (nervous laugh). <br>" +
            '<br>' +
            " The news just reached me that I'm welcome back at the force. I'd really like that but if you need me for anything else, I'm perfectly fine with that too. Having my name cleared is the most important accomplishment here. <br>" +
            '<br>' +
            " And if you decide you'd no longer need my services, I'll be at The Historic Inn, resuming my job as an officer. <br>" +
            "<br> We should celebrate this somehow! Wow. It's unreal. ",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "I'll make the arrangements. Of course you'll be able to live here and work as a police officer. I love having you around.</em>" +
          '<br><br><strong>Ellen:</strong> <em>' +
          "Thanks. I appreciate it. I'll make myself ready. And as I said, we should really celebrate this when I get back home.</em>" +
          "<br><br> Ellen's <strong>Respect (+10)</strong> and <strong>Affection (+5)</strong>" +
          ' toward you have increased! ',
      );
      s.npc.av50.respect += 10;
      text(' ');
      s.npc.av50.masterlove += 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Yeah about that assignment. It might have to wait. You owe me a BIG one. I might need to make use of you elsewhere so I can't promise anything. At least not today.</em>" +
          '<br><br><strong>Ellen:</strong> <em>' +
          '(Long pause) I understand. Just… let me know when and where you need me. Oh, and thanks again.</em>' +
          "<br><br> Ellen's <strong>Respect (+2)</strong> and <strong>Affection (-5)</strong>" +
          ' toward you have been modified! <br><br> Her <strong>WILLPOWER (-5)</strong> has also decreased! ',
      );
      s.npc.av50.respect += 2;
      text(' ');
      s.npc.av50.masterlove -= 5;
      text(' ');
      s.npc.av50.willpower -= 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Well, I got other plans for you, young lady. I can't have a servant running her cute little ass around the streets of Ikaanos pretending she's a white knight. At least your family name isn’t smeared anymore – that's enough. You owe me. Got it? </em>" +
          '<br><br><strong>Ellen:</strong> <em>' +
          "(Long pause) W… What's all this? I… thought… Eh, never mind. Yeah, I owe you, but I'm not your slave. I hope we're clear about that. Anyway. I should go. I have some stuff to attend to.</em>" +
          "<br><br> Ellen's <strong>Happiness (-10)</strong>, <strong>Anger (+3)</strong> and <strong>" +
          'Affection (-15)</strong> toward you have been modified! <br><br> Her <strong>' +
          'WILLPOWER (-10)</strong> has also drastically decreased! ',
      );
      s.npc.av50.scarefactor += 3;
      text(' ');
      s.npc.av50.happiness -= 10;
      text(' ');
      s.npc.av50.masterlove -= 15;
      text(' ');
      s.npc.av50.willpower -= 10;
      text(' ');
    }
    text(' ');
    if (s.adpos >= 1) {
      html(
        '<br><br><center> <div class="blink_me"><strong>NEW CITY ASSIGNMENT AVAILABLE</strong> <br> <em>' +
          'SGPD OFFICER (Ellen Shaw)</em></div> </center><br>',
      );
      include('MissionComp');
      s.npc.av50.traitsky = 100;
      html(
        '<br><br><li><strong>Liberty (Ikaanos):</strong> <div class="green">+1.</div></li><li><strong>' +
          'Power (House Cyker):</strong> <div class="red">-150.</div></li><br>',
      );
      s.faction.ikaanos.lib += 1;
      s.faction.cyker.power -= 150;
      delete s.tookellen;
      delete s.tookellen2;
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 12) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You walk through the corridors of the upper deck as if you belonged to the crew controlling USS Seneca.  <br>' +
          '<br>' +
          ' As you make it through to the main control room, you catch The Chancellor himself, standing at the main windows looking down on the lush planet Raana with reverence in his eyes. <br>' +
          '<br><strong>Mordecai:</strong> ',
      );
      el('em', {}, () => {
        show(s.mctitle, '$mctitle');
        text('. Have you enjoyed my hospitality? Did you learn anything while spending time on the observation deck?');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          'Oh yeah. It was great. Those girls really know what they are doing. Great it not enough to describe it. I was in Heaven.</em>' +
          '<br><br><strong>Mordecai:</strong> ',
      );
      el('em', {}, () => {
        html(
          "Hmm. That's good. The pleasure of the flesh is a strong power. Stronger than gold. Stronger than civic influence. Many men suffice with a harem of willing girls – viewing other worldly tasks as secondary.  <br>" +
            '<br> So… Anything I can help you with, ',
        );
        show(s.mctitle, '$mctitle');
        text('?  ');
      });
      text(' ');
      s.quest_smr = 11;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Well, it was an interesting experience. I'm a sophisticated man that take pleasure in many other avenues than that of the carnal experience. I thank you for the invite, which I consider I've honored. The things I've seen and learned will not be forgotten.</em>" +
          '<br><br><strong>Mordecai:</strong> ',
      );
      el('em', {}, () => {
        text("(Laughs) I see you're hard to please. I like that in a man, ");
        show(s.mctitle, '$mctitle');
        html(
          '. Overcoming the power of the flesh is a great feat. It makes you strong, it makes you independent. There is so much a harem lord can control in others – it is stronger than 10,000 men. More valuable than all the gold found on Raana.  <br>' +
            '<br>' +
            " Anything I can help you with, my friend? As I've said before, you're my guest here on USS Seneca. That means I am your humble servant. ",
        );
      });
      text(' ');
      s.disp_mord += 1;
      text(' ');
      s.goodsay = true;
      text(' ');
      s.quest_smr = 11;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Maybe I'm stepping on a dangerous path asking this, Chancellor, but what are your REAL plans with Aria? <br>" +
          '<br>' +
          " I enjoy visiting her. I can't help it but I have this voice inside me saying that we left some things unaccomplished, her and I.</em>" +
          '<br><br><strong>Mordecai:</strong> ',
      );
      el('em', {}, () => {
        html(
          '(Long pause) I am not finished with Miss Bianchi. But that day will of course come, when I consider that she is no longer bound by the beliefs that once made her my deadly enemy.  <br>' +
            '<br>',
        );
        if (s.goodsay === true) {
          text('I do understand your yearning to delve deeper into her mind, ');
          show(s.mctitle, '$mctitle');
          text('. Aria is a tangle of emotions; she has this fervor that I rarely see in young women. ');
        } else {
          text('I believe she still has you under her spell, ');
          show(s.mctitle, '$mctitle');
          text(
            ". I have to warn you – the power of the flesh can overcome everything. It will hold you prisoner; you can easily become a pawn in a more disciplined man's game.",
          );
        }
        html(
          '<br><br>' +
            " My intention is to gift Aria to one of my family members, just as I’ve done with all the other dwellers who have come and gone from the observation deck. Not as a mindless, sex-craving drone, but as a 'fulfilled' and devoted aide who can assist and crown their owner with servitude and pride. <br>" +
            "<br> Now, let's move this conversation to different topic. ",
        );
        show(s.mctitle, '$mctitle');
        text(
          ", are you interested in helping me with some other tasks? I have a couple of pressing issues and I think you're just the man I need. ",
        );
      });
      text(' ');
      s.adpos2 = 1;
      text(' ');
      delete s.goodsay;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      if (s.adpos2 !== 1) {
        html(" You approach Mordecai Adler again, who's idling in the control room of USS Seneca. <br><br>");
      }
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.adpos2 === 1) {
          text('Of course.');
        }
        text(' Tell me what I must do, Chancellor. ');
        if (s.adpos2 !== 1) {
          text("I'm ready to serve you again.");
        }
      });
      html('<br><br>');
      if (s.adpos2 !== 1) {
        html(' <strong>Mordecai:</strong> ');
        el('em', {}, () => {
          text(
            "(Laughs) I'm happy to hear you've found that potential you were looking for. I was almost worried we had another rebellion brewing down in Redhaven when you turned me down, ",
          );
          show(s.mctitle, '$mctitle');
          text('.');
        });
        html('<br><br>');
      }
      html(
        " Mordecai takes a deep breath and scans Raana's surface with glaring eyes. <br><br><strong>" +
          'Mordecai:</strong> <em>' +
          "(Long pause) This planet. It's so beautiful. But also unimaginably toxic. The things I've seen and experienced. The powers it contains. The powers we must learn to harness.</em>" +
          '<br><br>',
      );
      el('em', {}, () => {
        html(
          ' As you probably know, I have fathered many children. Some of them are more work than others. I guess that is a power I will never truly harness. Controlling a city is an easy task compared to keeping your children happy and… safe from each other. <br>' +
            '<br>' +
            " I have one particular child that I'm very fond of. Miss Arizona Adler. She's one of my crown jewels, a feather in my cap that bestow me with great honor and pride. <br>" +
            '<br>' +
            " She is currently in need of a trustworthy contact on the surface – a contact that can aid her in her many projects. I have pressing issues up here, on USS Seneca, so I'm rarely able to witness or analyze her work first hand.  <br>" +
            '<br>' +
            " Go talk to my daughter. She's residing in the Republic Palace. If Arizona takes a liking to you, she may involve you in her state affairs. That would be yet another accomplishment, ",
        );
        show(s.mctitle, '$mctitle');
        text(', and one that would further cement my appreciation of your character. ');
      });
      html('<br><br>');
      s.quest_smr = 12;
      include('Journal');
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' <strong>You:</strong> <em>' +
          'I think my time here is over, for now. I might be able to help you, Chancellor, but I have other pressing issues that keeps me from using my full potential.</em>' +
          '<br><br><strong>Mordecai:</strong> ',
      );
      el('em', {}, () => {
        text('(Laughs) You play a dangerous game, ');
        show(s.mctitle, '$mctitle');
        text(
          '. But that\'s what I like about you. Let me know when you\'ve regained your "full potential" (wry smile). ',
        );
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 13) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After telling one of the chief guards of The Republic Palace about seeing Arizona Adler, the man nods and responds as if he's been waiting for you: <br>" +
          '<br><strong>Chief of Guards:</strong> ',
      );
      el('em', {}, () => {
        show(s.mctitle, '$mctitle');
        text(" was it? Of course, this way. I've been radioed from USS Seneca about your meeting. ");
        if (t.kansashere === true) {
          text('Ah, and Mr. Kansas Adler. An honor, my Lord.');
        }
        text(' ');
      });
      text(' ');
      if (t.kansashere === true) {
        html('<br><br><strong>Kansas:</strong> ');
        el('em', {}, () => {
          text("Yes. Yes. I'll be out in the hallway, ");
          show(s.pcFirstName, '$pcFirstName');
          text('. You can meet my sister alone.');
        });
        text(' ');
      }
      html(
        '<br><br>' +
          " The guard escorts you out to the Republic Gardens where you're immediately enveloped by a serene atmosphere, with impressions that you've never experienced in Ikaanos before. Right now, many of its bushes are covered in sweet-smelling flowers that look like small porcelain figures, broken up by ponds with colorful koi-fish hiding under the shade of beautiful water lilies.  <br>" +
          '<br> You finally reach a patio',
      );
      if (s.weatherroll <= 3) {
        text(', protected from the rain by a garden tent,');
      } else {
      }
      html(
        ' in the furthest end of the gardens, where you spot two young women sitting on ground. <br><br>' +
          ' One of them is involved in some type of mediation, while the other, a black woman, guides her friend through the session. <br>' +
          '<br><strong>Black woman:</strong> <em>' +
          'Hold it there. Focus. Walk further into the mist. Don’t let go.</em><br><br><strong>' +
          "Arizona:</strong> <em>(Long pause) I just… can't… my mind gets clouded…</em><br><br><strong>" +
          'Chief of Guards:</strong> <em>' +
          "Ehrm… Miss Adler. Sorry for interrupting. Someone's here to see you.</em><br><br>" +
          " The young woman, who's obviously Arizona Adler, gives you an irritated gaze before responding: <br>" +
          '<br><em>' +
          "Alright. I'll take it from here. (Looks at the black woman) We'll have to continue this later, sister.</em>" +
          '<br><br><strong>Black woman:</strong> <em>' +
          "Well, alright, Miss Adler. At least you're making some progress. I hope we can continue this session tomorrow.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(' You step up on the patio and greet the woman with a respectful nod. <br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text('Miss Adler. My name is ');
        show(s.pcFirstName, '$pcFirstName');
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text('. Your father said you were in need of my services.');
      });
      html(
        '<br><br>' +
          ' The young woman raises from the ground and starts to stretch, obviously having been in a sitting position for a very long time. <br>' +
          '<br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        text('(Grunts)… Ah. So, he found me a henchman. At last. ');
        if (s.courtxp >= 250) {
          text('And a Senator of all people. I should be honored.');
        } else {
          text("You're that man who pacified Aria Bianchi.");
        }
        html(" I've heard your name being mentioned. <br><br> (Continues to stretch) So, tell me, ");
        show(s.mctitle, '$mctitle');
        text(', what are your qualities? ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Oh, I'm just a man who likes helping other people out. Don’t get me wrong, I'm not some grunt that'll fall on his knees when someone commands him, I just think friendliness is the best approach to most situations, unless the situation requires a more powerful approach, of course.</em>" +
          '<br><br><strong>Arizona:</strong> <em>I see. A man who likes to please everyone.  <br><br>' +
          ' So, are you ready to get to work? </em> ',
      );
      s.arizonasay = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Oh. While people say I have many qualities; I'd SAY that my most defined quality is that of an educated man. You won't win any battles if you go in hot-headed or unprepared.</em>" +
          '<br><br><strong>Arizona:</strong> <em>' +
          '(Smile) Ah. Wisdom is a valuable commodity. Better hold on and stay true to that. It only takes one mistake… <br>' +
          '<br> Anyway, are you ready to put those insights of yours to the test? </em> ',
      );
      s.arizonasay = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "(Laughs) Well, I try to live a simple life, always expecting something new when I wake up. I'm an adventurer, a combatant, an entrepreneur, anything, really, that offers me a challenge. </em>" +
          '<br><br><strong>Arizona:</strong> <em>' +
          "And challenges is something I can offer. Let's just hope you are man enough to solve them. So, are you ready to get to work?</em>" +
          ' ',
      );
      s.arizonasay = 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(" <strong>You:</strong> <em>I'm ready anytime..</em><br><br><strong>Arizona:</strong> ");
      el('em', {}, () => {
        text("While I do understand you're here just to please my father, ");
        show(s.mctitle, '$mctitle');
        text(
          ", I require that you to put your soul into what you're doing. I've been looking for a dedicated helper for quite some time. ",
        );
        if (s.courtxp >= 200) {
          text(
            "Considering you're a high-ranking member of The Senate, I guess you already know that the Adler House members are perfectionists. ",
          );
        }
        html('<br><br> Alright, let me give you the details. <br><br>');
      });
      html(' <strong>TASK ADDED!</strong><br>');
      el('em', {}, () => {
        html(
          "My father gave me a very important task some time ago which involves the gathering of a number of unique items that he intends to use in one of his many projects. This mission is part of my training – father wants me to make connections and learn how to navigate the many layers of our city. There is unfortunately one piece I'm missing and it's rather difficult to get my hands on it without involving the republic military, which I'm currently barred from doing, don’t ask me why.  <br>" +
            "<br> I believe it won't be a problem for a man of your caliber to retrieve this item, ",
        );
        show(s.mctitle, '$mctitle');
        html(
          ", perhaps with the help of a group of mercenaries, which I'm sure that house of yours can muster. <br>" +
            '<br>' +
            ' The item in question is an indigenous weapon of religious importance, called The Sword of Edaren, apparently forged by a highly developed group of beryll apes, eons ago. I don’t have much information about it but I need you to track it down and deliver it to me. All I know is that the item is somewhere outside Ikaanos, hidden inside a primitive ape tomb, so it would probably involve a boating trip through chanoga-infested marshlands, with everything else that comes with it. So… I\'d rather use those "connections" my father wants me to sow in order to complete this mission.  <br>' +
            '<br>' +
            " You have to do the proper research yourself. The Republic Library attendants are either too drunk or too uninterested in aiding me in ways that could actually bring back the artifact. What I thought would be an easy task has actually become a nightmare. I just can't seem to get the boat floating, if you know what I mean. ",
        );
      });
      html(
        '<br><br><strong>Arizona:</strong> <em>' +
          "Anyway, this is one of several tasks I need your help with. You'll of course be reimbursed for your efforts, either monetarily or in other ways. We'll discuss that later. </em>" +
          '<br><br>',
      );
      include('Journal');
      text(' ');
      s.quest_smr = 13;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 14) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After asking the caretaker for someone who's an expert in the field of beryll anthropology, he guides you through a dim, aging corridor, floorboards groaning underfoot, before opening the door to the famous <em>" +
          'Cigar Room</em>. <br><br><strong>Caretaker</strong> ',
      );
      el('em', {}, () => {
        text('Ah, ');
        show(s.mctitle, '$mctitle');
        text(
          ", you caught him just in time. Professor Hiroshi Sasaki over there is the man you should talk to. He's an expert when it comes to Raana's indigenous species, specializing in beryll history and migration paths.",
        );
      });
      html(
        '<br><br>' +
          ' After making your way through a labyrinth of red-leather sofas and armchairs, you end up in front of young man of Hakusan heritage, sitting casually on one of the sofas reading the latest version of The White Herald. The man seems to be in his early 30s; a fresh wind of youth compared to the otherwise mellowing group of middle-aged men that usually frequent these halls.  <br>' +
          '<br><strong>Caretaker:</strong> ',
      );
      el('em', {}, () => {
        text('Professor Sasaki? Pardon the interruption. This man here, ');
        show(s.mctitle, '$mctitle');
        text(', would like to have a word with you regarding the beryll culture of Raana. You have time for him?');
      });
      html('<br><br><strong>Hiroshi:</strong> ');
      el('em', {}, () => {
        if (s.faction.his.standing >= 10) {
          text('Oh, of course, David. I always have time for a fellow historican. Please, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. Join me. ');
        } else if (s.aca >= 130) {
          text('Oh. I always have time for a distinguished academist. Please, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. Have a seat.');
        } else if (s.mcpower >= 1000) {
          text(
            "Oh, I don’t see why not. It's a familiar name, even if I haven’t seen you around much at The Historical Society. Please, have a seat, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text('.');
        } else {
          text(
            "Hello David. Oh, I'm a bit busy, but I don’t see why not. (Chuckle) You caught my interest regarding the subject of his visit. Please, sit, ",
          );
          show(s.mctitle, '$mctitle');
          text('.');
        }
        text(' Let me see if I can help you.');
      });
      html(
        '<br><br>' +
          " The professor's accent doesn’t carry any traces of his Hakusan lineage. He rises to greet you before falling back down on the soft seat behind him. The caretaker nods before leaving the two of you alone. <br>" +
          '<br><strong>Hiroshi:</strong> <em>' +
          "So, tell me. You're working on an essay? Or are you here on a private matter?</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "I hope I won't disappoint you, even if I'd enjoy a lengthy conversation regarding the Beryll culture. It's a really interesting topic.  <br>" +
          '<br>' +
          " I'm actually here to locate a specific item that is supposedly a weapon of some sort, The Sword of Edaren. Have you heard of it? </em>" +
          '<br><br><strong>Hiroshi:</strong> <em>' +
          'Well, of course. Not the sword perhaps but "the Edaren tribe" is very familiar to me and everyone who\'s studied the Berylls. Edaren, or "Tu-Gru\'c", as the Berylls call them, was a highly advanced tribe of apes who lived over 2,000 years ago in the outskirts of Celior Forest. Three expeditions were undertaken during the Pre-Severance era, documenting strange carvings and pottery that far exceeded the intricacy of today\'s tribes, at least the ones we know about in South Irendoria. <br>' +
          '<br>' +
          ' I wouldn’t be surprised if they managed to actually forge swords out of metal. Some of the items brought back were quite exquisite. <br>' +
          '<br>' +
          " The main site for this tribe is a gargantuan structure that shatters the perception of the berylls being a simpler life-form. It's awe-inspiring. Breathtaking, bearing many similarities to old Earth cultures from the bronze and iron ages. Unfortunately, the infective forces of Ikaanos' historical revisionism has deemed the temple to be of a First Wave construction but any REAL scientist knows that is false. <br>" +
          "<br> May I ask… Are you planning an expedition? You're a collector? </em><br><br><strong>" +
          'You:</strong> <em>' +
          'Yes. I intend to look for the sword, and perhaps other items of interest. A fourth expedition that would enhance our understanding of their culture. Can you help me, Professor?</em>' +
          '<br><br><strong>Hiroshi:</strong> <em>' +
          "No, I cannot personally help you, and I don’t think I'd be interested in accompanying private expeditions that are not funded by the academy. I could give you the location of the Edaren Temple. Although I believe the place has been cleared from anything that is of a historical interest. <br>" +
          '<br>' +
          " And then there are of course the dangers involved. You'd have to navigate The Red River Basin, through Sewo's Bend and continue deep into lizard-infected jungles. Unless you're travelling with a powerful group of mercenaries, I'd advice you to reconsider such an expedition, especially since I suspect it wouldn't bring anything back.  </em>" +
          ' ',
      );
      if (t.staceyhere === true) {
        html(
          '<br><br><strong>Stacey:</strong> <em>' +
            "Understandable. Even if dangers are sometimes part of an archologist's profession.</em><br><br>" +
            '<strong>Hiroshi:</strong> <em>' +
            "I am very familiar with the McClung's stand on this matter. I've heard about your father and what happened to him. I'd say his demise proves my concern is valid.</em>" +
            ' ',
        );
      }
      html(
        '<br><br><strong>You:</strong> <em>' +
          'Thank you for the warning. I think we should be able to handle it.</em><br><br><strong>' +
          'Hiroshi:</strong> <em>' +
          "Alright, you have been warned. Here are the coordinates. At least you'll get to see a spectacular building, if it's still standing that is. And please let me know if you actually manage to find something of interest that earlier expeditions have missed.</em>" +
          '<br><br>',
      );
      s.write = true;
      include('Journal');
      text(' ');
      s.quest_smr = 14;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 15) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      html(
        ' You venture into the thick, teeming jungle that makes out the large and mostly unexplored area known as Outer Celior, following a narrow creek that, according to the map, skirts the supposed temple site by just a few hundred yards. <br>' +
          '<br>' +
          ' However, what should have been a straightforward walk eventually turns into a tedious two-hour trek, forcing you to carefully navigate through narrow, winding gorges and climb up steep ravines that really put your <strong>' +
          'Stamina (-10)</strong> to the test. ',
      );
      if (t.genmerc !== undefined && t.genmerc !== 'Stacey') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>(Panting) This is worse than a day's training session in the dojo!</em> ");
      }
      text(' ');
      if (t.staceyhere === true) {
        html(
          '<br><br><strong>Stacey:</strong> <em>' +
            "There's a pond further up ahead. Look. Let's rest for a while.</em> ",
        );
      }
      text(' ');
      if (s.stampoints >= 15) {
        text(' ');
        s.stampoints -= 10;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.action11 === true && s.action11b !== true) {
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        html(
          ' You decide to join Stacey for a bath in the tropical pool. After undressing, you sink down in the refreshing water and let the chill stream engulf you. <br>' +
            '<br><strong>Stacey:</strong> <em> Mmmh… This feels amazing. I could stay in here forever.</em><br>' +
            '<br> Your <strong>Stamina points (+3)</strong> have increased! ',
        );
        s.action11b = true;
        text(' ');
        s.stampoints += 3;
        text(' ');
        t.staceybath = true;
        text(' ');
      }
      text(' ');
      if (t.staceybath === undefined) {
        text(' ');
        if (s.adpos2 !== 1) {
          text(
            ' You set up a temporary lunch camp beside a tranquil pool of water, taking the opportunity to catch your breath and rest your aching muscles. ',
          );
          if (t.genmerc !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(
              ' <em>' +
                'This is quite an adventure. I thought I saw a dead chanoga wasp further downstream. We should keep our eyes open for a nest.</em>' +
                ' ',
            );
          }
          html(
            '<br><br>' +
              ' The creek is also rich with wild tobacco plants of the same type grown further up north in the Prometheus region. ',
          );
          if (t.staceyhere === true) {
            html(
              '<br><br><strong>Stacey:</strong> <em>' +
                "Hey, guys. I'm going for a swim. Scream if you see a water snake (smile).</em><br><br>",
            );
            if (t.budhere === true) {
              html(" <strong>Bud:</strong> <em>Oh. I'll watch. Trust me, sister.</em> ");
            } else if (t.anselhere === true) {
              html(" <strong>Ansel:</strong> <em>Yeah, I'll come join you. For protection's sake.</em> ");
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          addhours(1);
          text(' ');
          s.daycount += 10;
          html(
            ' You spend an extra hour harvesting a nearby field of tobacco plants. <br><br><strong>' +
              'x25 units of Tobacco added to Inventory!</strong>  ',
          );
          if (t.genmerc !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(" <em>I'll save some for myself if you don’t mind (smile).</em> ");
          }
          text(' ');
          t.blocktob = true;
          text(' ');
          s.tobacco += 25;
          text(' ');
          s.take = true;
          text(' ');
          if (s.stampoints >= 10) {
            html("<br><br> You've lost <strong>2 Stamina points!</strong> ");
            s.stampoints -= 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' After trekking through the dense jungles of outer Celior for another hour, carefully following the coordinates provided by Professor Sasaki, you finally emerge into a large clearing that takes your breath away. <br>' +
          '<br>' +
          ' Massive columns and ancient structures rise before you, protruding up from the swamp-infested ground. Though crumbled by age, they still hold a dignity that leaves you awestruck. ',
      );
      if (t.staceyhere === true) {
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(
            "Wow. This is… I've never seen anything like it before. It's too old be a human construction. I've read about this place in my library but I never realized it was so big. All the photographs from the 2251 expedition have been lost. Wait, what's that?",
          );
          t.sta = true;
        });
        text(' ');
      }
      text(' ');
      if (t.genmerc !== undefined && t.genmerc !== 'Stacey') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          if (t.sta === true) {
            text("It's a creature. Not a statue.  And it's moving!");
          } else {
            text(
              "Sir… What's that thing moving around in there? I thought it was a statue but it's a living creature. Be careful! It must be at least eight feet tall.",
            );
          }
        });
        text(' ');
      }
      html('<br><br>');
      if (t.sta === true || t.genmerc !== undefined) {
        text(
          ' Your Follower is right – in the middle of the temple structure stands a magnificent being of a grand stature, idling, like its paying homage. ',
        );
      } else {
        text(
          " Suddenly, you notice that one of the temple statues is moving. The status is apparently a huge creature, standing at least eight feet tall, head bent down, like it's paying homage. ",
        );
      }
      text(' The bipedal animal isn’t dressed and doesn’t carry any items or weapons. ');
      if (t.anselhere === true) {
        html('<br><br><strong>Ansel:</strong> <em>We need to bag that thing. Right away.</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(' You decide to approach the creature, holding your arm out in a careful greeting gesture. <br><br>');
      if (s.occult >= 35 || s.mctraitmountain >= 100 || s.mctraitwild >= 100) {
        html(
          '<div class="green">Successful Occult/Wildborn/Mountain Man Trait checker!</div><br><br>' +
            ' The ape starts moving toward you, its eyes studying you with an intenseness that is both wild and intelligent.  <br>' +
            '<br>' +
            " Somehow, your connection to Raana's indigenous powers lets you glimpse the creature’s mindset. You manage a simple greeting - both of you nod - before it turns and bolts into the nearby undergrowth, vanishing from sight. ",
        );
        if (t.staceyhere === true) {
          html(
            '<br><br><strong>Stacey:</strong> <em>' +
              'Unbelievable. Did you see that? How intelligent it was? What a marvelous experience!</em> ',
          );
        } else if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>Close call. I'm impressed. You managed to scare the creature away.</em> ");
        }
        text(' ');
        if (t.torihere === true) {
          html(
            '<br><br><strong>Tori:</strong> <em>' +
              "Wow. This brings back memories. I've been talking to these creatures before. They're so kind. So… one with everything.</em>" +
              ' ',
          );
        }
        html('<br><br> The encounter has strengthened your <strong>WILLPOWER (+1)</strong>!');
        s.masterwill += 1;
        html(
          '<br><br>' +
            " You don’t see any other dangers in the immediate area, and you believe you're free to investigate without being disturbed. ",
        );
        s.missiontake = true;
        text(' ');
      } else {
        html(
          '<div class="red">Failed Occult/Wildborn/Mountain Man Trait checker!</div><br><br>' +
            ' You somehow manage to startle the animal - perhaps by moving too quickly or unintentionally making a threatening gesture. <br>' +
            "<br> When you're less than ten feet from the ape, the massive animal suddenly lunges and attacks!",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' You decide to attack the animal! <br><br>' +
          " The creature isn’t frightened by your hostile approach – the moment it sees you're pulling out your weapons, the animal launches out and attacks! ",
      );
      if (t.staceyhere === true) {
        html('<br><br><strong>Stacey:</strong> <em>I don’t think this is very wise!</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      if (s.adpos3 === undefined && s.adpos4 === undefined) {
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        html(
          ' You spend an hour investigating the temple, which features several alcoves, small caves and intriguing engravings. <br>' +
            '<br>' +
            ' One alcove in particular catches your interest - it appears to have been recently unearthed by the collapse of a wall in the southern part of the temple <br>' +
            '<br>' +
            " The alcove's interior is rather basic, but it holds a massive sarcophagus - its lid smashed into three large pieces by the cave-in. ",
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(
            ' <em>I see something inside. Metal. Perhaps a helmet or a large golden necklace.</em><br><br>' +
              ' Your Follower tries to push the largest piece of the broken lid away from whatever it conceals, but it will likely take a joint effort to move it entirely. ',
          );
        }
        text('   ');
        if (t.staceyhere === true) {
          html(
            '<br><br><strong>Stacey:</strong> <em>' +
              "This part must've collapsed less than 50 years ago, judging from the wear on these rocks. Guess we were lucky. Maybe this is the tomb Arizona mentioned?</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 1) {
        html(
          ' You push the lid open and look down at the skeleton of a large anthropoid, covered in debris. <br>' +
            '<br>' +
            " The creature exudes an air of majesty despite its deteriorated state; its hands wrapped around a strange-looking weapon forged from a grayish metal you've never seen before. <br>" +
            '<br>' +
            ' As you carefully pick up the weapon from the shallow grave, your fingers brushing away the dirt and roots that cling to its surface, you suddenly perceive a faint vibration emanating from it, subtle but unmistakable, as if the blade itself is charged with a low current of electricity, humming quietly beneath your touch. ',
        );
        if (t.staceyhere === true) {
          html(
            '<br><br><strong>Stacey:</strong> <em>' +
              "That's what I call a legendary relic. Too bad we can't add it to our own collection without getting the Republic Army camped outside our gates.</em>" +
              ' ',
          );
        } else if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(
            ' <em>' +
              'That sword must be worth a fortune. I didn’t know apes could craft items of such… intricacy.</em> ',
          );
        }
        t.showsword = true;
        s.manhole = true;
        s.quest_smr = 15;
        html('<br><br>');
        t.mutejor = true;
        include('Journal');
        text(' ');
        s.adpos3 = 2;
        text(' ');
      }
      text(' ');
      if (s.adpos4 === 1) {
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        html(
          ' You spend some time investigating the temple, moving slowly through the main chamber, your eyes tracing the intricate beryll engravings etched into the stone walls and moving over the primitive, towering statues whose otherworldly forms seem to watch your every move with silent intensity. <br>' +
            '<br>' +
            ' Professor Sasaki was right - the structure shares many similarities with ancient buildings found on Earth, yet it carries an air of mystery that old history books can’t explain. <br>' +
            '<br> Your <strong>Occult (+1)</strong> skill has increased from studying the ancient symbols! ',
        );
        s.occult += 1;
        html('<br><br>');
        if (t.staceyhere === true) {
          html(
            ' <strong>Stacey:</strong> <em>' +
              "I'm taking notes. Considering the last expedition was over 250 years ago, and obviously sabotaged, it's best to document everything again.</em>" +
              ' ',
          );
        }
        text(' ');
        s.write = true;
        text(' ');
        s.adpos4 = 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      if (s.adpos5 === 1) {
        html(
          ' You groan as your consciousness returns, the damp stone floor pressing cold against your skin. The large ape that overpowered you and your followers stands at the edge of the temple, growling low but retreating, for now; its eyes wary, as if respecting the thin thread of life it left behind. <br>' +
            '<br>' +
            ' While the temple is now deserted, you better hurry investigating it before the creature returns. ',
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>Ooow… my fucking arm.</em> ');
        }
        text(' ');
        s.adpos5 = 2;
        text(' ');
      } else {
        text(
          ' With the ape finally defeated, the eerie silence of the temple settles around you again, signaling that it’s now safe to explore the ancient ruins without fear of further dangers, at least for now. ',
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>That was one tough son of a bitch.</em> ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 16) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After handing over your weapons, the Chief of Guards leads you out to Arizona's favorite spot, the patio, where the woman has just finished a yoga session with two female companions. <br>" +
          '<br><strong>Arizona:</strong> <em>' +
          "Oh, you're back. How are things progressing? I hope you don’t want to ask any more questions. I told you everything I knew about the sword.</em>" +
          '  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Mission completed. Here is the sword, Miss Adler.</em><br><br>' +
          ' The young woman gasps as you present the weapon, its surface now gleaming from the careful restoration it received on your journey back from the temple. <br>' +
          '<br>' +
          " Arizona runs her fingers along the blade's edge, tracing the worn markings with a mix of wonder and curiosity, before saying: <br>" +
          '<br>',
      );
      el('em', {}, () => {
        text("I'm IMPRESSED, ");
        show(s.mctitle, '$mctitle');
        html(
          ". I spent months handing out orders and looking for clues about the whereabouts of this artifact. Never in my life did I think it would look and feel like this. And it's really heavy! <br>" +
            '<br>' +
            ' My father refused to help me, of course. For him, this was some form of twisted treasure hunt, treating me like I was a child. ',
        );
      });
      html(
        '<br><br>' +
          ' Arizona carefully places the blade on a nearby table and gestures to one of her companions to see that the relic is properly handled. <br>' +
          '<br><em> You’ve proven yourself a skilled and resourceful seeker. Thank you. </em><br><br><strong>' +
          'You:</strong> <em>My pleasure.</em><br><br>' +
          ' Arizona watches as the blade is carried off by one of her servants, a young Hakusani girl, then turns back to you with a faint smile on her face. <br>' +
          '<br><strong>Arizona:</strong> <em>So, are you ready for your next task?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          "Well, you can at least give me the details. Feels like I'm the CHILD who's forced to go out on treasure hunts. Not that I would mind it. ",
        );
        if (s.courtxp >= 200) {
          text("I am a respected Senator, however, so I hope you understand my schedule's a bit full.");
        }
      });
      html(
        '<br><br> Arizona sinks into one of the nearby armchairs and gestures toward you to join her. <br>' +
          '<br>' +
          ' The seats are quite small and uncomfortable but of an obvious pre-Severance design judging from their metallic finish and bright colors. <br>' +
          '<br><strong>Arizona:</strong> <em>' +
          'This next mission is of a completely different nature but still something I believe you will appreciate. <br>' +
          '<br>' +
          ' (Smile) The task basically involves going out with me. (Playful laugh), no, not like that. I want to see the city of Ikaanos with my own eyes and I thought you could be my guide – and guardian.  <br>' +
          '<br>' +
          " My father seems to trust you, more than he trusts the average soldier found here in the palace. One of my friends will also be accompanying us. You can take one follower with you as well. It's always good to be on the safe side. But I don’t want a crowd. <br>" +
          '<br>' +
          " I have this wonderful First-Wave Davidian armor that I'll put on. It's a perfect disguise. No one will notice it's me. <br>" +
          '<br> Meet me outside the gates of the palace tomorrow after 9 am.  </em><br><br><strong>' +
          'You:</strong> <em>' +
          "Alright. I've explored most of what Ikaanos has to offer so I can’t think of a better guide than myself.</em>" +
          '<br><br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        text("(Smiles) Then I'm counting on a grand adventure, ");
        show(s.mctitle, '$mctitle');
        text('.');
      });
      html('<br><br>');
      s.quest_smr = 16;
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.m3scaving === 17) {
    text('  ');
    if (s.quest_smr === 16) {
      text(' ');
      if (s.adpos === 0) {
        html(
          ' You spot Arizona and her party just outside the gates to the Palace District. She’s wearing an <em>' +
            'unusually</em> distinctive set of light armor, unlike anything you’ve seen before. <br><br>' +
            " At her side stands one of her followers, Chima Assiatou, watching the surroundings with a wary, mistrustful gaze. There's also a heavily armed guard just a few feet away, carrying a large shotgun. <br>" +
            '<br><strong>Arizona:</strong> ',
        );
        el('em', {}, () => {
          show(s.mctitle, '$mctitle');
          text('. You made it. So, what do you think of my outfit (smile)? ');
        });
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            "It's perfect. You'll blend right in, Miss Adler. And it looks very beautiful on you.</em><br><br>" +
            '<strong>Arizona:</strong> ',
        );
        el('em', {}, () => {
          text('(Smiles) Thank you, ');
          show(s.pcFirstName, '$pcFirstName');
          text('. I was torn between this and a darker dress... glad I chose the brighter one.');
        });
        text(' ');
        s.arizonasay += 1;
        text(' ');
      }
      text(' ');
      if (s.adpos === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            ' I don’t mean to spoil the moment, but that dress is definitely going to turn some heads. You look incredible in it - but if the goal is to stay under the radar, well... it might not be helping.</em>' +
            '<br><br><strong>Arizona:</strong> ',
        );
        el('em', {}, () => {
          text('What do you mean? I look just like your average raider in this outfit. ');
          if (s.armorwear === 'hulc' || s.armorwear === 'wega') {
            text('(Eyes your ');
            show(s.armorwear, '$armorwear');
            text(
              ' armor) You on the other hand… Are you gonna walk around in that big chunk of metal all day? Speaking about "turning heads" (laughs).',
            );
          } else {
            text("I'll be fine!");
          }
        });
        text(' ');
      }
      text(' ');
      if (s.adpos === 1 || s.adpos === 2) {
        html(
          '<br><br><em>' +
            " In either case, Chima will be right behind us. She's armed with a 9mm handgun, so we won't have to worry about any ambushes or surprises. </em>" +
            '<br><br> Arizona turns toward the shotgun-carrying guard and says: <br><br><em>' +
            'Captain, you can leave us here. I think I have enough protection to keep myself safe.</em><br><br>' +
            '<strong>Guard:</strong> <em>Eh, are you sure, Miss Adler? Ikaanos can be a pretty wild place.</em>' +
            "<br><br><strong>Arizona:</strong> <em>Yes, I'm sure, Captain. Return to your post.</em><br><br>" +
            '<strong>Guard:</strong> <em>Understood, Miss.</em> ',
        );
        if (t.kansashere === true) {
          html(
            '<br><br>' +
              ' Kansas Adler, your assigned Follower, eventually catches up with you and his sister - having been sidetracked by a pair of uptown girls he apparently found worthy of a conversation. <br>' +
              '<br><strong>Arizona:</strong> <em>Wait. You brought my brother?!</em><br><br><strong>' +
              'Kansas:</strong> ',
          );
          el('em', {}, () => {
            text('Surprise, sis! What? I was made for this kind of thing. With ');
            show(s.mctitle, '$mctitle');
            text(
              ' at my side, we’ll show you the REAL world, no doubt about it. Oh, and nice dress by the way (laughs fainly).',
            );
          });
          html('<br><br><strong>Arizona:</strong> <em>…Great…</em> ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 3) {
        html(' <strong>You:</strong> <em>So, where do you want to go first?</em><br><br><strong>Arizona:</strong> ');
        el('em', {}, () => {
          if (t.kansashere === true) {
            text('(Sighs)');
          }
          text(" Let's start with Redhaven. That's the place you're governing if I'm not mistaken? Lead the way. ");
          if (t.kansashere === true) {
            text("And it's best if you keep your distance, brother. You're a beacon of attention.");
          }
          text(' ');
        });
        html('<br><br>');
        if (t.kansashere === true) {
          html(
            ' <strong>Kansas:</strong> <em>' +
              '(Pretends to be sad) Ooh… I don’t want to steal this moment from you, Arizone (emphasizes the "e").</em>' +
              '<br><br>',
          );
        }
        text(' ');
        include('Journal');
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.quest_smr === 17) {
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        s.bell = true;
        html(
          ' You decide to bring Arizona into one of Redhaven’s more well-known cafés, "The Red Couch", which lies roughly 200 yards away from the local market.  <br>' +
            '<br>' +
            ' As you step inside, one of the waiters gives you an acknowledging nod, clearly recognizing you from past visits with other companions. <br>' +
            '<br><strong>Waiter:</strong> ',
        );
        el('em', {}, () => {
          text('How can I help you, ');
          show(s.mctitle, '$mctitle');
          text('?');
        });
        html(
          '<br><br><strong>You:</strong> <em>' +
            "Hello Jerry. (Turns toward Arizona) Have anything you want, Miss Adler. It's on me.</em><br><br>" +
            '<strong>Arizona:</strong> ',
        );
        el('em', {}, () => {
          text(
            "What a gentleman. Well, you probably have to, since I didn’t bring any gold. Maybe I can use my influence to get this man to offer us free drinks. Wouldn't want to drain your resources, ",
          );
          show(s.mctitle, '$mctitle');
          text(", at the expense of Ikaanos' imperial family.");
        });
        html(
          "<br><br><strong>Chima:</strong> <em>That's probably not wise, mistress.</em><br><br><strong>" +
            'Arizona:</strong> <em>' +
            "Eh. Maybe you're right. I'll let our gentleman handle this. I'll have a latte with caramel syrup.</em>" +
            '<br><br>' +
            ' You place Arizona’s order and add a smooth latte for yourself. When you pass the cash to the waiter, his eyes widen slightly, just enough to let you know he’s already recognized Miss Adler. <br>' +
            '<br><strong>Arizona:</strong> <em>' +
            'Mmh… This was surprisingly good. (Laughs) For a non-Emerald City latte.</em> ',
        );
        s.arizonacoffee = true;
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("I'll have a black coffee. No milk. No sugar. ");
            if (t.genmerc === 'Bud') {
              text('This bro needs to wake up, yo.');
            }
          });
          text(' ');
        }
        s.cash -= 30;
        t.showcafe = true;
        s.action11 = true;
        html('<br><br>');
        s.arizonasay += 1;
        s.adpos2 = 2;
        t.blockbelow = true;
      }
      text(' ');
      if (s.adpos3 === 1) {
        text(' ');
        include('DiceRolls');
        text(' ');
        t.charm = true;
        text(' ');
        s.chance = s.mastercharm;
        text(' ');
        s.chance += s.masterbeauty;
        text(' ');
        s.chance /= 2;
        text(' ');
        s.chance = Math.round(s.chance);
        text(' ');
        s.chance += s.arizonasay;
        text(' ');
        if (s.manipulate >= 60) {
          s.chance += 10;
        }
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 30;
        text(' ');
        if (s.action11 === true) {
          html(
            ' You lead Arizona to a table and invite her to sit with you as part of the effort to create the full experience of being an ordinary Redhaven local enjoying a casual café visit.  <br>' +
              '<br>' +
              ' Once seated, you start up a conversation using your best charm and courtship skill, hoping to capture a bit more of her interest. ',
          );
        } else {
          html(
            " As you make your way through the busy streets of Redhaven, you start up a conversation with Arizona, using your best charm in hope that it'll make the girl more <em>" +
              'personally</em> intrigued by her escort.  ',
          );
        }
        html(
          '<br><br><strong>You:</strong> <em>' +
            "…So you see? That's why everything has worked out so well for me…</em><br><br>",
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html('<br><br><strong>Arizona:</strong> ');
          el('em', {}, () => {
            text("(Laughs) You're quite an interesting person, Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('. And a very entertaining guide.');
          });
          html('<br><br> Her <strong>Affection</strong> toward you has increased! ');
          s.arizonasay += 3;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " You fail to get the girl's attention. She looks a bit uneasy, obviously keen on continuing your trip as soon as possible. <br>" +
              '<br><strong>Arizona:</strong> ',
          );
          el('em', {}, () => {
            if (s.action11 === true) {
              text("I can't finish this. Too sweet.");
            } else {
              text("Damn. It's getting chilly…");
            }
          });
          html(
            '<br><br><strong>Chima:</strong> <em>' +
              "We should probably get going, mistress. It's not wise to linger too long in the same location.</em> ",
          );
        }
        if (s.action11 === true) {
          t.showcafe = true;
        }
        html('<br><br>');
        s.adpos3 = 2;
        t.blockbelow = true;
      }
      text(' ');
      if (t.blockbelow !== true) {
        text(' ');
        if (s.adpos === 0) {
          text(' ');
          addmins(30);
          text(' ');
          s.daycount += 5;
          html(
            ' You choose the fastest route through Hamilton Square, heading directly into the northern part of Redhaven. The path takes you past The Bellemme Estate, where charming, narrow streets lined with coffee shops and small boutiques create an atmosphere unlike anywhere else in the city. <br>' +
              '<br><strong>Arizona:</strong> <em>' +
              "I like it here. That smell… is that incense? And look how crammed everything is. Feels like we're walking inside a doll house.</em>" +
              ' ',
          );
          if (t.genmerc !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (t.genmerc === 'Kansas') {
                text("You really haven't been around, sister. ");
                t.kan = true;
              } else {
                text('And ');
                show(s.mctitle, '$mctitle');
                text("'s house is right in the middle of it all. We couldn't live in a better place.");
              }
            });
            text(' ');
          }
          text(' ');
          if (t.kan === true) {
            html("<br><br><strong>Arizona:</strong> <em>Shut up, Kansas. I have. You're just being silly.</em> ");
          }
          html(
            '<br><br>' +
              ' Arizona takes her time absorbing the atmosphere, letting the sights and sounds of north Redhaven wash over her. She pauses often, her eyes drifting from one storefront to the next, while not trying to catch the smells of newly grounded coffee beans and blossoming flowers. ',
          );
        }
        text(' ');
        if (s.adpos === 1) {
          text('cc');
        }
        text(' ');
        if (s.adpos === 2) {
          text('cc');
        }
        text(' ');
        if (s.adpos === 3) {
          html(
            ' <strong>You:</strong> <em>' +
              ' Where to next, Arizona? You said something about heading up north to Whitehaven? Might be nice to take that in before we make our way down to the more desolate parts of your beloved city. </em>' +
              '<br><br><strong>Arizona:</strong> <em>Sure. Yeah Whitehaven is definitely part of our tour.</em> ',
          );
          if (t.kansashere === true) {
            html('<br><br><strong>Kansas:</strong> ');
            el('em', {}, () => {
              if (s.quest_dengi >= 99) {
                text(
                  " We're stopping at Marson later, right? I wouldn’t exactly call that place desolate, or dangerous, for that matter. Now, scaling the walls of Kasey’s Park during the Dengi invasion - that was real danger. Too bad they’re gone now. They made for excellent target practice. ",
                );
              } else {
                text('Right behind you, sister.');
              }
            });
            html(
              '<br><br><strong>Arizona:</strong> <em>' +
                "Please. Why are you still here? Maybe you should crawl back to your Master's mansion now that we're in Redhaven?</em>" +
                '<br><br><strong>Kansas:</strong> <em>And miss the "adventure of a century"? No way, Arizone. </em>' +
                '<br><br><strong>Arizona:</strong> <em>(Irritated voice) Stop calling me that.</em> ',
            );
          }
          text(' ');
          s.missiontake = true;
          text(' ');
          s.action11 = false;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('   ');
    if (s.quest_smr === 18) {
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        include('DiceRolls');
        text(' ');
        s.chance = s.masterint;
        text(' ');
        s.chance += s.aca;
        text(' ');
        s.chance -= 50;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        t.int = true;
        html(
          ' You decide to talk a little about Whitehaven, hoping that Arizona will learn something she didn’t know before. You paint a vivid picture of the district with a mix of personal anecdotes and intriguing historical stories about everything from witch covens to the ancient rituals of the professors at the academy.  <br>' +
            '<br>' +
            ' You also tell Arizona about Whitehaven\'s famous, mist-covered mornings, the old stone buildings that still bear the scars of dark age uprisings and the quiet pride of the district\'s residents. You round it up by recounting local legends about the "Belows" and rumored cultist gatherings of lecturers. <br>' +
            '<br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br> Arizona seems impressed – her <strong>Affection</strong> toward you and her <strong>' +
              'Academics skill (+2)</strong> have increased! <br><br><strong>Arizona:</strong> <em>' +
              'What a place to live in! Sounds like a horror novel. In a good way, of course.</em> ',
          );
          s.arizonasay += 1;
          text(' ');
          s.arizonaaca = 2;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              ' You fail to arouse Arizona\'s interest. Instead of engaging with your stories, she keeps herself busy studying the colorful displays of bookstore windows and scrutinizing the "strange signs" hanging outside Devious Tools. ',
          );
        }
        text(' ');
        t.showtalk = true;
        text(' ');
        t.blockbelow = true;
        text(' ');
        s.adpos2 = 2;
        text(' ');
      }
      text('  ');
      if (s.adpos3 === 1) {
        text(' ');
        include('DiceRolls');
        text(' ');
        t.charm = true;
        text(' ');
        t.showtalk = true;
        text(' ');
        s.chance = s.mastercharm;
        text(' ');
        s.chance += s.masterbeauty;
        text(' ');
        s.chance /= 2;
        text(' ');
        s.chance = Math.round(s.chance);
        text(' ');
        s.chance += s.arizonasay;
        text(' ');
        if (s.manipulate >= 60) {
          s.chance += 10;
        }
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 30;
        html(
          " You decide to share a few personal anecdotes with Arizona; stories laced with just enough vulnerability to feel genuine. As you wrap them up, you throw in a couple of well-placed jokes, hoping they'll leave a lasting impression. <br>" +
            "<br><strong>You:</strong> <em>…that's the only real thing I have in common with my brother!</em><br>" +
            '<br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br><strong>Arizona:</strong> <em>' +
              ' (Laughs) Oh, I’m so glad to be out of the Palace District. This trip was definitely the right move.</em>' +
              '<br><br> Her <strong>Affection</strong> toward you has increased! ',
          );
          s.arizonasay += 3;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " You fail to get the girl's attention. She looks a bit uneasy, obviously keen on continuing your trip as soon as possible. <br>" +
              '<br><strong>Arizona:</strong> <em>Hmmm… Where to next…</em> ',
          );
        }
        text(' ');
        s.adpos3 = 2;
        text(' ');
        t.blockbelow = true;
        text(' ');
      }
      text('  ');
      if (s.adpos === 0 && t.blockbelow === undefined) {
        text(' ');
        delete s.adpos2;
        text(' ');
        delete s.adpos3;
        html(
          ' The four of you make your way through the lively streets of Hamilton Square, a neighborhood Arizona claims to know well, before entering Whitehaven via Bianchi Road, nicknamed "The White Gate". Here, the towering skyscrapers of Hamilton give way to grand Victorian stone houses, marking a noticeable change in the cityscape. <br>' +
            '<br><strong>Arizona:</strong> <em>' +
            ' You know why some say Whitehaven is where the true seat of power lies? </em><br><br><strong>' +
            'You:</strong> ',
        );
        el('em', {}, () => {
          if (s.aca >= 60) {
            html(
              '<div class="green">Successful Academics check!</div>' +
                ' I think that\'s an interesting question. And I believe they\'re partially right. The base of knowledge – the keepers of history – are the ones who need to educate our rulers. So, in theory, the educators of Whitehaven hold the "true power" as they can control what is taught to future generations. ',
            );
          } else {
            html('<div class="red">Failed Academics check!</div> (Long pause) Ehm… no…');
          }
        });
        html(
          '<br><br><strong>Arizona:</strong> <em>' +
            "I actually believe that 'we of Emerald City' must distance ourselves from the rest of Ikaanos city. We need to… purify ourselves from the old concepts of democracy. It's a dangerous idea, and it is very strong here in Whitehaven. <br>" +
            '<br>' +
            ' You know, ever since I was young, growing up in the shadow of my father, I’ve been taught, and I’ve come to truly believe, that strong rule is the foundation of any lasting society. It has been proven again and again throughout wars against our enemies. <br>' +
            '<br> </em>' +
            ' Arizona takes a deep breath and continues her speech, almost sounding like an agitated orator addressing The Senate: <br>' +
            '<br><em>' +
            " It’s not about wielding power or imposing will for its own sake. Rather it's about the necessity of strength to maintain order, to protect those who cannot protect themselves. Without a firm hand to guide and govern, the weak would be left vulnerable, exposed to chaos and destruction. Raped… Enslaved… It’s an unquestionable truth, but one I accept; STRENGTH is the pillar that holds everything together. And strength can only be kept with a firm and solid rule. <br>" +
            '<br>' +
            ' The Second Republic is still strong but it can be made stronger. That would require very special actions, however.</em>' +
            '<br><br>' +
            " You're taken away by Arizona's vivid description and her ability to put her ideas into words. It's very impressive for a woman who's only in her early twenties. <br>" +
            '<br>',
        );
        el('em', {}, () => {
          text(' Or what do you think, ');
          show(s.mctitle, '$mctitle');
          html(
            '? … <br><br>' +
              "I have to admit, you fascinate me. You hold power, yet you’ve forged it entirely on your own. I’ve been more fortunate, or perhaps unfortunate, born into an imperial family. That means I’ll never truly understand what it's like to fight for every inch of what you have. I… almost envy you.",
          );
        });
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
      }
      text(' ');
      if (s.adpos === 1 && t.blockbelow === undefined) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          html(
            " YOU fascinate me, Arizona. It’s extraordinary to witness someone so young speak with such unwavering conviction. There's a fire in your voice that I think will be to your benefit once you take over Mordecai's mantle. <br>" +
              '<br>',
          );
          if (s.aca >= 70) {
            html(
              '<div class="green">Successful Academics check!</div>' +
                ' And I must admit I agree with you. The weak cannot be left to drift, not in a world as fractured and uncertain as ours. Order must be forged by the hands of those who understand power and are unafraid to wield it – just like you. I know our history and what happened after The Severance. We do not want another dark age. ',
            );
            s.arizonasay += 1;
          } else {
            html(
              '<div class="red">Failed Academics check!</div>' +
                " And I agree. A man should fight for his power. I started from scratch with an idea and I'm holding on to it.",
            );
          }
          text(' ');
        });
        html('<br><br><strong>Arizona:</strong> ');
        el('em', {}, () => {
          text('That gladdens me, ');
          show(s.mctitle, '$mctitle');
          html(
            ". Ikaanos needs more men with your… call it belief. (Long pause) To be honest, this so-called 'Republic' is beyond healing. What it needs now isn’t a Chancellor, drowning in compromise and squabbling Great Houses. No, what we need is not a republic at all. We need authority. Unity. Resolve. We need an Emperor. Someone with the strength to restore order. <br>" +
              '<br>' +
              " And I don’t know about \"taking my father's mantle\". There are others, several of my brothers, who're aiming for the throne. Mordecai and I have much in common but he's preparing me not for the Chancellor role but for that of a high-ranking Stateswoman.  <br>" +
              "<br> (Low voice) But we'll see how things turn out in the end… ",
          );
        });
        html(
          '<br><br><strong>Chima:</strong> <em>' +
            "Are we done here? I think it's best to continue our trip, mistress.</em><br><br> Arizona's <strong>" +
            'Affection</strong> toward you has increased! ',
        );
        s.arizonasay += 4;
        text(' ');
        if (s.mastercharm >= 75) {
          html(
            "<br><br><strong>High CHARISMA Bonus!</strong> Arizona's <strong>Affection</strong>" +
              ' toward you has increased! ',
          );
          s.arizonasay += 2;
          text(' ');
        }
        text(' ');
        t.showtalk = true;
        text(' ');
      }
      text(' ');
      if (s.adpos === 2 && t.blockbelow === undefined) {
        html(
          ' <strong>You:</strong> <em>That sounds... a bit ruthless.</em><br><br><strong>Arizona:</strong> <em>' +
            'Perhaps. But look around you; order, stability, they all depend on strength. Without it, everything falls apart. It’s not cruelty; it’s survival.</em>' +
            '<br><br><strong>You:</strong> <em>And you think that justifies ruling with an iron fist?</em><br>' +
            '<br><strong>Arizona:</strong><em>' +
            ' Not an iron fist for its own "glory", but a steady hand to protect what matters – to protect our race. Sometimes the weak need to be guided, even if they don\'t realize it.</em>' +
            '<br><br><strong>You:</strong> <em>' +
            'But we also have to trust in "the people". Having their trust is paramount if we want the republic of Ikaanos to endure another 1,000 years on this planet. Trust brings stability.</em>' +
            '<br><br><strong>Arizona:</strong> <em>' +
            'That all sounds nice but I don’t believe it works in theory. Not when there are so many other factors in play.</em>' +
            '<br><br><strong>Chima:</strong> <em>Excuse me, mistress. I think we have to continue our trip. </em>' +
            ' ',
        );
        s.arizonasay -= 1;
        text(' ');
        t.showtalk = true;
        text(' ');
      }
      text(' ');
      if (s.adpos === 3 && t.blockbelow === undefined) {
        html(
          ' <strong>You:</strong> <em>Alright, where to next, Miss Adler?</em><br><br><strong>Arizona:</strong>' +
            ' <em>' +
            "I'm ready to see the darker sides of Ikaanos. Let's head to Westside and Marston Avenue. Then I think we're done for today.</em>",
        );
        t.showtalk = true;
        html('<br><br>');
        include('Journal');
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.quest_smr === 19) {
      text('  ');
      if (s.adpos3 === 1) {
        text(' ');
        include('DiceRolls');
        text(' ');
        t.charm = true;
        text(' ');
        t.showtalk = true;
        text(' ');
        s.chance = s.mastercharm;
        text(' ');
        s.chance += s.masterbeauty;
        text(' ');
        s.chance /= 2;
        text(' ');
        s.chance = Math.round(s.chance);
        text(' ');
        s.chance += s.arizonasay;
        text(' ');
        if (s.manipulate >= 60) {
          s.chance += 10;
        }
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 30;
        html(
          " You decide to pull up some anecdotes about Westside, while throwing in your best charm, hoping it'll increase Arizona's affection toward you. <br>" +
            "<br><strong>You:</strong> <em>…so yeah, I admit, I've actually tried the Assembly lines once.</em>" +
            '<br><br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html('<br><br><strong>Arizona:</strong> ');
          el('em', {}, () => {
            text(' (Laughs) You have truly risen from the ashes, ');
            show(s.mctitle, '$mctitle');
            text('. I am very, very impressed. You are the epitome of an Ikaanian citizen.');
          });
          html('<br><br> Her <strong>Affection</strong> toward you has increased! ');
          s.arizonasay += 3;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " You fail to get the girl's attention. She looks a bit uneasy, obviously keen on continuing your trip as soon as possible. <br>" +
              '<br><strong>Arizona:</strong> <em>Impressive… Anyway… Where are we now?</em> ',
          );
        }
        text(' ');
        s.adpos3 = 2;
        text(' ');
        t.blockbelow = true;
        text(' ');
      }
      text('  ');
      if (s.adpos === 0 && t.blockbelow === undefined) {
        text(' ');
        delete s.adpos2;
        text(' ');
        delete s.adpos3;
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        html(
          " Your party makes a detour through Crow's End before finally ending up in the northern parts of Westside.  <br>" +
            '<br>' +
            " The change in atmosphere cannot be ignored as the quiet streets of Ikaanos' upper-class districts transform into dilapidated working-class blocks, filled with sot-covered children playing on puddle-filled alleyways and desperate peddlers trying to sell their wares. The most <em>" +
            'physically</em>' +
            " noticeable change is however the shift from Crow's End's lilac-scented air to the sticky smell of chemicals coming from Westside's great Assembly Plant. ",
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>Look at those titanic chimneys. I'm happy we're not living under their shadow.</em> ");
        }
        html(
          '<br><br><strong>Arizona:</strong> <em>' +
            "I have to admit I've never been here before. (Long pause) But I almost like it. The smell… It's the same as in the engine rooms of USS Seneca.</em>" +
            '<br><br>' +
            ' After turning south into the crammed streets that form the border between Westside Heights and Marston Avenue, your path is abruptly blocked by a young girl who steps out from a shadowed alcove. She raises her hands in a pleading gesture, her face drawn and eyes wide with desperation: <br>' +
            '<br><strong>Girl:</strong> <em>' +
            "Mister, Missus, could you please spare a coin or two? My mother's sick and my two little brothers are very hungry. I haven’t eaten for days and our father died years ago. We need help! Please!</em>" +
            '<br><br>',
        );
        if (s.masterint >= 70) {
          html(
            '<div class="green">Intelligence check passed!</div>' +
              " You sense a slight overacting in the girl's behavior.",
          );
        } else {
          text(' She carries herself with a kind of desperation that feels authentic. ');
        }
        html('<br><br> Arizona stops and looks up at you. ');
      }
      text(' ');
      if (s.adpos === 1 && t.blockbelow === undefined) {
        html(
          ' <strong>You:</strong> <em>' +
            "Of course, here's a 20-dollar coin. Run back to your family before someone stronger gets their hands on it.</em>" +
            '<br><br><strong>Girl:</strong> <em>' +
            "Thank you, Sir. You're the best. And you have a very beautiful wife. Moons bless you (smile)!</em>" +
            '<br><br>' +
            " Arizona chuckles at the girl's remarks. As the child slips back into the shadowy alcove, she glances up at you and shakes her head, a wry smile playing at her lips: <br>" +
            '<br>',
        );
        el('em', {}, () => {
          text("Oh, you're too kind for this world, ");
          show(s.mctitle, '$mctitle');
          text(
            '. I believe she tricked you. Those clothes of hers? Not exactly the street-urchin standard. And she looked pretty well-fed in my opinion.',
          );
        });
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>That's almost a day's work at The Assembly Plant. Someone's lucky.</em> ");
        }
        html('<br><br><strong>20 dollars removed from Inventory!</strong> ');
        s.take = true;
        text(' ');
        s.cash -= 20;
        text(' ');
        s.arizonasay -= 1;
        text(' ');
      }
      text(' ');
      if (s.adpos === 2 && t.blockbelow === undefined) {
        html(
          ' <strong>You:</strong> <em>' +
            '(Laughs) You looks fed enough, girl. Would be better if you found honest work than walking around on the streets asking for alms. Step aside!</em>' +
            '<br><br> The girl gives you a hateful glare before darting back into the alcove she came from. <br>' +
            '<br><strong>Arizona:</strong> ',
        );
        el('em', {}, () => {
          text('Good call, ');
          show(s.mctitle, '$mctitle');
          text(". You earned that gold the hard way. Don't give it away like it's nothing.");
        });
        text(' ');
        if (t.aydenhere === true) {
          html(
            '<br><br><strong>Ayden:</strong> <em>' +
              ' (Long pause) I dunno, Miss Adler. You lose more than coin when you turn your heart off.</em><br>' +
              '<br><strong>Arizona:</strong> <em>' +
              "Mr, Rhoades… Kindness is many times a sign of weakness. Gold has to be earned. That's my philosophy. </em>" +
              ' ',
          );
        }
        text(' ');
        if (t.kansashere === true) {
          html(
            '<br><br><strong>Kansas:</strong> <em>' +
              "(Laughs) When it comes to money, my sister’s as tight as a virgin's asshole.</em><br><br><strong>" +
              'Arizona:</strong> <em>(Sighs) May The Moons bleed you dry, Kansas.</em> ',
          );
        }
        text(' ');
        s.arizonasay += 1;
        text(' ');
      }
      text(' ');
      if (s.adpos === 3 && t.blockbelow === undefined) {
        html(
          ' <strong>You:</strong> <em>Shall we continue south, Miss Adler? Before concluding our trip?</em><br>' +
            '<br><strong>Arizona:</strong> <em>That sounds good. Lead the way! My feet are starting to ache.</em>' +
            ' ',
        );
        if (t.kansashere === true) {
          html(
            '<br><br><strong>Kansas:</strong> <em>' +
              '(Laughs) You want me to carry you? Or call for a six-wheel crawler?</em><br><br><strong>' +
              "Arizona:</strong> <em>You'd like that, wouldn't you?</em> ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.quest_smr === 20) {
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        s.adpos2 = 2;
        text(' ');
        s.adpos = 5;
        text(' ');
      }
      text(' ');
      if (s.adpos === 0) {
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        html(
          ' The smell of industrial fumes fades as you make your way south, replaced by a mix of burned wood and the sour stench of open sewers. The atmosphere around you turns darker with abandoned houses leaning at odd angles and makeshift fortifications rising from scavenged scrap, surrounded by cracked avenues and overgrown parks – a disheartening sight of what was once a proud corner of Pre-Severance Ikaanos. <br>' +
            '<br><strong>Arizona:</strong> <em>' +
            " So much potential. All wasted now. I don't think there's much left to salvage in these parts of our city. Might be better to tear it all down and start fresh. </em>" +
            ' ',
        );
        if (t.kansashere === true) {
          html(
            '<br><br><strong>Kansas:</strong> <em>' +
              "I think it's beautiful. There's something romantic about dilapidated cityscapes. I dunno what but it feels… genuine.</em>" +
              ' ',
          );
        } else if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(
            ' <em>' +
              "(Turns toward Arizona's follower, Chima) You seem really alert. Where did you get your training?</em>" +
              '<br><br> Chima immediately answers back, quick and robotic, like an old-world chat bot: <br><br><em>' +
              "Military academy in the city of Hakusan. Tracking, recon, survival. The entire class. My lady Arizona expects precision, and I don’t intend to fail her. She doesn't keep fools at her side.</em>" +
              ' ',
          );
        }
        html(
          '<br><br> Chima suddenly stops, her posture stiffening as her eyes scan the city landscape. <br><br>' +
            "<strong>Chima:</strong> <em>I think we're being followed. Stay alert.</em> ",
        );
      }
      text(' ');
      if (s.adpos === 1) {
        text(
          " You make your way south, more quietly than before due to Chima's warning call, and head into one of Marston's smaller streets which runs parallel to the main avenue.  ",
        );
        if (t.dexterhere === true) {
          html(
            '<br><br><strong>Dexter:</strong> <em>' +
              "Aye. This is my neighborhood. It's not that bad if you know the crowd living here.</em> ",
          );
        }
        html(
          '<br><br>' +
            " Suddenly, out of nowhere, three armed men step out from an alleyway, blocking your way forward. Your heart sinks as you notice how they're brandishing heavy machine guns and coil rifles. <br>" +
            '<br>' +
            ' At a first glance, their patchwork armor and dusty clothes scream raider scum, but the way they move; disciplined and calculated, tells a different story. <br>' +
            "<br> These guys aren't raiders. But they want you to think they are. <br><br><strong>" +
            'Raider in DuraPlate armor:</strong> <em>' +
            "Alright guys, this is Malak's territory. He demands a toll. Come closer. Lower your weapons.</em> ",
        );
        if (t.kansashere === true) {
          html(
            '<br><br><strong>Kansas:</strong> <em>' +
              '(Nods at you, smiling) I got your back bro. Whatever strategy you choose.</em> ',
          );
        }
        html(
          '<br><br>' +
            ' Three more men suddenly emerge from the alley behind you. Now there are six raiders in total, closing in from both sides.  <br>' +
            '<br>' +
            ' Years of training kick in as Chima steps in front of Arizona, not just as a guard, but also a human shield. Her fingers close around her sidearm and she pulls it out with discretion. <br>' +
            '<br><strong>Chima:</strong> ',
        );
        el('em', {}, () => {
          text('Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. Make sure to protect Mistress Adler if I should fall. ');
        });
        text(' ');
      }
      text(' ');
      if (s.adpos === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            "Hey. I don't think that's necessary. We're just on a small tour, heading back up to Westside. No merch to sell. No gold in our pockets.</em>" +
            '<br><br><strong>Raider:</strong> <em>' +
            "(Laughs) Too bad you didn't bring any gold. That means you'll have to pay with your bodies. Kill them!</em>" +
            '<br><br>' +
            ' Without even looking at you, Chima pulls Arizona in between two charred barrels and places herself over her mistress, like a mother eagle guarding her eggs. <br>' +
            '<br><strong>Arizona:</strong> <em>Fuck! I didn’t bring a weapon!</em><br><br><strong>Chima:</strong>' +
            " <em>Take my gun if I'm killed, mistress!</em> ",
        );
        if (t.kansashere === true) {
          html("<br><br><strong>Kansas:</strong> <em>(Laughs) you're messing with the wrong people, guys!</em> ");
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 3) {
        html(
          ' Everything around you turns silent. The heavy smoke from the gunfight makes it look like a mist has just pulled in from the red river, engulfing Marston Avenue in its eerie veil. <br>' +
            '<br>' +
            ' You notice how Chima has managed to kill two of the men from the adjacent alleyway, their bloodied corpses still clinging to smoldering handguns.  <br>' +
            '<br><strong>Chima:</strong> <em>One escaped. Other two are dead.</em><br><br>',
        );
        if (t.genmerc !== undefined) {
          text(' ');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>Maybe we should track him down?</em> ');
        } else {
          html(
            ' <strong>Arizona:</strong> <em>' +
              "We must take out the last guy. These fuckers can't get away with it.</em> ",
          );
        }
        html(
          "<br><br><strong>Chima:</strong> <em>No, we'd just go out on a dead hunt. He's too far.</em><br><br>" +
            ' Chima suddenly walks over to one of the fallen raiders and picks up his weapon - a strange-looking coilgun, clearly disabled by a stray bullet. <br>' +
            '<br><strong>Chima:</strong> ',
        );
        el('em', {}, () => {
          text('Look at this, ');
          show(s.mctitle, '$mctitle');
          text(
            ". I've never seen anything like it before. You recognize the energy cell holder? That old man in red clothes almost killed me with it.",
          );
        });
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          if (s.ranged >= 120) {
            html(
              '<div class="green">Successful Ranged Weapon skill check!</div>' +
                " The weapon is unknown to me but some of its structure is strikingly familiar. I'll carry it back to my house and take a look at it.",
            );
          } else {
            html(
              '<div class="red">Failed Ranged Weapon skill check!</div>' +
                ' I have no idea, Chima. Give it to me, maybe I can find someone who knows more about it.',
            );
          }
        });
        html('<br><br> Chima hands you the weapon, but only after glancing at Arizona, who gives a silent nod. ');
        if (t.aydenhere === true) {
          html(
            '<br><br><strong>Ayden:</strong> <em>' +
              "Looks like a PDW durasteel barrel. The mechanism is completely new to me, though, and I've seen about every weapon there is.</em>" +
              ' ',
          );
        }
        html('<br><br><div class="blink_me"> <strong>Broken coilgun added to Inventory!</strong> </div>');
      }
      text(' ');
      if (s.adpos === 4) {
        html(
          ' <strong>You:</strong> <em>' +
            "Is everyone okay? I think we'll have to make a tactical retreat. I found some interesting items on one of the raiders. I'll take a look at them when I return home.</em>" +
            '<br><br><strong>Chima:</strong> <em>' +
            'Yes. We should immediately escort Miss Adler back to Crystal Heights. This tour is over.</em><br>' +
            "<br> Arizona, who's still pumping with adrenaline, looks up at you with a smile on her face. <br>" +
            '<br><strong>Arizona:</strong> ',
        );
        el('em', {}, () => {
          text(
            "(Shaky voice) It… It was a very good tour, though. What a rush. But don't think I'm a lowly damsel in distress, ",
          );
          show(s.mctitle, '$mctitle');
          text(". I'd put up a good fight if I were armed.");
        });
        text(' ');
        if (t.kansashere === true) {
          html(
            '<br><br>' +
              " Kansas, who's made a quick search of the nearby area to make sure there are no remaining threats, returns to the scene, smiling broadly. <br>" +
              '<br><strong>Kansas:</strong> ',
          );
          el('em', {}, () => {
            text('That was one hell of a battle, ');
            show(s.pcFirstName, '$pcFirstName');
            text('. (Laughs) Did you see that muscular dude, how he almost went up in flames?');
          });
          text(' ');
          t.bro = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 5) {
        html(
          ' <strong>You:</strong> <em>' +
            ' Always an honor, brother. You held your ground like stone. Thanks for everything.</em><br><br>' +
            '<strong>Kansas:</strong> <em>' +
            " Heh. You say that like we're done. I'm certain Raana's got more fights in store for us.</em><br>" +
            '<br> Kansas reaches out and gives you a handshake, silent, but full of appreciation. <br><br>' +
            '<strong>Chima:</strong> ',
        );
        el('em', {}, () => {
          show(s.mctitle, '$mctitle');
          text(' and Lord Adler. Are you ready to move?');
        });
        html(
          '<br><br><strong>Kansas:</strong> <em>' +
            'Yeah. Guess we should head back and raise our glasses. Tour finished. Victory accomplished. Calls for a celebration.</em>' +
            ' ',
        );
      }
      text(' ');
    }
    text('  ');
    if (s.quest_smr === 21) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(
        ' You eventually make it back to Redhaven and follow the main road up to Emerald City.  <br><br>' +
          ' While passing Hamilton Fort, Chima reveals your identities and instructs the gate captain to ready a detachment of twelve dragoons. The riders fall in without question, escorting your party through the Emerald Gate all the way to the Palace District, where the security is sufficient enough for Chima to dismiss them. <br>' +
          '<br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        text('Alright, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          '. Not the safest tour I’ve ever had but I learned more today than I have in months of council meetings. Thank you.',
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          'My pleasure, Lady Adler. Let me know if you need me again soon.</em><br><br><strong>' +
          'Arizona:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Oh, I certainly will. I'm currently the one in debt here and I intend to honor your commitment in helping me. How about a dinner at the golden dragon in a couple of days? ",
        );
        if (s.arizonasay >= 8) {
          text(
            " We can talk about everything that happened and actually enjoy each other's company this time, without dodging bullets. And I may just have a few more things I'd like your help with.",
          );
        } else {
          text('A formal dinner. We need to discuss what happened and we can also talk about your next mission.');
        }
      });
      html(
        "<br><br><strong>You:</strong> <em>Sounds good. Let me know when you're ready.</em><br><br>" +
          ' Arizona nods before she and Chima enter the gates and disappear into the comfort of the palace district. ',
      );
      if (t.kansashere === true) {
        html('<br><br><strong>Kansas:</strong> ');
        el('em', {}, () => {
          text('Another adventure for the books. Thanks for looking out for my little sister, ');
          show(s.pcFirstName, '$pcFirstName');
          text(". (Long pause) So… How about that drink? The Orient? I'd love a dinner and some wine.");
        });
        html('<br><br><strong>Special Kansas dialogue unlocked (The Orient - Dinner)!</strong> ');
        s.kansassay = true;
        text(' ');
      } else if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('My feet are killing me. Should we head back to Redhaven, ');
          show(s.mctitle, '$mctitle');
          text('?');
        });
        text(' ');
      }
      html('<br><br>');
      s.quest_smr = 22;
      include('Journal');
      text(' ');
    }
    text('  ');
    if (s.quest_smr === 99) {
      text(' ');
      if (s.adpos === 0) {
        text('cc');
      }
      text(' ');
      if (s.adpos === 1) {
        text('cc');
      }
      text(' ');
      if (s.adpos === 2) {
        text('cc');
      }
      text(' ');
      if (s.adpos === 3) {
        text('cc');
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.m3scaving === 23) {
    text(' ');
    if (s.adpos2 === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          " I hope I'm not getting too personal asking this but you must have many admirers. Considering your beauty – as well as your title. I read about an engagement a couple of years ago, in The White Herald, you know, the newspaper for common folks. What happened with all that? </em>" +
          '<br><br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        html(
          "Oh, I don't mind getting personal. This night would be terribly boring if we only discussed politics. <br>" +
            '<br>' +
            ' Yeah, I got engaged a couple of years ago - to Telmin Cyker. It was a political marriage, two powerful families trying to consolidate more power. My father and Kalmani Cyker arranged the whole thing.  <br>' +
            '<br>' +
            " Telmin was Kalmani's son. He was your typical emkid type - always surrounded by girlfriends, never shy about courting them. I didn't let it bother me. It's pretty common for lords to keep concubines. <br>" +
            '<br>' +
            ' What did bother me was his complete ignorance and selfishness - especially after one particular night that pushed it over the edge. <br>' +
            '<br>' +
            " Telmin took me to this party - one of those extravagant, grotesque affairs, full of drunk emkids, sons of warlords and merchant kings, all doped up on moons-know-what, indulging in orgies with slaves. The kind of gathering that perfectly fits every stereotype about Ikaanos' corrupt Spheremasters. <br>" +
            '<br>' +
            ' Some of Telmin\'s friends wanted me to participate in one of their carnal "experiments". They more or less forced me, and Telmin was too coward to stop them. He just went into another room. That\'s when I met Chima. She was one of the servants at the party and single-handedly outmaneuvered my assailants, saving me from getting raped. <br>' +
            '<br>' +
            " Later that night, Telmin went up to my room at the mansion where we were staying, eyes glowing from over a dozen drugs running through his system. He said The Moons had ordered him to take my virginity and demanded that I'd offer myself to him.  <br>" +
            '<br>' +
            " I didn't need Chima's help to take him out that night. I was so mad and knocked him out cold and tied him up, like a warrior enslaving his fallen enemy. ",
        );
        if (s.ranged >= 90) {
          text("(Smile) I guess you're pretty familiar with how that works.");
        }
        html(
          '<br><br>' +
            " Later, he woke up, disgraced and humiliated, realizing he'd been beaten and tied up by a teenage girl. I was still furious. But I kept my composure and struck a deal with him; I'd never speak a word about what happened that night, in exchange for him agreeing to annul the engagement. He didn't have much of a choice. <br>" +
            '<br>' +
            " Of course, I lied. I've mentioned this to my father and several trusted friends, which now also includes you, ",
        );
        show(s.mctitle, '$mctitle');
        html(
          '. <br><br>' +
            " After that night, I made a decision - I was going to live as an independent woman. My father wasn't thrilled, of course. The marriage falling through disrupted some of his plans but he had other daughters in his stable for those kinds of deals. And the whole thing actually brought us closer together. He somehow accepted my decision.  <br>" +
            "<br> Telmin ended up marrying Nevada a couple of years later. I wonder how she's doing today. ",
        );
      });
      text(' ');
      s.action11 = true;
      text(' ');
      s.adpos2 = 2;
      text(' ');
      t.blockbelow = true;
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 3) {
      html(
        " <strong>You:</strong> <em>Wait, so you're still a virgin?</em><br><br>" +
          ' Arizona chuckles and looks back at you with confident eyes. <br><br><strong>Arizona:</strong> <em>' +
          "That's a bold question. I guess the answer depends on how you define \"a virgin\". I haven't found any 'man' worthy yet, to give myself to, but that doesn't mean I lack experience.</em>" +
          '<br><br> Arizona takes a sip of wine and looks at you with strange amusement.  ',
      );
      t.blockbelow = true;
      text(' ');
      s.adpos2 = 6;
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 4) {
      html(
        ' <strong>You:</strong> <em>Sounds terrible. Good thing you got him out of your way.</em><br><br>' +
          '<strong>Arizona:</strong> <em>' +
          "Yeah. Good riddance. I've never found anyone worthy and I'm pretty fine living the life I do now. Freedom. Independence. Focused on setting my own goals. And help my father building a mightier… republic. </em>" +
          ' ',
      );
      s.adpos2 = 6;
      text(' ');
      t.blockbelow = true;
      text(' ');
    }
    text(' ');
    if (s.adpos3 === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          'So tell me more about your bodyguard friend, Chima. She seems very loyal.</em><br><br><strong>' +
          'Arizona:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Oh. Chima. My better half (chuckles). We're really tight. She never lets me out of her sight. And she's saved me on many occasions. ",
        );
        if (s.action11 === true) {
          text(
            'First time was during that party I mentioned earlier. She stepped in, like a lioness, and rescued me from a terrible fate. ',
          );
        } else {
          text(
            "I met her during a party – she was a servant who, ehm, helped me with a problem, and she's been at my side ever since.",
          );
        }
        html(
          '<br><br>' +
            ' Her father, Moussa Assiatou, I hope I got his name right, was a merchant lord who got himself into some trouble. After Chima became my friend, Mordecai dismissed all charges against him and he and his daughter are among the most loyal followers of The Adlers today. <br>' +
            '<br>' +
            " (Long pause) It's a prime example of how to make people devoted to you. Kindness and forgiveness are very, very powerful tools. You don't actually have to be righteous to use those powers. ",
        );
      });
      text(' ');
      s.adpos3 = 2;
      text(' ');
      t.blockbelow = true;
      text(' ');
    }
    text(' ');
    if (s.adpos4 === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "By the way, got any updates about our beloved rebel? How's she doing? I guess your father is keeping her busy.</em>" +
          '<br><br> Arizona chuckles and takes another slice of the charuck tail. <br><br><strong>' +
          'Arizona:</strong> <em>' +
          "Yes. My dear father has some very special \"techniques\" that he applies to his subjects. I'd say they're part of an ongoing mind-altering experiment. I don't know exactly what his goals are but they're quite interesting on an academical level, at least. <br>" +
          '<br>' +
          " You did most of the work breaking Aria, and there's barely a trace of that rebel spark left - if you ask me. And I would know, considering she's being transferred to my palace apartment in a few days. Yes, you heard that right. My father is gifting Aria Bianchi to his favorite daughter… to use however she pleases. </em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Wow. That's an exciting turn of events. What are you going to do with her?</em><br><br><strong>" +
          "Arizona:</strong> <em>(Laughs) I can't answer that. Too personal.</em><br><br>" +
          ' Arizona winks at you and continues eating her tail meat. <br><br><strong>Arizona:</strong> <em>' +
          "At least she's back on the surface. Why do you ask? You miss her? You want her back?</em><br><br>" +
          "<strong>You:</strong> <em>Eh, Well. I… guess I'd at least enjoy seeing her again.</em><br><br>" +
          '<strong>Arizona:</strong> <em>' +
          "(Laughs) She's mine now. Maybe I'll allow you to borrow her, if you play your cards right.</em> ",
      );
      s.adpos4 = 2;
      text(' ');
      t.blockbelow = true;
      text(' ');
    }
    text(' ');
    if (s.adpos5 === 1) {
      html(
        ' <strong>You:</strong> <em>How was it like growing up in the Adler family? </em><br><br>' +
          ' Arizona gestures toward the host, making a slight tipping motion with her hand, signaling that Mr. Lembar should bring in a second bottle of wine. She responds after the host has filled your glasses and returned to his post: <br>' +
          '<br><strong>Arizona:</strong>  ',
      );
      if (s.arizonasay >= 6) {
        text(' ');
        el('em', {}, () => {
          html(
            '<div class="green">Successful Affection checker!</div>' +
              ' (Laughs faintly) … Growing up in the Adler family? It was… special to say the least. My father always called me his jewel, and we had a nice, honest relationship to each other. But I was never shaped or groomed into becoming a real power in The Adler House, even if I yearned for it, especially after ',
          );
          if (s.adpos2 >= 2) {
            text('that incident with the Cyker kid.');
          } else {
            text("a failed engagement that ended in a disaster. Although that's another story.");
          }
          html(
            '<br><br>' +
              " I was always envious of my brothers. Ohio, Hawaii, Kentucky… I know this might sound silly but I actually wished I'd been born as a boy when I younger. Seeing them getting all the attention – and the freedom they had. At times, it made me furious.  <br>" +
              '<br>' +
              " Ohio was the smart one. Always punching out perfect comments when my father talked to us. Hawaii is loyal – the High Senator, a perfectly aligned puppet doing Mordecai's business down on the surface. ",
          );
          if (s.courtxp >= 300) {
            text(
              "I should say former High Senator, now that you hold his post. Hawaii has joined our father's mystery cult, like a loyal acolyte, his focus turned to the inner forces of Raana instead of that of human doings.",
            );
          }
          html(
            '<br><br>' +
              " I like Ohio though. He's friendly. And Kansas. I have a very special relationship with him. Complicated but genuine. We've had many fun moments together. <br>" +
              '<br>',
          );
        });
        html(
          ' Arizona takes another sip of wine before continuing: <em> <br><br>' +
            " Eventually I transformed all that envy into something else, accepting the Patriarchy of Ikaanos. I cannot beat Ohio, he's too smart, and I could never reach the senate in a way that would change things. Ikaanos is meant to be ruled by powerful men. I accept that. And even if I believe 'worthy' women should be strong, I am far from a feminist; they live in a delusion, asking for a reality that cannot exist in another 500 years. <br>" +
            '<br>' +
            "  A woman can however be her husband's equal. And if that husband is strong, a wife will also become strong, ruling the world around them while empowering each other. <br>" +
            '<br> </em> Arizona laughs, almost surprised by her long speech. <br><br><strong>Arizona:</strong>' +
            ' <em>' +
            "Eh, sorry, I always derail and take over the conversation with my own stories. But that's what powerful women do.</em>" +
            '  ',
        );
      } else {
        html(
          '<div class="red">Failed Affection checker!</div><strong>Arizona:</strong> <em>' +
            " (Laughs) Are you gonna sell my story to The White Herald? I think that's a too heavy conversation for tonight. Maybe another time. It would take me hours to explain how complicated it was.</em>" +
            ' ',
        );
      }
      text(' ');
      s.adpos5 = 2;
      text(' ');
      t.blockbelow = true;
      text(' ');
    }
    text(' ');
    if (t.blockbelow !== true) {
      text(' ');
      if (s.adpos === 0) {
        html(' You find Arizona in one of the more secluded booths at The Golden Dragon.  <br><br>');
        if (s.masterint >= 60) {
          html(
            '<div class="green">Successful INTELLIGENCE check!</div>' +
              " You also notice Chima seated on a bar stool about 20 yards away, partially concealed in the shadows but positioned with a clear view of the restaurant's entrances.",
          );
        } else {
          html(
            '<div class="red">Failed INTELLIGENCE check!</div>' +
              ' Arizona appears to be alone without any body guards. She really does like to play a dangerous game. ',
          );
        }
        html('<br><br><strong>Arizona:</strong> ');
        el('em', {}, () => {
          text(' ');
          show(s.mctitle, '$mctitle');
          text('. You made it. Please, have a seat. ');
          if (s.arizonacoffee === true) {
            text('(Smiles) You bought me coffee last time we were out. This dinner is on me.');
          } else {
            text("This dinner's on me.");
          }
          text(" I've ordered a 17th century buffet for us. I hope you like bread. ");
        });
        html(
          "<br><br><strong>You:</strong> <em>That's not necessary. I can pay for myself.</em><br><br><strong>" +
            'Arizona:</strong> <em>' +
            " Oh, stop it. The Adlers have a standing pass at this restaurant, even if we rarely come here. But I like it, even if it's far away from the safe haven of The Palace. (Laughs) We both know how dangerous and exciting Ikaanos can be, right?  </em>" +
            ' ',
        );
        delete s.arizonacoffee;
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        addmins(12);
        text(' ');
        s.daycount += 2;
        html(
          " A brief glance from Arizona is all it takes for an army of waiters and waitresses to emerge from the kitchen and serve you a specially-ordered setup of historically inspired meals. You're given two delicious pies, seasoned with expensive herbs, and the finest part of a charuk's tail with Hakusani apples on the side. <br>" +
            '<br>' +
            ' The Head Waiter of tonight, Derrick Lembar, personally decants a rare bottle of Côtes de Rogue, vintage 2470, and pours it into a pewter carafe. <br>' +
            '<br><strong>Derrick:</strong> <em>' +
            "Alright, Lady Adler, let me know if you need anything else. I'll be just a few yards away.</em><br>" +
            '<br><strong>Arizona:</strong> <em>' +
            "Thanks, Mr. Lembar, was it? Prepare another bottle of wine for later. I don't think we need desert.</em>" +
            '<br><br><strong>Derrick:</strong> <em>Of course, my Lady.</em><br><br>' +
            ' The waiter leaves the two of you alone in a haze of delicious smells and eye-pleasing dishes.  ',
        );
      }
      text(' ');
      if (s.adpos === 2) {
        text(' ');
        addmins(18);
        text(' ');
        s.daycount += 3;
        html(
          ' You make an effort to converse with Arizona as you begin eating.  <br><br><strong>You:</strong>' +
            ' <em>So, have you recuperated from our last trip together? That was quite an eventful tour.</em><br>' +
            '<br>' +
            ' Arizona looks up at you with a smile on her face. She responds, after swallowing a large chunk of bread: <br>' +
            '<br><em>Mmmh… I love raisins in sourdough. …  <br><br>' +
            " And yes, our adventure was indeed eventful and very exciting. I haven't had that much fun in years.  <br>" +
            '<br>' +
            ' I spoke with Kansas over the radio earlier today. He\'s a bit concerned the ambush wasn\'t just "random" - that it was actually targeting me. You believe that? </em>' +
            '<br><br><strong>You:</strong> <em>' +
            " Well, I did find a note on one of the raiders - pretty sure I mentioned that before. The contents are troubling, to say the least. I'd definitely call it something worth being 'concerned' about.</em>" +
            '<br><br><strong>Arizona:</strong> <em>' +
            "Yes, I'm aware of it. I haven't discussed the letter with anyone else but you and Kansas. I can't really understand why someone would go through all the trouble of finishing me off though. Unless this \"Snake\" has a personal grudge against me.</em>" +
            '<br><br>' +
            ' Arizona turns silent and helps herself to some charuk tail. She takes a moment to savor the soft, salty meat before continuing: <br>' +
            '<br><em>' +
            " It is alarming, in either case, and that is one of the things I'd like to discuss with you. But let's enjoy this meal first – and each other's company.</em>" +
            ' ',
        );
        if (s.mastercharm >= 70) {
          html(
            '<br><br><div class="green">Successful CHARISMA check!</div> Arizona\'s <strong>Affection</strong>' +
              ' toward you has increased! ',
          );
          s.arizonasay += 1;
          text(' ');
        }
        text(' ');
        s.arizonasay += 1;
        text(' ');
      }
      text(' ');
      if (s.adpos === 3) {
        html(
          ' <strong>You:</strong> <em>' +
            "I hope I'm not spoiling the good mood or anything by steering our conversation into more grave matters but what do you think should be our next step in this whole debacle? You want me to investigate something? You have another task for me? </em>" +
            '<br><br><strong>Arizona:</strong> ',
        );
        el('em', {}, () => {
          text("You're not spoiling anything, ");
          show(s.mctitle, '$mctitle');
          html(
            ". (Smiles) Quite the opposite, actually. Anyway, yes, I'd really appreciate your continued help. We need to figure out who these raiders were, or who sent them to come after us. <br>" +
              '<br>' +
              ' Chima mentioned something about a strange rifle one of the raiders was carrying. She said it looked like it had been stashed somewhere down in Marston Avenue - like it was part of an arsenal intended for our bandit friends. Everything about it points to some kind of setup. <br>' +
              '<br>' +
              " I have a contact, well, it's actually Kansas' contact, that I think could help us. Mr. Stephen Blackwell. He's a scientist living somewhere in Whitehaven, a former tech mogul that's a bit crazy but a real genius, especially when it comes to weapons, electronic devices and stuff like that. <br>" +
              "<br> Go talk to him, but you have to take my brother. Mr. Blackwell won't trust anyone else. ",
          );
        });
        html("<br><br><strong>You:</strong> <em>Alright, I'll see what I can do.</em><br><br>");
        include('Journal');
        text(' ');
        addmins(18);
        text(' ');
        s.daycount += 3;
        text(' ');
        s.masterhunger = 80;
        text(' ');
        s.quest_smr = 27;
        text(' ');
      }
      text(' ');
      if (s.adpos === 4) {
        html(
          ' You share a few interesting topics while finishing off the last dishes of food. <br><br><strong>' +
            'Arizona:</strong> <em>' +
            "Oh, I'm stuffed. I should head back to the palace. Chima's very adamant about our nightly meditation sessions and I can't be too tired. <br>" +
            '<br>' +
            ' But this was fun! Not every day I get to enjoy a meal with someone from outside Emerald City. </em>' +
            '<br><br><strong>You:</strong> <em>' +
            " I had fun too. You're actually pretty interesting - for a Spheremistress.</em><br><br>" +
            ' Arizona laughs before skittering out of the booth. <br><br><strong>Arizona:</strong> <em>' +
            "Oh. And my father sends his regards about the sword. He's very pleased. You might hear more from him about that. </em>" +
            ' ',
        );
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
      }
      text(' ');
      if (s.adpos === 5) {
        html(' You decide to give Arizona a warm, passionate embrace. <br><br>');
        if (s.arizonasay >= 10) {
          html(
            '<div class="green">Successful Affection checker!</div><br><br>' +
              " Arizona responds with a lovingness that catches her off guard. The young woman's face, smiling from the unexpected wave of emotions, looks up at you, and the kiss that follows feels both warm and natural.  <br>" +
              '<br><strong>Arizona:</strong> ',
          );
          el('em', {}, () => {
            text(" You're really special, ");
            show(s.pcFirstName, '$pcFirstName');
            text(
              ". I've never met anyone who feels so… genuine. Thank you - for everything. I'm already looking forward to the next time we see each other.",
            );
          });
          html(
            '<br><br>' +
              ' Arizona suddenly pulls back. The softness in her voice vanishes, replaced by her familiar, guarded tone.  <br>' +
              '<br><strong>Arizona:</strong> <em>' +
              "Oh. Anyway. (Clears her throat) I'll be at the Republic Gardens. Let me know if you find any new information at Mr. Blackwell's place. And don’t forget to bring Kansas.</em>" +
              ' ',
          );
          s.missiontake = true;
          text(' ');
          s.arizonasay += 2;
          text(' ');
          s.arizonakiss = true;
          text(' ');
        } else {
          html(
            '<div class="red">Failed Affection checker!</div><br><br>' +
              ' Arizona responds with a modest hug, her arms wrapping around you just enough to be polite – but still keeping a distance as wide as the Lesano Chasm. <br>' +
              '<br><strong>Arizona:</strong> <em>' +
              "Let me know how it goes at Mr. Blackwell. And don’t forget to bring Kansas. I'll be at the usual place at The Republic Gardens.</em>" +
              ' ',
          );
        }
        html('<br><br><em>Take care now. And good luck.</em> ');
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.m3scaving === 24) {
    text(' ');
    if (s.adpos2 === 1) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.stealth = true;
      text(' ');
      s.chance = s.masterstealth;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance += 10;
      text(' ');
      if (s.masterint >= 60) {
        s.chance += 15;
      }
      text(' ');
      if (s.masterint >= 80) {
        s.chance += 15;
      }
      html(
        ' While Mr. Blackwell is focused on examining the unique weapon, you move a couple of feet to the left and try to slip the paper into your pocket. <br>' +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " The old man doesn't notice anything and you're able to procure the document without being noticed. <br>" +
            '<br><strong>Letter from Amir Hasan added to Library!</strong> ',
        );
        s.take = true;
        text(' ');
        s.blackamir = 1;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br> The old man snaps out from his focus and looks at you with a furious gaze. <br><br><strong>' +
            'Mr. Blackwell:</strong> <em>' +
            "Don't touch my papers you nosy bastard! I have a perfect order – don't move anything around.</em>" +
            '<br><br><strong>You:</strong> <em>' +
            'Oh, it was about to fall down on the floor. Sorry, just trying to help.</em><br><br>' +
            ' Kansas gives you an irritated look and shakes his head discretely. ',
        );
      }
      text(' ');
      t.blockbelow = true;
      text(' ');
      s.adpos2 = 2;
      text(' ');
    }
    text(' ');
    if (t.blockbelow === undefined) {
      text(' ');
      if (s.adpos === 0) {
        html(
          ' You make your way into a large, pre-Severance building occupied by Academy lecturers and students that come from families wealthy enough to harbor their offspring in actual apartments. <br>' +
            '<br>' +
            " The narrow windows let in only a small amount of light from the outside, casting the building's interior in a shadowy vail. <br>" +
            '<br><strong>Kansas:</strong> <em>' +
            "Alright, it's up here, through the stairs. Watch your step. He lives at the top floor. And… Oh, hello!</em>" +
            '<br><br>' +
            " Kansas, who seems even more confident now when he's dressed in the latest emerald fashion, stops walking as he sees a pair of young, female students in one of the stair chambers. The girls are busy going through books and notes, probably preparing for an exam. Kansas presence is duly noted, however, enough for them to give him shy smiles in return. <br>" +
            '<br><strong>Kansas:</strong> <em>' +
            'Eh. Where are we. Ah, just one more floor. … Here it is. Oh, and let me do the talking. This guy\'s a bit odd, if you know what I mean. You have to "take" him in a special way. I\'ve known him for at least ten years.</em>' +
            '<br><br>' +
            ' You stop in front of a wooden door at the end of the top floor. The hallway is quiet, with only two other apartment doors nearby. ',
        );
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        s.knock = true;
        text(' ');
        s.dooropen1 = true;
        html(
          ' It only takes a couple of seconds before a scrawny-looking man in his late 60s opens the door, eyeing you with a suspicious gaze. Judging from his pale face and reddish eyes, the man probably hasn’t slept for days. <br>' +
            '<br><strong>Mr. Blackwell:</strong> <em>' +
            'What? Ah, young Mr. Adler. Finally, a familiar face. What brings you here?</em><br><br><strong>' +
            'Kansas:</strong> <em>' +
            "Oh, Stephen! I'm glad you answered our knocks. I hope you've gotten some help with those prostate problems you mentioned last time we met. I started to worry since I never heard back from you.</em>" +
            '<br><br><strong>Mr. Blackwell:</strong> <em>' +
            "(Peculiar laughter) It's dreadful. But not the worst of my problems. Come in, come in!</em><br><br>" +
            '<strong>Kansas:</strong> ',
        );
        el('em', {}, () => {
          text('This is Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". He's a friend, a fellow adventurer. We're out on a grand quest, trying to uncover the many secrets and wonders Raana continuously throws at us.",
          );
        });
        html(
          '<br><br>' +
            " Mr. Blackwell looks like a walking skeleton as he steps into his apartment, he's really just skin and bones, like he's just a few weeks away from dying. There's an intensity to him that doesn't match the state of his body, however, like an electricity underneath the surface, alive and curious. <br>" +
            '<br><strong>Mr. Blackwell:</strong> <em>' +
            "I don't think I've heard that name before. Can he be trusted? I don't want any rats in here.</em>" +
            '<br><br><strong>Kansas:</strong> ',
        );
        el('em', {}, () => {
          if (s.courtxp >= 200) {
            text('Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(' here is a Senator. You really need to step up your politics, old man.');
          } else {
            text("He's a trustworthy guy, yeah. A true aide-de-camp. My right hand.");
          }
        });
        html(
          '<br><br> The old man mutters something before changing the subject. <br><br><strong>' +
            'Mr. Blackwell:</strong> <em>' +
            "I'm currently working on a very exciting project. That new type of cylinder you gave me last year. It's… of a marvelous design. I've managed to crack the waves it's emitting. At least I know how to collect the data – I still need to decipher it. The trea…</em>" +
            '<br><br><strong>Kansas:</strong> <em>' +
            "You know we're just normal mortals. We can't wrap our heads around all that. You'll get a better response talking to those vats with charuck heads you have over there.</em>" +
            '<br><br><strong>Mr. Blackwell:</strong> <em>' +
            '(Pitched laughter) Oh, they are more alive than one might think! So… You said you needed my assistance? I still owe you one… no, two favors. Having those hanging around messes with my brain tubes. Clearing up some space is good. Space inside. The inside is…</em>' +
            '<br><br><strong>Kansas:</strong> ',
        );
        el('em', {}, () => {
          text(
            '(Interrupts Mr. Blackwell) YES. A favor. I need you to take a look at a weapon and identify its origin. … ',
          );
          show(s.pcFirstName, '$pcFirstName');
          text('!');
        });
        html('<br><br> Kansas snaps with his fingers, motioning you to display the weapon to Mr. Blackwell. ');
      }
      text(' ');
      if (s.adpos === 2) {
        html(
          " You remove the rifle from a duffle bag and place it on the least crammed table in Mr. Blackwell's office. <br>" +
            '<br>' +
            " The scientist starts caressing the weapon with his thin fingers, moving across it like he's just discovered a priceless artifact. <br>" +
            '<br><strong>Mr. Blackwell:</strong> <em>' +
            "…Interesting… (Long pause) See those three triangles to the right underneath the scope. That's a pre-Severance force-gravity launcher that slips the projectile into the PDW reinforced durasteel barrel over here. This is a reverse-engineered overcharged coilgun. House Teresto; you know, those bastards who I used to work for, they have a dozen of these in their arsenal. The only ones that're still in existence. <br>" +
            '<br>' +
            ' They were manufactured at the Boden plant in the former Scandinavian Union. Pretty advanced tech. Circa 2245 to 2250. </em>' +
            '  ',
        );
        if (s.quest_ai >= 13) {
          html(
            '<br><br><div class="green">Successful Quest checker ("In The Name of God")!</div><br>' +
              " You spot a very familiar insignia on a paper that's thrown on the work bench, just a couple of feet away from the rifle. ",
          );
          t.takeamir = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 3) {
        text(' ');
        addmins(12);
        text(' ');
        s.daycount += 2;
        html(
          ' Mr. Blackwell continues examining the weapon in silence for almost three minutes, crooked over it like a hag petting a lost child. <br>' +
            '<br> He eventually straightens his back and looks up at you: <br><br><em>' +
            'Too bad the disruptor array is busted. You need a new unit if you want to repair it. And those arrays are probably busy providing other SCA coilguns with their functionality. <br>' +
            '<br> May I ask where you acquired this weapon, Kansas? </em><br><br><strong>Kansas:</strong> <em>' +
            "We… I got it from a peddler who found it on a raider down in Marston Avenue. A very bad deal. Cost me 750 bucks and it's not of any use considering the thing's broken. I need to talk with those who have these kinds of weapons in their arsenal. Can you help me?</em>" +
            '<br><br><strong>Mr. Blackwell:</strong> <em>' +
            "Ehm… Ooh… You'd probably have to speak with Carl Weber, he's one of the chief engineers of House Teresto's weapons department. Not much of a department, though, mostly museums and laboratories with odd types that don't do much honest work if you ask me. I'm 99.99% certain this weapon came from one of their storage rooms. I've seen and studied them - before I became \"too much\" for House Teresto.</em>" +
            '<br><br><strong>Kansas:</strong> <em>' +
            'I think I know that name. Palace guy. And yeah, you used to work for them, right? House Teresto?</em>' +
            '<br><br><strong>Mr. Blackwell:</strong> <em>' +
            "That I did. Good riddance. I don't miss it. They wouldn't condone my ideas or take me seriously. </em>" +
            '<br><br>' +
            ' Mr. Blackwell raises his arms and gestures toward the various contraptions and other scientific paraphernalia dotting his apartment. <br>' +
            '<br><em>' +
            "Here, I'm able to fully utilize my potential, even if the Academy pension doesn't leave much sway to start any grand experiments or investigations about the fabrics of Raana. </em>" +
            '<br><br> The man takes a deep breath and starts walking toward one of the vats. <br><br><em>' +
            "Oh, Raana, my sweet planet, how I've come to love you. We live in a teeming world full of wonders; but most members of the scientific world just sit in their chairs, smoking cigars, reading those awful magazines that spew out government propaganda, talking about First Wavers and Earth's bleak historical periods. When there's a whole world around them brimming with exciting forces yet to be discovered. <br>" +
            '<br> We possess so little knowledge about the dirt we walk upon, we know so very little… </em><br>' +
            '<br>' +
            ' Kansas picks up the weapon and places it back in the duffle bag, slowly walking backward towards the door, giving you a "he\'s crazy" look. <br>' +
            '<br><strong>Kansas:</strong> <em>(Whispers) He can go on like this for hours.</em><br><br><strong>' +
            'Mr. Blackwell:</strong> <em>' +
            "But there are some who delve into the mysteries – people who dare to venture out into unknown abysses. I've come to know a few of them. They are seekers, yearning for the…</em>" +
            '<br><br><strong>Kansas:</strong> <em>' +
            "Thank you for this, Mr. Blackwell, you no longer owe me any favors. Let me order up a really, really big Prometheus coffeepot as an extra bonus. The one you like. I'll get a runner at it right away. </em>" +
            '<br><br><strong>Mr. Blackwell:</strong> <em>' +
            "No, you fool. I want Hakusani coffee. Not the Prometheus garbage. It's like tea. And yes, that would be very kind of you. I have a project I cannot leave – entering the haze of sleep would bring me out of my flow. It'll take weeks to get it back. So. Yes. Yes! That would be lovely. </em>" +
            "<br><br><strong>Kansas:</strong> <em>I'm on it, Sir. Have a good day!</em><br><br>",
        );
        include('Journal');
        text(' ');
        s.quest_smr = 28;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.m3scaving === 25) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.missiontake = true;
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      html(
        " After making your way past the Republic Security Guards, who still demand that you hand over your weapons, you're escorted into the republic gardens, where you find Arizona meditating under the guidance of her servant Chima. <br>" +
          '<br> The servant gives you an irritated glare as you once again disturb one of their sessions.  <br>' +
          '<br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        if (s.arizonakiss !== undefined) {
          text("Well if it isn't Ikaanos' best kisser. I'm happy to see you again. ");
        } else {
          show(s.mctitle, '$mctitle');
          text('. Welcome back.');
        }
        text(' How are things going?');
      });
      html('<br><br> You spend ten minutes updating Arizona about your latest findings');
      if (s.blackamir >= 2) {
        text(' - including the letter from Amir Hasan');
      } else {
        text(' and the information you got from Mr. Blackwell.');
      }
      html(
        '<br><br><strong>You:</strong> <em>' +
          "So that's where we are at the moment. Still have to question that guy, Mr. Weber, and find out why one of Teresto's coilguns ended up in Marston Avenue.</em>" +
          '<br><br><strong>Arizona:</strong> <em>' +
          "Carl Weber. I know who that is. A powerful man affiliated with House Teresto. He has a lovely wife - a very special woman that's extremely well-educated and who also happens to be my aunt. I heard our father arranged that marriage with House Teresto in exchange for tech upgrades for USS Seneca. (Laughs) He used his sister like a simple commodity. That's my dad. <br>" +
          '<br> Anyway. Good luck with that. </em><br><br>' +
          ' Arizona jumps up on her feet with an exciting look in her face. <br><br><strong>Arizona:</strong>' +
          ' <em>I have something to show you. (Smiles) A surprise. <br><br>' +
          " Chima, you can stay here. I'll be back in a couple of hours.  </em><br><br>" +
          ' Chima gives you a distrustful gaze before looking back at her mistress: <br><br>',
      );
      el('em', {}, () => {
        text("(Strained voice) Of… Course, my Lady. We're not finished so I hope ");
        show(s.mctitle, '$mctitle');
        text(" won't take too long.");
      });
      html(
        "<br><br><strong>Arizona:</strong> <em>I can't guarantee anything.</em><br><br>" +
          ' Arizona gives you a playful wink before taking your hand, guiding you through a patchwork of blooming flower displays. The path leads to a sturdy wooden door, which she opens before saying: <br>' +
          "<br><em>Follow me. We're heading to my bedroom.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' You follow Arizona up through a dwindling stairwell, one floor, two floors, all the way up to the eight floor, where you reach a large hallway with two double doors. <br>' +
          '<br><strong>Arizona:</strong> <em>I live in the Saladin Suite, this way.</em><br><br>' +
          ' Arizona opens the door to the east, which leads into a miniature world full of exotic middle-eastern impressions, smells and decorations. You notice at least two adjacent rooms and an open patio with an impressive view over Ikaanos. <br>' +
          '<br>' +
          " A maid, who's just finished bringing up a fresh plate of exotic fruits, smiles at Arizona as you enter the room. The smile is warm and genuine, almost affectionate. <br>" +
          '<br><strong>Arizona:</strong> <em>You can leave us, Amber. Thanks.</em><br><br><strong>' +
          "Maid:</strong> <em>Of course, mistress. I'll be right outside if you need me for anything.</em> ",
      );
      if (s.fuckskill >= 100) {
        html(
          '<br><br><div class="green">Successful sexual experience checker!</div> There\'s something <em>' +
            'more</em>' +
            " than just a mistress-servant relationship between the maid and Arizona. You can't confirm anything but the rumors that noble girls in Emerald City perform sexual ventures with their chambermaids strengthens your feeling that something's going on.    ",
        );
      }
      html(
        '<br><br>' +
          ' The maid exits through the same way you entered, closing the heavy doors behind her.    <br><br>' +
          '<strong>Arizona:</strong> <em>' +
          "Please, have some daggah apples. I'm gonna slip into something more comfortable.</em><br><br>" +
          " While the suite looks like a 13th century relic, you notice how it's equipped with at least a couple of modernities, like an intelligent light emitter that fires up the moment Arizona enters the raised bedside platform. ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' The apples are soft and cold, with a sweetness that reminds of a ripe mango.  <br><br>' +
          ' While enjoying the fruit, you watch how Arizona slips out of her training outfit and puts on an exotic silk suit.    ',
      );
      s.masterhunger += 4;
      text(' ');
      s.take = 1;
      text(' ');
      if (s.arizonasay >= 11) {
        html(
          '<br><br>' + 'At one occasion, while putting on her top, Arizona turns around and gives you a playful gaze.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(
        ' You decide to leave the fruits alone and focus on watching Arizona, who slips out of her training outfit and puts on an exotic silk suit.    ',
      );
      if (s.arizonasay >= 11) {
        html(
          '<br><br>' + 'At one occasion, while putting on her top, Arizona turns around and gives you a playful look.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' Fitted with her new, exotic attire, Arizona walks over to a divan where she slumps down, eying you: <br>' +
          '<br><em>Are you ready for your surprise?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        " <strong>You:</strong> <em>I can't wait.</em><br><br> Arizona smiles at you and shouts out: <br><br>" +
          '<em>Swallow! Come here.</em><br><br>' +
          " It takes less than five seconds before a very familiar woman steps out from one of the adjacent rooms. It's Aria Bianchi, the former rebel leader, whom you've spent so many days training and <em>" +
          'exploring</em> back at your Redhaven mansion. <br><br><strong>Aria:</strong> <em>' +
          'Mistress. You wa…</em><br><br>' +
          ' Aria turns silent when she notices you. Her face cannot hide the swarm of memories and experiences that light up in her head – all those days down in the dungeon, all the depraved and wild nights spent in your bed. <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text('Oh, ');
        show(s.mctitle, '$mctitle');
        text(". It's… an honor to see you again.");
      });
      html('<br><br>');
      if (s.npc.av11.masterlove <= 49) {
        text(
          ' Aria continues to look at you with mixed emotions, trying her best to keep a calm composure while interacting with the person who sentenced her to her current fate.  ',
        );
      } else if (s.npc.av11.masterlove <= 89) {
        text(
          ' Aria slips into a more expressionless composure, trying her best to show no signs of emotions toward the person who made her end up at USS Seneca. ',
        );
      } else {
        text(
          ' Aria regains her composure and tries hard to suppress her emotions toward you, the person who molded her into the new woman she is today – the person she also came to love, dearly.  ',
        );
      }
      html('<br><br><strong>Arizona:</strong> ');
      el('em', {}, () => {
        text('Here she is, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". Your little project. Miss Bianchi was transferred to me just a couple of days ago. Father has already grown tired of her, focusing on other tasks. It is as if the Bianchi rebellion never took place. Just the kind of  'victory' High Chancellor Mordecai Adler wants. Oblivion.",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' <strong>You:</strong> <em>' +
          "How's life back on the surface, Aria? That's a gorgeous dress by the way.</em><br><br><strong>" +
          'Aria:</strong> <em>' +
          'I am very happy to serve young Mistress Arizona. My new place is… almost like the Moon Heavens.</em>' +
          '<br><br><strong>Arizona:</strong> <em>Almost? You disappoint me, Swallow.</em><br><br><strong>' +
          'Aria:</strong> <em>It was not my intention to dishonor you, Mistress Arizona, I can bend ov…</em>' +
          '<br><br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        html("I'm joking, Swallow. <br><br> Anyway. ");
        show(s.pcLastName, '$pcLastName');
        text(' – I have a new task for you.  ');
      });
      html(
        '<br><br><strong>You:</strong> <em>Yes, Miss Adler?</em><br><br>' +
          " You notice a shiver across Arizona's lips – a mix of excitement and eagerness, like she's about to announce something in front of the senate. <br>" +
          '<br><strong>Arizona:</strong> <em>' +
          "I want you to demonstrate your training skills. I may never have had a sexual encounter directly with another man but I am quite experienced with copulation on a 'theoretical' level. I enjoy watching – I enjoy seeing a man controlling and dominating another woman. And watching you together with The Swallow would be an experience I'll carry with me for the rest of my life.  <br>" +
          "<br> It's a direct, imperial order. </em><br><br><strong>You:</strong> <em>" +
          "(Smiles) I'll do it gladly. You don't have to order me, Miss Adler.</em><br><br>" +
          ' Arizona smiles back at you and moves over to a brightly colored divan next to the bed. <br><br>' +
          "<strong>Arizona:</strong> <em>Alright. I'll just lean back and experience the show.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' Arizona motions Aria towards the bed. The girl complies immediately and removes her top, keeping the silk stockings and arm wraps. <br>' +
          '<br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text('Make my Mistress proud, ');
        show(s.mctitle, '$mctitle');
        text('. Use me in any way you desire. ');
      });
      html(
        '<br><br>' +
          " After undressing, you climb up onto the bed, which is surprisingly hard, even if you doubt the soft sheets wouldn't give anything <em>" +
          "but</em> a good night's sleep. ",
      );
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      if (s.adpos2 === 0 && s.adpos3 === 0) {
        html(
          " You move up next to Aria and feel her shivering breath touching your chest. Your naked bodies create an almost electric air in the room; there's so much energy, so much history, as the two of you once again partake in a bodily union. <br>" +
            '<br><strong>Aria:</strong> <em>(Whispers) You want to take my pussy first? Or my tight asshole?</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' You climb into the center of the bed and grab Aria around her waist, pulling her body up toward you. The girl answers by bending her waist upward, contorting her body with firm muscles that have been molded into perfection, muscles that can provide her Master with whatever position he desires. <br>' +
            '<br>' +
            " The fuck that follows is a delightful experience. You can't ignore that you've missed Aria's soft, young body, and feel a welcoming warmth as you thrust your cock in and out of her pussy. <br>" +
            '<br>',
        );
        if (s.fuckskill >= 90) {
          html('<div class="green">Successful Copulation checker!</div>');
          s.arizonasay += 1;
          text(' Arizona seems enticed, watching the two of you carefully as you perform your carnal exhibition.');
        } else {
          html(
            '<div class="red">Successful Copulation checker!</div>' +
              ' Arizona watches the two of you, curious but otherwise expressionless. ',
          );
        }
        html('<br><br><strong>Aria:</strong> <em>Fuck my pussy, Master. Mmh… Fuck me hard.</em> ');
        if (s.cock >= 3 && s.action11 !== true) {
          html('<br><br><strong>Arizona:</strong> ');
          el('em', {}, () => {
            text("Wow, that thing is really huge. I'm impressed, ");
            show(s.pcFirstName, '$pcFirstName');
            text(". You're certainly well-equipped.");
          });
          text(' ');
          s.action11 = true;
          text(' ');
        }
        text(' ');
        addmins(18);
        text(' ');
        s.daycount += 3;
        text(' ');
        s.adpos2 = 2;
        text(' ');
      }
      text(' ');
      if (s.adpos3 === 1) {
        text(' ');
        t.ass = true;
        html(
          " You place yourself right in front of Arizona, who's kneeling on the floor a couple of yards away, and pull Aria up on your lap, signaling that you want her to offer her ass for the advanced <em>" +
            "eagle spread</em>, hoping it'll impress Lady Adler. <br><br>" +
            ' Aria obeys immediately and pushes her hips backwards, offering her butthole for your ',
        );
        if (s.cock >= 3) {
          text('large');
        }
        html(
          " manhood like she's done so many times before. You notice how the girl feels less heavy than the last time you handled her body – she's obviously lost a few pounds during her days onboard the USS Seneca. <br>" +
            '<br>' +
            " Aria slides down onto your shaft, her ass eating it with a slippery hunger that's all too familiar, and she doesn't stop until her butt-cheeks land comfortably on your upper legs. <br>" +
            '<br>' +
            " The following 20 minutes offer an eye-opening exhibition for Arizona, as you slowly move your hips up and down, fucking Aria's ass, while your hands are busy caressing her clitoris, which is already well-lubricated by her bodily fluids. <br>" +
            '<br>' +
            ' Aria is struck by at least three orgasms, the first after only 30 seconds, and their frantic pulls stimulate you greatly, forcing you to slow down your own thrusts in order to avoid a premature ejaculation – something that would most likely disappoint your noble observer. ',
        );
        if (s.cock >= 3 && s.action10 !== true) {
          html(
            '<br><br><strong>Arizona:</strong> <em>' +
              "Fuck her deep. Fuck her with that large monster of yours. Her ass can barely take it. … It's soo… sexy…</em>" +
              ' ',
          );
          s.action10 = true;
          text(' ');
        }
        text(' ');
        s.arizonasay += 1;
        text(' ');
        addmins(18);
        text(' ');
        s.daycount += 3;
        text(' ');
        s.adpos3 = 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        " Arizona wasn't kidding when she told you she had 'theoretical' knowledge in the field of copulation. A few seconds before you're about to cum, she notices a shift in your composure and shouts out: <br>" +
          '<br><em>' +
          '(Excited moan) Drop your load in her mouth. I want The Swallow to taste her former Master.</em><br>' +
          '<br>' +
          " You throw a glance at Arizona and see how she's slipped her pants off sometime during your session with Aria, using one of her hands to stimulate herself.  <br>" +
          '<br>' +
          " Not wanting to disobey a direct order from the chancellor's daughter, you command Aria down on the floor. The girl opens her mouth willingly, pushes your throbbing hardon into her mouth and places its head right above her tongue. <br>" +
          "<br> After grabbing Aria's head, you drop ",
      );
      if (s.load >= 3) {
        text('eight massive');
      } else {
        text('four');
      }
      html(
        ' loads in her mouth, crying out in a lustful moan as the last squirts leave your cock and fill her world with a very familiar essence. <br>' +
          '<br>' +
          " Aria tilts her head sideways and displays the messy sludge to Arizona, who gives a silent, aroused nod, telling Aria it's okay for her to swallow. <br>" +
          '<br><strong>Aria:</strong> <em>' +
          "Thank you, Mistress. And thank you, Master. I've missed your taste.</em>",
      );
      s.npc.av11.cummouth += 1;
      html(
        '<br><br>' +
          ' Arizona tries to hide a squeak as she falls back over the divan behind her, obviously having reached some form of climax herself.  ',
      );
    }
    text(' ');
    if (s.adpos === 10) {
      html(
        " It takes another minute before you regain your senses, having been catapulted into a world that you thought you'd lost forever. <br>" +
          '<br>' +
          ' Arizona also seems temporarily engulfed by the powerful outburst of energy in the room. She eventually motions for you to sit down beside her on the divan. <br>' +
          '<br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        text('That was amazing, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          '. It felt as if I was there, all those months ago when you worked with her, for REAL. Wow. Thank you. (Laughs) Task accomplished.',
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>It was a flashback for me as well. A truly delightful one.</em>' +
          '<br><br> Arizona smiles and picks up a daggah apple from a nearby table. <br><br><strong>' +
          'Arizona:</strong> <em>' +
          "What we've done here and what I am about to suggest might border on high treason but we both like to live on the exciting side of life, right?</em>" +
          "<br><br><strong>You:</strong> <em>(Laughs) I wouldn't have it any other way, Miss Adler.</em><br>" +
          '<br><strong>Arizona:</strong> <em>' +
          "I think The Swallow has more in store for us. I DON'T think she's reached her full potential. She's exciting but there's something missing. And I don't blame you for that – you were pressed, on a schedule to finish her training for the Chancellor. <br>" +
          '<br>' +
          ' How about taking her back to your household and continue your work? This would also be a token of my appreciation for showing me Ikaanos. And, of course, for saving my life. <br>' +
          '<br>' +
          " She's still mine, so I can lend her out to anyone I see fit. And borrowing her from me would come with some requirements. What do you say? </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 11) {
      html(
        " You savor Arizona's suggestion for a moment before responding: <br><br><em>" +
          " I agree - there are still aspects of Miss Bianchi's mind and body that warrant further attention. Yes. It would be an honor to continue my work.</em>" +
          '<br><br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        text('(Smiles) "My work". You sound like a true artist. That\'s what I like about you, ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          '. <br><br>' +
            " The requirements would of course keep you occupied to some extent. I want you to push her sexual boundaries beyond what they are today. Once that's done, I'd like the chance to enjoy her again… in one form or another. <br>" +
            "<br> Anyway, I think we're done here. This was indeed a pleasure.  ",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 12) {
      text(' ');
      s.dooropen1 = true;
      html(
        " The door leading into the suite suddenly opens and you see how Chima enters the main hallway, carefully and politely, but still with an air of authority that wouldn't come from a normal servant. <br>" +
          '<br>' +
          " Chima looks at you and Arizona sitting together on the couch. Her eyes narrow as she notices how you've partially undressed. They seep with an envy you wouldn't expect from a bodyguard. <br>" +
          '<br><strong>Chima:</strong> <em>' +
          'Is everything okay… Mistress? You were gone longer than I expected.</em><br><br>' +
          ' Arizona smiles up at Chima and responds: <br><br>',
      );
      el('em', {}, () => {
        text("You don't have to worry about me, Chima. Mr. ");
        show(s.pcLastName, '$pcLastName');
        text(" here wouldn't do anything that requires you intervening.");
      });
      html(
        '<br><br><strong>Chima:</strong> <em>I was just… making sure, Mistress.</em><br><br>' +
          ' Arizona sighs and looks at you. <br><br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        html(
          "All this is probably a subtle way for my companion to say that I've not yet finished my meditation session. I should get back downstairs. Just need to have a quick word with Chima first. <br>" +
            '<br> Until we meet again, ',
        );
        show(s.pcLastName, '$pcLastName');
        text('. ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 13) {
      html(
        ' <strong>You:</strong> <em>Always a pleasure serving you, my Lady.</em><br><br>' +
          " You start walking out of the Saladin Suite together with Aria, who's shivering, either from nervousness or excitement, now that she's about to return to the place where it all started. <br>" +
          '<br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.npc.av11.masterlove <= 49) {
          text(" (Nervous gaze) I… I'm honored to… have been given a new chance. ");
        } else if (s.npc.av11.masterlove <= 89) {
          text(' It will be an honor to serve you again, ');
          show(s.mctitle, '$mctitle');
          text('. ');
        } else {
          text(
            " I've missed you dearly, Master. This is… something I never excepted. I can't wait to have your cock inside me again… I will serve you every day for the rest of my life. I promise.  ",
          );
        }
        text(' ');
      });
      html(
        '<div class="storybottom"> <center> <div class="tex16px blink_me"> <strong>' +
          'NEW NPC LOCATION ADDED!<br> (Aria Bianchi, Republic Palace)</strong> </div> </center> </div>',
      );
      s.missiontake = true;
      s.smraria = true;
      s.smrariasay1 = 1;
      s.smrariasay2 = 1;
      s.smrariasay3 = 1;
      s.npc.av11.traitsmr = 100;
      s.npc.av11.traitsub = 100;
      s.npc.av11.traitfem = 0;
      s.npc.av11.traitun = 0;
      s.npc.av11.wear = 'unique';
      s.npc.av11.status = 2;
      s.npc.av11.maxstamina += 10;
      s.npc.av11.aw -= 5;
      s.npc.av11.dex += 5;
      s.npc.av11.prest += 20;
      if (s.npc.av11.lesbian <= 29) {
        s.npc.av11.lesbian = 30;
      }
    }
    text(' ');
    if (s.adpos === 14) {
      html(
        ' <strong>You:</strong> <em>' +
          "I will train you hard, Aria. I intend to honor Miss Adler's wish. And I except nothing but complete obedience while doing it.</em>" +
          '<br><br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.npc.av11.masterlove <= 49) {
          text(' I… am looking forward to that, Master. ');
        } else if (s.npc.av11.masterlove <= 89) {
          text(
            ' I will of course comply, Master. I hope you know I am fully devoted to whatever tasks or ventures you ask of me. ',
          );
        } else {
          text(" (Genuine smile) I will not disappoint you, Master. And I'm very much looking forward to it. ");
        }
        text(' ');
      });
      text(' ');
      s.npc.av11.likesadist += 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 15) {
      text(' ');
      s.npc.av11.masterlove += 10;
      html(
        ' <strong>You:</strong> <em>' +
          "I'm really glad to have you back, Aria. You have been missed by everyone. Alright, follow me. Let's return downstairs.</em>" +
          '<br><br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.npc.av11.masterlove <= 49) {
          text(' That sounds… Great, Master. ');
        } else if (s.npc.av11.masterlove <= 89) {
          text(' Of course, Master. Lead the way. ');
        } else {
          text(" I've missed everyone too. But you the most, of course. I can't express enough how grateful I am. ");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 26) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You summon Kansas to your office and lock the door behind you. <br><br><strong>Kansas:</strong>' +
          " <em>What's the matter? (Laughs) You're gonna punish me?</em><br><br><strong>You:</strong> <em>" +
          "Hah, I'll skip that for now, even if you surely deserve it. … No, it's about this letter I found in Mr. Blackwell's office. I took it without him noticing anything. </em>" +
          '<br><br><strong>Kansas:</strong> <em>' +
          "You stole from Mr. Blackwell? Idiot! He'll notice that and ban us from ever entering his apartment again. He's a very valuable contact.</em>" +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text('Nah. Just blame "Mr. ');
        show(s.pcLastName, '$pcLastName');
        html(
          "\" and say you've kicked 'that awful thief' from your adventure party. <br><br>" +
            ' Anyway, I\'m glad I stole it. The letter mentions Amir Hasan, a guy I investigated some time ago, with the help of the SGPD. He speaks of "cylinders" and I overheard Mr. Blackwell talking to you about that too. Give me some information, Kansas. It might be valuable.  ',
        );
      });
      html(
        '<br><br><strong>Kansas:</strong> <em>' +
          " Hasan. Yeah, that name is familiar. The one who plotted against my father? He wasn't the first, and definitely not the last with that kind of agenda. <br>" +
          '<br>' +
          ' Mr. Blackwell has used my connections with the Transit Department to procure Stargate Cylinders, those odd tubes or whatever it is that someone took from the Celassi Gate a long time ago. He once said they could control the "minds of animals" and that they were the… he used the word "passageway" to "The Being", whoever that is. I heard a rumor there are twelve of them in circulation but I only had access to the ones at TTD.  <br>' +
          '<br>' +
          " I'm a simpleton when it comes to all that, sorry. I can't give you any detailed information. </em>" +
          '<br><br><strong>You:</strong> <em>Maybe Amir is, or was, involved in all this somehow?</em><br><br>' +
          '<strong>Kansas:</strong> <em>' +
          'It might be worth investigating. Probably a dead end – (Laughs) "dead" due to the fact that you destroyed his research.</em>' +
          '<br><br><strong>You:</strong> <em>' +
          "That 'thing' I saw down in his laboratory… It would be very troublesome if there were more, and if someone still has the ability to control them. Worth investigating, in either way.</em>" +
          '<br><br><strong>Kansas:</strong> ',
      );
      el('em', {}, () => {
        text(' I\'ll leave the "noting" to you, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". Consider me your trusted companion, whatever you decide to do. Arizona can be an annoying bitch sometimes, but she's my sister - and I love her. If anyone wants her dead, they'll have to go through me first.",
        );
      });
      text(' ');
      s.blackamir = 3;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 27) {
    html(
      " You climb one of the many hills in Imogen's Barrow to get a better look at Kasey's Crack - a large passage that cuts through the pre-Severance, 100-foot-tall fortification surrounding the city of Ikaanos. While the wall remains mostly intact elsewhere, this breach is one of the city's weak spots, and repeated attempts to rebuild it have all failed. <br>" +
        '<br>' +
        " Some rumors claim that nearby Skyguard Fort captains are paid handsomely by smugglers and other bandit lords to keep Kasey's Crack unrepaired. ",
    );
  }
  text(' ');
  if (s.m3scaving === 28) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.knock = true;
      html(
        ' After knocking on a massive wooden door, a male servant, who clearly recognizes Kansas Adler, admits you into a large foyer dominated by a sitting group that seems to be of a Pre-Severance origin judging from its intricate fabrics. <br>' +
          '<br><strong>Servant:</strong> ',
      );
      el('em', {}, () => {
        text('Mr. Adler. Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. Master Weber will be with you in a minute.');
      });
      html(
        '<br><br>' +
          " It actually takes less than a minute before a middle-aged man enters the room through a double-door. He's dressed in a sand-colored suit and greets you with a familiar smile. <br>" +
          '<br><strong>Mr. Weber:</strong> <em>' +
          'Kansas. Not the man I expected. I thought you were out on that grand tour heading towards New Eden?</em>' +
          '<br><br><strong>Kansas:</strong> <em>' +
          "Mr. Weber. How are you, man? No, I had to attend a family emergency. You know how it is. (Chuckles) I've got lots of sisters and brothers. </em>" +
          '<br><br><strong>Mr. Weber:</strong> <em>' +
          "(Laughs) Oh. I couldn't even imagine. … So, what brings you here? OH! Wait just one second.  <br>" +
          '<br> Louisiana? You can come out and greet our guests. </em> ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " A woman in her mid-20s suddenly steps out from an adjacent room, almost as if she'd been waiting for the order to join you. Her eyes immediately land on Kansas, whom she gives a friendly, warm smile. <br>" +
          '<br><strong>Mr. Weber:</strong> <em>' +
          'Meet Louisiana. My First Wife. I think you know her already, Kansas.</em><br><br><strong>' +
          'Kansas:</strong> <em>Hello aunt. How are things?</em><br><br><strong>Louisiana:</strong> <em>' +
          "(Short pause) Oh, I'm perfectly fine and happy, Kansas. Thank you for asking. How are you?</em><br>" +
          "<br><strong>Kansas:</strong> <em>Couldn't be better, I've ju…</em><br><br>" +
          ' Mr. Weber interrupts Kansas and says: <br><br><em>' +
          "What do you think about her dress, guys? See how it matches her hair color. I'm so happy I found it. This little body of hers is hard to wrap in something that'll highlight its beauty. <br>" +
          '<br> Although we still need to shed a few pounds of that waist of yours, right, wife? </em><br><br>' +
          " You catch a slight twitch at the corner of Louisiana's mouth just before she replies: <br><br><em>" +
          "You say so? I think I'm the only one eating healthy food in this household.</em><br><br><strong>" +
          'Mr. Weber:</strong> <em>' +
          'Eh. We got that ball coming and everything. A wife should make her husband proud. Especially a First Wife.</em>' +
          "<br><br><strong>Louisiana:</strong> <em>Oh, I'm your First Wife? Didn't know that, husband.</em><br>" +
          '<br> Mr Weber gives his wife a displeased look before turning back to you. <br><br><strong>' +
          'Mr. Weber:</strong> <em>' +
          "Anyway. That's not a business these gentlemen are interested in. So, again, how can I help you?</em>" +
          '<br><br>' +
          ' You notice how Louisiana reacts in a strange way after eyeing you for a couple of seconds, like you remind her of someone. ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' You decide to turn around and face Mr. Weber before exiting his house. <br><br><strong>' +
            'You:</strong> <em>' +
            "You really should treat your wife with more respect, Mr. Weber. Very few men are as lucky as you – she's beautiful and humble, two attributes you are sorely lacking yourself. Have a good day.</em>" +
            '<br><br>' +
            ' Louisiana breaks out in a smile and fails to keep a chuckle away. Mr. Weber on the other hand looks at you with absolute rage. <br>' +
            '<br><strong>Mr. Weber:</strong> <em>' +
            "Who is this buffoon, Kansas? Coming here and insulting one of the most powerful men of Ikaanos. I'll make sure he never sets his foot inside the palace again. LEAVE NOW!</em>" +
            "<br><br><strong>Kansas:</strong> <em>Oops. Sorry Mr. Weber. Won't happen again. I promise.</em>",
        );
        s.smugweber = true;
        html(
          "<br><br> Your <strong>Influence (-3,000)</strong> has decreased! <br><br> Louisiana's <strong>" +
            'Affection (+5)</strong> and <strong>Respect (+5)</strong> toward you have increased! ',
        );
        s.credit -= 3000;
        text('   ');
        t.blocked = true;
        text(' ');
        s.adpos2 = 2;
        text(' ');
      }
      text(' ');
      if (t.blocked === undefined) {
        html(' <strong>Kansas:</strong> ');
        el('em', {}, () => {
          text(
            "So, we're just here to ask a couple of questions. My sister was recently involved in an… ambush while we toured Ikaanos with Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          html(
            " here. We could handle it, of course, but found a very unique weapon on one of the raiders. A weapon that was traced back to House Teresto, the guys you're working for. I… We need to find out why this rifle ended up trying to kill one of the Adlers. <br>" +
              '<br> I have it here, hold on. ',
          );
        });
        html(
          '<br><br>' +
            ' Kansas brings out the broken coilgun from his duffle bag and presents it to Mr. Weber. The man studies it silently for a couple of seconds before saying: <br>' +
            '<br><em>' +
            'Yes. I recognize it. Some of the guards on USS Seneca are equipped with the same type of armament – the booster on top of the XL sling here is… quite unique. Not many of these remain. <br>' +
            '<br>' +
            ' We had a… call it an "incident" at one of our labs a couple of weeks ago. Several items were stolen including a batch of coil rifles. We found evidence that this attack was orchestrated by Bianchi rebels, or what\'s left of them. <br>' +
            '<br> I guess that solves your mystery. Is Arizona okay? </em><br><br><strong>Kansas:</strong> <em>' +
            "Yeah. She's fine. Survived without a scratch. </em><br><br>" +
            " Mr. Weber's wife takes a step forward and pats Kansas' shoulder. <br><br><strong>" +
            'Louisiana:</strong> <em>' +
            "That's a relief. But I guess she was in good company. I should come visit her sometime. Catch up on things.</em>" +
            '<br><br> Mr. Weber gives Louisiana a smug look and says: <br><br><em>' +
            "Are you still here? Don't you have a list of chores? (Chuckles) It won't look good with a house in disrepair while you're out chatting with relatives.</em>" +
            '<br><br> Louisiana laughs and replies with the same smug look: <br><br><em>' +
            'You just bought two new whores from Crystal Heights. Put them to use.</em><br><br><strong>' +
            "Mr. Weber:</strong> <em>Oh, they'll be put to use, trust me.</em><br><br>" +
            ' Kansas interrupts Mr. Weber by clearing his throat: <br><br><em>' +
            "Guys, we'll leave you to your domestic concerns in a moment but we need to know if you got any clues or leads at all – I can't sleep until this thing is cleared.</em>" +
            '<br><br><strong>Mr. Weber:</strong> <em>' +
            "No, I'm sorry Mr. Adler but I have no more information to give you. I wish I could be of more help. The only way you can handle this is by going on a murder spree through Celior Forest. That's probably were they're hanging out right now.</em>" +
            '<br><br><strong>Kansas:</strong> <em>Well, alright. Thanks.</em><br><br>' +
            ' Kansas motions discretely at the door, whispering:   <br><br>',
        );
        el('em', {}, () => {
          show(s.pcFirstName, '$pcFirstName');
          text('. We should get going.');
        });
        html(
          '<br><br>' +
            ' The two spouses start another argument when you begin heading out back through the foyer, closely followed by one of the footmen. <br>' +
            '<br>',
        );
        include('Journal');
        text(' ');
        s.quest_smr = 29;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        " You make it out onto the streets of the Palace District again. The breath of fresh air is surprisingly welcome, as if you've just stepped out of a stale dungeon that hasn't been weathered for years.  <br>" +
          '<br><strong>Kansas:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Wow. I feel reborn. It's just as I remembered last time I visited my auntie. I admire her strength – she's a strong woman having to take all that shit every single fucking day. ",
        );
        if (s.adpos2 === 2) {
          text(
            "(Laughs) And you really nailed him, bro. I've wanted to say that myself but I have to keep up my appearances for the sake of House Adler and all that shit. Damn, I really, really like you. You're so fucking cool.",
          );
        }
        html(
          '<br><br>' +
            " Alright. We should report back to Arizona. Looks like we'll be heading out to Celior and kick some rebel ass. If I decide to bring you, that is. Just kidding. We're brothers! ",
        );
      });
      text(' ');
      if (s.adpos2 === 2) {
        html(
          "<br><br>Kansas' <strong>Affection (+3)</strong> and <strong>Respect (+3)</strong>" +
            ' toward you have increased! ',
        );
        s.npc.av48.masterlove += 3;
        text(' ');
        s.npc.av48.respect += 3;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('(Laughs) Sounds good. And yeah, that Weber guy seems to have some issues. ');
        if (s.adpos2 >= 1) {
          text("I just couldn't keep my mouth shut.");
        }
        text(
          " Anyway, tell me more about your aunt. She's… about your age but I guess Revital is to blame for her youthful appearance. ",
        );
      });
      html(
        '<br><br>' +
          ' As Kansas starts walking toward the center of The Palace District, he begins speaking about Louisiana with surprising admiration. <br>' +
          '<br><strong>Kansas:</strong> <em>' +
          '(Laughs) We used to call her Lui when growing up. An extraordinary woman. She had a calmness and wisdom rarely seen in members of the royal court of Ikaanos, most being occupied with either amassing power or fucking their concubines. <br>' +
          '<br>' +
          " She always had an answer to everything, she was more of a mother to us than our real mother, who doesn't even live in Ikaanos anymore, being a senior advisor to some cult leader in New Tokyo. Well, anyway, Lui is, in fact, and not surprisingly, very old and very intelligent. I'd say one of the oldest women alive on Ikaanos. She always held her lineage shrouded in a veil of mystery. Our aunt liked to do that and it added such flair to her character. You wouldn't believe all the rumors she spread about herself to us kids. <br>" +
          '<br>' +
          " I'm still pissed my father decided to marry her off to House Teresto and that Weber guy. I don't know all the details but it had something to do with getting access to tech things on USS Seneca. Something about soft wears or software. Way over my head.  <br>" +
          '<br>' +
          ' In either case, he traded her off like some simple commodity, but the strange thing is that she somehow accepted her fate. She "did it for the family". At least that\'s what I heard… Happened a very long time ago.   <br>' +
          '<br>' +
          " Oh, and a funny anecdote – I know you like those – Lui is the reason her brother, Mordecai, named all his children after US States. US was an old republic back on Earth if you didn't know. Kansas was one of those states. Arizona another, Ohio, et cetera. Also Texas, my twin brother, who's an even crazier nut than I am.  </em>" +
          ' ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 29) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      html(
        " Kansas cracks a few jokes with the footman while you're escorted out to The Republic Gardens once again. <br>" +
          '<br><strong>Kansas:</strong> <em>' +
          'My sister practically lives here. You ever thought about putting up a roof so she can move into the gardens permanently?</em>' +
          '<br><br><strong>Footman:</strong> <em>That request has actually been discussed, my Lord.</em><br>' +
          "<br><strong>Kansas:</strong> <em>I can imagine. Oh! Look who's here.</em><br><br>" +
          ' You spot Arizona and Chima at their usual hangout in the imperial patio, now in the company of a man with a very familiar face. <br>' +
          '<br><strong>Kansas:</strong> <em>Ohio. I thought you were upside?</em><br><br>' +
          ' The sandy-haired man addressed as Ohio leaves the chair he was sitting in and greets his brother in a polite manner, a quick handshake and eyes that peer between you and Kansas. <br>' +
          '<br><strong>Ohio Adler:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Hello, brother. No, I just got back to the surface. Arizona updated me on everything. Tragic. I thought we'd dealt with that rebel menace for good. And this must be ",
        );
        show(s.mctitle, '$mctitle');
        text('.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "That is correct, Sir. Happy to make your acquaintance. And yes, sadly the rebel hydra has many heads, cutting of one or two won't kill the beast.</em>" +
          '<br><br> Ohio utters a slight chuckle and replies: <br><br>',
      );
      el('em', {}, () => {
        text('Well spoken, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ". Arizona mentioned you are a very special man with a unique set of skills and insights. Although I wouldn't expect otherwise from the famous Bane of The Swallow. Allow me to personally thank you for helping my sister, and for saving her life.",
        );
      });
      html('<br><br> Ohio takes your hand and shakes it. <br><br><strong>Ohio:</strong> ');
      el('em', {}, () => {
        text("I'd like a word in private with ");
        show(s.mctitle, '$mctitle');
        text(' here. Could you entertain our sister for an hour or so, Kansas?');
      });
      html(
        '<br><br> Arizona chuckles and replies before Kansas is able to speak: <br><br><em>' +
          "Yes, please do, Kansas. I'm terribly bored. And Ohio here wants to permanently ban me from making new tours in Ikaanos. I'll become the dungah moss of the palace before you know it.</em>" +
          '<br><br><strong>Kansas:</strong> <em>' +
          "(Laughs) I'll revoke that ban, sis. No worries. Okay, let me update you on our latest findings.</em>" +
          '<br><br>' +
          ' Ohio puts his arm over your shoulder, gently steering you away from the patio toward the main hall of the palace.  <br>' +
          '<br><strong>Ohio:</strong> ',
      );
      el('em', {}, () => {
        text("(Smiles) This way, I'll give you a safer tour of our domains, Mr. ");
        show(s.pcLastName, '$pcLastName');
        text(', no rebels attacking from dark alleys, I promise.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' An elite guard opens the gates leading into The Red Hall, a huge ceremonial chamber used by The Chancellor on rare occasions when declaring new edicts and other Senate-overruling enactments.  <br>' +
          '<br>' +
          " Two rows of alabaster pillars lead up to The Red Seat, a gold-plated throne issued by Mordecai when he assumed power in the 2440s. Unfortunately, Mordecai Adler hasn't been down on the surface for over a decade, and the eerie silence in The Red Hall feels as thick as the morning mist that sweeps in over The Docks.  <br>" +
          '<br><strong>Ohio:</strong> <em>' +
          "I feel ashamed I wasn't there myself, I would've really enjoyed thwarting those rebels or whatever they were. A blow against any Adler is a blow against the heart of The Republic. While I am trained in the imperial school of combat, I do consider myself a statesman first, however. <br>" +
          '<br>' +
          " Unjustified violence is so primitive. We humans always tend to choose that option over everything else. A shame. The vision of Pax Ikaanica can barely be applied to the palace district, a small island that holds just a few hundred citizens. It's almost comical. The situation we're in.  </em>" +
          '  ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          " You're right, Lord Adler. The Severance reawakened long-dormant aspects of human nature that only made things worse. Sometimes I question if we even deserve to exist.</em>" +
          '<br><br><strong>Ohio:</strong> ',
      );
      el('em', {}, () => {
        text("I'm happy that we share the same outlook on things, ");
        show(s.mctitle, '$mctitle');
        text('. ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "I actually believe violence is a necessary evil, Lord Adler. Sure, we humans could do a better job sticking together but we have it in our nature to always disagree. It is in our genes. It is in some way our destiny. There's also the constant onslaught from that which is not human. If it weren't for our brave and experienced soldiers, soldiers that grew up fighting for their lives, the monsters from the depths, charucks, dengis, would overrun this city and leave everything in ashes.</em>" +
          '<br><br><strong>Ohio:</strong> ',
      );
      el('em', {}, () => {
        text('(Laughs) You sound just like some of my other brothers, ');
        show(s.mctitle, '$mctitle');
        text(". That could've been said by Kansas or Texas. I understand why you've become such good friends.");
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 3 || s.adpos === 4) {
      html(
        '<br><br>' +
          ' Ohio stops about ten yards away from The Red Seat, which is covered in a thin coat of dust, like a relic in an abandoned museum. <br>' +
          '<br><strong>Ohio:</strong> <em>' +
          "My dream is that we Raanians one day could restore Earth's level of development, even surpassing it. I've spoken with my father about this but he's… too distant, too unindulged in the matters of Raana. That fact is as sad as the violence which keeps humanity thriving. <br>" +
          '<br>' +
          " There's so much we could do. Improve the lives of slaves, making a serious effort to re-connect with Earth and even travel to other planets within the Celassi Star System. <br>" +
          '<br>' +
          ' Anyway, I love to discuss philosophical topics, but I believe we have more serious things to deal with first. Did Mr. Weber tell you anything? Got any leads? </em>' +
          '<br><br>' +
          ' You retell what Weber said, about the rebels, the coil gun and the recent "incident" at the Teresto laboratory, as well as his rather oppressive attitude toward Ohio\'s aunt – a situation Ohio obviously seems aware of.  <br>' +
          '<br><strong>Ohio:</strong> <em>' +
          "Yeah, I don't envy her. He's a first-class asshole. There's a saying going around, \"Teresto pricks\" – and he's the Master Prick. I also believe he's hiding something. I never trusted that guy and I've never actually trusted House Teresto either. They've been swaying for control ever since my father changed (long silence). <br>" +
          '<br>' +
          " You have my blessing to continue searching for clues if you want to help House Adler in uncovering who's behind all this. Blaming it on rebels made me suspicious. They could never orchestrate an attack against a Teresto fortress. That would take at least a hundred men and light up the skies of Ikaanos.  <br>" +
          '<br>' +
          " Talking to Louisiana when he's not around could be a good start – if you want to continue helping House Adler. He's a real workaholic so I presume she's left alone at mornings and afternoons. I'll use my channels to tell her you're coming for a visit but wait until tomorrow before doing anything, alright?  </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            "I don't want to sound greedy here, helping House Adler has been an honor, but it has also been a costly endeavor. Will I get reimbursed in some way for all this?</em>" +
            "<br><br> Ohio smiles at you, like he's been waiting for the question. <br><br><strong>Ohio:</strong>" +
            ' ',
        );
        el('em', {}, () => {
          text('Of course, ');
          show(s.mctitle, '$mctitle');
          text(
            ", you don't have to worry about that. I'll arrange for some supplies to be put together that I hope can mitigate the economic damage our House's unforeseen debacles have caused you. ",
          );
        });
        html('<br><br>');
        s.ohioreward = true;
        html('<strong>Supply option added (Imperial Palace)!</strong> ');
        s.adpos2 = 2;
        text(' ');
        t.blocked = true;
        text(' ');
      }
      text(' ');
      if (t.blocked === undefined) {
        html(
          " <strong>You:</strong> <em>Sure. I'll see what I can do.</em><br><br><strong>Ohio:</strong> <em>" +
            'Excellent. I knew House Adler could count on you.</em><br><br>' +
            ' Ohio shakes your hand one more time, sporting an almost diabolical smile. <br><br><strong>' +
            'Ohio:</strong> ',
        );
        el('em', {}, () => {
          text("I'm also a workaholic. There's lots to do, lots of things to accomplish. Take care, ");
          show(s.mctitle, '$mctitle');
          text(
            '. You better go fetch Kansas before he starts a shooting practice session in the republic gardens. Yes, that has actually happened. And not only once.',
          );
        });
        s.quest_smr = 30;
        html('<br><br>');
        include('Journal');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        " You head back to Arizona and Kansas only to find that they're no longer in The Republic Gardens – only Chima is left, collecting some books and tiding up the place.  <br>" +
          "<br> She stops what she's doing when you return and eyes you with a confident gaze. <br><br><strong>" +
          'Chima:</strong> ',
      );
      el('em', {}, () => {
        html(
          'Welcome back, Sir.  <br><br>' +
            ' Arizona was wanted elsewhere. Preparing for an upcoming ball. Kansas is waiting for you at the palace gates. <br>' +
            '<br>' +
            " (Long pause) I guess it's also in order to thank you for helping my Mistress. It was a close call. Some bullets were just an inch away from penetrating her body. <br>" +
            '<br> I must however caution you, ',
        );
        show(s.mctitle, '$mctitle');
        text(
          ". If you try anything funny, and if you attempt to hurt Arizona, you'll have to deal with me personally. I'd also advice you to stop interacting with her in any way that is not professional. ",
        );
      });
      html(
        '<br><br>' +
          " There's a taint of jealousy in Chima's voice, that's she having trouble keeping under control. <br>" +
          '<br><strong>Chima:</strong> <em>Are we clear?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' <strong>You:</strong> <em>' +
          "You seem every overprotective about your mistress. Like you're almost her partner. (Laughs) Maybe I've stepped on someone's toes? Wasn't my intention, but I'm not going to hold back on any \"interactions\" just because you say so. <br>" +
          '<br>' +
          " I can protect Arizona, and I will care for her whatever situations I find myself in. I could even care for you, if you'd need my protection. But I can't say I'm very happy with your attitude.  </em>" +
          "<br><br> Chima's expression turns even more sour as she responds: <br><br><em>" +
          "I am in no need of protection. Neither is Arizona. We have everything under control. I'll keep my eyes on you, trust me.</em>" +
          '<br><br>' +
          ' Chima hurries away from the patio and disappears into the dense foliage of The Republic Gardens. ',
      );
      s.chimabad = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        ' <strong>You:</strong> <em>' +
          "Understood, Chima. It was not my intention to come in and disturb anything. I'll think about what I say and do in the future. I value our friendship, even if it has just only begun.</em>" +
          '<br><br><strong>Chima:</strong> <em>' +
          'Good. As I said, Kansas in waiting for you at the gates. You should leave the palace and continue with whatever task Ohio has for you. Have a good day.</em>' +
          '<br><br><strong>You:</strong> <em>Same to you, miss.</em><br><br>' +
          ' Chima hurries away from the patio and disappears into the dense foliage of The Republic Gardens. ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 30) {
    text(' ');
    if (s.adpos2 === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "The sister of Mordecai Adler. Yes, I'm not surprised that you knew my great grandfather. You must be older than him.</em>" +
          '<br><br> Louisiana smiles and responds: <br><br><em>' +
          "Ah. You're clever. Seems I'm in good hands. (Long pause) I'm not immortal, mind you, just lucky so far, with still some time left before the Revital deterioration kicks in. My age is a blessing or a curse depending on your world views, but I guess especially depending on how much of humanity you can actually \"take\". It's been a long ride and I believe I'm in no way near the end of it.</em>" +
          '<br><br> Louisiana speaks in a manner that feels almost <em>alien</em>' +
          '. Her manners, her facial expressions, even the way she walks are like something out of an old Pre-Severance movie, both scary and intriguing. <br>' +
          '<br><strong>You:</strong> <em>Some say Mordecai Adler was actually born on Earth. Is that true?</em>' +
          '<br><br><strong>Louisiana:</strong> <em>' +
          "(Laughs) Oh, that mystery follows him like a cloak. We of the old world kind of like it that way, maybe it's hard for you to understand. I can say however that we were part of the colonization of Raana, even if the colonization department was terminated 20 years after The Severance. I still hold memories of a different Raana, even if they are very faint, like a dream you're about to forget after waking up. But I remember the starships coming and going, the strange, ionized smell that fills a vessel as it passes through a stargate and the opportunistic world that once was.</em>" +
          '<br><br>' +
          ' Louisiana takes a sharp turn into an alley as you approach the Old Court, walking up through the Imperial Street. She continues speaking with the same strange air of <em>' +
          "something</em> that doesn't fit the timeline you share with her. <br><br><strong>Louisiana:</strong>" +
          ' <em>' +
          'I also remember another side of my brother, when we were both active SWG researchers – proud to be the forefront of investigating and incorporating alien technology, we were the vanguard of humanity as it spearheaded itself into the cosmic community shared by thousands of other intelligent lifeforms.  <br>' +
          '<br>' +
          ' All that is gone now. What remains is just a faint afterimage of something that once dictated your life and now is out of your reach. </em>' +
          ' ',
      );
      s.adpos2 = 2;
      text(' ');
      t.blocked = true;
      text(' ');
    }
    text(' ');
    if (s.adpos3 === 1) {
      html(' <strong>You:</strong> <em>xx</em> ');
      s.adpos3 = 2;
      text(' ');
      t.blocked = true;
      text(' ');
    }
    text(' ');
    if (t.blocked !== true) {
      text(' ');
      if (s.adpos === 0) {
        html(
          " Just as you're about to climb the stairs of House Weber, a familiar face emerges quietly from the door, shutting it carefully behind her. <br>" +
            '<br><strong>Louisiana:</strong> ',
        );
        el('em', {}, () => {
          text('Hello ');
          show(s.pcFirstName, '$pcFirstName');
          text(
            ". I was alerted by a bird from the palace that you were coming. It's better we go for a walk and have our conversation on the streets. My husband's footmen and maids are way too loyal, and I know he's installed recording devices in his house. ",
          );
        });
        html(
          '<br><br>' +
            ' The woman motions you to follow her with a determination rarely seen among the noble wives of the palace district. <br>' +
            '<br>',
        );
        el('em', {}, () => {
          html(
            "This way. Less eyes out here, believe it or not. Everyone's too busy plotting or screwing around, making the palace streets as quiet as the back alleys in Westside during working hours. <br>" +
              '<br> You remind me of someone by the way. Of course, I know who you are, ',
          );
          show(s.mctitle, '$mctitle');
          text(', but you must be the child of Hansor ');
          show(s.pcLastName, '$pcLastName');
          text(". About three or four generations back? I'm afraid I didn't have time to study the census records. ");
        });
        html(
          '<br><br><strong>You:</strong> <em>Ehm, well, yes, that was my great grandfather.</em><br><br>' +
            '<strong>Louisiana:</strong> <em>' +
            "Great Grandfather, of course. You look young for your age. … I knew him. Very dearly, in fact. Although to tell you the truth, I've made quite a few acquaintances in my life.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            "I guess, ehm, that bird from the palace must've told you what I'm investigating. Maybe you can help me? There's someone or something that wants House Adler destroyed and I need all the information I can get my hands on. Kansas and I have been running around in circles with no real clues to go on.</em>" +
            '<br><br> Louisiana stops close to an alcove and gives you a serious gaze. <br><br><strong>' +
            'Louisiana:</strong> <em>' +
            "Okay, look. I've always been loyal to House Adler, marrying one of the top scientists at House Teresto was an expression of that loyalty. Maybe they're making a move, I don't know, but I have something for you that could shed light on everything and help you and young Kansas to move forward. I have no true loyalty to my husband. He is just another obstacle I'll eventually overcome on my long, dreadful journey through the history of humankind. </em>" +
            '<br><br> Louisiana hands you a small storage device, looking to be of pre-Severance origin.  <br>' +
            '<br><strong>Louisiana:</strong> <em>' +
            "This device is encrypted but I know it contains all his personal files and projects. Maybe you can find something of importance if you manage to hack it. It's a copy so he won't miss it. I have access to his office because he believes I'm too dumb to cause any real damage. This device won't be missed. All tracks are covered.</em>" +
            "<br><br><strong>You:</strong> <em>Thank you, Lui. If I'm allowed to call you that.</em><br><br>" +
            '<strong>Louisiana:</strong> <em>' +
            "(Laughs faintly) Oh, you're allowed to, dear. No worries. You're practically family (wink). Let's head different ways from here. And good luck.</em>" +
            '<br><br> Louisiana walks away with a calm dignity, not waiting for you to say goodbye.  <br><br>' +
            '<strong>Encrypted storage device added to Inventory!</strong><br><br>',
        );
        s.take = true;
        include('Journal');
        text(' ');
        s.quest_smr = 32;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.m3scaving === 31) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You summon Kansas to your living room and ask him to sit down so you can talk about your next move. <br>' +
          '<br><strong>Kansas:</strong> <em>' +
          "No, I can't sit. This is too exciting. These papers, they're suggesting some sort of… experiments going on at a Watery Eyes facility? I think I know what they're talking about – there's an officially abandoned Teresto building in the industrial complex bordering Stokke Hills.</em>" +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.quest_ai >= 12) {
          text(
            'Yes. And I have some "experience" regarding these experiments when I was investigating Amir Hasan. I told you about that. It\'s not good. I thought I shut all of it down after raiding the laboratory in Celior. ',
          );
        } else {
          text("Yeah. This doesn't sound good. Experiments, test subjects… apes? Baneclaws? What the fuck's going on?");
        }
        text(' ');
      });
      html(
        '<br><br> Kansas places himself next to the fireplace, eyeing its flames with a thoughtful gaze. <br>' +
          '<br><strong>Kansas:</strong> <em>' +
          "We need to take action. And that action has to be firm and resolute. I guarantee you a carte blanche, we don't have to worry about reprisals from Skyguard or The Palace if we strike it. Because it has to be done.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "Well, we have to take action. I don't know about a strike – that's the last option if everything else fails. We can stake the place out and see if there's an opening to talk to whomever's running the place.</em>" +
          '<br><br><strong>Kansas:</strong> ',
      );
      el('em', {}, () => {
        text('Talk? Are you serious? Should we talk them out of it? I thought more of you, ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          ". Well, alright, you're the commander in all of this. I'm gonna hold my finger on the trigger, in either case, ready to blast them away unless they fall on their knees and agree to be escorted to the palace holding cells. <br>" +
            '<br>' +
            " Oh, and we shouldn't bring a full crew. It's too obvious. We need the surprise. Take me and ONE other comrade.  ",
        );
      });
      html(
        "<br><br> Kansas' <strong>Respect (-1)</strong> and <strong>Affection (-3)</strong>" +
          ' toward you have decreased! ',
      );
      s.npc.av48.respect -= 1;
      text(' ');
      s.npc.av48.masterlove -= 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Yes! They're gonna feel this. The ground will tremble all the way to Teresto HQ. Those bastards won't get away with this.</em>" +
          '<br><br><strong>Kansas:</strong> <em>' +
          "(Smiles) I'll be happy to fight along your side, brother! Let's go!  <br><br>" +
          " Oh, by the way, I think it's best if we only bring a small crew. Take me and ONE other fighter. A good one. Make sure he or she is properly armed.</em>" +
          "<br><br> Kansas' <strong>Respect (+3)</strong> toward you has increased! ",
      );
      s.npc.av48.respect += 3;
      text(' ');
    }
    text(' ');
    if (s.adpos >= 1) {
      s.quest_smr = 35;
      html('<br><br>');
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 32) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.chance = -5;
      html(
        ' <strong>Kansas:</strong> <em>' +
          "I had an errand here a couple of years ago, weapons-related. But that's before all this test-subject stuff. Back then, this place was just a usual Teresto holding facility with lots of lazy guards and crates filled with wholesome explosive content.  <br>" +
          '<br> The entrance is right here, behind this alley. Follow me. </em><br><br>' +
          ' Kansas darts into a smaller passageway, scaring off some squatters who were just about to make camp in a nearby alcove, and stops at a rough but seemingly intact high-tech durasteel gate. <br>' +
          '<br><strong>Kansas:</strong> <em>No guards. Strange. (Laughs) Not even a footman to greet us.</em>' +
          '<br><br> Kansas studies the door for a minute before turning back to you. <br><br><strong>' +
          'Kansas:</strong> <em>' +
          "Looks like we'll need to hack it. Keypad's still intact. Door's bolted. You got a device for that? Blasting it open will draw too much attention.</em>" +
          '<br><br>' +
          ' Your brother-in-arms seems right. After examining the door, you conclude that a hacking device or a 2 kiloton Stellaris missile are your only options to get through the obstacle in front of you. ',
      );
      if (t.genmerc !== undefined && t.genmerc !== 'Kansas') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>You two try and get through the door. I'll keep a lookout in the alley.</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text('  ');
      if (s.open !== true) {
        t.inspectdoor = true;
        el('div', { class: 'future' }, () => {
          include('Terminal');
          text(' ');
          if (s.execute === false) {
            html(' <b><center>PLEASE ENTER ACCESS CODE.<br> PRESS ENTER TO EXECUTE.</center></b> ');
          }
          text(' ');
          if (s.execute === true) {
            text(' ');
            if (s.string1 !== -1 && s.string2 !== -1 && s.string3 !== -1 && s.string4 !== -1) {
              text('  ');
              if (s.string1 === 1 && s.string2 === 4 && s.string3 === 5 && s.string4 === 3) {
                html(' <b><center>CODE ACCEPTED!<br> ACCESS GRANTED.</center></b> ');
                s.open = true;
                text(' ');
                s.gateopen = true;
                text(' ');
              } else {
                html(' <b><center> ACCESS DENIED - RESETTING CODE. <br>PLEASE TRY AGAIN. </center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
                audio('denied', 'play');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.execute === true) {
              text(' ');
              if (s.string1 === -1 || s.string2 === -1 || s.string3 === -1 || s.string4 === -1) {
                html(' <b><center>ACCESS CODE TOO SHORT.<br> RESETTING.<br>PLEASE TRY AGAIN.</center></b> ');
                s.string1 = -1;
                text(' ');
                s.string2 = -1;
                text(' ');
                s.string3 = -1;
                text(' ');
                s.string4 = -1;
                text(' ');
                s.execute = false;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br><br><br>');
          el('center', {}, () => {
            el('h3', {}, () => {
              el('b', {}, () => {
                text(' ');
                if (s.string1 >= 0) {
                  show(s.string1, '$string1');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string2 >= 0) {
                  show(s.string2, '$string2');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string3 >= 0) {
                  show(s.string3, '$string3');
                } else {
                  text('_');
                }
                text(' - ');
                if (s.string4 >= 0) {
                  show(s.string4, '$string4');
                } else {
                  text('_');
                }
                text('  ');
              });
            });
          });
        });
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong>Kansas:</strong> ');
      el('em', {}, () => {
        text("You're a star, ");
        show(s.pcFirstName, '$pcFirstName');
        text('. Follow me!');
      });
      html(
        '<br><br>' +
          ' Kansas heads into an eerily quiet hallway, filled with debris, graffiti and broken concrete. It is very similar to all the other deserted buildings found in Watery Eyes. <br>' +
          '<br><strong>Kansas:</strong> <em>' +
          "Are we even at the right location? Doesn't look like a laboratory. This place used to be a guard holding room last time I was here.</em>" +
          ' ',
      );
      if (s.masterint >= 80) {
        html(
          '<br><br><div class="green">Successful INTELLIGENCE check!</div>' +
            " You suspect the air of desolation is just a charade, judging from recent scrape marks on the floor, as well as the randomness and age of the graffiti covering the hallway's walls. Even the bricks of concrete seem oddly placed. <br>" +
            '<br><strong>You:</strong> <em>' +
            "Someone wanted to MAKE you think that, Kansas. Look. The graffiti was made just a year or two ago. By the same guy, obviously, judging from its style. And it doesn't mean anything – it's just random gibberish. And the scrape marks on the floor. See. Something heavy has recently been moved through here – heavier than what any scavenger would be able to pull with his hands. <br>" +
            '<br> We should take a look around. </em> ',
        );
        if (t.genmerc !== undefined && t.genmerc !== 'Kansas') {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>Smart. I… kind of noticed that too.</em> ');
        }
        text(' ');
      } else {
        html(
          '<br><br><strong>You:</strong> <em>' +
            "You're right. Strange. Let's have a look around. Maybe we can find some clues about what happened. Guess you gave me the wrong address idiot (laughs).</em>" +
            "<br><br><strong>Kansas:</strong> <em>Yeah. This one's my fault. Sorry, bro.</em> ",
        );
      }
      text('   ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      if (s.stampoints >= 5) {
        s.stampoints -= 1;
      }
      text(' ');
      include('DiceRolls');
      text(' ');
      t.int = true;
      text(' ');
      s.chance = s.masterint;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 40;
      html(' You spend some time investigating the hallway. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " You follow a set of scrape marks that end at a robust concrete wall. After studying the surface of the wall, you find that it's made of wooden planks, pained to make it look like concrete. <br>" +
            '<br>' +
            ' A firm nudge is all it takes to slide the wall to the side, uncovering a dark passageway that leads further into the building. <br>' +
            '<br><strong>Kansas:</strong> ',
        );
        el('em', {}, () => {
          text("You're like Sherlock Holmes, ");
          show(s.pcFirstName, '$pcFirstName');
          text(". I'm impressed. Let's go.");
        });
        text(' ');
        if (t.genmerc !== undefined && t.genmerc !== 'Kansas') {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (t.genmerc === 'Bud') {
              text("Yeah. Who's the best bro. ");
              show(s.pcFirstName, '$pcFirstName');
              text(' fucking rocks.');
            } else {
              text("I'll cover our backs.");
            }
          });
          text(' ');
        }
        text(' ');
        s.missiontake = true;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br> You fail to find anything of interest.  ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' You step through the passage and head into a pitch-black corridor that looks as deserted as the main hall behind you. Faint scrape marks, identical to those seen outside, trail along the floor, leading deeper into the heart of the complex. <br>' +
          '<br><strong>Kansas:</strong> <em>' +
          "It's strange. Why go through all this trouble hiding it? I still believe we're in the wrong building.</em>" +
          ' ',
      );
      if (t.genmerc !== undefined && t.genmerc !== 'Kansas') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('(Whispers) ');
          if (t.genmerc === 'Bud') {
            text("Doesn't matter. I love going on adventures with you guys. We're the fucking raddest team ever.");
          } else {
            text("Well, something's going on here, and I don't think we're in a bootlegger's hideout. ");
          }
        });
        text(' ');
      }
      html(
        '<br><br>' +
          ' You walk about 20 yards before reaching a sturdy double door at the end of the corridor. <br><br>' +
          "<strong>Kansas:</strong> <em>Can't see any locks. I'll open it. Carefully… </em> ",
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        " The decaying atmosphere transforms abruptly as you step into the next room. Instead of broken concrete and scattered debris, the view in front of you is like something you'd usually only find up on USS Seneca – lights, computers and cables, with four strange-looking vats that resemble nanite-growing tubes, only that they're larger, large enough to fit a human being. <br>" +
          '<br>' +
          " There are four men standing further inside the room, one of them is Mr. Weber, who's discussing something with two armor-clad security guards. <br>" +
          '<br>',
      );
      if (s.masterint >= 80) {
        html(
          '<div class="green">Successful INTELLIGENCE checker!</div>' +
            " You're able to hear their conversation. <br><br><strong>Mr. Weber:</strong> <em>" +
            'Take the two remaining crates into the laboratory. I also need the SN Module up and running later tonight.</em>' +
            '<br><br> One of the armored guards responds with an almost robotic voice: <br><br><em>' +
            'Yes, Master.</em><br><br><strong>Mr. Weber:</strong> <em>' +
            'And do it now. I want to try it before the next test subject arrives.</em><br><br>' +
            ' Weber then turns toward the third man, a civilian, by the looks of it, dressed in a blue lab suit: <br>' +
            '<br><em>' +
            "And what about that door glitch? Probably some squatters trying to punch the right combination again. I'll send S2 and S4 to check it out.</em>" +
            '<br><br> The man eyes a terminal for a couple of seconds before responding:  <br><br><em>' +
            'Are you expecting visitors, Doctor Weber? According to the log, the security door was open for a couple of seconds. Might of course be a glitch, as you say. We need to replace the keyframe with a new one.</em>' +
            '<br><br><strong>Mr. Weber:</strong> <em>' +
            "Hmm. No, I'm not expecting anyone. I'll head back and sort it out.</em> ",
        );
      } else {
        html(
          '<div class="red">Failed INTELLIGENCE checker!</div>' +
            " Unfortunately, you're unable to hear what they're saying.",
        );
      }
      html('<br><br><strong>Kansas:</strong> ');
      el('em', {}, () => {
        text("(Whispers) Let's confront him. Before more muscle arrives. Or is this too much for you, ");
        show(s.mctitle, '$mctitle');
        text('?');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' You decide to step out into the room and confront the group, mustering as much confidence as you possibly can. <br>' +
          '<br><strong>You:</strong> <em>' +
          "Mr. Weber. Didn't expect to find you here. What's this place? I have some questions I need you to answer.</em>" +
          '<br><br>' +
          " The men react as if you've just caught them in a bank heist; the soldiers pull their high-tech rifles and point them at you, while Mr. Weber steps back, his face painted in shock and anger. <br>" +
          '<br><strong>Mr. Weber:</strong> ',
      );
      el('em', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text('? Kansas? Oh. (Shakes head) You fools. Kill them!');
      });
      html(
        '<br><br><strong>Kansas:</strong> <em>Weber! Wa…!</em><br><br>' +
          ' Kansas is cut short by the deafening discharge of a coilgun. ',
      );
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' The scene turns eerily quiet, except the quiet hum of high-tech electrical devices.  <br><br>' +
          '<strong>Kansas:</strong> <em>' +
          'Fuck. Weber escaped into the other room. We have to chase after him! Is everyone okay?</em> ',
      );
      if (t.genmerc !== 'Kansas') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Yeah. I think so. Damn, those armors were hard to penetrate.</em> ');
      }
      html(
        '<br><br>' +
          " Suddenly, a loud clang of metal striking metal is heard from beyond the closed door. It's loud, sounding like something from a construction site. <br>" +
          '<br><strong>Kansas:</strong> <em>Go, go!</em> ',
      );
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      s.dooropen2 = true;
      html(
        ' You push through the metal door and enter a large holding area – probably the main loading hall of the laboratory. <br>' +
          '<br>' +
          " There, you see a terrifying sight, like something out of a pre-Severance movie. Standing in front of you is a colossal machine, worn and old but obviously still functional, judging from the loud squeaking sounds coming from its arms as it's powering up. <br>" +
          '<br>',
      );
      if (s.tech >= 60) {
        html(
          '<div class="green">Successful Science checker!</div>' +
            " The mechanical horror in front of you is a pre-Severance battle mech, once used to combat the wild monstrosities from Raana's jungles. Rumors say the last ones are no longer operational, stoved away in hidden armories, their secrets lost in time.",
        );
      } else {
        html('<div class="red">Failed Science checker!</div> You\'ve never experienced anything like it before.');
      }
      html("<br><br> You're able to see how Mr. Weber has climbed into the machine's cockpit. ");
    }
    text(' ');
    if (s.adpos === 9) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.masterwill <= 79) {
          text('(Shaking voice) ');
        }
        text(
          'This ends now, Doctor Weber! Your schemes have been revealed. Step out of the machine and turn yourself in if you want to live.',
        );
      });
      html(
        '<br><br><strong>Kansas:</strong> <em>' +
          "Yeah. This' what happens when you try to mess with my sister.</em><br><br>" +
          ' Mr. Weber breaks out in a mad laugh before responding: <br><br><em>' +
          "Fools. You've no idea what you've gotten yourselves into. And I do have some plans for the lovely Miss Arizona Adler but killing her off on the streets was certainly not one of them. Doesn't matter. You're nothing but ants and I'll enjoy trampling you to death.</em>" +
          '<br><br>' +
          " Mr. Weber closes the hatch and starts powering up the mechanical monstrosity he's sitting in. The machine's whirring sounds are terribly loud and frightful.  <br>" +
          '<br>',
      );
      if (s.masterwill >= 80) {
        html(
          '<div class="green">Successful WILLPOWER checker!</div>' +
            ' You are however focused enough to avoid a FRIGHT penalty.',
        );
      } else {
        html(
          '<div class="red">Failed WILLPOWER checker!</div> You\'ll have a <strong>FRIGHT penalty (-20)</strong>' +
            ' throughout this fight!',
        );
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 10) {
      html(
        ' The smoke coming from the broken machine is heavy, filled with a stinging chemical smell. <br><br>' +
          '<strong>Kansas:</strong> <em>' +
          "We did it. Damn! I've never fought anything like it before. What the hell was that? At least Mr. Weber is dead. (Long pause) Let's search this place and gather all the information we can before heading back. </em>" +
          '<br><br>' +
          " There's a large door that probably leads out of the building to the north. It's blocked, however, sealed with large metal beams, welded together to make sure the gate remains permanently sealed.  <br>" +
          '<br> You also spot an adjacent laboratory to the west. <br><br> Your <strong>WILLPOWER (+3)</strong>' +
          ' and <strong>Science skill (+1)</strong> have increased! ',
      );
      s.masterwill += 3;
      text(' ');
      s.tech += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos >= 11 && s.adpos2 === 1) {
      text(' ');
      s.take = 1;
      html(
        ' <strong> Power cores (x10) added to Inventory!<br> Rare artifacts (x3) added to Inventory!<br>' +
          ' Durasteel (x6) added to Inventory! </strong><br><br>' +
          ' While the monstrous mechanical assault robot is blasted beyond repair, you manage to salvage a unique computer module that could be of interest. <br>' +
          '<br><strong>XT1-MECH control unit added to Inventory!</strong> ',
      );
      s.pcores += 10;
      text(' ');
      s.ownartifact3 += 3;
      text(' ');
      s.durasteel += 6;
      text(' ');
      s.mech1 = 1;
      text(' ');
      s.adpos2 = 2;
      text(' ');
      t.block = true;
      text(' ');
    }
    text(' ');
    if (t.block !== true) {
      text(' ');
      if (s.adpos === 11) {
        html(
          ' You enter the main laboratory – a strange room filled with mostly reverse-engineered tech; powerful, pre-Severance computers hooked up to monochrome Westside Assembly plant manufactured screens.   <br>' +
            '<br><strong>Kansas:</strong> <em>' +
            'Look. That\'s one of those strange stargate cylinders. I\'m more than familiar with them. Ehm, for various reasons that ARE not related to "intentionally" helping House Teresto.</em>' +
            '<br><br>' +
            " There's also a treasure trove of notes, books and diagrams that seem related to the research going on at this facility. <br>" +
            '<br> You also see a couple of valuable items in here that could come to better use. ',
        );
      }
      text(' ');
      if (s.adpos === 12) {
        text(' ');
        s.take = 1;
        html(
          ' <strong> Stargate Cylinder added to Inventory!<br> Research material added to Inventory! </strong>' +
            '<br><br><strong>Kansas:</strong> <em>' +
            "That should be it. Let's move before Teresto sends reinforcements.</em> ",
        );
        if (t.genmerc !== undefined && t.genmerc !== 'Kansas') {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(
            " <em>If this research is actually endorsed by House Teresto. I have a feeling it's not.</em><br><br>" +
              '<strong>Kansas:</strong> <em>' +
              "I believe it is. Those Teresto bastards are evil. Mind control… Experiments… It's obvious they want to take over and rule Ikaanos.</em>" +
              ' ',
          );
        }
        s.owngateart += 1;
        s.quest_smr = 36;
        html('<br><br>');
        include('Journal');
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 33) {
    text(' ');
    addhours(1);
    text(' ');
    s.daycount += 10;
    html(
      ' You and Kansas spend some time going through the material found at House Teresto\'s Watery Eyes laboratory. The gathered documents and notes offer a troubling read about three researched projects called "Project Overlord", "Project Gilgamesh" and "Project Nexus" – supervised by a team of elite scientists using data collected from pre-Severance SWG radionic laboratories.  <br>' +
        '<br>' +
        ' SWG, or the "Sanguin Wernadskiy Group" came to Raana in 2251 through their proxies on Atlantica, where they quickly became one of the leading tech companies in the security and wireless transmission departments. The group was dissolved a couple of decades after The Severance in 2290, most of its research either destroyed or abandoned.  <br>' +
        '<br>' +
        ' The Teresto research projects have apparently rebooted and enhanced the SWG studies using <strong>' +
        'Stargate Cylinders</strong>' +
        ", whose radioactive waves offer an untapped potential that goes beyond the group's original goals. <br>" +
        '<br>' +
        ' Project Overlord, under the supervision of Amir Hasan and Dr. Weber, aimed to employ radionic waves to influence the minds of animals - both native species from Raana and those indigenous to Earth. The research eventually tapped into the human mind as well, with the goal to create "super soldiers" and obedient thralls. <br>' +
        '<br>' +
        ' Project Gilgamesh, supervised by the late Ferando Di Silvio, used Stargate Cylinders to enhance, and possibly replace Revital elixirs, with the goal to surpass the natural 320-year barrier where Revital starts to produce aggressive dementia-like symptoms. Project Gilgamesh was abandoned in 2280. <br>' +
        '<br>' +
        '  Project Nexus was supervised by a Mr. Blackwell, who did extensive research into how Stargate Cylinders could be used to reactivate the Celassi Gate and thus regain communications with Earth and other nearby star systems. He was also supervising an abandoned experiment in the 2470s that aimed to use Stargate Cylinders to create smaller portals. Blackwell was terminated from all projects for unknown reasons in the mid-80s. <br>' +
        '<br><strong>Kansas:</strong> <em>' +
        "This is… This is… Wow. Too much for my simple mind to take in. What the hell were they up to? My brother needs to see this right away. Let's head to The Palace. We should take some additional guns with us. Who knows if more Teresto raiders are waiting for us out there. <br>" +
        '<br>' +
        " Oh, and could you please NOT mention anything about my affiliation with Mr. Blackwell? I did help him get a couple of Stargate Cylinders so I'm unintentionally a part of this whole fiasco. I mean, I'll say something if my brother brings it up but let's leave it unsaid when presenting what we found. </em>" +
        '<br><br>',
    );
    s.quest_smr = 37;
    include('Journal');
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 34) {
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    html(
      " You're now more or less a regular at The Palace and have no trouble walking through the three levels of security needed to get a personal appointment with a high-ranking member of the Adler family. <br>" +
        '<br>' +
        " Ohio greets you at The Red Hall after finishing a conversation with his valet and guides you into the room's quieter alcoves.   <br>" +
        '<br><strong>Ohio:</strong> ',
    );
    el('em', {}, () => {
      text('Any updates, ');
      show(s.mctitle, '$mctitle');
      text('?');
    });
    html('<br><br><strong>You.</strong> <em>Yes, and I don’t know where to start.</em> ');
    if (t.kansashere === true) {
      html(
        '<br><br><strong>Kansas:</strong> <em>' +
          "This is much, much bigger than we thought, brother. Please, listen carefully. There's lots to take in.</em>" +
          '<br><br><strong>Ohio:</strong> ',
      );
      el('em', {}, () => {
        text('(Sighs) Of course, Kansas. Let Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(' talk.');
      });
      text(' ');
    }
    html(
      '<br><br>' +
        " You show Ohio the research material found in Teresto's Watery Eyes laboratory and describe, in detail, how you confronted a very hostile Mr. Weber, who tried to fight his way out using a monstrous pre-Severance war machine. <br>" +
        '<br>' +
        ' It takes some time for Ohio to grasp the information you provide him and he spends several minutes in silence going through the troublesome books and notes. Eventually, he closes the main ledger and looks at you with weary eyes: <br>' +
        '<br>',
    );
    el('em', {}, () => {
      text(
        "I'll present this to my father immediately. I'll arrange an emergency shuttle. Everything about this must be kept between us. Tell no one. Not even your first wife, ",
      );
      show(s.mctitle, '$mctitle');
      html(
        ", if you have one. I'll send an envoy to pick you up once we've discussed this in the Adler council. <br>" +
          '<br>',
      );
      if (t.kansashere === true) {
        text(
          'And ehm, Kansas, you better stay down here on the surface keeping an eye on things. Okay? You can follow Mr. ',
        );
        show(s.pcLastName, '$pcLastName');
        text(' once we summon him.');
      }
      text(' ');
    });
    text(' ');
    if (t.kansashere === true) {
      html(
        '<br><br> Kansas looks almost relieved when he responds: <br><br><em>' +
          'Oh. Of course. You head up and do all the talking. We all know what needs to be done anyway.</em>' +
          "<br><br><strong>Ohio:</strong> <em>Well. We'll await our father's orders.</em> ",
      );
    }
    html(
      "<br><br><strong>You:</strong> <em>Alright. I'll be in Redhaven.</em><br><br><strong>Ohio:</strong>" +
        ' <em>' +
        "Very good. And thanks again. We're almost there, my friend. Ready to permanently close this chapter. … See you soon. Have a good day.</em>" +
        '<br><br> Ohio hurries away toward an adjacent room and leaves you alone. ',
    );
    if (t.kansashere === true) {
      html("<br><br><strong>Kansas:</strong> <em>I don't know about you but I could use a drink.</em> ");
    }
    html('<br><br>');
    include('Journal');
    text(' ');
    s.quest_smr = 38;
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 35) {
    html(
      " Just when you're about to leave your household, a familiar imperial enjoy appears from the street outside. <br>" +
        '<br><strong>Envoy:</strong> ',
    );
    el('em', {}, () => {
      show(s.mctitle, '$mctitle');
      text(
        ". Your presence is requested at USS Seneca as soon as possible. You and Lord Kansas Adler. Don't bring anyone else.",
      );
    });
    html(
      '<br><br><strong>You:</strong> <em>Alright. The Chancellor wants to see me?</em><br><br><strong>' +
        'Envoy:</strong> <em>I cannot provide any additional details. … Have a good day, Sir. </em><br><br>' +
        ' The envoy gives you a polite nod before stepping back out onto the street. <br><br><br>',
    );
    include('Journal');
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 36) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're obviously expected. The moment you and Kansas enter the upper deck, a USS Seneca footman escorts you to the observation deck, where a familiar group of people are currently involved in a heated conversation. <br>" +
          '<br><strong>Arizona:</strong> <em>Father, you have to believe me, I…</em><br><br>' +
          ' Chancellor Mordecai Adler interrupts Arizona as he notices your presence: <br><br><em>' +
          "Ah! The Heroes of Ikaanos. Welcome. We've been waiting for you.</em><br><br><strong>Kansas:</strong>" +
          ' <em>' +
          "Hello, dad. (Disappointed sigh) I hoped you'd finished your meeting by now. Looks like we'll be here for a while.</em>" +
          '<br><br><strong>Ohio:</strong> <em>' +
          "(Low voice) Please, brother. Keep your jokes to yourself. It's a very serious matter.</em><br><br>" +
          ' Kansas chuckles and responds: <br><br><em>' +
          "Oh. I know it's serious. I was there, getting shot at by a pre-Severance Mech.</em><br><br>" +
          " Mordecai cuts Ohio's response short: <br><br>",
      );
      el('em', {}, () => {
        text('Children. Enough. … Sorry, ');
        show(s.mctitle, '$mctitle');
        text(". … Kansas, sit. And help yourself with some drinks. This won't take long, I promise.");
      });
      html(
        '<br><br>' +
          ' Mordecai signals to the footman, who approaches with a tray of glasses brimming with an amber-colored liquid and presents one to Kansas. A glass is also offered to you.',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 === 1) {
        text(
          " You take one of the glasses and sip it carefully – it's an incredibly tasteful whiskey, smoky, with a long aftertaste of aged oak.  ",
        );
      } else {
        html(" <strong>You:</strong> <em>No thanks. I'm fine.</em> ");
        s.disp_mord += 1;
        text(' ');
      }
      html(
        '<br><br><strong>Mordecai:</strong> <em>' +
          "I've been informed about what happened and I've taken action, including a personal meeting with Mr. Benowitz, the head of House Teresto. He has assured me that Mr. Weber and Mr. Hasan acted alone and that their research wasn't sanctioned by the Teresto High Council. I therefore hope, and believe, that the main threat has been dealt with.</em>" +
          '<br><br><strong>Arizona:</strong> <em>' +
          "I have a feeling this could be a much deeper conspiracy. It's too… big, to just be the work of two crazy scientists.</em>" +
          '<br><br><strong>Mordecai:</strong> <em>' +
          "There will always be conspiracies, Arizona. I'm sorry you had to be personally involved in this, in such a violent way.</em>" +
          '<br><br><strong>Ohio:</strong> <em>' +
          'Father is right. We also have to think about our alliance with House Teresto. We cannot bring a flamethrower to a dry field of wheat. It would be disastrous.</em>' +
          '<br><br> Mordecai smiles and responds: <br><br>',
      );
      el('em', {}, () => {
        html(
          "Well said, Ohio. I will of course continue looking into Mr. Weber's associates. An agent is currently… questioning Mr. Blackwell. And no stone in that Watery Eyes lab will be left unturned. Rest assured. <br>" +
            '<br> For now, I deem this debacle to be over. And I declare you, ',
        );
        show(s.mctitle, '$mctitle');
        text(
          ', an official friend of The Adler family. I count you as an ally, and I am sure my family does as well, we will protect and help you should the need arise.',
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>It has been an honor serving you, High Chancellor.</em><br><br>' +
          ' Louisiana takes your hand and squeezes it gently. <br><br><strong>Louisiana:</strong> ',
      );
      el('em', {}, () => {
        text('(Smiles) We still have one small problem, however. ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          " here has made me a widow. In a normal world, he'd be my greatest enemy. Fortunately, for him, the normal world died centuries ago. <br>" +
            "<br> I'd like your permission, brother, to join ",
        );
        show(s.mctitle, '$mctitle');
        text("'s household. ");
      });
      text('  ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>Mordecai:</strong> <em>' +
          'Really? Why? I thought you would want to take up your old research up here with me?</em><br><br>' +
          '<strong>Louisiana:</strong> ',
      );
      el('em', {}, () => {
        text('Oh, and I will do that, eventually. But Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          " happens to have a very interesting library, with some odd titles, that I'd love to delve into. It would be part of that research, in a way.",
        );
      });
      html(
        '<br><br> Mordecai cannot hide his disappointment. He almost looks insulted. <br><br><strong>' +
          'Mordecai:</strong> <em>' +
          "I cannot stop you, Lui, but… I'd arrange anything you'd need. The Republic Library can supply you with books beyond what any private collection in Ikaanos could.</em>" +
          '<br><br><strong>Louisiana:</strong> <em>' +
          'I insist. We will have many decades to talk and catch up on things. Right now, I feel I need to do this. (Long pause) There are some things I need to investigate. You remember Hansor?</em>' +
          '<br><br><strong>Mordecai:</strong> ',
      );
      el('em', {}, () => {
        text('(Sighs, Long pause) Ah. I thought the ');
        show(s.pcLastName, '$pcLastName');
        text(' family name was familiar. So ');
        show(s.pcFirstName, '$pcFirstName');
        text(' here is a relative?');
      });
      html(
        '<br><br><strong>Louisiana:</strong> <em>Yes. Hansor was his great-grandfather.</em><br><br><strong>' +
          'Mordecai:</strong> ',
      );
      el('em', {}, () => {
        text('I see. Now I understand the REAL reason you want to go back there. To court… the relative of Hansor ');
        show(s.pcLastName, '$pcLastName');
        text('. Feelings never die, do they?');
      });
      html(
        '<br><br><strong>Louisiana:</strong> <em>' +
          "Oh, come on, Mord. I'd expect more from you than jealousy.</em><br><br><strong>Mordecai:</strong>" +
          ' <em>' +
          " Jealousy. (Laughs) I'd EXPECT MORE from you than accusing me of jelousy. Alright, you have my blessing. Go, live your life the way you want it. </em>" +
          '<br><br>' +
          ' A shadow of dread settles over Mordecai’s face, and the effort to contain his emotions is written across it. The others watch in silence; the room grows oppressively heavy. <br>' +
          '<br><strong>Mordecai:</strong> <em>' +
          "Alright everyone, you're dismissed! I need a final word with you, Louisiana, before you depart.</em>" +
          ' ',
      );
      include('Lui');
      html(
        '<br><br><div class="blink_me"> <center><strong>NEW NPC POI ADDED!</strong><br>' +
          '(Republic Palace)</center> </div><br><br>',
      );
      include('Journal');
      text(' ');
      s.quest_smr = 42;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(' Arizona walks out of the room together with you and Kansas. <br><br><strong>Arizona:</strong> ');
      el('em', {}, () => {
        html(
          'What was all that about? … Those two… They have a very special bond.  <br><br>' +
            " Anyway, I'll summon you later, ",
        );
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". There's a ball coming up in a week and I'd love for you to participate, if you're up for it. You and Kansas. Lots of drinks and interesting people. It'll be a very special party considering what we've just uncovered.  ",
        );
      });
      html('<br><br><strong>Kansas:</strong> ');
      el('em', {}, () => {
        text("I've been waiting all year for that ball. I'll make sure ");
        show(s.pcFirstName, '$pcFirstName');
        text(
          " will be there, Arizone, no worries (wink). … Oh, and you're back in leather? Geared up like a real warrior princess.",
        );
      });
      html(
        "<br><br><strong>Arizona:</strong> <em>Yeah. I don't think it's over. Better safe than sorry.</em>" +
          '<br><br><strong>Kansas:</strong> <em>' +
          "Good choice, sis. That armor will surely deflect a plasma flare if we're attacked again.</em> ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 37) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You and Louisiana head down to the basement and enter the dorm area.  <br><br><strong>' +
          'Louisiana:</strong> <em>' +
          'This place has really changed. I remember Hansor used it as a studio back when we were… friends. <br>' +
          '<br>' +
          " Alright. I think it's over here. A concealed compartment. We need to remove this stone from the wall – the one with the circle in the bottom right corner. You see it? (Smiles) I'll let you do the honors.</em>" +
          '<br><br>' +
          ' Louisiana keeps her hand on the stone for a couple of seconds, allowing herself to reconnect to her past. ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.manhole = true;
      html(
        ' You grab a nearby crowbar and wiggle the stone a bit until it becomes loose.  <br><br>' +
          ' Inside, you see a small alcove, less than a foot in width. Louisiana hurries forward and pushes her hand into the black hole, revealing a small box covered in old-Earth decorations. <br>' +
          '<br><strong>Louisiana:</strong> ',
      );
      el('em', {}, () => {
        html(
          "I can't believe it's still here. After all these years. After everything Ikaanos has suffered through. These items have persevered through the decades, waiting to be uncovered by its rightful owner. <br>" +
            '<br> That owner is of course you, ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text('. These artifacts belonged to Hansor ');
        show(s.pcLastName, '$pcLastName');
        html(
          '. I remember how he hid it here just a month before our last meeting – he was fearing for his life after making some bad choices with a group of… influential people. Everything about it was really sad, and eventually his fears became true. <br>' +
            '<br>',
        );
      });
      text(
        '  Louisiana opens the box, revealing a batch of gold bars, a ring and a large, beautiful necklace with the original insignia of House ',
      );
      show(s.pcLastName, '$pcLastName');
      html('. <br><br><strong>Louisiana:</strong> ');
      el('em', {}, () => {
        text(
          "Ooh… He always wore this around his neck (picks up the necklace). It's part of your legacy, maybe you want to carry on his tradition? He said this piece was forged in France during the 18th century, ordered by your ancestors. Since then, it has travelled through the stars all the way to Raana, where it still has the same purpose it was meant for – cresting the owner of House ",
        );
        show(s.pcLastName, '$pcLastName');
        text('.');
      });
      text('  ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      el('strong', {}, () => {
        html(' Gold (x14) added to Inventory!<br>');
        show(s.pcLastName, '$pcLastName');
        html(' necklace added to Inventory!<br> Golden ring added to Inventory!<br>');
      });
      text(' ');
      s.gold += 14;
      text(' ');
      s.take = 1;
      text(' ');
      s.luitalk1 = 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 38) {
    text(' ');
    if (s.adpos === -1) {
      text(' ');
      delete s.arriletter;
      html(
        ' You make your way out into The Republic Gardens again – a place that is as familiar as your own backyard by now. <br>' +
          '<br>' +
          ' While moving past the archaeological displays, someone you recognize suddenly steps out from an alcove and blocks your way. <br>' +
          '<br><strong>Chima:</strong> <em>' +
          "Oh. It's you again. I thought I smelled something familiar. Why are you here? Did my Mistress send for you?</em>" +
          "<br><br><strong>You:</strong> <em>Correct. I've just received a letter from Miss Adler.</em><br><br>" +
          " Chima doesn't move, almost as if she's refusing to let you through. <br><br><strong>You:</strong>" +
          ' <em>' +
          "So? What? Are you jealous? … I'm gonna be honest. It seems you have feelings for Miss Adler that goes beyond that of a bodyguard. And I don't have anything against that, I'm more than happy to share Miss Adler's favor.</em>" +
          '<br><br><strong>Chima:</strong> ',
      );
      el('em', {}, () => {
        text('Don’t be an idiot, ');
        show(s.mctitle, '$mctitle');
        html(
          '. We have enough of those around here. (Long pause) Arizona and young Miss Virgina are having a picnic. You can find them at their usual spot. <br>' +
            '<br> Good day. ',
        );
      });
      html(
        '<br><br>' +
          " Chima nods before disappearing into a shadowy part of the gardens. However, something tells you she's still there; you feel like a prey being stalked by a hungry wrool cat. ",
      );
    }
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You continue through the "Alley of Heroes" – a 20-yard-long path that goes through a dense thicket of undergrowth, flanked by ten statues of former Chancellors and famous warriors from The Dark Ages.  <br>' +
          '<br>' +
          " Before you reach Arizona's usual hangout place, you're able to hear laughter from at least two females, interrupted by the familiar twang of a crossbow, followed by a cheer. <br>" +
          '<br>' +
          ' As you step into the central square of the garden, you find Arizona in the midst of a target practice session together with another young girl who looks to be in her mid to late teens. <br>' +
          '<br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        text('Hey, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". Glad you got my letter. Even the imperial postal carriers can be lacking sometimes. Allow me to introduce Virginia, my little sister. We've been practicing our combat skills, even if I prefer the R55 myself. Too loud for the republic gardens, unfortunately (chuckle).",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " You eye the young girl from head to toe – she's dressed in a tightly fit leather combat armor, its dark color a stark contrast to her pale face. <br>" +
          '<br><strong>You:</strong> <em>' +
          "Hello Virginia. I've heard Louisiana and Arizona mention you before.</em><br><br><strong>" +
          "Arizona:</strong> <em>This is the guy who saved me from Mr. Weber's goons down in Marston.</em><br>" +
          '<br>' +
          " Virginia remains silent for a second – she's obviously of the introverted type, avoiding eye-contact and unnecessary small talk. <br>" +
          '<br><strong>Virginia:</strong> <em>Hello.</em><br><br><strong>Arizona:</strong> <em>' +
          'Soo… (faint laughter)… How are things going?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Things are going well. I'm always busy with something. Training my crew, tending my household. You know how it is. Why did you call on me? It's about the ball?</em>" +
          '<br><br><strong>Arizona:</strong> <em>' +
          'Yeah. That, and because I wanted to see you. I miss the old days – adventure, danger and intrigue. (Laughs) You being here brings back those memories. Like this strange, tingling feeling in my body.</em>' +
          '<br><br>' +
          " Virginia can't stand Arizona's extroverted manners and steps out of the conversation before starting to fiddle with her gear. <br>" +
          '<br><strong>Arizona:</strong> <em>Hey. You want to shoot a few rounds with the crossbow?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      include('DiceRolls');
      text(' ');
      t.rangedskill = true;
      text(' ');
      s.chance = s.ranged;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 60;
      html(
        ' <strong>You:</strong> <em>' +
          'Sure, why not. I do get a lot of live-action practice but it was a long time ago I used a crossbow so I might need the practice.</em>' +
          '<br><br><strong>Arizona:</strong> <em>' +
          "Excellent. My sister isn't much of a talker but she's an expert marksman and engineer – a true techie, as some call them. Better watch out (wink)!</em>" +
          '<br><br>' +
          ' You spend some time together with the girls and go through three best-out-of-five sets with the crossbows. <br>' +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        s.virginialost = true;
        html(
          '<br><br>' +
            ' While Virginia is indeed a fine marksman, your skills are superior, polished by hundreds of fought battles where focus is the key despite being under heavy fire. <br>' +
            '<br>' +
            ' Virginia comes close to tears as her last bolt strays too much to the left, declaring you as the winner. Arizona wasn’t even close. <br>' +
            '<br><strong>Arizona:</strong> ',
        );
        el('em', {}, () => {
          text('(Laughs) Wow. Good shooting, ');
          show(s.pcFirstName, '$pcFirstName');
          text("! … Oh. Virginia. Don’t be sad, my friend here is one of Ikaanos' finest. He's impossible to beat.");
        });
        html(
          '<br><br><strong>Virginia:</strong> <em>' +
            "(Faint sobbing) I… I'm not sad. But that bolt was crooked. I saw it as it left the sheath. Maybe we can go for another round?</em>" +
            '<br><br><strong>Arizona:</strong> ',
        );
        el('em', {}, () => {
          text('No, Virginia. ');
          show(s.pcFirstName, '$pcFirstName');
          text(
            "'s a busy man and I have other stuff to do. You and I have been here shooting for almost two hours. I think it's time to retire.",
          );
        });
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " Virginia's skills are indeed extraordinary. She scores a total of 13 bullseyes, which land her greatly ahead of both you and Arizona. <br>" +
            '<br>' +
            " She utters a childish shriek of happiness as the final shot concludes her the winner, her body trembling from excitement, almost like she's been hit by a denaar rush. <br>" +
            '<br><strong>Arizona:</strong> <em>' +
            "Wow. Virginia! You just bested one of Ikaanos' finest warlords. Congratulations.</em><br><br>" +
            '<strong>Virginia:</strong> <em>(Shivering voice) T… That… Yeah. Thanks. I… W…</em><br><br>' +
            " Virginia's uncontrollable emotions force her to take a step back. Arizona gives her a motherly smile before turning to you.    ",
        );
      }
      text(' ');
      audio('crossbowfire', 'play');
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>Arizona:</strong> <em>' +
          "(Low voice) She's a special young girl, Virginia. She's not very good at interacting with people, if you know what I mean. Sorry about that.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Oh. No worries. She's cute. I do hope she manages to navigate the court. I suspect that can be pretty taxing for a child with her… personality.</em>" +
          '<br><br><strong>Arizona:</strong> <em>' +
          "She's pretty much shielded from all that. We'll see her at the ball but she doesn’t do many courtly tasks, and probably never will.</em>" +
          "<br><br><em>And about that ball. It's tomorrow. … Are you ready? I want you there.</em><br><br>" +
          '<strong>You:</strong> <em>Tomorrow?! Well, I better start preparing myself then.</em><br><br>' +
          '<strong>Arizona:</strong> <em>' +
          "Oh, and you can bring up to three female companions - if they belong or belonged to the ruling class of Ikaanos. I'll leave that for you to decide. <br>" +
          '<br> The theme is ball room classic – think the 1930s, if you know the old-world eras.  <br><br>' +
          ' Alright. See you soon (wink).  </em><br><br>',
      );
      include('Journal');
      s.quest_smr = 49;
      html(
        '<br><center> <strong>SPECIAL SCENES AVAILABLE (BALL EVENT)!<br>' +
          ' (Louisiana Adler, Aisha Hasan, Leia Winton)</strong> </center>',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 39) {
    text(' ');
    addmins(12);
    text(' ');
    s.daycount += 2;
    text(' ');
    if (s.adpos2 === 1) {
      html(
        " You approach Arizona, whose presence is as eye-catching as the dress she's wearing. Her bodily features are clearly visible if you're standing close to her but that doesn’t stop her from acting confident and proud about her choice of apparel.  <br>" +
          '<br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        text('Well, hello Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. Glad you could make it. How are things going?');
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          'Things are well with me, lady Adler. What an exquisite dress. A fantastic choice.</em><br><br>' +
          '<strong>Arizona:</strong> <em>' +
          'Thank you. I see it as a celebration of the female body, and I am its humble servant (smiles). <br>' +
          '<br>' +
          " I'm a bit disappointed about tonight's attendance. I thought we'd be at least 200 souls. The glorious days of the Adlers are a thing of the past. I've made several worrisome observations for the past two years, and me getting ambushed escalated everything. I'm having trouble sleeping, thinking about it. <br>" +
          '<br>' +
          " I don’t want to blame my father but his absence doesn’t exactly help. It's almost like he's left a power vacuum down here in Ikaanos and… what am I saying. We're here to have fun!  </em>" +
          '<br><br>' +
          " Despite Arizona's warm smile, you can't help but notice she's changed – she looks worried, almost exhausted.  ",
      );
      if (s.faction.ikaanos.corruption <= 74) {
        html('<br><br><li><strong>[DRESS EFFECT] Corruption (Ikaanos):</strong> <div class="green">+1.</div></li>');
        s.faction.ikaanos.corruption += 1;
      }
      text('    ');
      t.showarizona = true;
      text(' ');
      t.blockbelow = true;
      text(' ');
      s.adpos2 = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos3 === 1) {
      html(
        " You close in on Ohio and Kansas, who're talking about an old shared anecdote. Kansas' arm is wrapped around a mellow, petite girl who looks like she's having trouble taking in the full focus of one of the Adler family's most prominent heroes. <br>" +
          '<br><strong>Kansas:</strong> ',
      );
      el('em', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text('. My man! Allow me to introduce Yutana Steigler. This is my new girlfriend.');
      });
      html(
        '<br><br> The girl blushes and gives you a silent nod. <br><br><strong>Ohio:</strong> <em>' +
          "Oh, come on Kansas, you've known each other for what? Three hours?</em><br><br><strong>" +
          'Kansas:</strong> <em>' +
          "(Laughs) You're just envious. Too busy pleasing our dear father. You should try and have some fun, brother. Life's too short. Just a couple of centuries if you're lucky.</em>" +
          '<br><br><strong>Ohio:</strong> <em>' +
          'Well, pardon me for trying to be a loyal son. You SHOULD try that too sometime, Kansas.</em><br><br>' +
          "<strong>You:</strong> <em>You've always been like this? Like a cat and mouse?</em><br><br><strong>" +
          "Kansas:</strong> <em>Oh, that's just the start of it, this one time I…</em><br><br><strong>" +
          'Ohio:</strong> <em>' +
          "Stop it, Kansas. We're here to enjoy ourselves, right? I think we both can manage that just fine without pulling up old grudges.</em>" +
          '<br><br>',
      );
      el('em', {}, () => {
        text('By the way, ');
        show(s.mctitle, '$mctitle');
        text(
          ". I have a feeling you're… courting our sister? Is that right? You should be careful. She's really hard to tame.",
        );
      });
      html('<br><br><strong>Kansas:</strong> ');
      el('em', {}, () => {
        text('(Laughs) ');
        show(s.pcFirstName, '$pcFirstName');
        text(" here has a talent of taming wild girls. I'm sure he'll be fine.");
      });
      html(
        '<br><br><strong>Ohio:</strong> <em>' +
          "(Wry smile) Alright. You have been warned. Anyway, I should continue sowing our great father's name among our guests. Someone has to do that, especially since he's not here.</em>" +
          '<br><br><strong>Kansas:</strong> <em>' +
          "I'll leave that to you, Ohio. You got a knack for the family stuff.</em><br><br>",
      );
      el('em', {}, () => {
        text('And good luck, ');
        show(s.pcFirstName, '$pcFirstName');
        text('. (Wink) I think Arizona is waiting for a dance.');
      });
      text(' ');
      t.showohio = true;
      text(' ');
      t.blockbelow = true;
      text(' ');
      s.adpos3 = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 0 && t.blockbelow !== true) {
      html(
        " The Great Ball of Ikaanos is held in The Red Hall – which is undoubtedly the palace's grandest room. <br>" +
          '<br>' +
          ' You spot over 75 individuals mingling at temporarily installed bar counters or standing in groups, discussing and laughing. <br>' +
          '<br>' +
          ' Half-a-dozen couples are also dancing to the Ballroom Era music which is coming from a live band at the furthest end of The Red Hall. <br>' +
          '<br>' +
          ' Arizona is here. You also spot Kansas and Ohio standing together not far from where the music is playing. <br>',
      );
      for (t.ballr of values(s.npc)) {
        text(' ');
        if (t.ballr.dayblock === 999) {
          html('<br>');
          show(t.ballr.girlnames, '_ballr.girlnames');
          html(
            ' <strong>Happiness (+5)</strong>, <strong>Respect (+3)</strong>, <strong>WILLPOWER (+2)</strong>' +
              ', <strong>Prestige (+5)</strong> and <strong>Affection (+3)</strong> toward you have increased! ',
          );
          t.ballr.happiness += 5;
          text(' ');
          t.ballr.respect += 3;
          text(' ');
          t.ballr.willpower += 2;
          text(' ');
          t.ballr.prest += 5;
          text(' ');
          t.ballr.masterlove += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.lovhere === true) {
        html(
          '<br><br><strong>Lovisa:</strong> <em>' +
            'Mr. Robert always wanted to attend a ball like this. He never got the chance though.</em> ',
        );
      }
      text(' ');
      if (t.dakotahere === true) {
        html(
          '<br><br><strong>Dakota:</strong> <em>' +
            "Wow. Aimee should see me now. She'd be more envious than a cucked Spheremaster.</em> ",
        );
      }
      text(' ');
      if (t.luihere === true) {
        html(
          '<br><br><strong>Louisiana:</strong> <em>' +
            "I'll go and mingle with some acquaintances. (Chuckles) And explain my late husband's absence in an orderly manner.</em>" +
            ' ',
        );
      }
      text(' ');
      if (t.ariahere === true) {
        html(
          '<br><br><strong>Aria:</strong> <em>' +
            "Thank you for taking me, Master. I hope I'm a fine feather in your cap of achievements.</em><br><br>" +
            '<strong>The Swallow effect:</strong> Your <strong>Influence (+12,000)</strong> has increased! ',
        );
        s.credit += 12000;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' After interacting with the Adlers, you decide to mingle around with the other participants. <br>' +
          '<br>' +
          ' You spot several familiar faces – the Magistrate of Redhaven, a couple of high-status academists from Whitehaven, a dozen senators and most of the upper nobility living within The Palace District. <br>' +
          '<br> Your <strong>Influence (+2,000)</strong> has increased! ',
      );
      s.credit += 2000;
      text(' ');
      if (t.ariahere === true) {
        html(
          '<br><br>' +
            " Having Aria walking obediently at your side pulls quite a few glances and appreciative nods. There's no question The Bane of The Swallow has made an impression. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.adpos4 === 0) {
        html(
          " You catch Virginia as she's moving restlessly between the crowds in The Red Hall. She seems to have trouble settling in, her social anxiety on the verge of making her flee the scene. <br>" +
            '<br><strong>You:</strong> <em>' +
            "Hey. If it isn't one of Ikaanos' best marksmen. How are you doing?</em><br><br>",
        );
        if (s.virginialost === true) {
          text(' ');
          s.virginiasay = 0;
          html(
            ' Virginia takes an uncomfortably long time to respond: <br><br><em>' +
              "No, I'm not. You defeated me. Stop lying.</em><br><br><strong>You:</strong> <em>" +
              "Nah. I was lucky. Your streak was solid. To be honest, I'd rather have you by my side than your brother Kansas.</em>" +
              '<br><br> Virginia smiles genuinely, your words calming her anxious nerves a bit. ',
          );
        } else {
          text(' ');
          s.virginiasay = 2;
          html(
            ' Virginia smiles. The memory of your shooting competition somehow manages to calm her nerves a bit. <br>' +
              '<br><strong>Virginia:</strong> <em>' +
              "I'm doing… fine, thanks. That was fun. I never get to shoot with anyone else but my relatives. But I've actually managed to defeat Kansas many times, believe it or not.</em>" +
              '<br><br><strong>You:</strong> <em>' +
              "Oh, I believe you. Your shooting was solid. I'd rather have you by my side than Kansas next time I head out on an adventure.</em>" +
              ' ',
          );
        }
        html(
          '<br><br><strong>Virginia:</strong> <em>' +
            "You would? I'd like that. Sometimes I feel like this palace is crushing me. I feel like a caged bird. I hate it.</em>" +
            '<br><br> Virginia sighs and helps herself to a nearby drink. <br><br><strong>Virginia:</strong> <em>' +
            "You've made Arizona very happy by the way. She's changed. For the better. Even if someone wanted to kill her just a few weeks ago.</em>" +
            '<br><br><strong>You:</strong> <em>' +
            '(Laughs) I tend to have that effect on people. By the way, you wanna dance?</em><br><br><strong>' +
            'Virginia:</strong> <em>' +
            "Ehm, well… okay, even if I don't really like doing it. Despite my father's plans for me.</em><br>" +
            "<br><strong>You:</strong> <em>Neither do I, so we'll both be fine.</em> ",
        );
        t.interact = true;
        text(' ');
      } else {
        html(
          ' Virginia feels very stiff when you grab her by the waist and lead her out into the main scene, where almost a dozen other couples are dancing at the moment. <br>' +
            '<br><strong>Virginia:</strong> <em>' +
            'Most boys avoid me for some reason. I kinda make them… uncomfortable. I dunno why.</em><br><br>' +
            " You and Virginia swirl out into the center of the room. Despite her discomfort, the girl seems to know what she's doing, even if it's more mechanical than natural. <br>" +
            "<br><strong>You:</strong> <em>You got any boy in particular you're interested in?</em><br><br>" +
            '<strong>Virginia:</strong> <em>' +
            "Ehm, no. I'm 17 and most girls my age are all over the 'boy thing'. I'm more interested in engineering and science. That's my game. (Long pause) But father won't listen. He has other plans for me.</em>" +
            '<br><br><strong>You:</strong> <em>What plans are that?</em><br><br><strong>Virginia:</strong> <em>' +
            "…Ballet school. A private one in Crystal Heights. It'll be the death of me… The only one who understands is Lui. She set me up with lots of cool stuff from House Teresto, before that Mr. Weber thing. I also had, well, I still have, a direct gateway to The Grid. You know what that is? It's so cool. The Grid is like this entire world, hidden, but stuffed with information and people communicating. I call it the electro-neural network of Ikaanos.</em>" +
            '<br><br>' +
            ' Virginia seems like a completely different person when she continues to talk about the tech world of the republic; mature, insightful and focused. <br>' +
            '<br> She slips back into her antisocial nature as the topic becomes exhausted.   ',
        );
        if (s.tech >= 90) {
          html(
            '<br><br>' +
              ' Your insightfulness regarding technology and science has however impressed Virginia. Her <strong>' +
              'Affection (+3)</strong> toward you has increased! ',
          );
          s.virginiasay += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.adpos5 === 1) {
        html(
          ' Leia takes you into a nearby corridor that runs parallel to The Republic Gardens. After walking for 50 yards or so, the girl moves into a small alcove filled with old oil paintings. <br>' +
            '<br>' +
            " She slips out of her red dress without a word. It's the only thing she's been wearing – without any underwear.  <br>" +
            '<br><strong>Leia:</strong> <em>' +
            'This is like a dream come true. I… I have a thing for getting rammed in public places. I wanna return back out to The Red Hall feeling my pussy and ass aching from your cock, with the taste of your cum in my mouth.</em>' +
            '<br><br><strong>You:</strong> <em>I will not disappoint you, Leia.</em> ',
        );
        t.block = true;
        text(' ');
        t.interact = true;
        text(' ');
        t.showfuck = 1;
        text(' ');
      }
      text(' ');
      if (s.adpos5 === 2) {
        html(
          " You spend the next fifteen minutes fulfilling Leia's wish – mercilessly fucking her holes, while pressing her slim body up against the wall inside the alcove. <br>" +
            '<br>' +
            ' Her muffled cries are low enough to keep the sounds of your venture from reaching the main hall, but anyone passing through the corridor would surely notice something was going on. <br>' +
            '<br><strong>Leia:</strong> <em>Oh, yes… Take me! Fuck me!</em><br><br><strong>' +
            "You need to cum!</strong><br><br> Leia's <strong>Vaginal wear (+7)</strong> and <strong>" +
            'Anal wear (+6)</strong> have increased! ',
        );
        for (t.leia of values(s.npc)) {
          text(' ');
          if (t.leia.girlid === 208) {
            text(' ');
            t.leia.pussywear += 7;
            text(' ');
            t.leia.analwear += 6;
            text(' ');
            t.leia.cummouth += 1;
            text(' ');
            t.leia.semenwallowed += 4;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        t.block = true;
        text(' ');
        t.interact = true;
        text(' ');
        t.showfuck = 2;
        text(' ');
      }
      text(' ');
      if (s.adpos5 === 3) {
        html(
          " Not wanting to have Leia's legs soaked in cum when returning to The Red Hall, you press the girl down on her knees and push your cock past her shivering lips, where you drop a large load of cum. <br>" +
            '<br>' +
            " Leia's entire body is shaking from arousal and she gulps it down with ease, after moving it around inside her mouth for a couple of seconds. <br>" +
            '<br><strong>Leia:</strong> <em>' +
            "MMMh… I love your cock. I can't get enough of it… Alright, should we head back? I wanna be out there among people when I still have the feeling of your manhood inside me.</em>" +
            ' ',
        );
        t.block = true;
        text(' ');
        t.showcum = true;
        text(' ');
        s.adpos5 = 3;
        text(' ');
      }
      text(' ');
      if (t.block === undefined) {
        text(' ');
        if (s.adpos4 === 0) {
          html(
            " You spend some time interacting with Leia Winton, who looks like she's in heaven, soaking the luxury and decadence around her. <br>" +
              '<br><strong>Leia:</strong> <em>' +
              'I was at one of these Adler balls when I was 14. I remember it so well. Back before everything started to fall apart with my brother and all that crap. And before my change. Before my hunger for… lust.</em>' +
              '<br><br><strong>You:</strong> <em>' +
              'Ah. That famous hunger. For what I can tell, your transformation seems more supernatural than natural.</em>' +
              '<br><br><strong>Leia:</strong> <em>' +
              "You know, that's probably not far from the truth. Sometimes I feel like I'm possessed by an evil spirit. No matter how much sex I have, I always want more. It's like the energy from getting barbarically fucked feeds a… being that's living inside me. <br>" +
              '<br> Anyway. (Smiles) This petite girl here could use a dance, if you want to offer her one? </em>  ',
          );
          t.interact = true;
          text(' ');
        } else {
          html(
            ' Leia continues to embrace the world around her – the clinging of glasses and the laughter of esteemed nobles are like angelic music to her ears, while the incense-thick atmosphere provides a curtain of sensory reactions that seem to please the girl immensely. <br>' +
              '<br> After dancing for 15 minutes or so, Leia presses her mouth against your ear and whispers: <br>' +
              '<br><em>' +
              "I want you to fuck me. Hard. That would make this evening perfect. Please, Sir, I need your cock. Let's slip into one of the alcoves. (Smiles) The demonic being inside me wants to join The Red Hall Club.</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      if (s.adpos4 === 0) {
        html(
          " You decide to interact with Aisha Hasan, who's looking a bit lost among the crowd of other nobles. <br>" +
            '<br><strong>Aisha:</strong> <em>' +
            "I hope people soon can put my father's doings behind them. At least when dealing with me. The Hasan name is more than just Amir. They must realize that. <br>" +
            '<br>' +
            " But I'm really happy you decided to take me here. I have to admit it's not the first time. Dad always spoiled me before we went to parties like these, buying me expensive dresses that would impress and envy other noble girls. </em>" +
            '<br><br><strong>You:</strong> <em>' +
            "And you look beautiful in that dress you're wearing, Aisha. Care for a dance?</em><br><br><strong>" +
            'Aisha:</strong> <em>Oh. Sure.</em> ',
        );
        t.interact = true;
        text(' ');
      } else {
        html(
          " You spend fifteen minutes dancing to a couple of Benny Goodman songs. They're pretty easy with a perfect tempo that allows you to follow them without having to exert yourselves. <br>" +
            '<br><strong>Aisha:</strong> ',
        );
        el('em', {}, () => {
          if (s.npc.av17.masterlove >= 60) {
            text(
              "Ooh. I feel so alive being here with you. Thanks for taking me. (Laughs) We've come a long way since we first met each other. I'm sorry I acted like a brat back then. (Laughs) You were obviously more than a simple wrool cat hunter. ",
            );
          } else {
            text('This was great. Like living in my own memories. Thanks for taking me, Sir.');
          }
          text(' ');
        });
        html(
          "<br><br> Aisha's <strong>Happiness (+3)</strong> and <strong>Affection (+5)</strong>" +
            ' toward you have increased! ',
        );
        s.npc.av17.happiness += 3;
        text(' ');
        s.npc.av17.masterlove += 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      if (s.adpos4 === 0) {
        html(
          ' Louisiana has just finished a conversation with two other women when you approach her. <br><br>' +
            '<strong>Louisiana:</strong> <em>' +
            "I can't remember the last time I was at one of these balls. My husband rarely took me to any Adler events unless he absolutely needed to.</em>" +
            '<br><br><strong>You:</strong> <em>Did you miss it?</em><br><br><strong>Louisiana:</strong> <em>' +
            "Not really. People might seem nice and polite but it's like having to live inside a den of lions. In reality, they just want to kill you and use your corpse to take a step up the ladder of power.</em>" +
            '<br><br><strong>You:</strong> <em>' +
            "(Laughs) That sounds quite pessimistic. I hope you'll survive the night.</em><br><br><strong>" +
            'Louisiana:</strong> ',
        );
        el('em', {}, () => {
          text('(Smiles) It wasn’t my intention to spoil your evening, ');
          show(s.pcFirstName, '$pcFirstName');
          text('. Care for a dance? Let me just finish this drink.');
        });
        text(' ');
        t.interact = true;
        text(' ');
      } else {
        html(
          ' Louisiana pushes herself up close to you as you lead her out onto the designated dance floor. <br>' +
            '<br><strong>You:</strong> <em>Do you regret marrying your late husband?</em><br><br><strong>' +
            'Louisiana:</strong> <em>' +
            'I regretted it every day. I tolerated him as he provided my family with an important alliance that kept us… alive. But he took away many good years of my life, as well as my innocence, in a way. </em>' +
            '<br><br>' +
            ' Louisiana fades into the music, soaking every tone of it, moving slowly as you keep her in your embrace. <br>' +
            '<br><strong>Louisiana:</strong> ',
        );
        el('em', {}, () => {
          text(
            'This almost reminds me of my old school prom. It was several life-times ago but the memory is still very strong. Thank you for this, ',
          );
          show(s.pcFirstName, '$pcFirstName');
          text('.');
        });
        html(
          "<br><br> Louisiana's <strong>Affection (+5)</strong> and <strong>Respect (+2)</strong>" +
            ' toward you have increased! ',
        );
        s.npc.av51.masterlove += 5;
        text(' ');
        s.npc.av51.respect += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      if (s.action11 === true && s.action11b !== true) {
        text(' ');
        t.showdress = true;
        html(
          " You take a moment to study Arizona's dress, which is indeed an eye-catching apparel. <br><br>" +
            '<strong>Arizona:</strong> <em>You like what you see?</em><br><br><strong>You:</strong> <em>' +
            'I do. All parts of it.</em> ',
        );
        t.interact = true;
        text(' ');
        s.action11b = true;
        t.block = true;
        text(' ');
      }
      text(' ');
      if (t.block !== true) {
        text(' ');
        if (s.adpos4 === 0) {
          text(
            ' You spend some time interacting with Arizona. Both of you help yourselves to a refreshing drink, taking them off one of the many plates carried by the army of footmen and maids that serve the attending crowd. ',
          );
          if (t.ariahere === true) {
            html(
              '<br><br>' +
                " Arizona smiles occasionally at Aria, who's following you around like an obedient puppy. You can almost feel the intense session you had up in Arizona's room come to life when both of the girls give you a suggestive look.  ",
            );
          }
          html(
            '<br><br><strong>Arizona:</strong> <em>' +
              "On a more fun note, I'm actually really, really glad I've met you. My life has been changed for the better. There are some bright lights in this dark world after all. </em>" +
              '<br><br><strong>You:</strong> <em>' +
              'I share the same feelings. But I do believe someone doesn’t appreciate our relationship in the same way that we do. Because… it is a kind of relationship, isn’t it? (wink)</em>' +
              '<br><br><strong>Arizona:</strong> ',
          );
          el('em', {}, () => {
            text('(Friendly laughter) Oh, climb down your high horse, Mr. ');
            show(s.pcLastName, '$pcLastName');
            html(". You think I'm your girlfriend? Am I that easy to wrap around your finger? <br><br>");
          });
          html(
            "  Arizona picks up another drink from a passing footman's plate before continuing:  <br><br><em>" +
              "You're talking about Chima, right?</em><br><br><strong>You:</strong> <em>" +
              "Yeah, I believe she hates me. I don't know what I did to wrong her.</em><br><br><strong>" +
              'Arizona:</strong> <em>' +
              "She's just jealous and she has feelings for me. It's pretty obvious if you think about it. I've had several maids falling for me, I guess it's my personality. Chima's feelings are very strong, however, and I think she's watching us from the parapet, so better keep your hands where she can see them (laughs).</em>" +
              '<br><br><em>Care for a dance?</em> ',
          );
          t.interact = true;
          text(' ');
        } else if (s.adpos4 === 1) {
          html(
            " Just as an old Al Bowlly song starts, you and Arizona twirl away in a casual, classic dance that's almost too wild to keep her dress away from completely exposing her private parts. <br>" +
              '<br>' +
              " You don’t say much during the dance – but words are unnecessary. Your physical venture provides you with all the interaction you need. You're able to feel her body pressing against you, and the warmth from her naked skin leaking through the thin dress, as though it is tempting you to take her. <br>" +
              "<br> Arizona's <strong>Affection (+2)</strong> toward you has increased! ",
          );
          t.next = true;
          text(' ');
          t.interact = true;
          text(' ');
          s.arizonasay += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos4 === 2) {
        html(
          ' You end your dance with Arizona, even if parting with her panting, aroused body is a hard task. <br>' +
            '<br>' +
            " However, Arizona's smile melts away as the two of you walk into a conversation between two other men. One of them is very familiar – it's Philip Lancour, the current mayor of Ikaanos. <br>" +
            '<br><strong>Arizona:</strong> <em>' +
            "(Whisper) That other guy is my ex-fiancé. I think I've mentioned him before. Let's go talk to them. I refuse to let him make me nervous.</em>" +
            '<br><br>',
        );
        t.interact = true;
        t.next2 = true;
      }
      text(' ');
      if (s.adpos4 === 3) {
        html(
          " You approach the two men and the younger, apparently Arizona's former boyfriend, speaks out first in a slurred, obviously drunken tone: <br>" +
            '<br><em>' +
            'What a lovely dress, Arizona. You make for a familiar sight (laughs). The mayor and I were just discussing some politics and…</em>' +
            "<br><br> The mayor, who notices Arizona's discomfort, decides to interrupt the young man: <br><br>",
        );
        el('em', {}, () => {
          text('Yes. And you must be The Bane of The Swallow.');
          if (t.ariahere === true) {
            text(' Considering The Swallow is following you around like a lost kitten.');
          }
          text(' Good job, Sir. You sort of concluded that whole ordeal in a very fitting manner. ');
        });
        html(
          '<br><br><strong>You:</strong> <em>Thank you. Yes, and I enjoyed every moment of it.</em><br><br>' +
            " Arizona's ex suddenly steps into the conversation again: <br><br><strong>Ex-fiancé:</strong> <em>" +
            "Speaking of enjoying the moment. I'm Telmin Cyker. I used to be engaged to Arizona here but we put that on hold. Too bad. We used to be a lovely couple and Ari here was even more beautiful than she is now.</em>" +
            '<br><br> The mayor clears his throat but the signal doesn’t reach Telmin, who continues: <br><br>' +
            '<strong>Telmin:</strong> ',
        );
        el('em', {}, () => {
          text('You miss us? Admit it. You were all over me back in the days. (Laughs) Oh, ');
          show(s.mctitle, '$mctitle');
          text(", you should've seen her. You missed something, that's for sure.");
        });
        html(
          '<br><br><strong>Arizona:</strong> <em>There was no "us", Telmin.</em><br><br>' +
            ' The man ignores Arizona and looks up at you with a confident gaze: <br><br><em>' +
            'Have you tried her sexual skills yet? She has one tight ass, I can tell you that.</em><br><br>' +
            ' The mayor gives Telmin an angry look. <br><br><strong>You:</strong> <em>' +
            "I've heard that story. 'Someone' tied up with ropes, like a common slave? I think that was you, right? After Chima stepped in saving/protecting her from your friends?</em>" +
            "<br><br> Telmin's smug face turns sour: <br><br><em>" +
            'What have you told him? You fucking bitch. You promised! … Justice is coming for you, trust me. Fuck, I…</em>' +
            '<br><br> The mayor suddenly grabs Telmin and starts pulling him away. <br><br><strong>' +
            'The Mayor:</strong> <em>' +
            "Sorry about that. Young Telmin here is obviously drunk. I'll escort him to the balcony so he can calm down.</em>" +
            "<br><br><strong>Arizona:</strong> <em>Thank you Mayor. I think we're done here.</em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 12) {
      text(" Just as you're about to leave the ballroom, one of the pleasure ");
      if (s.faction.ikaanos.lib >= 75) {
        text('servants');
      } else {
        text('slaves');
      }
      html(
        ' you recognize from an adjacent <em>chambre carnale</em>' +
          ', bumps into you and slips a note down the pocket of your coat. <br><br><strong>Girl:</strong> <em>' +
          'The Queen watches you.</em><br><br>' +
          " The girl disappears back into the steaming room from which she came before you're able to ask what she meant by those words. <br>" +
          '<br>',
      );
      include('Journal');
      text(' ');
      s.quest_smr = 51;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 40) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're viewing a factory known as Convay House. It's supposedly an abandoned vehicle workshop that serviced automobiles until it closed down sometime in the mid-2300s. <br>" +
          '<br> Three soldiers, dressed in IC Marine armor, are guarding its entrance. <br><br><strong>' +
          "Kansas:</strong> <em>There's definitely something going on here.</em>     ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " You decide to approach the soldiers guarding the gates into the facility. The soldiers are equipped with IC Marine's official armor but they've covered their military insignia for some reason.   <br>" +
          '<br><strong>You:</strong> <em>' +
          "Hey guys. What are the Space Marines doing down here? I thought we're in Scandi territory.</em><br>" +
          '<br><strong>Captain:</strong> <em>Get lost, asshole.</em> ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " You've defeated the rogue Space Marines and can enter the facility. <br><br><strong>" +
          'Kansas:</strong> <em>Go! Go!</em> ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' You enter through the steel double doors and continue into a large motor hall. In the furthest end of the room, you spot a large staircase that leads down into the basement.  <br>' +
          "<br><strong>Kansas:</strong> <em>Let's move. I'll go first!</em><br><br>" +
          " You continue down through the staircase and enter an underground corridor that's completely different from the hall on the ground floor, high-tech, obviously pre-Severance. You don’t have time to investigate this new facility for very long as five heavily armed men are waiting for you – obviously warned by the recent gunfight at the surface.  <br>" +
          '<br> One of the soldiers takes out a portable radio unit and calls out: <br><br><em>' +
          'Section 2 has been compromised! (Muffled voice) Kansas Adler is (muffled voice). Begin operation immediately!</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " The fight leaves a thick fog of gun smoke that completely fills your world. After the facility's ventilation system has cleared most of it, you spend some time to look around. <br>" +
          '<br><strong>Kansas:</strong> <em>' +
          "What the hell's going on here? Did you see what those soldiers were wearing? Fucking WEGA armors. We're not dealing with a secret Skyguard holding facility here. This is something much worse.</em>" +
          '<br><br>' +
          ' The building consists of three storage rooms. One has been used as a combined barracks-office, with a high-tech computer, while the other two are holding at least 50 different rifles and thousands of rounds of ammunition. <br>' +
          '<br> The computer is locked by a passcode. You need to hack it in order to view its data. ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.tech;
      text(' ');
      for (t.tech of values(s.npc)) {
        text(' ');
        if (t.tech.state >= 1 && t.tech.health >= 5 && t.tech.traittech >= 51 && t.tech.dayblock === 999) {
          text(' ');
          s.chance += 15;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 30;
      text(' ');
      if (s.skillroll <= 5) {
        s.chance += 40;
      }
      text(' ');
      t.tech = true;
      html(' You attempt to hack the computer. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        s.goodhack = true;
        text(' ');
        include('Success');
        html('<br><br><strong>Kansas:</strong> ');
        el('em', {}, () => {
          text('You rock, ');
          show(s.pcFirstName, '$pcFirstName');
          text(". Look, there's a folder with orders. Check what it is. Hurry!");
        });
        text(' ');
        t.gocomp = true;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br>');
        s.failhack = true;
        t.ran = random(1, 5);
        html('<strong>Kansas:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Come on. We don’t have time for this.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Fuck. Try again.');
          }
          text(' ');
          if (t.ran === 3) {
            text('Hurry, brother!');
          }
          text(' ');
          if (t.ran === 4) {
            text('Feels impossible. We need to get into that computer.');
          }
          text(' ');
          if (t.ran === 5) {
            text("I should've brought my laptop.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        '<br><br>' +
          " You find at least 20 different documents in the computer's storage, dated between two weeks ago up until yesterday. The most troublesome documents are: <br>" +
          '<br><div class="padd20side"> <strong>Honorable Chancellor Ohio Adler!<br></strong>' +
          " Here are the current roster of House Cyker's men, as requested:<br> <ul> <li>" +
          '12 heavily armored soldiers.</li> <li>20 support troops.</li> <li>25 coil guns.</li> <li>' +
          '34 automatic rifles.</li> </ul>' +
          ' Soldiers and equipment are currently stationed in the Cyker Holding Building at Hamilton Square, awaiting your orders. <br>' +
          ' <strong><br>--------------<br></strong> <br> <strong>Reply to: Honorable Chancellor Ohio Adler!<br>' +
          '</strong> Mordecai Adler will be at The Palace after The Ball to meet with the Edaren contact. <br>' +
          '<br>' +
          ' Immediately move towards the gates when you get the signal. The main group, including myself, will later rendezvous at the Stokke Hills fortress.  <br>' +
          '<br> Signal is: The Serpent is awake. <br> <strong><br>--------------<br></strong> <br> <strong>' +
          'Regarding Operation Cronos</strong><br>' +
          ' The Baron is still reluctant to officially support our cause but he will be convinced once the gates to the city has opened. <br>' +
          '<br>' +
          " To honor Bellemme's commitment in the new order that awaits, I will send 50 cavalry men that'll be under your command. Captain Temblar Holmes is updated about the situation and can be trusted. <br>" +
          '<br> <strong>Mezemer Bellemme</strong> <br> <strong><br>--------------<br></strong> <br> <strong>' +
          'Encrypted telegram from: Hamilton Square, Town Hall</strong><br>' +
          ' House Lancour is fully supportive. The Lord Commander of Law and The Lord Commander of War are still loyal to Mordecai and must be removed when the coup happens. I cannot stress this enough. Terminate both or we will face obstacles that might become impossible to climb.  <br>' +
          '<br>' +
          " The Mayor's Guard stands ready to assist with the takeover of Hamilton Square once The Palace has been purged. I will await your signal.  <br>" +
          '<br> P.L. <br> <strong><br>--------------<br></strong> <br> <strong>' +
          'Reply to: Hamilton Square, Town Hall</strong><br>' +
          " I think you exaggerate the power of the LCL and the LCW. I can handle them, mayor, don't worry. Stand ready and remain loyal and everything will work out fine. <br>" +
          '<br>' +
          " I am also happy to see you're using the encrypted channel for communication. That last letter you sent almost exposed our cause. <br>" +
          '<br> O.A.    </div><br><br><strong>Kansas:</strong> <em>' +
          "This is… This is fucking insane. My… my brother? Ohio? He's turned the entire city against my father. Look. Even the mayor seems to be in on it. House Bellemme… House Cyker? We have to head back to the palace ASAP. Arizona and Virginia might be in danger.  <br>" +
          '<br>' +
          " I also know Mordecai is heading down to the surface, if he's not here already. This has been planned for a very long time. </em>" +
          '<br><br>',
      );
      s.quest_smr = 53;
      s.smrfight1 = 1;
      s.smrfight2 = 1;
      s.smrfight3 = 1;
      s.smrfight4 = 1;
      s.smrfight5 = 1;
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 41) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You enter The Palace hallway, which is covered in gun smoke, with dead bodies littering the floor. Muffled bangs and gunshots reveal that there's still fighting going on in the adjacent rooms. <br>" +
          '<br><strong>Kansas:</strong> <em>' +
          "They've breached the palace! Let's head to the gardens and make it up to Arizona's room. She's probably hiding up there. Go!</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " You make it out toward The Republic Gardens, which is also the scene of a vicious gunfight. You see two Space Marines who've taken cover behind a large statue. On the other end of the gardens, you also spot Chima and Arizona, who're firing at the same enemies as the Space Marines; a group of heavily armored gunners. <br>" +
          '<br><strong>Kansas:</strong> <em>Sister! Take cover!</em><br><br><strong>Arizona:</strong> <em>' +
          "They're fucking everywhere!</em>  ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " The Republic Gardens have been cleared of enemies but there's still fighting going on inside the main palace building. <br>" +
          '<br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        text('You came just in time, ');
        show(s.pcFirstName, '$pcFirstName');
        text(". Mordecai is inside, in The Red Hall. I dunno if he's still alive.");
      });
      html(
        "<br><br><strong>Kansas:</strong> <em>We'll try to save him! Stay here, don't move!</em><br><br>" +
          '<strong>Chima:</strong> <em>' +
          "Let's take cover in the Farangi bushes, mistress. We'll have a clean shot at anyone coming in from there.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' You run through a large passageway and jump over the corpses of two WEGA-clad soldiers before heading into the Red Hall, which is eerily quiet, a silence broken by distant gunshots from the upper palace holding area.  <br>' +
          '<br><strong>Kansas:</strong> <em>Father! Are you here?</em><br><br>' +
          ' It takes at least 20 seconds for the gunsmoke to clear; and from it emerges a familiar figure, surrounded by enemy corpses that lie like the pedals of a flower around him. <br>' +
          '<br>' +
          " It looks as if the soldiers have been put to death by a mere touch, considering the man, who's obviously Chancellor Adler, is unarmed. <br>" +
          '<br><strong>Kansas:</strong> <em>Wh… What… What happened here, dad?</em><br><br>' +
          ' Mordecai looks at you with a conflicting face filled with both cosmic enlightenment and unwavering wrath. <br>' +
          '<br><strong>Mordecai:</strong> <em>WHAT IS THIS?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "There's a coup happening. And… it is orchestrated by your son, Ohio, including the mayor and a long list of other high-ranking members of the republic society.</em>" +
          '<br><br><strong>Kansas:</strong> <em>' +
          "He's right. I've seen the evidence myself. We just made a strike against one of their holding facilities down in Watery Eyes. We have to move fast. The rest of them are at Stokke Hills, according to the documents.</em>" +
          '<br><br><strong>Mordecai:</strong> <em>' +
          "Ohio. (Long pause) Why didn’t I see it? When it has been obvious for such a very long time. It's the human nature of me, or what remains of it. Weakness. <br>" +
          '<br>' +
          ' I saw the Chief Commander getting killed when the enemy made their way through the main gates. Our troops here are at a disarray and will remain so until the fighting is over. You have to take them out before we lose the initiative! Know that you will both be immensely rewarded for your loyalty. We stand at the brink of a new age and each decision will echo for centuries.</em>' +
          '<br><br><strong>Kansas:</strong> ',
      );
      el('em', {}, () => {
        text("We're on it. There's no time to spare, ");
        show(s.pcFirstName, '$pcFirstName');
        text(". Let's go!");
      });
      html('<br><br>');
      s.quest_smr = 55;
      include('Journal');
      text(' ');
      s.smrfinal1 = 1;
      text(' ');
      s.smrfinal2 = 1;
      text(' ');
      s.smrfinal3 = 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 42) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You spend some time surveying the area. It doesn’t take long before you find the body of Ohio Adler, who's been shielded by a high-tech HULC armor. <br>" +
          '<br><strong>Kansas:</strong> <em>' +
          "(Sigh) Oh, brother. Why? There are so many questions I'd like to ask you. Idiot. I thought we were friends.</em>" +
          '<br><br> Kansas looks away from the charred body, his voice close to breaking. <br><br><strong>' +
          "Kansas:</strong> <em>I'll radio in that we've… killed him. </em><br><br> Your <strong>" +
          'Influence (+25,000)</strong> has increased! <br><br>',
      );
      s.credit += 25000;
      html('<div class="blink_me"> <strong>New Trait Added:</strong> Savior of Ikaanos. </div>');
      s.mctraitsavior = 100;
      s.missiontake = true;
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        ' You search the fortress, collecting any evidence that might be of importance to rout out any remaining conspirators.  <br>' +
          '<br>' +
          " While rummaging through the western buildings that were once the center of a proud SG fortress, Kansas finds a man huddling inside one of the shacks. His colored hair is all too familiar – it's Telmin, Arizona's ex-fiancé. He pulls the frightened young man out into the main courtyard of Stokke Hills, where he's quickly surrounded by the rest of your combat team. <br>" +
          "<br> The man's dressed in a Cyker-issued combat armor. <br><br><strong>Kansas:</strong> <em>" +
          'What the fuck are you doing here? Explain yourself.</em><br><br><strong>Telmin:</strong> <em>' +
          "I'm just an errand-boy, please, have mercy! I've been transporting orders between Mister Ohio Adler and the mayor's office. I'm… I never thought it…</em>" +
          '<br><br><strong>Kansas:</strong> ',
      );
      el('em', {}, () => {
        html(
          'Ah. (Laughs) Let me guess. You decided to join the coup in order to take out your revenge on Arizona. Lowlife scum.  <br>' +
            '<br> You want to kill him, ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text('? Or should we take him back to The Palace?');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' Without a word, you pull out your gun and execute the man with a well-placed headshot. <br><br>' +
          ' He falls down on the ground with a loud thud. <br><br><strong>Kansas:</strong> <em>' +
          'Good riddance.</em> ',
      );
      if (t.genmerc !== 'Kansas') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>Nah. We should've sold him as a slave. (Smiles) Gotten some money back.</em> ");
      }
      text(' ');
      if (s.effect === true) {
        text(' ');
        audio('rifle50fire', 'play');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "You'll be coming with us, boy. I better hope you have some valuable information.</em><br><br>" +
          '<strong>Telmin:</strong> <em>' +
          "(Shivering voice) Of course, I'll explain everything and give you all the names you need. Please, just don't hurt me. I acted wrongly. I understand. I don't have anything against The Adlers. They promised me Arizona once the coup was complete. I… never wanted any bloodshed.</em>" +
          '<br><br><strong>Kansas:</strong> <em>' +
          "Idiot. (Points toward one of your other Followers) Cuff him. We'll escort this pansy back to Mordecai.</em>" +
          ' ',
      );
      s.cykerboy = true;
      text(' ');
      s.missiontake = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      html(
        ' After securing the courtyard, a detachment of 15 marines, obviously loyal to the current Chancellor, enter through the gates and quickly reinforce the premises. <br>' +
          '<br>' +
          ' Their leader, who introduces himself as Captain Sikler, brings you an update on the current situation: <br>' +
          '<br><strong>Captain:</strong> ',
      );
      el('em', {}, () => {
        text('Mr. Kansas Adler, ');
        show(s.mctitle, '$mctitle');
        text(
          ". We've secured Hamilton Square and are currently trying to regain contact with the fortress in North Westside. Fort Hamilton is under our control and The Mayor has been apprehended.",
        );
      });
      html(
        '<br><br><strong>Kansas:</strong> <em>' +
          "Good. We managed to thwart this coup before it got really serious. Alright. Let's head back.</em>" +
          '<br><br>' +
          ' You spot some interesting loot in the buildings and courtyard that could come to use in your household. Leaving the loot behind would instead boost the republic. <br>' +
          '<br>',
      );
      include('Journal');
      text(' ');
      s.quest_smr = 56;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' <strong> WEGA cannisters (x45) added to Inventory!<br> Minigun added to Inventory!<br>' +
          ' Coilgun (x24) added to Inventory!<br> Plasma rifle (x12) added to Inventory!<br>' +
          ' Gold (x488) added to Inventory!<br> $45,780 added to Inventory!<br> </strong> ',
      );
      s.take = 1;
      text(' ');
      s.owncoil += 24;
      text(' ');
      s.ownplasma += 12;
      text(' ');
      s.awega += 45;
      text(' ');
      s.ownminigun += 1;
      text(' ');
      s.gold += 488;
      text(' ');
      s.cash += 45780;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        " You decide to leave the weaponry, hoping it'll benefit the republic in some way. <br><br>" +
          ' Your <strong>Influence (+2,500)</strong> has increased! <br><br><li><strong>' +
          'Control (Ikaanos):</strong> <div class="green">+2.</div></li><li><strong>Power (Ikaanos):</strong>' +
          ' <div class="green">+500.</div></li>',
      );
      s.credit += 2500;
      s.faction.ikaanos.control += 2;
      s.faction.ikaanos.power += 500;
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 43) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " The Palace is swarming with soldiers as you return from your Stokke Hills expedition. The republic engineers have even started up an old APC tank that's currently idling in front of the Republic Palace main gates. <br>" +
          '<br>' +
          " After making your way through the heavily reinforced corridors, you catch Arizona and Mordecai Adler in The Red Hall, where they've set up a provisional strategic HQ. Major Underwood and Colonel Darhassi, trusted commanders of The Black Guard, are also here, having been awaken from their every-day slumber by the unexpected strike from <em>" +
          'within</em>. <br><br><strong>Mordecai:</strong> ',
      );
      el('em', {}, () => {
        show(s.mctitle, '$mctitle');
        text('. Update us. We got your radio message.');
      });
      html('<br><br>');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(
        " You spend some time updating Mordecai and the two commanders. You give Mordecai your condolences about Ohio Adler's death and also mention that you ",
      );
      if (s.cykerboy === true) {
        text('have Telmin Cyker in custody – who was somehow involved with the coup.');
      } else {
        text('killed Telmin Cyker, who was obviously somehow involved in the coup.');
      }
      html(
        '<br><br>' +
          " Mordecai remains silent, his eyes drifting away. There's no expression in his face other than the usual iron-cold look – a look forged by centuries of disappointment and hopelessness. <br>" +
          '<br><strong>Major Underwood:</strong> <em>' +
          "Hamilton Square has been secured and The Mayor is in custody. We've also moved three platoons to Crow's End, until we know more about the official stance of House Cyker regarding this.</em>" +
          '<br><br><strong>Colonel Darhassi:</strong> <em>' +
          "Kalmani Cyker has reached out – suspiciously quickly if you ask my opinion – assuring his House wasn't involved in what has just happened.</em>" +
          '<br><br><strong>Kansas:</strong> <em>' +
          'Have you called in The Black Guards? We need their full force at The Palace two hours ago.</em><br>' +
          '<br><strong>Colonel Darhassi:</strong> <em>' +
          "Yes, Mr. Adler. They are currently being deployed. It will take at least 12 hours before they're ready and at full force.</em>" +
          '<br><br><strong>Kansas:</strong> <em>' +
          "(Sigh) That's too slow. The SG Marines are like a rusty old machine, they need to…</em><br><br>" +
          ' Mordecai suddenly interrupts Kansas: <br><br><em>' +
          "You can never trust worldly matters, dear Kansas. Expectations always lead to depression. And I certainly don't have time for this. (Strange mutterings) I was so close… My research… I can't be… I can't be disturbed like this!</em>" +
          '<br><br>' +
          ' The gathering crowd throw some worried glances at The Chancellor, who doesn\'t look to be "here" – like he\'s deep inside a manic episode. <br>' +
          '<br> Mordecai snaps out of his one-sided conversation and looks at you: <br><br>',
      );
      el('em', {}, () => {
        text('Walk with me, ');
        show(s.mctitle, '$mctitle');
        text('. ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>Of course, Chancellor.</em><br><br>' +
          ' The Major and Colonel continue their strategic talks with Kansas as you and The Chancellor make your way through the long corridors that connect The Red Hall with The Republic Gardens. <br>' +
          '<br><strong>Mordecai:</strong> ',
      );
      el('em', {}, () => {
        text('Louisiana was right. You remind me so much about Hansor ');
        show(s.pcLastName, '$pcLastName');
        html(
          ". I never got to knew him as well as I wanted to, being busy with unimportant worldly matters. But regret is a weakness. It won't take you anywhere. <br>" +
            '<br>' +
            " But you've done an excellent job restoring your House's old glory. Back then, we were close to becoming allies, your House and the Adler family. It never happened, but I can see it happen today. You have proven not only your might but also your undying loyalty. That is a rare trait these days and I would be a fool to ignore it. <br>" +
            '<br>' +
            " We're standing on the brink of a new age. I can feel it. I can feel my time is coming, I am… being summoned by things that lie beyond the physical realm. Therefore, I must prepare to secure the Adler lineage, and I suggest a formal alliance between our houses. We should sign it through a wedding – you and Arizona. ",
        );
      });
      text('  ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          'That would be an honor. You think Arizona would agree? I… happen to know how messy her last engagement was.</em>' +
          '<br><br><strong>Mordecai:</strong> <em>' +
          "(Laughs) In my lifetime, I've come to know many women. I know when a woman is ready. She won't decline. As a matter of fact, I've already spoken to her about it. She has all the details; you should speak to her once we're done here. <br>" +
          '<br>' +
          " My intention is to announce her as mayor of Ikaanos, when she's ready, now that Philip Lancour has been stripped of his title. Her children, your children, would later become the new rulers of Ikaanos.  <br>" +
          '<br>' +
          " By then, I will no longer be here. There's an expedition waiting for me, an expedition that goes beyond the terrestrial plane. You wouldn't understand. <br>" +
          '<br>' +
          " (Long pause) Through that marriage, I also intend to declare you Vice-Chancellor of Ikaanos. I feel there's only a handful of people left that I can trust. Ohio… His betrayal… made me realize I've been blind. Not even my own stable of children can be fully trusted.  </em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Again, I am speechless. Thank you for your trust, Chancellor. I promise I won't let you down.</em>" +
          '<br><br><strong>Mordecai:</strong> ',
      );
      el('em', {}, () => {
        text('I know. I know that very well, ');
        show(s.mctitle, '$mctitle');
        html(
          '. The wedding will be in five days. We need to hurry things – to seal this new alliance and refresh the stale framework of government that obviously led to all this… all this chaos. Speak to Arizona. She and Louisiana will organize everything. I need to return to USS Seneca. I have… stressing matters to attend up there. <br>' +
            '<br>' +
            " I've reached out to the Great Houses and announced my decision. Most of them have accepted my intention to make your offspring my heirs. ",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          'But what if they rebel again? Will this really help make things more stable?</em><br><br><strong>' +
          'Mordecai:</strong> <em>' +
          "They won't rebel. They saw what happened. You're a man of action – you'll avenge any attempts at dethroning me or Arizona. That's the beauty of it. Allying our houses is the perfect deterrence.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' You bow and say farewell to Mordecai Adler before heading back to The Red Hall.  <br><br>' +
          " While walking past The Hallway of Heroes, you're confronted by a familiar face, Chima, Arizona's trusted maidservant. She looks different; submissive, almost… broken. <br>" +
          '<br><strong>Chima:</strong> ',
      );
      el('em', {}, () => {
        show(s.mctitle, '$mctitle');
        text(
          ". Congratulations on thwarting our enemies. I saw how you lead your forces to victory. I was there when you saved me and Arizona. You're a strong and capable warrior. I now realize what Arizona sees in you. I now realize why she… adores you. ",
        );
      });
      html(
        '<br><br> Chima looks like a beaten animal, ready to permanently withdraw from the scene. <br><br>' +
          '<strong>You:</strong> <em>' +
          "Oh, there's no need to look so sad, Chima. We can still share Arizona. You're welcome to join our household and continue with your job as Miss Adler's… chambermaid.</em>" +
          "<br><br> Chima looks almost shocked and responds after a moment's silence: <br><br><em>" +
          "I understand what you are proposing. I'll… have to think about it, Sir. <br><br>" +
          " Oh. I'm actually here to tell you that Arizona wants a word. She's in The Red Hall. Good day, my Lord. </em>" +
          '<br><br> Chima nods and disappears out into The Republic Gardens. ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        " Chima was right; you catch Arizona in The Red Hall, where she's just finished a conversation with Kansas. <br>" +
          '<br><strong>Arizona:</strong> <em>' +
          "There you are. (Smiles) I'm guessing father discussed our future?</em><br><br><strong>You:</strong>" +
          ' <em>You actually agreed to all that? Marrying me?</em><br><br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        text("(Smiles) I've been attracted to you for a long time, ");
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". Your strong will, your way of handling things. I'm shocked if you didn't notice it. (Laughs) All the adventures we've had together. ",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "Well, I took you out for a coffee, and a couple of shootouts. I don’t know if I'd call that a real adventure.</em>" +
          '<br><br><strong>Arizona:</strong> <em>' +
          "(Laughs) If that's nothing, I'm at least looking forward to all the future adventures Raana has in store for us. To be honest, I've never felt like this for any man before. Not that I'm very experienced in that department but I think we're meant to be together. <br>" +
          '<br>' +
          " I'd gladly submit and follow you both as chief of command, husband… and (whisper) as my Master. I'll enjoy every second of it. We could be the strongest couple in Ikaanos. Joined together by fate. <br>" +
          '<br>' +
          " But we'll discuss all that later. We have some work to do here at The Palace. Father is not feeling very well so he'll be going back to USS Seneca on the next shuttle. You'll be summoned when we're ready for the wedding… and the coronation. For now, head back to Redhaven, strengthen your forces and continue enhancing our future palace.   </em>" +
          '<br><br>',
      );
      if (s.cykerboy === true) {
        html(
          ' <strong>Arizona:</strong> <em>' +
            "And thanks for sparing Telmin Cyker's life. I'll see what I'll do with him (wink).</em><br><br>" +
            " Arizona's <strong>Affection (+4)</strong> toward you has increased! ",
        );
        s.arizonasay += 4;
        text(' ');
      } else {
        text('  ');
      }
      html('<br><br>');
      include('Journal');
      text(' ');
      s.quest_smr = 57;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 44) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' The wedding between Arizona Adler and ');
      show(s.pcFirstName, '$pcFirstName');
      text(' ');
      show(s.pcLastName, '$pcLastName');
      html(
        ' has been thoroughly planned and you can more or less step into it like a prepared scene in an old-world movie. There are at least 200 attendants waiting in The Red Hall; nobles, important orators, a majority of active senators and other people of importance. <br>' +
          '<br>' +
          ' The Grand Hierophant of The Church of The Two Moons, H.P. Swanson, is standing ready to confirm the union between you and Arizona, who climb the sacred Red Seat, holding your ',
      );
      linkReplace(
        ' left hands over your chests.',
        () => {
          html(
            '<strong>' +
              'holding your left hands over your chests (a tradition that shows your devotion to The State of Ikaanos).</strong>' +
              ' ',
          );
        },
        true,
      );
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' You go through the lengthy act of vowing yourself to each other. The Grand Hierophant is known to be a true believer with a meticulous thoroughness when it comes to follow the traditions of the early CTM scriptures. <br>' +
          '<br>' +
          " Arizona agrees to service her husband, honor your future household and work for humanity's sacred duty to expand its influence across the stars. <br>" +
          '<br>' +
          ' You confirm your wish to join with Arizona under the sacred light of The Two Moons before Grand Hierophant Swanson continues: <br>' +
          '<br>',
      );
      el('em', {}, () => {
        html(
          ' Thou art now joined under the holy duality – as the Moons are two, so are you.  <br><br>' +
            ' May your bond be forever and unbreakable. <br><br>' +
            ' May you live in accordance to the holy duality and nurture your other, so thou are also nurtured.  <br>' +
            '<br>' +
            " May you live in eternal balance. As the Two Moons' gravity holds them in equilibrium, may also your undying souls hold each other in equipoise. <br>" +
            '<br>' +
            ' I now pronounce you as joined – as a sacred two. May The Holy State and The Holy Church proclaim that the family of ',
        );
        show(s.pcLastName, '$pcLastName');
        html(
          ' from now and here on lives in the divine light of The Moons. <br><br>' +
            ' Rejoice, oh gathered men and women. And may The Moons give abundance to The Holy State of Ikaanos! ',
        );
      });
      text(' ');
      s.applaud = true;
      text(' ');
      s.missiontake = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' With you watching her from behind, Arizona steps forward to address the crowd: <br><br><em>' +
          ' Citizens of Ikaanos. Our beloved republic was recently under attack from our enemies. But you should not be afraid. We have now strengthened the core of our state, a strength that has recently been showcased on the streets of our city. <br>' +
          '<br> This <strong>strength</strong>' +
          ' will bring a new era of prosperity and safety to Ikaanos, a place that we love, a place that we depend upon. While it has mercilessly crushed our foes, let it be known that I now offer a new, unwritten page to all great houses, and to all factions that dwell within our borders. Let not old grudges stand in our way – let us instead work together to form a new Empire of Men whose influence will reach across this planet and beyond. </em>' +
          '<br><br> Arizona takes your hand before looking out over the crowd again: <br><br>',
      );
      el('em', {}, () => {
        text('All hail House ');
        show(s.pcLastName, '$pcLastName');
        text('! All hail House Adler!');
      });
      html(
        '<br><br>' +
          ' The crowd sheers, even if you notice a lukewarm expression among some of the attendees. <br><br>' +
          " Arizona motions you to address the crowd. <br><br> Ikaanos' <strong>Control (+4)</strong>" +
          ' has increased! ',
      );
      s.faction.ikaanos.control += 4;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.event = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance += s.mastercharm;
      text(' ');
      s.chance /= 2;
      text(' ');
      s.chance = Math.round(s.chance);
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.faction.ikaanos.control <= 19) {
        s.chance -= 15;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 49) {
        s.chance -= 15;
      }
      text(' ');
      if (s.mcpower <= 49) {
        s.chance -= 15;
      }
      text(' ');
      if (s.mcpower >= 1000) {
        s.chance += 15;
      }
      text(' ');
      if (s.mcpower >= 10000) {
        s.chance += 15;
      }
      html(
        " You step forward and try to give a speech that'll hopefully further influence the crowd in a positive way.  <br>" +
          '<br>',
      );
      if (s.chance >= 100) {
        text(' ');
        include('Success');
        html(
          '<br><br><strong>(Success level: 4/4)</strong> Your speech will be talked about for decades! <br><br>' +
            ' Your <strong>WILLPOWER (+10)</strong> has increased! ',
        );
        s.masterwill += 10;
        html(
          '<br><br><li><strong>Control (Ikaanos):</strong> <div class="green">+10</div></li><li><strong>' +
            'Prosperity (Ikaanos):</strong> <div class="green">+10</div></li>',
        );
        s.faction.ikaanos.control += 10;
        s.faction.ikaanos.prosperity += 10;
      } else if (s.chance >= 60) {
        text(' ');
        include('Success');
        html(
          '<br><br><strong>(Success level: 3/4)</strong>' +
            " You deliver a great speech that'll thoroughly influence the future of Ikaanos. <br><br>" +
            ' Your <strong>WILLPOWER (+5)</strong> has increased! ',
        );
        s.masterwill += 5;
        html(
          '<br><br><li><strong>Control (Ikaanos):</strong> <div class="green">+5</div></li><li><strong>' +
            'Prosperity (Ikaanos):</strong> <div class="green">+5</div></li>',
        );
        s.faction.ikaanos.control += 5;
        s.faction.ikaanos.prosperity += 5;
      } else if (s.chance >= 20) {
        text(' ');
        include('Success');
        html(
          '<br><br><strong>(Success level: 2/4)</strong>' +
            " You deliver a decent speech that have a small but noticeable effect on the city's future affairs. <br>" +
            '<br><li><strong>Control (Ikaanos):</strong> <div class="green">+2</div></li><li><strong>' +
            'Prosperity (Ikaanos):</strong> <div class="green">+2</div></li>',
        );
        s.faction.ikaanos.control += 2;
        s.faction.ikaanos.prosperity += 2;
      } else if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br><strong>(Success level: 1/4)</strong>' +
            " You deliver a mediocre speech that'll definitely not go into the history books, even if it leaves a small effect among the gathered nobles. <br>" +
            '<br><li><strong>Control (Ikaanos):</strong> <div class="green">+1</div></li><li><strong>' +
            'Prosperity (Ikaanos):</strong> <div class="green">+1</div></li>',
        );
        s.faction.ikaanos.control += 1;
        s.faction.ikaanos.prosperity += 1;
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " You fail to convince the attendees. It's obvious that you're nothing but a glorified warlord, a guard dog used by The Adlers to supress future coups. <br>" +
            '<br><li><strong>Control (Ikaanos):</strong> <div class="red">-1</div></li><li><strong>' +
            'Power (Ikaanos):</strong> <div class="red">-500</div></li>',
        );
        s.faction.ikaanos.control -= 1;
        s.faction.ikaanos.power -= 500;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      html(
        ' After enjoying a lavish dinner together with a select group of Adlers and other loyalists, a much smaller party eventually withdraw to the cigar room, which is situated in one of the tall towers of The Palace, which offers a fantastic view over Ikaanos.  <br>' +
          '<br><strong>Kansas:</strong> <em>' +
          "Congratulations, brother! We're now actually family. So… now I can call you 'brother' without sounding weird (laughs). You're more a brother to me than Ohio ever was. Fuck. All that still feels like an open wound.</em>" +
          '<br><br><strong>Arizona:</strong> <em>' +
          "And those wounds can actually heal now when we've secured the Red Throne. I haven’t been able to contemplate that myself. As you say, it hurts thinking about it.</em>" +
          '<br><br><strong>Kansas:</strong> <em>' +
          'Why did you spare all the other rebels houses by the way, Arizona? I actually listened to your speech this time.</em>' +
          '<br><br><strong>You:</strong> <em>' +
          'I think that was a wise move. We need to keep our enemies close. Their hatred was toward Mordecai and not Arizona and I.</em>' +
          '<br><br><strong>Kansas:</strong> <em>' +
          "Yeah. I'm still gonna sleep with one eye open. I don’t think we've seen the end of it. Anyway. Let's have some fun!</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(
        ' After sharing anecdotes, laughs and other stories with the small group of friends, Louisiana takes her time to properly congratulate you: <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text('Well played, ');
        show(s.pcFirstName, '$pcFirstName');
        text('. Well played. You a true ');
        show(s.pcLastName, '$pcLastName');
        html(
          ". Hansor's spirit shines in you, so brightly. <br><br>" +
            " And congratulations on becoming Vice-Chancellor. Even if it's a strictly formal title, at least for now. You're not the first one my brother has appointed, but I hope it's of a more permanent nature this time. Mord is changing, and not in a good way. That he's not here actually shows that he's no longer Ikaanos' de-facto ruler. A shame, but… inevitable, I guess. You, ",
        );
        show(s.pcFirstName, '$pcFirstName');
        html(
          ', are more or less the new man in The House (laughs). <br><br>' +
            " Oh, and don’t think I'm jealous about Arizona. I'm very happy that you've joined together as man and wife. And I hope you'll make her happy tonight. She deserves it. So young, still so unspoiled.   ",
        );
      });
      html("<br><br> Louisiana's <strong>Respect (+5)</strong> toward you has increased! ");
      s.npc.av51.respect += 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' After another round of drinks and refreshments, Arizona pulls you away from a conversation with Kansas. <br>' +
          '<br><strong>Arizona:</strong> <em>' +
          "(Whisper) I… think I'm ready to consummate this wedding. Not here, of course; maybe you want to take me to my maiden chamber? I… want you inside me.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        " You nod silently at Arizona and say your farewells before following her to the tower staircase. No words are uttered between the two of you as you walk through a labyrinth of corridors toward Arizona's room, a walk that feels like it takes forever, cased in a throbbing, vibrating sensation, your bodies knowing what is about to happen. <br>" +
          '<br><strong>Arizona:</strong> <em>' +
          'Here we are. All alone. Undress me. Treat me like your plaything (smiles).</em>   ',
      );
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        " Slowly and dominantly, you start to undress your wife, eying her naked body with a hunger that've been building up for weeks. <br>" +
          '<br>' +
          " Finally, she's standing completely naked in front of you, with a nervous smile on her face. <br>" +
          '<br><strong>Arizona:</strong> <em>' +
          "Don't hold back. (Long pause) I want to feel your… power, husband. The same power you've displayed so many times already. I want you to fuck me like you fucked Aria.</em>" +
          ' ',
      );
      if (s.cock >= 3) {
        html(
          '<br><br>' +
            " Arizona gasps when your horse-like manhood slumps out like a vibrating pillar as your own clothes fall off. She's obviously never seen something so big. <br>" +
            '<br><strong>Arizona:</strong> <em>' +
            "(Shivering voice) Oh. Okay. At least be careful when you insert that thing. I don't know how my body'll handle it.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      s.stampoints -= 1;
      text(
        " You grab Arizona's slim body and carry it towards the bed, where you push it down hard enough for her to utter ",
      );
      if (s.cock >= 3) {
        text('another');
      }
      html(' a surprised gasp. <br><br> You place yourself in front of her and steer your ');
      if (s.cock >= 3) {
        text('massive');
      }
      html(
        ' cock toward her groin, which is thankfully wet enough to allow it to slide in without resistance, other than that which might be expected of a virgin pussy. <br>' +
          '<br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        text("Oh, gods. It's so warm. ");
        if (s.cock >= 3) {
          text('So… big…');
        }
        text(' Fuck me… Like you fucked The Swallow.');
      });
      html(
        '<br><br>' +
          ' After thrusting yourself carefully back and forth for a couple of seconds, you start pounding her with a dominant determination, causing her to moan out loud each time your cock pushes itself against her cervix. <br>' +
          '<br>' +
          " The following 20 minutes are like a divine dance - two sweat-covered bodies that churn and twist back and forth, joined by the throbbing sensation of arousal that've built up to an almost unbearable magnitute. <br>" +
          '<br>' +
          ' After experiencing her first-ever cock-induced orgasm, Arizona exclaims, boldly but still hesitantly: <br>' +
          '<br><em>(Moans) I want you inside all my holes. Please… take me in the ass. Carefully!</em> ',
      );
    }
    text(' ');
    if (s.adpos === 10) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
      s.stampoints -= 1;
      html(
        ' You pull out and flip Arizona over onto her stomach. The girl sticks her ass out, welcoming you to take her anal virginity. <br>' +
          '<br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        if (s.cock >= 3) {
          text("You have to be careful. I don't know if it'll fit.");
        } else {
          text("Don't… hold back… fuck my ass… I want to still be feeling you when I fall asleep.");
        }
      });
      html(
        '<br><br>' +
          ' You spend a minute preparing her sphincher with your thumb, which is enough to cause her to gasp; for a second, she even believes your finger is actually your cock pushing through her tight asshole. The <em>' +
          'real</em>' +
          ' penetration that follows cause her to scream out loud, probably enough to be heard out in the main corridor. <br>' +
          '<br>' +
          " Arizona's ass is delightfully tight and cramps around your manhood in a way that makes it almost impossible to keep yourself from cumming. Thankfully, you manage to hold back, at least for another wonderful 15 minutes, which you use to fuck her thoroughly, going in and out, each thrust followed by a loud shriek of lust and pain. <br>" +
          '<br><strong>Arizona:</strong> <em>' +
          "I… can't take it anymore… I want you to cum, use my mouth. I want to try… I know I can swallow it.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 11) {
      html(
        " You flip Arizona onto her back again and place yourself at the end of the bed. She opens her mouth willingly, even if you notice a faint shiver of fear – she's obviously never done this before. You insert your cock into the girl's mouth and slide it in and out a couple of times until you feel the first squirt of semen tunneling up your shaft. <br>" +
          '<br>' +
          " After grasping Arizona's arms, you allow the rest of your load to fill her mouth. The sensation isn't what she expected but there's no going back now; your firm hold forces her to take it all and she's having trouble handling the mess, causing some of the bubbling jizm to exit her mouth and soil the floor beneath her. You allow Arizona to rest between each gulp but don't release the girl until she's swallowed everything. One would expect that this display of dominance would completely turn a virgin off, but in Arizona's case, it has the opposite effect – she seems extremely aroused about being forced to eat your spunk like this and her eyes, smeared with tears and semen, fill up with expectations and delight, thinking about the many future nights the two of you will share – nights spent in beds drenched with sweat or down in depraved dungeons.   <br>" +
          '<br><strong>Arizona:</strong> ',
      );
      el('em', {}, () => {
        text('(Long pause) Thank you, ');
        show(s.pcFirstName, '$pcFirstName');
        text('… That was… I have no words…');
      });
      html(
        '<br><br>' +
          " Arizona shivers violently, like she's just faced a Dagosa Tar Snake, and crawls into a fetal position, smiling and moaning as the sensations of your carnal union still echoes inside her. ",
      );
    }
    text(' ');
    if (s.adpos === 12) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(
        ' An hour later, you and Arizona make it out onto the balcony, which offers a grand view over Emerald Island – a vibrant part of the city that somehow still holds a faint shimmer of  pre-Severance Ikaanos. <br>' +
          '<br><strong>Arizona:</strong> <em>' +
          'I feel this is the beginning of something great. Not just for us but also for all of Ikaanos.</em>' +
          "<br><br><strong>You:</strong> <em>(Smiles) Oh, so your ambitions haven't been fulfilled yet?</em>" +
          '<br><br><strong>Arizona:</strong> <em>' +
          "(Laughs) Far from it, dear. I won't rest until we become Emperor and Empress of this great city. Maybe not tomorrow, maybe not in a decade, but when Mordecai… leaves us, I think it's time to reform the republic. No, not reform… End it.</em>" +
          "<br><br><strong>You:</strong> <em>You're a dangerous woman, Arizona.</em><br><br><strong>" +
          'Arizona:</strong> <em>' +
          "Oh, really? I think I'm… I think WE are just what this city needs. They wish to be goverened, led OUT of their misery. Even if it means to become slaves. We are the Masters of these people, we are the Slavemasters of Raana.  <br>" +
          '<br>' +
          " But as I said, our work has just begun. Mordecai will declare me as mayor of Ikaanos when he thinks I'm ready. That is my main priority right now, to study this city, to become part of it, with your help. In the meantime, my brother Utah, who's just like Hawaii, an obedient yes-sayer, a true puppet, will govern the city from Hamilton Square. </em>",
      );
      s.mctakevirgin += 1;
      s.mctakeanalvirgin += 1;
      s.quest_smr = 63;
      html('<br><br>');
      include('MissionComp');
      text(' ');
      include('Arizona');
      html(
        '<br><center><strong>NEW ROAMING NPC LOCATION ADDED!<br>(Arizona Adler – The Palace)</strong>' + '</center>',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 45) {
    text(' ');
    t.ran = random(1, 4);
    text(' ');
    t.ran2 = random(1, 4);
    text(' ');
    t.ran3 = random(1, 4);
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
      if (t.ran === 1) {
        text(' Arizona is currently busy ');
        if (t.ran2 === 1) {
          text('signing a new batch of documents from Emerald City.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text("talking to a prominent envoy from one of Ikaanos' Great Houses.");
        }
        text(' ');
        if (t.ran2 === 3) {
          text("reforming Philip Lancour's overly-complicated ledgers.");
        }
        text(' ');
        if (t.ran2 === 4) {
          text('going through some documents.');
        }
        html('<br><br><strong>Arizona:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text('(Sighs) No rest for the brave. How can I help you, dear?');
          }
          text(' ');
          if (t.ran3 === 2) {
            text('Hello. How are things back home?');
          }
          text(' ');
          if (t.ran3 === 3) {
            text("What's up, ");
            show(s.pcFirstName, '$pcFirstName');
            text('? Is our house on fire?');
          }
          text(' ');
          if (t.ran3 === 4) {
            text('Oh, a sight for sore eyes. (Smile) You miss me so much? ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text(' You catch Arizona talking to a group of local landowners that are currently ');
        if (t.ran2 === 1) {
          text('having trouble with roaming bandits.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('looking to invest in new business ventures that might benefit the republic.');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('looking to expand their property portfolio.');
        }
        text('   ');
        if (t.ran2 === 4) {
          text('having trouble with a Great House that limits their abilities to expand.');
        }
        html('<br><br><strong>Arizona:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text('Oh, hello honey. How can I help you?');
          }
          text(' ');
          if (t.ran3 === 2) {
            text("Hello! Something's up?");
          }
          text(' ');
          if (t.ran3 === 3) {
            show(s.pcFirstName, '$pcFirstName');
            text('. What are you doing here? You miss me?');
          }
          text(' ');
          if (t.ran3 === 4) {
            text('Good day, honey. How can I help you?');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(' You catch Arizona talking to ');
        if (t.ran2 === 1) {
          text('one of the Captains from Hamilton Fort.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('the secretary to The Lord Commander of War.');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('the secretary of The Lord Commander of Law.');
        }
        text(' ');
        if (t.ran2 === 4) {
          text("a prominent House Lord of Crow's End.");
        }
        html('<br><br><strong>Arizona:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran3 === 1) {
            text('Hello. How can I help the Lord of Redhaven?');
          }
          text(' ');
          if (t.ran3 === 2) {
            text("Just the man I wanted to see. (Wink) What's up?");
          }
          text(' ');
          if (t.ran3 === 3) {
            text("Hey, what's up?");
          }
          text(' ');
          if (t.ran3 === 4) {
            text('Hello, dear. Still got a couple of hours to kill here.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran === 4) {
        html(
          " You catch Arizona up in the Town Hall tower, where she's looking out across Ikaanos' jagged city skyline. <br>" +
            '<br><strong>Arizona:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.adlers >= 2) {
            text(' ');
            if (t.ran3 === 1) {
              text(
                "Hello. I'm absolutely swamped… Especially now that my dad's gone missing. I guess it was only a matter of time.",
              );
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                'Hi. (Long pause) Fuck, The Republic is even weaker now than before, after my dad decided to… vanish. Nobody knows where he is.',
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Hey! How are things going?');
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                "Hello. (Sighs) I'm up to my neck here. Hawaii is trying to stabilize things up at USS Seneca after our dad went missing. (Long pause) Probably just a matter of time before you'll be asked by The Adler Council to step in as a temporary High Chancellor, until father returns. Anyway, what's up?",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran3 === 1) {
              text('Hey! (Long pause) We got more work than I thought. This city is really deep into its own misery.');
            }
            text(' ');
            if (t.ran3 === 2) {
              text(
                'Hello, dear. (Sighs) After solving one problem with this retched city, two new problems arise. Fun.',
              );
            }
            text(' ');
            if (t.ran3 === 3) {
              text('Oh, hello. Dinner tonight? I really need it. This job is getting the best of me.');
            }
            text(' ');
            if (t.ran3 === 4) {
              text('Just the person I wanted to see. I feel so lonely here. Dunno why.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(
        ' You spend roughly one hour laughing, talking and helping Arizona with her mayorly duties. <br><br>' +
          " One of today's many topics involve ",
      );
      t.ran = random(1, 10);
      text(' ');
      if (t.ran === 1) {
        text('a notorious raider gang');
      }
      text(' ');
      if (t.ran === 2) {
        text('a shady group of businessmen');
      }
      text(' ');
      if (t.ran === 3) {
        text('a group of old Spheremasters');
      }
      text(' ');
      if (t.ran === 4) {
        text('a gang of notorious urchins in Hamilton Square');
      }
      text(' ');
      if (t.ran === 5) {
        text('an old congregation of slave masters');
      }
      text(' ');
      if (t.ran === 6) {
        text('a group of rogue marines');
      }
      text(' ');
      if (t.ran === 7) {
        text('a sub-faction of House Cyker goons');
      }
      text(' ');
      if (t.ran === 8) {
        text('a union of tavern owners');
      }
      text(' ');
      if (t.ran === 9) {
        text('a group of emkid revvers');
      }
      text(' ');
      if (t.ran === 10) {
        text('a group of infamous bandits');
      }
      text(' ');
      t.ran = random(1, 10);
      text(' ');
      if (t.ran === 1) {
        text("who're suspected of kidnapping a young nobleman's daughter.");
      }
      text(' ');
      if (t.ran === 2) {
        text('that want to establish a workshop with a very dubious "focus".');
      }
      text(' ');
      if (t.ran === 3) {
        text('who recently abducted and raped a prominent noblewoman.');
      }
      text(' ');
      if (t.ran === 4) {
        text('that want to "come clean" and establish a new Great House.');
      }
      text(' ');
      if (t.ran === 5) {
        text("that've completely disappeared after getting involved with a Great House.");
      }
      text(' ');
      if (t.ran === 6) {
        text("who're about to establish a rogue cult in the outskirts.");
      }
      text(' ');
      if (t.ran === 7) {
        text('who recently joined a dangerous and forbidden cult.');
      }
      text(' ');
      if (t.ran === 8) {
        text('who recently blew up a small factory in The Docks.');
      }
      text(' ');
      if (t.ran === 9) {
        text('who killed a prominent nobleman a couple of days ago.');
      }
      text(' ');
      if (t.ran === 10) {
        text('who just started a war against another faction.');
      }
      t.ran = random(1, 20);
      html('<br><br><strong>Arizona:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            'It still feels strange being called Mayor, you know? I keep expecting someone older to answer instead of me.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "I thought the office would feel grander. Turns out it's mostly papers, coffee cups and the occasional panic.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "People keep asking if I'm nervous. Of course I am! But I'm also excited. This city deserves some fresh energy.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text("It's pretty messy and loud around here, but it's home.");
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'I met with the city gardeners today. They want to plant more wildflowers along the river. (Laughs) would be trampled by freebooters within a week.',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text("I'm so happy to have you here, ");
          show(s.pcFirstName, '$pcFirstName');
          text('.');
        }
        text(' ');
        if (t.ran === 7) {
          text("I'm gonna need a bigger ledger soon. Swamped in work…");
        }
        text(' ');
        if (t.ran === 8) {
          text("I promised myself I'd listen more than I talk. So far... I'm only half succeeding.");
        }
        text(' ');
        if (t.ran === 9) {
          text('They say politics hardens people. Good thing I\'m already called "the iron lady" around here.');
        }
        text(' ');
        if (t.ran === 10) {
          text(
            'One thing I hate about this profession is all the fucking paperwork. I thought we left that after The Severance.',
          );
        }
        text(' ');
        if (t.ran === 11) {
          text(
            "Sometimes I sneak out to the old market just to remind myself what I'm working for… Walking those streets we walked the first time we met… ",
          );
        }
        text(' ');
        if (t.ran === 12) {
          text(
            "I never realized how heavy the mayor's keychain is. Literally. It's like carrying around a small anchor.",
          );
        }
        text(' ');
        if (t.ran === 13) {
          text('Someone left flowers on my desk this morning. No note, just daisies. Made my whole day. Was that you?');
        }
        text(' ');
        if (t.ran === 14) {
          text("I keep a notebook of ideas from everyone I talk to. Some are wild, but that's the fun part.");
        }
        text(' ');
        if (t.ran === 15) {
          text("There's a tiny wrool cat that keeps sneaking into City Hall. I've decided it's our unofficial mascot.");
        }
        text(' ');
        if (t.ran === 16) {
          text('The city looks different from this side of the desk. So many cracks that were invisible until now…');
        }
        text(' ');
        if (t.ran === 17) {
          text("I'm learning that leading isn't about knowing everything. It's about asking the right questions.");
        }
        text(' ');
        if (t.ran === 18) {
          text(
            "I've got a small New Eden cactus on my windowsill. (Laughs) It's the only thing in this office that doesn't complain about the schedule.",
          );
        }
        text(' ');
        if (t.ran === 19) {
          text("Everyone keeps calling me optimistic like it's a bad thing. I say it's a survival skill.");
        }
        text(' ');
        if (t.ran === 20) {
          text("I'll be back home before you know it, dear.");
        }
        text(' ');
      });
      html('<br><br>');
      t.ran = random(1, 10);
      if (t.ran === 1 && s.masterwill <= 99) {
        html(' Your <strong>WILLPOWER (+1)</strong> has increased! ');
        s.masterwill += 1;
        text(' ');
      }
      text(' ');
      if (t.ran === 2 && s.aca <= 99) {
        html(' Your <strong>Academics skill (+1)</strong> has increased! ');
        s.aca += 1;
        text(' ');
      }
      text(' ');
      if (t.ran === 3 && s.masterint <= 99) {
        html(' Your <strong>INTELLIGENCE (+1)</strong> has increased! ');
        s.masterint += 1;
        text(' ');
      }
      text(' ');
      if (t.ran >= 8) {
        html(' Your <strong>Influence (+200)</strong> has increased! ');
        s.credit += 200;
        text(' ');
      }
      text(' ');
      s.mayorint = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      t.ran = random(1, 2);
      text(' ');
      s.npc.av52.pussywear += random(4, 15);
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      t.ran = random(1, 10);
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("I just can't wait for tonight. I want to fuck you right now.");
        }
        text(' ');
        if (t.ran === 2) {
          text('How about spending some… quality time together? I want to fuck that ass of yours.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Take those clothes off. I want to be inside you.');
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "I've been thinking about you all day. Let's fuck. Ignore what you're supposed to be doing. My cock comes first!",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text("I want to fuck you. Hard. Let's do it here, in your office.");
        }
        text(' ');
        if (t.ran === 6) {
          text(
            "(Smiles) You're shivering. I think you want me inside your pussy. (Long pause) Let's do something about that.",
          );
        }
        text(' ');
        if (t.ran === 7) {
          text("What do you say… Shall we continue your 'training'? Right here. Let me take you on the desk.");
        }
        text(' ');
        if (t.ran === 8) {
          text('I want to have sex with you, Arizona. Come on, a quick one.');
        }
        text(' ');
        if (t.ran === 9) {
          text("(Smiles) I just can't get enough of you. I want to be inside your hot, sexy body. Right NOW!");
        }
        text(' ');
        if (t.ran === 10) {
          text('I think our cute, little mayor needs a nice, hot fuck. Come on. Get those clothes off.');
        }
        text(' ');
      });
      html('<br><br><strong>Arizona:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.npc.av52.willpower <= 14) {
          text(' ');
          if (t.ran === 1) {
            text("Of… Of course, Master. I'm always available (smiles).");
          }
          text(' ');
          if (t.ran === 2) {
            text('Of course. (Smiles) My ass belongs to you, Sir. ');
          }
          text(' ');
          if (t.ran === 3) {
            text('MMh… I love when you speak to me like that.');
          }
          text(' ');
          if (t.ran === 4) {
            text("(Smiles) I know. Of course, I'm always ready, ");
            show(s.npc.av52.callname, '$npc.av52.callname');
            text('.');
          }
          text(' ');
          if (t.ran === 5) {
            text('Sure, ');
            show(s.npc.av52.callname, '$npc.av52.callname');
            text(". I'm always ready for your cock.");
          }
          text(' ');
          if (t.ran === 6) {
            text("Mmh... I can't wait… Take me. Take me hard!");
          }
          text(' ');
          if (t.ran === 7) {
            text('Oh. Well, I have things to do but your wish is more important than that (smiles).');
          }
          text(' ');
          if (t.ran === 8) {
            text("Oh, yeah, I'm always ready. (Smiles) I belong to you, ");
            show(s.npc.av15.callname, '$npc.av15.callname');
            text('.');
          }
          text(' ');
          if (t.ran === 9) {
            text('Of course, my Lord. (Smiles) My body belongs to you.');
          }
          text(' ');
          if (t.ran === 10) {
            text('Just a moment. … There, now you can take me, my Lord.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text("Oh, you read my mind, dear. Let's do it.");
          }
          text(' ');
          if (t.ran === 2) {
            text('And I want to be FUCKED. Hard. (Smiles) Let me just lock the door.');
          }
          text(' ');
          if (t.ran === 3) {
            text("You're so blunt. I like it! No messing around. Just give me a second.");
          }
          text(' ');
          if (t.ran === 4) {
            text('(Laughs) Oh does it really? Well, I just happened to be finished here anyway. … Fuck me!');
          }
          text(' ');
          if (t.ran === 5) {
            text("(Smiles) You're so naughty, ");
            show(s.pcFirstName, '$pcFirstName');
            text(". Alright, I feel I'm in the mood. Let me just get my clothes off. ");
          }
          text(' ');
          if (t.ran === 6) {
            text("(Laughs) You're such a helping hand, Vice-Chancellor. Alright, let's do it. One second.");
          }
          text(' ');
          if (t.ran === 7) {
            text('(Laughs) Yeah, we gotta use the desk for something, right? Okay, one moment.');
          }
          text(' ');
          if (t.ran === 8) {
            text(
              'Well, you read my mind. A fuck is just what I need to get through this day. Let me just take my clothes off.',
            );
          }
          text(' ');
          if (t.ran === 9) {
            text('Mmh… Sounds good, dear. Alright, let me just get my clothes off. Fuck me really hard, okay? ');
          }
          text(' ');
          if (t.ran === 10) {
            text(
              "Ooh… I guess I can't refuse the Vice-Chancellor. That would be a crime (smiles). Alright, one moment, just gotta get out of these clothes.",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html(
        '<br><br>' +
          ' Arizona undresses, bends over and allows you to fuck her pussy for a good 30 minutes – turning her office into a steaming, sweat-smelling den of depravity.  <br>' +
          '<br>',
      );
      t.ran = random(1, 2);
      if (t.ran === 1) {
        text(
          ' After what feels like just a couple of seconds, you empty your load inside her pussy in five quick squirts, a mess that quickly trails down along her inner thighs. ',
        );
        s.npc.av52.seload += 2;
        text(' ');
        s.npc.av52.cumpussy += 1;
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text(
          " After a delightful session on top of one of the many desks inside the room, you pull your cock out of the girl's body, push her down on her knees and empty your load inside her shivering mouth. You continue holding Arizona's head firmly so she can't escape – forcing her to swallow every single drop of your spunk before letting her go.  ",
        );
        s.npc.av52.semenswallowed += 7;
        text(' ');
        if (s.cum >= 3) {
          s.npc.av52.semenswallowed += 20;
        }
        text(' ');
        s.npc.av52.cummouth += 1;
        text(' ');
      }
      html('<br><br><strong>Arizona:</strong>  ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Mmmh… Yes… That was wonderful…');
        }
        text(' ');
        if (t.ran === 2) {
          text('Wow… Fucking Moons… that was hot…');
        }
        text(' ');
        if (t.ran === 3) {
          text('Ooh… Crap… (Smiles) Now I have to clean this mess up. ');
          if (t.ran === 2) {
            text("I'm afraid I spilled some…");
          }
        }
        text(' ');
        if (t.ran === 4) {
          text('Mmmh… Wow… that was intense… And wonderful…');
        }
        text(' ');
        if (t.ran === 5) {
          text('Mmmh… You fuck like a stallion, ');
          show(s.npc.av52.callname, '$npc.av52.callname');
          text('…');
        }
        text(' ');
        if (t.ran === 6) {
          text('(Laughs) I feel dizzy… That was a good pounding…');
        }
        text(' ');
        if (t.ran === 7) {
          text("Damn… Why are you so hot? (Smiles) You're too distracting.");
        }
        text(' ');
        if (t.ran === 8) {
          text('MMmh… I really worship that cock of yours…');
        }
        text(' ');
        if (t.ran === 9) {
          text('Oooh, yes… Your cock is like my guru. I worship it…');
        }
        text(' ');
        if (t.ran === 10) {
          text(
            "(Laughs) We can't continue doing this. Someone will hear… Ehh, why should we care… You're too fucking hot to ignore.",
          );
        }
        text(' ');
      });
      t.ran = random(1, 6);
      html('<br><br>');
      if (t.ran === 1 && s.fuckskill <= 99) {
        html('Your <strong>Copulation (+1)</strong> has increased! ');
        s.fuckskill += 1;
        text(' ');
      }
      text(' ');
      if (t.ran === 2 && s.masterwill <= 99) {
        html('Your <strong>WILLPOWER (+1)</strong> has increased! ');
        s.masterwill += 1;
        text(' ');
      }
      text(' ');
      if (s.lossroll <= 2 && s.weatherroll <= 2 && s.faction.ikaanos.corruption <= 74) {
        html(
          "Arizona's acts have not gone unnoticed! <br><br><strong>Corruption (Ikaanos):</strong>" +
            '<div class="green">+1.</div>',
        );
        s.faction.ikaanos.corruption += 1;
      }
      text(' ');
      if (
        s.lossroll === 5 &&
        s.weatherroll >= 7 &&
        s.faction.ikaanos.power >= 2000 &&
        s.faction.ikaanos.corruption <= 74
      ) {
        html(
          "Arizona's depraved acts have not gone unnoticed and will have a negative effect on her government! <br>" +
            '<br><strong>Power (Ikaanos):</strong><div class="red">-100.</div>',
        );
        s.faction.ikaanos.power -= 100;
      }
      text(' ');
      if (
        setup.raanaTeenGrowthAttemptV1608(
          s.npc.av52,
          'pussyxp',
          s.npc.av52.pussyxp <= 99 && (t.ran === 1 || t.ran === 6),
          true,
          s.npc.av52.pussyxp,
          100,
        )
      ) {
        html("Arizona's <strong>Vaginal skill (+1)</strong> has increased! ");
        s.npc.av52.pussyxp += 1;
        text(' ');
      }
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
      s.mayorsex = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 46) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After making your intention to meet with Hawaii Adler clear, one of the palace guards escorts you to the Lordship's office. <br>" +
          '<br><strong>Palace Guard:</strong> ',
      );
      el('em', {}, () => {
        text('Here you go, ');
        show(s.mctitle, '$mctitle');
        text(". He's ready to see you right away.");
      });
      html(
        '<br><br>' +
          " Hawaii Adler's office is a richly decorated hall with an impressive collection of books, many being of Pre-Severance origin. <br>" +
          '<br><strong>Hawaii:</strong> ',
      );
      el('em', {}, () => {
        text('Welcome, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. Please. Sit.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' You place yourself behind one of his desks while the man pours you a glass of an amber-colored drink before sitting down on the opposite side. <br>' +
          '<br><strong>You:</strong> <em>You wanted to see me, Mr. Adler?</em><br><br><strong>Hawaii:</strong>' +
          " <em>Yes. I hope everything is going well with dear Arizona? She's settled now I suppose?</em><br>" +
          '<br><strong>You:</strong> <em>' +
          "Everything is going well, I'd say. (Laughs) Of course, you'd have to ask Lady Adler if you want her real opinion about it.</em>" +
          '<br><br><strong>Hawaii:</strong> <em>' +
          "(Laughs) Oh, dear, I know exactly what you mean. She's a strong-spirited young lady, with lots of interesting ideas – grand plans for the future of Ikaanos. I love my sister and I am very much looking forward to working with her, in every possible way. <br>" +
          '<br>' +
          " And the reason I wanted to see you is actually about that work – about those grand plans that she's presented after marring you.  </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>Oh. Please, continue. What about them?</em><br><br><strong>' +
          'Hawaii:</strong> <em>' +
          "I've discussed this matter with her, it's no secret, but I wanted to run things over with you as well. The thing is, and Moons, I and Arizona have debated this many times, I feel we're rushing into something that might do more harm than good. <br>" +
          '<br>' +
          " Our Arizona wants to dismantle the republic and transform it into this 'Grand Empire'. She must've mentioned it to you, considering you're now her Master and Husband. </em>" +
          '<br><br><strong>You:</strong> <em>Oh. Yes. I know perfectly well what her plans are.</em><br><br>' +
          '<strong>Hawaii:</strong> <em>' +
          "I want what's best for Arizona and for The Repu… The current Republic. And I'm certain you share the same wish as I do. I have a proposition for you, if you're interested. No strings attached at all. </em>" +
          "<br><br><strong>You:</strong> <em>Hmm. Okay, let's hear it.</em><br><br>" +
          ' Hawaii takes a sip of the amber-colored drink before continuing: <br><br><em>' +
          " (Smiles) If you could somehow persuade her to calm things down, at least for now, and allow more experienced men to take control over the worrisome situation we're in at the moment, you'd do a great deed for Ikaanos. It is no secret High Chancellor Mordecai Adler is indisposed, or… allow me put this frankly, missing. The castle is empty, if you understand what I mean. He went away on a mission to the Endaren Cave, all alone, and hasn't returned.  <br>" +
          '<br>' +
          ' I could go on and speak about his strange projects and behavior over the past decade, but it would just put an even bleaker shadow over this meeting.     <br>' +
          '<br>' +
          " Arizona is a very young girl, inexperienced and fragile. You know that, deep down. You don't have to agree but it's quite obvious. In the current situation, her plans could jeopardize the entire human race, pushing us back into the stone age.  </em>" +
          '<br><br><strong>You:</strong> <em>Okay. What do you propose?</em><br><br><strong>Hawaii:</strong>' +
          ' <em>' +
          "Again, this is no secret. I've spoken these exact words to her and she knows I disagree on how she wants to move things forward. <br>" +
          '<br>' +
          " I would like you, at least for now, to keep her away, (coughs) more or less permanently, from the role of mayor and instead make her a solid part of your household. If you'd agree to cut these ceremonial ties with House Adler, and allow us to regain control of our beloved city, you'd also be rewarded in many other ways. You and dear Arizona would both benefit, trust me. (Long pause) This is my proposal:   </em>" +
          '<br><br><li><strong>New Status (Arizona):</strong> Servant.</li><li><strong>' +
          'Job Assignment Removed (Arizona):</strong> Mayor of Ikaanos.</li><li><strong>' +
          'Title Removed (You):</strong> Vice-Chancellor.</li><br><li><strong>Retainer (You):</strong>' +
          ' +$1,000/day.</li><li><strong>Standing (Republic):</strong> +10.</li><li><strong>' +
          'New Slave available:</strong> Eve Seneca.</li><br>' +
          ' It takes almost 30 minutes for Hawaii to discuss the details of his proposition, all laid out in a very diplomatic and non-hostile way. <br>' +
          '<br><strong>Hawaii:</strong> <em>' +
          "And of course, you don't have to agree right away. Come back here when you're ready to accept. Also, please keep this little arrangement a secret, at least for now. But know that you have the power to decide young Arizona's future, considering you've joined under the sacred Moons, she as your devoted wife. One could say that the future of Ikaanos lies in your hands. <br>" +
          '<br>' +
          " You should know that this setup, with you as Vice-Chancellor and Arizona as the future empress of Ikaanos, was a childish concoction created by Arizona whispering grand words into the ears of our ailing father. It will never come into action. The Adler council wouldn't allow it. Now with our father gone, my only wish is to restore order and continue governing Ikaanos with sound, well-tested methods. (Smiles) Call it 'business as usual'. </em>" +
          ' ',
      );
      s.hawaii = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          'What? Is this a coup? You want to oust Arizona and strip her from her power?</em><br><br><strong>' +
          'Hawaii:</strong> <em>' +
          "(Laughs) How could this be a coup when I've already more or less offered these terms to Arizona? No, I just want to put the girl's wonderous energy on hold for a moment so we can regroup and solve the mystery of our missing high chancellor. <br>" +
          '<br>' +
          ' It takes a couple of decades of being in power to understand how things work. I was a senator before Arizona was even born.  <br>' +
          '<br>' +
          " And no offence, you'd be an excellent emperor, at least until the Great Houses rise up and turn half of Ikaanos to ashes. <br>" +
          '<br>' +
          " Look. We are both experienced men here. Let's talk like men. Don't let a girl that's almost a teenager push us into another dark age with her grand ideas. We barely avoided that with the Bianchi Rebellion. Aria was just one door away from killing the High Chancellor – imagine where we'd be today if she'd succeeded. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "(Smiles) I accept. And I do understand that Arizona's goals are not realistic and would probably end up getting us both killed in the end. This is the best solution. May The Republic stand for another thousand years. You have my loyalty, Lord Adler.</em>" +
          '<br><br><strong>Hawaii:</strong> <em>' +
          "Excellent. I'll make all necessary preparations and declare the re-organization at The Senate next week. Thank you for your cooperation. Now let's lead Ikaanos into a new prosperous age, guided by experienced men whose minds are HERE and not attached to psychotic aberrations in other dimensions.</em>" +
          '<br><br><center> <strong>NEW NPC LOCATION AVAILABLE!<br> (Upper Decks &gt; Eve Seneca) <br><br>' +
          ' New interactions available!<br> (Arizona Adler) </strong> </center>',
      );
      s.faction.ikaanos.standing += 10;
      if (s.npc.av52.dayblock === 35) {
        s.npc.av52.dayblock = 0;
        s.mayordel = true;
      }
      s.npc.av52.ostatus = 3;
      if (s.npc.av52.status === 5) {
        s.npc.av52.status = 3;
      }
      s.owneve = 1;
      include('Eve');
      text(' ');
      s.hawaii = 3;
      text(' ');
      s.nomayortalk = 1;
      text(' ');
      s.missiontake = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 47) {
    text(' ');
    delete s.nomayortalk;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.mayordel === true) {
        html(' <strong>Arizona:</strong> ');
        el('em', {}, () => {
          text(
            'WHAT just happened? An imperial magistrate came into my office without knocking and told me that I am no longer needed at Town Hall! He said "thank you for your service to the republic" before two guards escorted me to the hallway. This is fucking insane! You know anything about this, ',
          );
          show(s.pcFirstName, '$pcFirstName');
          text('?');
        });
        html(
          '<br><br><strong>You:</strong> <em>' +
            'I… I suspected it would happen but not in this brute manner. I, ehm, tried to get more information before telling you but they ended up surprising the both of us.</em>' +
            '<br><br><strong>Arizona:</strong> <em>(Angry stare) Why didn’t you tell me right away?</em><br><br>' +
            '<strong>You:</strong> <em>' +
            "I didn’t want to trouble you. I thought they weren't serious about it. Sorry, Arizona.</em><br><br>" +
            '<strong>Arizona:</strong> <em>' +
            "Never mind. (Long pause) How should we act now? They've more or less stripped me from all power and influence. Legally, I've been dethroned to the state of a simple servant. My father's gone, the court's ruled by republic politicians… We have nothing! I saw this coming, to be honest. Hawaii, my dear brother, asked me to step down a week ago. It must be he who's behind all this!</em>" +
            ' ',
        );
      } else {
        html(
          ' <strong>You:</strong> <em>' +
            "Arizona. I have some dire news. I was just approached by your brother, Hawaii, who's decided to remove your claim to the title of Mayor and also stripped me from the Vice-Chancellor role. (Long pause) He's compensated the loss financially but he put me in a situation that hinted any refusal would be met by grave consequences. <br>" +
            "<br> I'm sorry, I couldn't set the pins straight on this one.</em><br><br><strong>Arizona:</strong>" +
            ' <em>' +
            "He did what?! That fucking bastard. I knew this was coming. He approached me about it the same day we got married but I never thought he'd make a REAL move to usurp us. <br>" +
            '<br>' +
            " What should be do now? What is the best way to act? I refuse to accept this. Legally, I'm now dethroned to the status of a simple servant. A wife, a play-thing to a Redhaven houselord. Not that I mind being your wife, of course. </em>" +
            ' ',
        );
      }
      text(' ');
      delete s.mayortalk;
      text(' ');
      delete s.mayordel;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          "First, we have to gain more strength and influence. This might look dark right now but I promise you I'll do my best to recover your honor. ",
        );
        if (s.courtxp >= 250) {
          text(
            "I am a powerful Senator, even if The Senate doesn't appoint governors or mayors. That is for the Adler Council to decide.",
          );
        }
        text(' Continue playing your role as my ');
        if (s.npc.av52.status === 10) {
          text('wife');
        } else {
          text('servant');
        }
        text(' and just wait it out. ');
      });
      html('<br><br><strong>Arizona:</strong> ');
      el('em', {}, () => {
        text("(Sighs) Alright. I'll put my faith in you, ");
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". And if I can't build an empire for The Palace, we will build an empire here in Redhaven, and conquer Em City through force!",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "Ehm, yes, of course we'll do, dear. Of course. But let me handle everything, okay. Don't rush into anything you'll regret.</em>" +
          '<br><br><strong>Arizona:</strong> <em>' +
          "(Faint sobbing) Alright. Thank you. I think I have to be alone now for a moment, if it's okay.</em>" +
          "<br><br> Arizona's <strong>Happiness (-60)</strong>, <strong>WILLPOWER (-10)</strong> and <strong>" +
          'Stress (+10)</strong> have been modified! ',
      );
      s.missiontake = true;
      text(' ');
      s.npc.av52.happiness -= 60;
      text(' ');
      s.npc.av52.willpower -= 10;
      text(' ');
      s.npc.av52.stress += 10;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "(Long pause). There's nothing we can do. Not now. I'm so sorry but I feel I have to be honest. We played a high-stake game and we lost. Your intentions were great but they were also… naïve. Your declarations, your goals… Such work takes generations to fully implement. </em>" +
          '<br><br> Arizona starts sobbing as your words sink in. <br><br><strong>You:</strong> <em>' +
          "Look at it from the bright side. You married me, you have a great household at your disposal, and your honor is intact. If you'd tried this while living in The Palace, your life would've probably been cut short, your body ending up in the Red River.</em>" +
          '<br><br><strong>Arizona:</strong> <em>' +
          '(Sobbing) I refuse to accept this. (Long pause) I will not rest until… until we reclaim The Red Seat!</em>' +
          '<br><br><strong>You:</strong> <em>Know that I will stand by your side, no matter what happens.</em>' +
          "<br><br> Arizona's <strong>Happiness (-80)</strong>, <strong>WILLPOWER (-20)</strong>, <strong>" +
          'Stress (+10)</strong>, <strong>Kindness (-5)</strong> have been modified! <br><br>' +
          " Arizona's <strong>Dominant trait</strong> and <strong>Advocate Trait</strong> have been removed! ",
      );
      s.npc.av52.traitadvoc = 0;
      text(' ');
      s.npc.av52.traitdom = 40;
      text(' ');
      s.npc.av52.happiness -= 80;
      text(' ');
      s.npc.av52.kind -= 5;
      text(' ');
      s.npc.av52.willpower -= 20;
      text(' ');
      s.npc.av52.stress += 10;
      text(' ');
      s.missiontake = true;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.m3scaving === 48) {
    text(' ');
    if ((s.mcrel.faith === 5 && s.mcrel.devotion >= 60) || s.mctraitgod >= 100) {
      t.goodfaith = true;
    }
    text(' ');
    if (s.quest_catho1 === 0) {
      text(' ');
      if (s.adpos === 0) {
        html(
          ' You decide to seek out Father Marinelli, the appointed governor of The Holy Virgin and one of the most respected Catholic priests in Ikaanos. <br>' +
            '<br>' +
            ' You find the middle-aged man just as he finishes hearing the confession of a visibly distraught believer. The air around him feels heavy with the weight his Church has to carry, yet his calm presence brings a quiet sense of order to the room. <br>' +
            '<br><strong>Father Marinelli:</strong> ',
        );
        el('em', {}, () => {
          text('Yes? How can I help you, ');
          if (s.masterage <= 29) {
            text('my child');
          } else {
            text('my friend');
          }
          text('? ');
          if (s.credit >= 40000) {
            text('Oh, ');
            show(s.mctitle, '$mctitle');
            text('. I didn’t recognize you. Welcome to The Holy Virgin.');
          }
        });
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text("How are things with the Mother Church? There's no secret ");
          if (t.goodfaith === true) {
            text("we've");
          } else {
            text("you've");
          }
          text(' been riddled with obstacles and setbacks lately. Hardly surprising, given the state of the world. ');
        });
        html(
          '<br><br>' +
            ' Father Marinelli gives you a weary smile and starts moving toward the gallery, his pace slow enough for you to walk beside him. <br>' +
            '<br><strong>Father Marinelli:</strong> <em>' +
            "Ah, that's a question I find myself answering often. God is always testing us. I believe it's a way for our Lord to reveal the true believers, those who are worthy of his grace. The might our Church has known for millennia may stand on the brink of collapse, but the flame of true faith will never be put out. </em>" +
            ' ',
        );
      }
      text(' ');
      if (s.adpos === 2) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text('Is there anything I can do to help? I am ');
          if (t.goodfaith === true) {
            text('a devout believer myself and');
          }
          text(
            " a prominent landlord of Ikaanos. Maybe if enough locals came together you could muster what's needed to rebuild the church and save if from the impending abyss that is...",
          );
        });
        html(
          '<br><br><strong>Father Marinelli:</strong> <em>' +
            "(Polite laughter) I wouldn't say our flock of devotees are close to getting swallowed by the darkness… But, if it is God's will, and if your outstretched hand is sincere, we would happily accept any help you might offer. In return, you'd have the gratitude of our congregation and The Three Wise. Be it a simple offering, or something grander. The act of giving is enough.</em>" +
            '<br><br>',
        );
        if (s.mcrel.faith === 5) {
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.credit >= 40000) {
              text(
                "I said I recognized you - not only as a man of influence, but as one of our own. That brings me great joy. You've already begun walking the righteous path, the path that leads to God.",
              );
            } else {
              text('I recognize you. (Long pause) You are… ');
              show(s.mctitle, '$mctitle');
              text(', yes? ');
              show(s.pcFirstName, '$pcFirstName');
              text(' ');
              show(s.pcLastName, '$pcLastName');
              text(
                "? If I’m not mistaken, you're already part of our congregation. That gladdens me deeply. You are on the right path, my son.",
              );
            }
            html(
              '<br><br>' +
                ' If you wish to take a more active role in rebuilding the Church and spreading the message of Jesus Christ, we will welcome your efforts with open arms.  ',
            );
          });
          text(' ');
        } else {
          html(
            ' <em>' +
              "I don't think I've seen you at our church. Am I right that you're not part of the Christian faith?</em>" +
              "<br><br><strong>You:</strong> <em>That's right, father. I follow a different path.</em><br><br>" +
              '<strong>Father Marinelli:</strong> <em>' +
              'There are many ways that lead to God. Our community is open to you, should you ever wish to join - but such a choice must come from the heart, never from pressure or persuasion. We hold no quarrel with those who are not part of our congregation. God created all men, and any man who walks without anger or hatred in his heart is welcome among us.</em>' +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 3) {
        html(' <strong>You:</strong> <em>Who are The Three Wise?</em><br><br><strong>Father Marinelli:</strong> ');
        el('em', {}, () => {
          text(
            'Our Church has been governed by a council of devoted followers ever since the dark ages, when we were forced to pray in cellar shrines and faraway churches on the countryside. They formed after ',
          );
          linkReplace(
            " The Holy Saint's Massacre",
            () => {
              text(
                "The Holy Saint's Massacre (happened is 2355, when The Church of The Two Moons tried to obliterate The Catholic Church, who lost over 250 members in a single night)",
              );
            },
            true,
          );
          text(
            ', and has been the pillar of our existence ever since. I say "they", but I am actually one of The Three Wise, a task I try my best to fulfill.',
          );
        });
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text("That event sounds familiar. I'm impressed ");
          if (t.goodfaith === true) {
            text('we');
          } else {
            text('you');
          }
          text(' persevered.');
        });
        html(
          '<br><br><strong>Father Marinelli:</strong> <em>' +
            'It was not the first time Christians were hunted like animals, nor would it be the last. Yet, just as under the yoke of the Romans, it was our faith that saved us then. It made us more devoted, stronger and instilled in us the humility and resolve needed to rebuild everything.<br>' +
            '<br>' +
            "We still have issues with officially unsupported CTM zealot sects, who occasionally lay siege to our churches and shrines, especially during times of lawlessness. Yet somehow, God's mighty hand continues to shield us from those who wish us harm. We are still here, after all.</em>" +
            '<br><br><strong>You:</strong> <em>' +
            'Again, I am impressed by your resilience. … Who should I talk with about offering my help to the Mother Church? </em>' +
            '<br><br><strong>Father Marinelli:</strong> ',
        );
        el('em', {}, () => {
          text(
            " You can speak with me directly – I'm rarely away from The Holy Virgin. My aide, Father Dacré, can brief you on the details of our most urgent matters. But again, just following in the footsteps of Jesus Christ, praying and spreading the Christian values, are enough to help us. I wouldn't ask anything of you other than honest respect. ",
          );
          if (t.goodfaith === true) {
            text("I know you are already a devoted Christian, so I have no doubts you're walking the right path.");
          }
        });
        html(
          '<br><br><center> <div class="blink_me"> <strong>TASKS UNLOCKED!<br>(The Holy Virgin)</strong> </div>' +
            ' </center>',
        );
        s.missiontake = true;
        s.quest_catho1 = 1;
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.m3scaving === 49) {
    text(' ');
    if (s.mcrel.faith === 5 && s.mcrel.devotion >= 60) {
      t.goodfaith = true;
    }
    text(' ');
    if (s.mctraitgod >= 100) {
      t.goodfaith = true;
    }
    text(' ');
    if (s.adpos === 0) {
      html(
        ' The archives of The Catholic Church occupies a building just across the streets known as The "Shrine of St. John" – a small, de-sanctified hall that stood here long before the Holy Virgin was built. <br>' +
          '<br>' +
          ' You ask for Archivist Dembler, a young, strangely-dressed man who emerges from one of the libraries as you make your way into the building. After updating him about your task, ',
      );
      if (t.goodfaith === true) {
        text('the man replies with a relieved smiled on his face:');
      } else {
        text('the man replies in a somewhat skeptical tone:');
      }
      html('<br><br>');
      el('em', {}, () => {
        if (t.goodfaith === true) {
          text('Brother ');
          show(s.pcFirstName, '$pcFirstName');
          text(
            ". I was actually told about your coming just a minute ago. Your help would be much appreciated. We've run into a wall regarding our search, not only for the sacred Helmet of Charlemagne; we're terribly understaffed, giving us only a few hours a week to do God's real work. It's just me and two novices who are fully involved in the archives these days. The administrative part, that is accounting, takes up most of our time. ",
          );
        } else {
          text(
            "We are quite suited ourselves to hunt down the lost relics of our church. I don't know why Father Marinelli has chosen to involve people that are not directly connected to our parish. But if it is the wish of The Three Wise, I shall not stand in your way.",
          );
        }
        html(
          '<br><br>' +
            " Our most recent lead is that the crown was sold by a Darkmere warlord to a CTM-involved nobleman, Derrik Hansen. I have not been able to get in contact with him. Traveling to and navigating the innards of Em City is a difficult task for true followers. It's like we have a price on our head. <br>" +
            '<br>' +
            " That's all the information I have. Derrik Hansen. Maybe you can persuade him somehow, or… procure the helm by other means. ",
        );
      });
      html("<br><br><strong>You:</strong> <em>Alright. Thank you, Archivist Dembler. I'm on it.</em><br><br>");
      include('Journal');
      text(' ');
      s.quest_catho3 = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "Can you tell me something about father Marinelli? And The Three Wise? You're happy with how they run things here in Westside?</em>" +
          '<br><br>',
      );
      if (t.goodfaith === true) {
        html('<div class="green">Devotion checker passed!</div><br><br><strong>Archivist Dembler:</strong> ');
        el('em', {}, () => {
          text("What can I say. I'm certain you already know most of how things are around here, brother ");
          show(s.pcFirstName, '$pcFirstName');
          html(
            ". We are a very small… unit in an ongoing war, a war against hostile zealots, a government who wants us obliterated, and supernatural, corrupting forces that drain the very core of our souls. The Three Wise are… perhaps not fully aware of the outside world and rely too much on \"God's hand\". There's no secret I am convinced believer of the Deus Ex Machina state. I hope God will wake up one day, but right now it feels like we're a dying torch in an endless, dark abyss.<br>" +
              '<br>' +
              'My love is primarily towards my brothers and sisters, who I hold dearly, and not the empty void inside me when I pray to God. And I like to keep myself busy. And I happen to be very busy so… good look, brother. (Nods) Until we meet again.',
          );
        });
        text(' ');
      } else {
        html(
          '<div class="red">Insufficient Devotion!</div><br><br><strong>Archivist Dembler:</strong> <em>' +
            "Eh, yes. I am very satisfied with the council's work. (Long pause) But I'm a busy man so I'm afraid I have to get back to my tasks. The administrative work involving The Mother Church is a herculean task. Good day and blessings to you, my friend.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 50) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " After asking one of the door guards about Mr. Hansen, you're escorted to the backside of the large, medieval-inspired apartment complex, where your guide points toward a sorry-looking elderly man who's currently busy tending to a garden area with a rake. <br>" +
          '<br><strong>Guard:</strong> ',
      );
      el('em', {}, () => {
        text("That's Mr. Hansen, ");
        show(s.mctitle, '$mctitle');
        text(
          ". You're here for the fella? Our landlord was merciful enough to allow him to stay as a janitor after what happened.",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>Ehm. What… exactly happened?</em><br><br><strong>Guard:</strong>' +
          ' <em>' +
          "You'll have to ask Mr. Hansen. I need to head back to the front entrance. You know your way out.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " You approach Mr. Hansen, who stops what he's doing and puts the rake down. He looks nervous, his eyes darting from side to side, almost like they're looking for a way to escape. <br>" +
          '<br><strong>Mr. Hansen:</strong> ',
      );
      el('em', {}, () => {
        text('How can I… Who are you? What do you want? ');
        if (s.courtlevel >= 4) {
          text('Oh. ');
          show(s.mctitle, '$mctitle');
          text(". I didn’t recognize you. I'm terribly sorry. How can I be of service?");
        }
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "I only have a few questions regarding an item that is supposedly in your possession. It won't take long, as long as you answer truthfully.</em>" +
          '<br><br><strong>Mr. Hansen:</strong> <em>Of… Of course. What about it?</em><br><br><strong>' +
          'You:</strong> <em>The Helmet of Charlemagne. A sacred Catholic artifact. I need it back.</em><br>' +
          '<br><strong>Mr. Hansen:</strong> <em>' +
          "I'm sorry but… that thing is no longer in my possession. And it goes for my entire collection. (Long pause) They took everything. You see I was recently part of a government scheme where I was innocently sentenced to a… Eh, never mind, doesn’t matter what I say. I've already been sentenced. There's no going back. There's no making things right.  <br>" +
          '<br>' +
          ' Look at me. I live in that shack over there, a two-room den without running water. My only possessions are these clothes and a pair of cheap books. A gold-laced, 9th-century war helmet is no longer the type of trinket I can put on my shelves.    </em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' <strong>You:</strong> <em>What happened to it? Where is it now?</em><br><br><strong>' +
          'Mr. Hansen:</strong> <em>' +
          'I had to sell it. I sold it back to its former owner, a warlord known as The Mad Preacher. He lives in a small castle south of Darkmere. (Long pause) I bought it from him back in the 70s, and he supposedly got it from a scavenger. Lucky find. He made a great deal; I lost $40,000 buying it overpriced and then selling it back. I only had ten days to come up with the money before…</em>' +
          '<br><br>' +
          ' The old man continues to mumble for at least a minute, proclaiming his innocence, how the Two Moons have abandoned him and how miserable everything around him is. <br>' +
          '<br>' +
          ' Eventually, he turns silent, picks up his rake and continues with what he was doing before you entered the garden. <br>' +
          '<br><strong>Mr. Hansen:</strong> <em>' +
          " Go speak with The Mad Preacher. But you'll need either an army or a heavy purse to pry it from his grasp. Word is, he uses it in his twisted rites - so I doubt he'll give it up easily.</em>",
      );
      s.quest_catho3 = 4;
      html('<br><br>');
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 51) {
    text(' ');
    if (s.mcrel.faith === 5 && s.mcrel.devotion >= 60) {
      t.goodfaith = true;
    }
    text(' ');
    if (s.mctraitgod >= 100) {
      t.goodfaith = true;
    }
    text(' ');
    if (s.adpos === 0) {
      html(
        ' <strong>You:</strong> <em>' +
          "I need an audience, so you'll have to find your Master right away, young lady. It's about The Helmet of Charlemagne, an old Catholic artifact. </em>" +
          '<br><br>' +
          " The Door Virgin smiles at you, but can't hide the fact that your words have struck a chord deep inside her, almost as if she has a personal attachment to the mentioned item. <br>" +
          '<br><strong>Door Virgin:</strong> <em>' +
          "The… Helmet of the Old King? Oh, ehm, what about it? Never mind. I am not in a position to ask questions. Follow me, I'm sure he'll have a couple of minutes to spare.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(
        " The Door Virgin disappears hastily into one of the corridors, probably to notify her master about the nature of your visit. Two female guards, equipped with exotic rifles and armors that cover very little of their chiseled bodies, take away your weapons before you're allowed in to the main hall of The Mad Preacher estate.  ",
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>This place has a very distinct, 'feminine' smell.</em> ");
      }
      text(' ');
      if (t.genmerc !== undefined && t.genmerc !== 'Bud' && t.budhere === true) {
        html('<br><br><strong>Bud:</strong> <em>The Budman could definitely live here.</em> ');
      }
      html('<br><br>');
      if (s.quest_miche >= 11) {
        text('The towering man, a familiar figure that encountered during your earlier adventures');
      } else {
        text('A towering man, wearing nothing except an impressive beard');
      }
      html(
        ", is currently sitting on one of his thrones, where he's serviced by two young females. <br><br>" +
          '<strong>Mad Preacher:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.quest_miche >= 11) {
          text(' We meet again, ');
          show(s.mctitle, '$mctitle');
          text(
            ". Please sit. You mentioned something about a helmet? Oh, and how's Michelle and Adrienne doing by the way?    ",
          );
        } else if (s.credit >= 25000) {
          text(' Mr… ');
          show(s.pcLastName, '$pcLastName');
          text(
            " is it? I think I've heard that name before. A warlord of the city, here to visit a Lord of the outskirts. An honor. (Smile) I hope your travels went well. And you're supposedly a warlord looking for a very special helmet? ",
          );
        } else {
          text(' You aroused my interest, ');
          if (s.mctraitmountain === 100) {
            text('big fellow');
          } else {
            text('little man');
          }
          text(
            ". Normally, my Door Virgins aren't allowed to welcome hawkers or squatters. I hope Tamea here made the right choice bringing you in, or she's in for a quite an active night. What about this helmet?    ",
          );
        }
        text(' ');
      });
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.quest_miche >= 11) {
          text(" They're fine, Mr. Preacher. Thanks for asking. … ");
        } else if (s.credit >= 25000) {
          text(
            " It's an honor to be here, Mr. Preacher. If that is your name. You got my name right at least, I am Lord ",
          );
          show(s.pcLastName, '$pcLastName');
          text(
            " of Upper Redhaven, situated in the core of Ikaanos. It's good to get out of the city every now and then, travels went well, thank you. ",
          );
        } else {
          text(
            " (Smiles) Well, I'm certain it won't be the first active night young Tamea has experienced under your dominion, Mr. Preacher. But let it be known that I am not a hawker. I am a messenger. A seeker.  ",
          );
        }
        text(
          ' And yes, about that helmet – the Catholic Church of Westside is demanding its return. It has belonged to them for millennia, a sacred relic passed down through the ages. It was supposedly stolen during The Dark Ages, when The Two Moons hunted ',
        );
        if (t.goodfaith === true) {
          text('us');
        } else {
          text('them');
        }
        text(' like wretched animals. ');
      });
      html(
        '<br><br><strong>Mad Preacher:</strong> <em>' +
          "(Laughs) I never knew that old, and to us a very pleasure-inducing item was so valuable for a faction that's also so delightfully pure and uncorrupted. This opens up new vistas of opportunities that are, I must say, quite interesting.</em>" +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        if (t.goodfaith === true && s.corfester <= 99) {
          text(
            "What do you mean? What have you done with it? We want it back. It shouldn't be used as the centerpiece of your blasphemous rites, degrading its historical and religious importance.",
          );
        } else {
          text(
            'Oh. I hear a suggestion coming up. Let me hear it. In either way, I want it back. I want it returned to its rightful owners.',
          );
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(' <strong>Mad Preacher:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.goodfaith === true) {
          text(
            "(Laughs) I'm sorry to say that The Catholic Church wouldn't be very pleased with how the helmet has been treated here, even if we've revered it greatly and honored the king who once wore it on his head.",
          );
        } else {
          text(
            "The definition of a 'rightful owner' on Raana is a gray area, but you probably already know that, traveler.",
          );
        }
        html(
          '<br><br>' +
            " The Helmet of Charlemagne is one of several relics worn by our gladiatrixes during their initiation rites. I don't think I need to elaborate on what those rites involve. To some of my young shield maidens, that helmet is a priceless connection to their sacred initiation and they honor its existence and importance even after passing through. (Smiles) You see – we also can create a shimmer of holiness, it's really all about perception.  ",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>Alright. And how do I get it back?</em><br><br><strong>' +
          'Mad Preacher:</strong> ',
      );
      el('em', {}, () => {
        text(
          "(Long pause) It intrigues me. The thought of having The Helmet spreading its… 'new' shimmer of holiness in the old catholic church of Westside once again. (Smiles and shakes his head in a derogatory way) ",
        );
        if (t.goodfaith === true) {
          text("You're");
        } else {
          text("They're");
        }
        html(
          " so innocent. And I'm certain it would come back my way in the foreseeable future. Things and people have a way of… returning to me, if they're meant to be here, while other stop by for a short moment just to be infused by the sacred powers created by my own congregation. You see, we own nothing, I have no possessions, not even clothes. Everything comes and goes organically.  <br>" +
            "<br> But that doesn't mean I will just give it away. ",
        );
        if (t.goodfaith === true) {
          text('Your');
        } else {
          text('The');
        }
        html(
          " Church can either pay for it, money is something we use to summon new possessions and to feed ourselves. I am not ignorant to the way our society works. Or… you could bring me one of those Christian girls – see it as a trade of sorts. I've never actually had one in my stables before. She has to be fairly devoted and not older than 25. Her other attributes doesn't matter, as long as she's a true believer.  <br>" +
            '<br>' +
            " You don't have to decide right away, and I suspect getting the cash required to purchase the helmet like a merchant will take some time. ",
        );
      });
      text(' ');
      if (t.goodfaith === true) {
        html('<br><br><strong>You:</strong> <em>(Whisper) Blasphemy…</em> ');
      }
      html(
        '<br><br><center> <div class="blink_me"> <strong>NEW QUEST OPTIONS ADDED!<br>' +
          "(Preacher's Hall)</strong> </div> </center>",
      );
      s.missiontake = true;
      s.quest_catho3 = 5;
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 52) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.mcrel.faith === 5 && s.mcrel.devotion >= 60) {
      t.goodfaith = true;
    }
    text(' ');
    if (s.mctraitgod >= 100) {
      t.goodfaith = true;
    }
    text(' ');
    if (s.adpos === 0) {
      html(' <strong>Mad Preacher:</strong> ');
      el('em', {}, () => {
        text('A pleasure doing business with you, ');
        show(s.mctitle, '$mctitle');
        text(
          ". This helmet has been a sacred chalice for decades; now it will move on and spread its mystic powers elsewhere. Ah, its travels through the realms of Raana have so far been exceptionally beautiful, and I am certain our relic's journey is far from over.",
        );
      });
      s.cash -= 50000;
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        if (t.goodfaith === true) {
          text(
            "You're a strange man, Mr. Preacher. The things you're doing here… it's the very face of depravity. Know that God sees you. … Good day.",
          );
        } else {
          text(
            "You're certainly not like other men, Mr. Preacher. (Laughs) You're a really special case. Anyway, until next time.",
          );
        }
      });
      html('<br><br><strong>Mad Preacher:</strong> ');
      el('em', {}, () => {
        if (t.goodfaith === true) {
          text('(Mad laughter) Oh. I think he enjoys watching. Until next time.');
        } else {
          text('Looking forward to it, my friend.');
        }
      });
      html('<br><br><strong>Helmet of Charlemagne added to Inventory!</strong><br><br>');
      include('Journal');
      text(' ');
      s.removebutt = true;
      text(' ');
      s.quest_catho3 = 6;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' The Mad Preacher is willing to trade the relic for a Christian slave girl that has the following prerequisites: <br>' +
          '<br><strong>Religion:</strong> Christianity.<br><strong>Devotion:</strong> 30+.<br><strong>' +
          'Age:</strong> 25 or younger.<br><br>' +
          ' Transfer the girl through the NPC Menu &gt; Actions &gt; Preacher button.  ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 53) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " As you're quietly walking through the halls of the Holy Virgin, father Marinelli, who's just finished taking a confession, approaches you with a tired smile on his face: <br>" +
          '<br>',
      );
      el('em', {}, () => {
        text('Brother ');
        show(s.pcFirstName, '$pcFirstName');
        text('. I want to show you something. Come with me, if you have 30 minutes to spare.');
      });
      html(
        '<br><br><strong>You:</strong> <em>Of course, after you, Father.</em><br><br>' +
          " Father Marinelli takes you out of the main church and heads west, across Pond's square, where he enters another building currently administered by the parish. You can hear distant shouts and the familiar sound of wood hitting wood – a group of people are obviously busy performing a training session further inside the building. <br>" +
          '<br><strong>Father Marinelli:</strong> <em>' +
          "It's a sad thing, really; our enemies are growing stronger and more aggressive while our community can barely lift a sword to defend ourselves. I've recently discussed this with my two fellow Wise and we've come to the conclusion something must be done. We're getting raided, our missionaries taken captive, and zealots can easily occupy our shrines and churches knowing we won't lift a finger to help our brothers and sisters. <br>" +
          '<br>' +
          ' Believe it or not but we once had a military order, with 70-or-so trained knights, and almost a hundred squires, all experienced marksmen, proficient in ranged and close combat. This is what remains of it. Let me show you.  </em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' After walking another 50 yards you spot an odd group, maybe half-a-dozen men, currently involved in sword fighting and target practice. One of them is showing another brother his sidearm – a polished 9mm Westside automatic pistol.  <br>' +
          '<br>' +
          ' They look like your average riff-raff gang of freebooters, with either none or very poor armament, most of them wielding quarter-staffs or crossbows. <br>' +
          '<br>' +
          " The men stop what they're doing as Father Marinelli enters the courtyard. There are no hails or honorary salutes. This is obviously not a trained command unit.  <br>" +
          '<br><strong>Father Marinelli:</strong> ',
      );
      el('em', {}, () => {
        text('Good that so many made it this time. You were only two men last week. Oh, ');
        show(s.pcFirstName, '$pcFirstName');
        text(', this is the Captain, Carl Flint. Captain Flint, allow me to introduce ');
        show(s.mctitle, '$mctitle');
        text('.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong>Captain Flint:</strong> ');
      el('em', {}, () => {
        text('(Nods) Father. ');
        if (s.credit >= 50000) {
          text('Oh, I know who ');
          show(s.mctitle, '$mctitle');
          text(' is. An honor, Sir.');
        } else {
          text('(Nods toward you) Hello, brother.');
        }
        text(
          ' Yeah, I know, most were needed elsewhere by their families, you know how it is. But I can probably round up at least two dozen men for the camp next week.',
        );
      });
      html(
        '<br><br><strong>Father Marinelli:</strong> <em>' +
          'Two dozen? I want them all here, Captain. Over 50 souls have sworn allegiance to the militia. We need them now more than ever.</em>' +
          '<br><br><strong>Captain Flint:</strong> <em>' +
          "I'll see what I can do, father, but I'm not making any promises. The pay's too lousy, I mean, insufficient for my guys to choose the militia over Westside Assembly Plant most days.</em>" +
          '<br><br><strong>Father Marinelli:</strong> ',
      );
      el('em', {}, () => {
        text("We're going to change that really soon, Captain. I'll speak with you later. Anyway, brother ");
        show(s.pcFirstName, '$pcFirstName');
        text(' here has recently started helping us out with various tasks. A formidable man, in his own way.');
      });
      html(
        '<br><br><strong>Captain Flint:</strong> <em>(Nods silently)</em><br><br><strong>' +
          "Father Marinelli:</strong> <em>Alright, we'll let you get back to it, Captain. </em> ",
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        " You continue walking alongside Father Marinelli, who turns east, making a full loop around the impressive courtyard. Impressive in size, that is, since it's both overgrown and in need of repairs. <br>" +
          '<br><strong>Father Marinelli:</strong> <em>' +
          "Despite our pressing economic situation, The Wise have agreed to increase the salary for our old militia, almost five-fold. But that won't do much good unless we have a true knight that are willing to lead them. …  <br>" +
          '<br>' +
          " You ever heard of Baltazar Drake? He was our commander a couple of years ago. Sadly, something dreadful happened and he's now fallen off the Church's grace. He was, or still is, a very special soldier, a Knight of God, a Templar, and we'd like to have him back.  <br>" +
          '<br>' +
          " Maybe you, with your worldly qualities, could convince him to rejoin our ranks? He's currently holding up in an area which only our most adventurous missionaries would dare to enter. It's called Hamah Bay, if you know about it.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          '(Smiles) I think I know where that is, yes. (Long pause) But what happened to him? I probably need some additional information if you want me to convince him.</em>' +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          "(Long pause) His son was murdered by an Emerald City nobleman-turned-crimelord. A terrible event. And… Sir Drake, who was mad with grief, denounced the holy seat and started to engage in depraved activities, as if he wanted to punish the God who he said had failed him. It's hard to speak about it, even for me.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "I understand. I'll see what I can do. He's a resident of Hamah Bay? Or should I look for him further up north?</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          " You can try looking for him at the tavern — I think it's called The Oasis. He's a towering man, so he shouldn't be too hard to spot, though I fear his current condition has left him looking rather destitute.</em>" +
          '<br><br>',
      );
      include('Journal');
      text(' ');
      s.quest_catho4 = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "(Laughs) You know, for a second there, I thought you'd ask me to lead the militia.</em><br><br>" +
          '<strong>Father Marinelli:</strong> <em>' +
          "(Laughs) Oh, but you're more than welcome to help out. We need someone who's fully devoted to the cause. Someone who lives here, without the kind of distractions a man of your caliber usually interacts with. But we'd of course appreciate your aid if you're able to spare the time. <br>" +
          '<br>' +
          'You can usually find a small gathering of soldiers here after working hours. That gathering should increase in size now with the new salaries.</em>' +
          "<br><br><strong>You:</strong> <em>(Smiles) I'd be happy to help, of course.</em><br><br><strong>" +
          'Father Marinelli:</strong> <em>' +
          "That's excellent. Captain Flint, or maybe soon Sir Baltazar, can fill you in on the details.</em>" +
          '<br><br><center><strong>NEW TASK ADDED!</strong><br><em>(Holy Virgin &gt; Train Militia)</em>' +
          '</center>',
      );
      s.missiontake = true;
      s.cathtrain = 0;
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 54) {
    text(' ');
    if (s.cathtrain <= 1) {
      text(' ');
      if (s.adpos === 0) {
        text(' ');
        t.flint = true;
        html(
          ' You seek out Captain Flint regarding the offer from Father Marinelli to start training The Catholic Militia. <br>' +
            '<br>' +
            " In contrast to most other militia members, Captain Flint is a full-time soldier and there's no problem finding him at the militia courtyard opposite the towering Holy Virgin. <br>" +
            '<br><strong>Captain Flint:</strong> ',
        );
        el('em', {}, () => {
          text(
            "There you are. I've been informed you'll be helping us out. Look, I don't have any issues with you stepping on my toes here as long as we make it clear I am the militia's senior officer, okay? ",
          );
          if (s.quest_catho4 >= 6) {
            text(
              "Oh, directly under Sir Drake, of course, who's recently returned to us. You'll be training us during the afternoon while Drake is out patrolling our other domains.",
            );
          }
        });
        html('<br><br><strong>You:</strong> <em>No problem at all, Captain. See me as a hired instructor.</em> ');
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        t.flint = true;
        html(
          " <strong>You:</strong> <em>Give me an update. How's your equipment? The morale?</em><br><br><strong>" +
            'Captain Flint:</strong> ',
        );
        el('em', {}, () => {
          if (s.quest_catho4 >= 6) {
            text(
              "Now that Sir Drake's back, I hope things will improve. But… what can I say. We're a rather dilapidated crew of soldiers, to be honest.",
            );
          } else {
            text("(Long pause) It's pretty bad, if you want my honest opinion, ");
            show(s.mctitle, '$mctitle');
            text('. And that goes for both our equipment AND morale.');
          }
          html(
            '<br><br>' +
              " (Whispers) Eh, The Great Three Wise haven't exactly been generous in terms of improving our forces, which is quite a surprise considering we're getting harassed by CTM Zealots and raiders lookin' for easy targets. All this \"Love is the Only Way\" talk isn't always the best solution. Might've worked on Earth but here, on Raana, we need a strong military order.  <br>" +
              '<br>' +
              " Sure, we have myself, and eight full-time door guards that also perform patrol missions, but it's far from enough.  <br>" +
              '<br>' +
              " I've heard stories about our valiant knights, who protected the church and allowed us to emerge from the dark chambers underneath the city. We could once again hold mass in great churches and spread our faith on the streets. But all that eventually fell apart. The Church was closing in on bankruptcy and decided to withdraw most of its military spending. <br>" +
              '<br>' +
              " Right now, about thirty thousand souls call themselves Christians. Sure, they're spread out over vast domains, from the Ecarian Church in New Tokyo all the way down to Ikaanos, but how could a mere 50-man strong militia, equipped with bows and swords, protect those souls? It's a disgrace. Sorry to say it, brother.   ",
          );
        });
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text('I hope we can change that soon. ');
          if (s.quest_catho4 >= 6) {
            text("Especially now when Sir Drake's back.");
          }
          text(" Alright. Let's get to work.");
        });
        text(' ');
        s.cathmilxp = 0;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.cathtrain >= 2) {
      text(' ');
      if (s.adpos === 0) {
        html(
          ' You can initiate one militia training session per day between 4 PM and 9 PM.  <br><br>' +
            ' A session takes <strong>2 hours</strong> and consumes <strong>4 Stamina points</strong>.  <br><br>' +
            ' Followers with either <strong>Ranged 80+</strong> or <strong>Melee 80+</strong>' +
            " add additional points to the Militia Experience Pool. Once the Experience Pool has been filled, The Catholic Church's Power Value is increased by <strong>" +
            '20 points</strong>' +
            '. Untrained Followers (combat skills below 50) will also increase their Ranged and Melee skills.  ',
        );
        if (s.ranged >= 80 && s.melee >= 80) {
          html('<br><br><div class="green">(MC) COMBAT PROWESS BONUS ACTIVE (+5XP)!</div>');
        }
        text(' ');
        if (s.cathdona1 === undefined) {
          html('<br><strong>ACTIVE TASK (OPTIONAL):</strong> Donate 100 Assault Rifles (+60 PV, +1 Standing).');
        }
        text(' ');
        if (s.cathdona2 === undefined) {
          html('<br><strong>ACTIVE TASK (OPTIONAL):</strong> Donate 100 Swords (+15 PV, +1 Standing).');
        }
        text(' ');
        if (s.cathdona3 === undefined) {
          html('<br><strong>ACTIVE TASK (OPTIONAL):</strong> Donate 100 Combat Armors (+60 PV, +1 Standing).');
        }
        text(' ');
        if (s.daycount >= 160 && s.daycount <= 210) {
          t.timeok = true;
        } else {
          html('<br><br><strong><em>The courtyard is currently empty! Check back later.</em></strong>');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        text(' ');
        s.firerange = true;
        text(
          ' You spend roughly two hours training with The Catholic Militia, alternating between target practice, wrestling, workouts and melee fighting. ',
        );
        if (s.quest_catho4 >= 6) {
          html('<br><br>');
          t.ran2 = random(1, 4);
          if (t.ran2 === 1) {
            text(
              'Sir Drake is currently out patrolling the diocese of Darkmere together with a select group of militiamen.',
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Sir Drake is currently away on a diplomatic errand.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'Sir Drake has just retired for the day but observes the training session from his chambers above the courtyard.',
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Sir Drake is currently busy with a Church council meeting in the archbishop's old mansion.");
          }
          text(' ');
        }
        html('<br><br>');
        t.ran = random(1, 20);
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              'Keep your stance low and your head clear. Remember, brothers, pride gets more men killed than bullets.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text("Keep your aim steady. God's enemies will never show mercy.");
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Don't chase glory, brothers; you're protecting your kin. God will guide you if you have enough faith.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "Alright, brothers. Remember! The cross on your chest won't stop a bullet, but it might keep your soul intact.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "Always check your closest comrade before moving forward. Remember, the zealots are not your average raider. They are elite soldiers, with the entire state apparatus at their disposal. Never improvise unless you absolutely have to. Don't chase kills. Follow your commander's orders. Alright. That's it for today.",
            );
          }
          text(' ');
          if (t.ran === 6) {
            text(
              'Check your rifle, check your brothers. In that order. Stand strong and faithful. Now, go, and remember what I said. Well done today!',
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(
              "Fear's fine. It keeps you alive. Just don't let it run you over, brothers. Alright. Time for supper. Good job everyone.",
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              "We fight together, or we die alone. Simple as that. When those Zealots are outside the doors, remember you're protecting The Holy Church. There's no room for fear.",
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              "True faith isn't about repeating the holy scripture. It's keeping calm when everything's burning around you. Now go eat your supper and meditate over what've learned today.",
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              "Don't waste bullets, my brothers – make every shot count. Alright. That's it for today. Now go eat a well-deserved supper.",
            );
          }
          text(' ');
          if (t.ran === 11) {
            text(
              "You want respect? You'll have it if you stand steady and move forward next time those Zealots are outside the door.",
            );
          }
          text(' ');
          if (t.ran === 12) {
            text(
              "Every man falls. Either as age breaks his body or when a bullet hits his chest. As long as you fall with grace, everything's alright.",
            );
          }
          text(' ');
          if (t.ran === 13) {
            text("You're tired already? Good. It means you're still alive to feel it, brothers!");
          }
          text(' ');
          if (t.ran === 14) {
            text(
              'God helps those who keep their weapons steady. And clean. Remember that. Never allow your rifle to fail you.',
            );
          }
          text(' ');
          if (t.ran === 15) {
            text("A steady hand beats a strong arm every time. Remember that, brothers. Alright. Let's get to it.");
          }
          text(' ');
          if (t.ran === 16) {
            text(
              "You don't need faith to fight. But it sure helps when standing your ground. Alright, let's get this show on the road.",
            );
          }
          text(' ');
          if (t.ran === 17) {
            text("A moment of doubt can cost a lifetime. Don't think - act. Okay, let's get this session started.");
          }
          text(' ');
          if (t.ran === 18) {
            text("Are you ready brothers? Let's form pairs. I got a new technique I want to show you.");
          }
          text(' ');
          if (t.ran === 19) {
            text(
              "Alright, for today's session, we'll be having a tournament. The winner gets a free ale when we're done. Okay, let's move. ",
            );
            s.cash -= 3;
          }
          text(' ');
          if (t.ran === 20) {
            text(
              "When the day's done, thank whoever you believe in. Then clean your damn gear, brothers. I can't stress enough how important that is.",
            );
          }
          text(' ');
        });
        text(' ');
        if (t.aydenhere === true) {
          t.ran = random(1, 5);
          html('<br><br><strong>Ayden:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("My face scares you? That's what you get if you mess things up.");
            }
            text(' ');
            if (t.ran === 2) {
              text('Commander ');
              show(s.pcLastName, '$pcLastName');
              text(", allow me, I'll take the first hour.");
            }
            text(' ');
            if (t.ran === 3) {
              text('Okay, you heard the man. Form up!');
            }
            text(' ');
            if (t.ran === 4) {
              text("Alright everyone, you heard the Commander. Gear up. I'll take the first 30 minutes.");
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "Not so fast, boys. I'll do a gear inspection run before the Commander starts. There'll be five pushups for every grain of sand in those crossbows.",
              );
            }
            text(' ');
          });
          text(' ');
        } else if (t.budhere === true) {
          html(' <strong>Bud:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Alright losers, you heard The Man. Move!');
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "(Jokingly humps one of the militiamen) Hey, Barker. It's me. I'm gonna have so much fun terrorizing you today.",
              );
              t.bark = true;
            }
            text(' ');
            if (t.ran === 3) {
              text('Okay, you heard my bro! Form up!');
            }
            text(' ');
            if (t.ran === 4) {
              text("Any mistakes and I'll fill your shoes with salt and vinegar. Okay??");
            }
            text(' ');
            if (t.ran === 5) {
              text("You're all a bunch of losers. Now you're gonna see some real men in action. Study and learn, yo.");
            }
            text(' ');
          });
          text(' ');
          s.cathmilxp -= 1;
          text(' ');
          if (t.bark === true) {
            html(
              '<br><br><strong>Barker:</strong> <em>' +
                "(Sighs) Not you again. That girl wasn't interested, okay. She wanted me.</em> ",
            );
          }
          text(' ');
        }
        html('<br><br>');
        s.cathmilxp += 5;
        t.milxp = 5;
        if (s.ranged >= 80 && s.melee >= 80) {
          s.cathmilxp += 5;
          t.milxp += 5;
        }
        for (t.mil of values(s.npc)) {
          text(' ');
          if (t.mil.dayblock === 999 && (t.mil.ranged >= 80 || t.mil.melee >= 80)) {
            text(' ');
            s.cathmilxp += 3;
            text(' ');
            t.milxp += 3;
            text(' ');
          }
          text(' ');
          if (t.mil.dayblock === 999) {
            text(' ');
            if (t.mil.ranged <= 49) {
              text(' ');
              show(t.mil.girlnames, '_mil.girlnames');
              html(' <strong>Ranged combat (+1)</strong> has increased!<br>');
              t.mil.ranged += 1;
              t.foc = true;
            }
            text(' ');
            if (t.mil.melee <= 49) {
              text(' ');
              show(t.mil.girlnames, '_mil.girlnames');
              html(' <strong>Melee combat (+1)</strong> has increased!<br>');
              t.mil.melee += 1;
              t.foc = true;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.foc === true) {
          html('<br>');
        }
        html(' <strong>Militia Experience:</strong> +');
        show(t.milxp, '_milxp');
        text('. ');
        if (s.cathmilxp >= 75) {
          html('<br><br><strong>Power (Catholics):</strong><div class="green">+20.</div>');
          s.missiontake = true;
          s.cathmilxp = 0;
          s.faction.christian.power += 20;
        }
        text(' ');
        s.cathtrained = true;
        text(' ');
        s.stampoints -= 4;
        text(' ');
        s.daycount += 20;
        text(' ');
        addhours(2);
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(' <strong>100 Automatic Rifles removed from Inventory!</strong><br><br>');
      if (s.quest_catho4 >= 6) {
        html(' <strong>Commander Drake:</strong> ');
        el('em', {}, () => {
          text('Excellent, Lord ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". These will come in handy next time we get a Zealot problem in our hands. I'll arrange for 20 of them to be shipped to New Paris right away. I'm planning on setting up a militia up there.",
          );
        });
        text(' ');
      } else {
        html(
          ' <strong>Captain Flint:</strong> <em>' +
            "You… You didn't have to, my Lord. But this is much, much appreciated. I don't think most of my guys know how to use them but they'll learn. We'll make sure of it.</em>" +
            ' ',
        );
      }
      text(' ');
      s.ownautorifle -= 100;
      text(' ');
      s.faction.christian.standing += 1;
      text(' ');
      s.faction.christian.power += 60;
      text(' ');
      s.cathdona1 = 1;
      text(' ');
      s.missiontake = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(' <strong>100 Swords removed from Inventory!</strong><br><br>');
      if (s.quest_catho4 >= 6) {
        html(' <strong>Commander Drake:</strong> ');
        el('em', {}, () => {
          text('Thank you, Lord ');
          show(s.pcLastName, '$pcLastName');
          text('. Swords are the backbone of a decent army. ');
        });
        text(' ');
      } else {
        html(
          ' <strong>Captain Flint:</strong> <em>' +
            "Wow. I've never seen so many swords before. Thank you, Lord Commander. These will come in handy. Most guys use daggers and hunting swords. These are the real deal.</em>" +
            ' ',
        );
      }
      text(' ');
      s.ownsword -= 100;
      text(' ');
      s.faction.christian.standing += 1;
      text(' ');
      s.faction.christian.power += 15;
      text(' ');
      s.cathdona2 = 1;
      text(' ');
      s.missiontake = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(' <strong>100 Combat Armors removed from Inventory!</strong><br><br>');
      if (s.quest_catho4 >= 6) {
        html(' <strong>Commander Drake:</strong> ');
        el('em', {}, () => {
          text('Ah. Thanks again, Lord ');
          show(s.pcLastName, '$pcLastName');
          text(
            '. We can now upgrade our militia to a heavy infantry unit. Those Zealots will have to think again next time they decide to harass us.',
          );
        });
        text(' ');
      } else {
        html(
          ' <strong>Captain Flint:</strong> <em>' +
            "Thank you, brother. We'll be looking like real Space Marines now. </em> ",
        );
      }
      text(' ');
      s.ownslcombat -= 100;
      text(' ');
      s.faction.christian.standing += 1;
      text(' ');
      s.faction.christian.power += 60;
      text(' ');
      s.cathdona3 = 1;
      text(' ');
      s.missiontake = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 55) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' Your <strong>Influence</strong>' +
          " is high enough to arrange a meeting with Zayd Al-Farouqi, one of the governing trade viziers of The Caliphate. A guard escorts you to his office after you've made your intentions clear, where Al-Farouqi, who's a well-known Muslim official, greets you with a polite smile. <br>" +
          '<br> The man is <em>also</em> known for his impressive height, standing almost seven feet tall. ',
      );
      if (t.budhere === true) {
        html('<br><br>');
        t.ran2 = random(1, 5);
        html('<strong>Bud:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text('What a rad office, yo.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Hey, look, Saracen booze. It's the best.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Wooow… I feel dizzy in here. Rad place.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text("I'll help me myself (pours himself a glass of liquor).");
          }
          text(' ');
          if (t.ran2 === 5) {
            text("Where're the ladies, yo? I thought Saracens were cool.");
          }
          text(' ');
        });
        html('<br><br><strong>Active Persuasion chance penalty (Bud Walton):</strong> -25. ');
      }
      html('<br><br>');
      t.ran = random(1, 8);
      html('<strong>Zayd:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.budhere === true) {
          text('(Looks disdainfully at Bud) ');
        }
        text(' ');
        if (t.ran === 1) {
          text(
            'Hello, friend. I heard the Church is back to trading in the Procoms again. We have to do something about that.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text("Hello. You're far from home, stranger. What brings you to my office?");
        }
        text(' ');
        if (t.ran === 3) {
          text('Ah. I was told someone from the west would come looking for a deal.');
        }
        text(' ');
        if (t.ran === 4) {
          text('Hello, ṣadīqī. If you’re here to talk business, speak plain and quick.');
        }
        text(' ');
        if (t.ran === 5) {
          text("Hello. Don’t mind the guards - they just don't trust anyone who smiles too much.");
        }
        text('  ');
        if (t.ran === 6) {
          text("Hello. You're the Catholic envoy, right? Serving a dying Church.");
        }
        text(' ');
        if (t.ran === 7) {
          text('Ahlan wa sahlan. How can I help you, my fellow ');
          if (s.mcrel.faith === 8) {
            text('brother');
          } else {
            text('ikaanian');
          }
          text('?');
        }
        text(' ');
        if (t.ran === 8) {
          text("Greetings. The Caliphate doesn't deal in charity, but I’m willing to listen.");
        }
        text(' ');
      });
      text(' ');
      if (s.stampoints <= 10) {
        html("<br><br><strong>You're too exhausted to try and persuade the trade vizier right now!</strong>");
        t.block = true;
        html("<br><br><strong>You:</strong> <em>Sorry. I feel a bit dizzy. I'll come back later.</em> ");
      }
      text('   ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      t.mani = true;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 100;
      text(' ');
      if (s.mcpower >= 10) {
        s.chance += 10;
      }
      text(' ');
      if (s.mcpower >= 50) {
        s.chance += 10;
      }
      text(' ');
      if (s.mcpower >= 100) {
        s.chance += 10;
      }
      text(' ');
      if (s.mcpower >= 200) {
        s.chance += 10;
      }
      text(' ');
      if (s.mcpower >= 1000) {
        s.chance += 10;
      }
      text(' ');
      if (s.credit >= 25000) {
        s.chance += 5;
      }
      text(' ');
      if (s.credit >= 250000) {
        s.chance += 15;
      }
      text(' ');
      if (t.ariahere === true && s.quest_aria >= 26 && s.quest_aria <= 98) {
        s.chance += 20;
      }
      text(' ');
      if (t.budhere === true) {
        s.chance -= 25;
      }
      text(' ');
      if (s.faction.muslim.standing >= 10) {
        s.chance += 10;
      }
      text(' ');
      if (s.faction.muslim.standing >= 25) {
        s.chance += 10;
      }
      text(' ');
      if (s.faction.muslim.standing >= 40) {
        s.chance += 10;
      }
      text(' ');
      if (s.mcrel.faith === 8) {
        text(' ');
        t.mcmuslim = true;
        s.chance += 25;
      }
      html(
        ' You spend an hour trying to convince the trade vizier that a deal between The Catholics and The Caliphate would benefit not only both factions, but also the word of the Saints and Prophets on Raana. <br>' +
          '<br>',
      );
      t.ran = random(1, 10);
      html('<strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          if (s.mcrel.faith === 5) {
            text('Our people');
          } else {
            text('The Church');
          }
          text(
            ' may worship differently, but we both know a stable trade benefits everyone. Sign with us, and you gain more than just raanic dollars.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'I respect your Caliphate and your rules. Let this agreement be a bridge, not a battlefield. Let it unite us!',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "Imagine the Procoms markets thriving, your merchants prospering, and no blood spilled over tariffs. That's what this deal offers.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "The Church is willing to guarantee their own security along the trade routes, as long as they're protected by the Muslim umbrella. That alone saves you resources you currently spend on guards.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'Look at it this way: our faiths differ, but commerce speaks the same language to all men on Raana. Let us speak it together.',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text(
            "I’m asking for trust, not blind obedience. Sign, and both our people will gain more than what we're making now.",
          );
        }
        text(' ');
        if (t.ran === 7) {
          text(
            "It's a partnership. Your merchants grow richer, and our mission continues peacefully. Everyone wins. Right?",
          );
        }
        text(' ');
        if (t.ran === 8) {
          text(
            "Even the Prophet taught honesty in trade. Let us honor that teaching together - your signature is all that's needed, brother.",
          );
        }
        text(' ');
        if (t.ran === 9) {
          text(
            'The Church has resources ready, routes mapped and men prepared. All we need is your agreement, grand vizier.',
          );
        }
        text(' ');
        if (t.ran === 10) {
          text(
            'Think beyond borders and faiths. Prosperity is universal. Sign with us, and history will remember this deal.',
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br><strong>Zayd:</strong> ');
        el('em', {}, () => {
          text(
            "I am convinced. We and The Church share the same enemies, while also sharing the same goal. Tabassam. It's a deal, ",
          );
          if (t.mcmuslim === true) {
            text('brother');
          } else {
            text('you snaky heathen (laughs)');
          }
          text('.');
        });
        s.quest_catho9 = 2;
        s.missiontake = true;
        s.faction.christian.standing += 2;
        s.faction.christian.power += 25;
        html(
          '<br><br><strong>BUSINESS DEAL SIGNED!</strong><br><br><strong>Standing (Catholics):</strong>' +
            '<div class="green">+1.</div><br><strong>Power (Catholics):</strong><div class="green">+25.</div><br>' +
            '<strong>New Treasury effect (Catholics)!</strong> ',
        );
      } else {
        text(' ');
        include('Fail');
        html('<br><br> You fail to convince the trade vizier.  ');
        t.ran = random(1, 10);
        html('<br><br><strong>Zayd:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('I cannot agree to this');
            if (t.mcmuslim === true) {
              text(" - even if you're part of The Caliphate");
            }
            text('. The Church may mean well, but my people cannot risk it.');
          }
          text(' ');
          if (t.ran === 2) {
            text('This proposal is too dangerous. I must decline before trouble finds us both.');
          }
          text(' ');
          if (t.ran === 3) {
            text("No. Your offer promises much, but I have seen the state of the Church. It's not well.");
          }
          text(' ');
          if (t.ran === 4) {
            text('I appreciate your intentions, but my signature will not be given lightly.');
          }
          text(' ');
          if (t.ran === 5) {
            text("Even for the Church, I cannot risk the Caliphate's trust. The answer is no.");
          }
          text(' ');
          if (t.ran === 6) {
            text(
              "Do not mistake my caution for disrespect. I simply cannot sign. The Church offers what? Wine? Woodcraft? It's not enough.",
            );
          }
          text(' ');
          if (t.ran === 7) {
            text('No. This deal would bring more problems than profit. I cannot allow it.');
          }
          text(' ');
          if (t.ran === 8) {
            text('I will not jeopardize my merchants or my people. You must find another way.');
          }
          text(' ');
          if (t.ran === 9) {
            text('The Church asks too much. I cannot agree.');
          }
          text(' ');
          if (t.ran === 10) {
            text('I respect your persistence but my answer remains the same. No.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
      s.stampoints -= 8;
      text(' ');
      if (s.stampoints <= 10 && s.chance <= 0) {
        html("<br><br><strong>You're too exhausted to try and persuade the trade vizier right now!</strong>");
        t.block = true;
        html("<br><br><strong>You:</strong> <em>Sorry. I feel a bit dizzy. I'll come back later.</em> ");
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 56) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " Baltazar Drake is currently a well-known figure at The Oasis, and has been for the past six months. Finding the towering man isn't difficult – he's currently sitting at one of the center tables drinking a jug of ale which he refills from a nearby pitcher. <br>" +
          '<br>',
      );
      if (s.quest_catho4 === 1) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text("Mr. Drake? I'm ");
          show(s.mctitle, '$mctitle');
          text(' of Redhaven. Father Marinelli sent me to find you. Mind if I sit?');
        });
        html(
          '<br><br><strong>Drake:</strong> <em>' +
            '(Sad laugh) I knew this day would bring trouble the moment I woke up. Sit, stand, do whatever you want, traveler.</em>' +
            ' ',
        );
      } else {
        html(
          " <strong>You:</strong> <em>Greetings, Baltazar. It's me again. Can I sit at your table?</em><br><br>" +
            "<strong>Drake:</strong> <em>I won't stop you, Sir.</em> ",
        );
      }
      text('   ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' You place yourself opposite Mr. Drake, who remains silent, pouring himself another jug of the brownish, locally produced ale. <br>' +
          '<br>',
      );
      if (s.quest_catho4 === 1) {
        html(
          ' <strong>Drake:</strong> <em>' +
            'You want a drink? This is the pride of Hamah Bay. (Slurring voice) Their… Hamish ale. Pretty strong. (Laughs) Strong enough to even effect an ox like me.</em>' +
            '<br><br>',
        );
      } else {
        html(" <strong>Drake:</strong> <em>You've come for me or for another sip of this delicious ale?</em> ");
      }
      text(' ');
      s.action5 = 0;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " <strong>You:</strong> <em>Why not. I'll have one. Boat ride was a bit bumpy.</em><br><br><strong>" +
          'Drake:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.quest_catho4 === 1) {
          text(
            "I have to warn you, though. The… They sometimes spike it with Hakusani spirits. Don't ask… Don't ask me why.",
          );
        } else {
          text("That's the spirit, my friend.");
        }
        text(' ');
      });
      html('<br><br> Drake pours you a jug of ale before he vanishes into his drunken mist again. ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("I'm fine, thanks. ");
        if (s.quest_catho4 === 1) {
          text("While the ride was a bit bumpy, I think I'll wait until I get back home.");
        } else {
          text("But don't mind me.");
        }
      });
      html('<br><br><strong>Drake:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.quest_catho4 === 1) {
          text(
            "Where is home, really? We're all nomads. Everythin's just temporary. (Slurred voice) I've come to so many conclusions sitting here. I see so many people. Not many from the Church, however.",
          );
        } else {
          text("Oh, believe me, I won't, ");
          show(s.pcFirstName, '$pcFirstName');
          text('.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' <strong>You:</strong> <em>How long have you been staying here, Mr. Drake?</em><br><br><strong>' +
          'Drake:</strong> <em>' +
          "(Slurred voice) I've lost count, my friend. Maybe six months? Maybe closin' in on a year? Who knows? You'd have to ask the barkeep. BARKEEP! Another pitcher over here.</em>" +
          '<br><br><em>' +
          "I fled. As far as I could. Now I'm here, in a simple tavern at the end of the world.</em><br><br>" +
          '<strong>You:</strong> <em>' +
          "Look. I know what happened. I'm so sorry. I can't imagine how you must feel.</em><br><br><strong>" +
          'Drake:</strong> <em>' +
          "(Long pause) No, that's right, you bloody hell CAN'T! (Long sigh) He was only 12. Jasper. My pride. I loved him more than I loved God. Then God decided to take him away. But that wasn't all. God refused me to take vengeance; he didn't even answer my prayers. I know now that God is dead. This entire world is doomed. I'm ready to go down with it, wrapped in a sheet of everything that God despises.  <br>" +
          "<br> (Slurred voice) If I can't avenge the killer of my son, I will put my vengeance on God. <br>" +
          '<br>' +
          " You see, my son was killed in a most gruesome way. God really wanted to smear his demise in my face. And Jasper was targeted because he was my son. That CTM prick, Ken Brayden, stupid Em Kid, Crime Lord, Pimp… Call him whatever you want. He kidnapped my son and pitted him against a pack of wrool cats in an underground arena fight. After his body had b… been mauled beyond recognition, he took my son's ring, our ancestral ring, the only thing that remains of House Drake, and wore it like a feather in his cap, boasting to his comrades about how they deal with Christians. <br>" +
          '<br>' +
          ' I tried to avenge my son. I attacked him but was defeated. They outnumbered me, you see, and I acted in rage, no planning… no tactics… just pure… hate… <br>' +
          '<br>' +
          'Brayden decided to spare my life so I could live on with the… the sorrow, the despair of what happened. Maybe they wanted to send a signal to others. And it worked. Living was… is the ultimate punishment for me. And I… </em>' +
          '<br><br>' +
          " Mr. Drake breaks down, his speech dissolving into incoherent slurs and mumbled words you can't make out. After a few minutes, he falls completely silent. <br>" +
          '<br><strong>You:</strong> <em>' +
          "That's awful. There must be some way we can avenge your son's death? The Church can't do anything?</em>" +
          '<br><br> Mr. Drake pours himself another jug of ale before responding: <br><br><em>' +
          "HA! The Church. They were on the brink of collapse even back when I was their Commander. Now, they're probably already started their free fall into the abyss. No. He's too powerful. He's been playing the game, you see, the game of… of… power, and he's one of the victors.</em>" +
          '<br><br>',
      );
      include('Journal');
      text(' ');
      s.quest_catho4 = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      if (s.stampoints >= 5) {
        s.stampoints -= 1;
      }
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      t.charm = true;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 160;
      text(' ');
      if (s.mcrel.faith === 5 && s.mcrel.devotion >= 60) {
        s.chance += 20;
      }
      text(' ');
      if (s.mctraitgod >= 100) {
        s.chance += 25;
      }
      text(' ');
      if (s.quest_catho4 === 4) {
        s.chance += 120;
      }
      text('  ');
      if (s.quest_catho4 === 5) {
        s.chance += 250;
      }
      html('  You try to persuade Baltazar Drake to rejoin The Church. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br><strong>You:</strong> ');
        if (s.quest_catho4 >= 4) {
          text(' ');
          el('em', {}, () => {
            text('I brought your ring back, Baltazar. ');
            if (s.quest_catho4 === 5) {
              text('And your vengeance has been fulfilled. Turns out God actually listened to your prayers.');
            } else {
              text('A new chapter can now begin. You still have a chance to save your soul.');
            }
          });
          html('<br><br><strong>Drake:</strong> ');
          el('em', {}, () => {
            text("I'm… grateful, Sir. For what you did ");
            if (s.quest_catho4 === 5) {
              text('- killing the murderer of my son');
            }
            text(". But it was you who acted kindly towards a fellow brother. It wasn't God himself who did this.");
          });
          html(
            '<br><br><strong>You:</strong> <em>' +
              "Maybe it was God. Maybe God is acting through us? Also, The Church isn't only about God. It's also about the Christian community. And you, Baltazar, are a shepherd. Your community needs you. Now more than ever. </em>" +
              '<br><br>' +
              " Something ignites in Baltazar's eyes. He stays silent, staring out the window for nearly a minute, before finally pushing his jug aside and turning to you with a hard, steel-eyed gaze: <br>" +
              '<br>',
          );
          el('em', {}, () => {
            text(
              "You’re right. What have I become? My son is gone - nothing can change that. But there are still others who suffer, families torn apart just like mine. I've strayed from the vows I swore as Knight Commander. (Long pause) Thank you, ",
            );
            show(s.pcFirstName, '$pcFirstName');
            text(
              ", for lifting this fog of despair that's clouded me for so long. I’ll go with you. I'll return to the Church. There is no other path for me.",
            );
          });
          text(' ');
        } else {
          text(' ');
          t.ran = random(1, 10);
          html(
            ' <em>' +
              "The Catholic Militia is in chaos. Without your hand to guide them, they'll fall to ruin. The Church isn't only about God. It's also about the Christian community. And you, Baltazar, are a shepherd. Your community needs you. Now more than ever. </em>" +
              '<br><br>',
          );
          el('em', {}, () => {
            text(
              "You’re right. What have I become? My son is gone - nothing can change that. But there are still others who suffer, families torn apart just like mine. I've strayed from the vows I swore as Knight Commander. (Long pause) Thank you, ",
            );
            show(s.pcFirstName, '$pcFirstName');
            text(
              ", for lifting this fog of despair that's clouded me for so long. I’ll go with you. I'll return to the Church. There is no other path for me.",
            );
          });
          html("<br><br> I'll come with you. I'll rejoin the church. <em> </em>");
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br>');
        t.ran = random(1, 10);
        html('<strong>You:</strong>  ');
        el('em', {}, () => {
          if (t.ran === 1) {
            text('You were born to lead men, not to rot away in exile. The Church needs you, Commander.');
          }
          text(' ');
          if (t.ran === 2) {
            text("The Catholic Militia is in chaos. Without your hand to guide them, they'll fall to ruin.");
          }
          text(' ');
          if (t.ran === 3) {
            text('Do you really think God gave you your gift with the sword just to waste it in silence?');
          }
          text(' ');
          if (t.ran === 4) {
            text("The faithful still speak your name in prayer, hoping you'll return. Don't let them lose that hope.");
          }
          text(' ');
          if (t.ran === 5) {
            text("The Church isn't what it once was, but it can be rebuilt - with you at the front once more.");
          }
          text(' ');
          if (t.ran === 6) {
            text(
              "I won't lie, Commander. The path back won't be easy. But every crusade starts with one man willing to rise again. The Church needs you!",
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(
              "Your brothers in arms are waiting for you. They're leaderless, and the wolves are already at the door.",
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              'The Militia remembers the day you led the defense at the shrine in Stokke Hills. They still call it your miracle.',
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              "I know the Church betrayed your trust. But faith isn't about who failed you - it's about who you choose to stand for. Stand for the community. For the Christian people.",
            );
          }
          text(' ');
          if (t.ran === 10) {
            text('You swore an oath before God. That oath still matters. So does your place among His soldiers.');
          }
          text(' ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.quest_catho4 === 4) {
            html(
              '<br><br>' +
                "I also got your ring back. Use it as an anchor to rebuild not only your spirit but also your House's name.",
            );
          }
          text('  ');
        });
        html('<br><br><strong>Drake:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('I was born to bury men, not lead them. Those days are gone, and so is my command.');
          }
          text(' ');
          if (t.ran === 2) {
            text("Then let it fall. I built it once, and they let it crumble. I won't build it again.");
          }
          text(' ');
          if (t.ran === 3) {
            text('God gave me a sword, yes - and I used it until my hands bled for nothing. God is dead.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Hope fades. It always does. Better they forget my name than remember my failures.');
          }
          text(' ');
          if (t.ran === 5) {
            text('Rebuilt by whose hands? Priests of a dead church? No way.');
          }
          text(' ');
          if (t.ran === 6) {
            text(
              "I have no crusade left in me. Only ghosts, the ghost of my son, and a blade that's better left rusting.",
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(
              'Those brothers buried me once already. If they want a leader, they better search elsewhere. But I doubt Father Marinelli could fine one.',
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              'A miracle? Tell that to the 20 men who never walked out of that shrine. A battle that only led to more bloodshed.',
            );
          }
          text(' ');
          if (t.ran === 9) {
            text('Faith didn’t fail me – God did. And I’ve no wish to serve him again.');
          }
          text(' ');
          if (t.ran === 10) {
            text('Aye, I swore an oath. And it died when God failed me.');
          }
          text(' ');
          if (s.quest_catho4 === 4) {
            html("<br><br>What's the worth of my house? Only I remain. ");
          }
          text('  ');
        });
        text(' ');
        s.action5 += 1;
        text(' ');
        if (s.quest_catho4 <= 3) {
          html(
            '<br><br><strong>ACTIVE TASK (OPTIONAL):</strong>' +
              " Bring back Jasper's ring (+120 persuasion chance bonus). See Journal for further instructions.<br>" +
              '<strong>ACTIVE TASK (OPTIONAL):</strong>' +
              " Kill Ken Brayden and bring back Jasper's ring (+250 persuasion chance bonus). See Journal for further instructions. ",
          );
        }
        text(' ');
        if (s.action5 >= 5) {
          html(
            '<br><br><em><strong>' +
              "You cannot persuade Baltazar Drake anymore right now! He's adamant on staying at Hamah Bay.</strong>" +
              '</em> ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' Baltazar Drake rises from his seat after placing a heap of 10-dollar coins on the wooden table in front of him. <br>' +
          '<br><strong>Drake:</strong> <em>' +
          'BARKEEP. Your services are no longer required. Thank you for the room and board. I will not return this time.</em>' +
          '<br><br>' +
          " The entire tavern looks at the muscular man, who's reawakened spirit almost surround him with a sacred glow.  <br>" +
          '<br><strong>Drake:</strong> <em>' +
          "Let's get going. Back to the cauldron of human desperation. Some parts of me have actually missed Ikaanos.</em>" +
          '<br><br>',
      );
      include('Journal');
      text(' ');
      s.quest_catho4 = 6;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 57) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' <strong>Father Marinelli:</strong> <em>' +
          "Sir Drake. Oh, you're back! I can't tell you how glad I am, I and the other Wise, to have you among us again.</em>" +
          '<br><br><strong>Drake:</strong> ',
      );
      el('em', {}, () => {
        text('(Sad smile) ');
        show(s.mctitle, '$mctitle');
        text(
          " here was quite persuasive. It's solely thanks to him that I've returned to Ikaanos. My past is behind me now - a closed chapter - and I'd rather not speak of it again. That's between me and God. … Anyway, I hear there's plenty of work to be done around here. I might as well get to it. A bit of labor will do me good. I could use the distraction.",
        );
      });
      html('<br><br><strong>Father Marinelli:</strong> ');
      el('em', {}, () => {
        text(
          "Y… Yes. That's right. We got lots of work to do. The zealot menace is getting worse. CTM can't officially take us on but their Moon sects are doing a pretty good job at keeping us busy. We've lost many good souls and they'll not stop until the ",
        );
        linkReplace(
          () => {
            html(' <strong>sacred cross</strong>');
          },
          () => {
            html(
              '<strong>' +
                'sacred cross (the great crucifix of the Catholic Church is a 17th-century relic originating from the Cologne Cathedral, taken to Raana onboard the ISA Verrix in 2233)</strong>',
            );
          },
          true,
        );
        text(' of our church is taken and added to their blasphemous artifact display. ');
      });
      html(
        '<br><br><strong>Drake:</strong> <em>' +
          "We can't have that. I'll need a rundown of the state of the militia, as well as the equipment in the Knight's Arsenal. What's the state of the Iron Order?</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          'The Iron Order is no more. You, Sir Hugh, Sir Derrik and Sir George were the last ones.</em><br><br>' +
          '<strong>Drake:</strong> <em>' +
          'As I suspected. … Alright, father Marinelli, I will talk to you later.</em><br><br><strong>' +
          'Father Marinelli:</strong> <em>God be with you, brothers.</em> ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' Father Marinelli eventually takes his leave, leaving you alone with Sir Drake and Captain Flint - the latter having remained silent in the background until now. <br>' +
          '<br><strong>Captain Flint:</strong> <em>Alright Baltazar, uh… I don’t know if…</em><br><br><strong>' +
          'Drake:</strong> <em>It\'s "Commander Drake" when you address me, Captain.</em><br><br><strong>' +
          'Captain Flint:</strong> <em>' +
          'Eh, oh, right, sorry, Commander Drake. So… do you still need me here? What are your plans now?</em>' +
          '<br><br><strong>Drake:</strong> <em>' +
          "Summon the militia. Immediately. You're welcome to join, provided you meet the standards. I think I remember you, Captain - weren’t you Sir Hugh's squire?</em>" +
          '<br><br><strong>Captain Flint:</strong> <em>Yeah, I su…</em><br><br>' +
          ' Sir Drake shoots him a sharp glare, and Flint quickly corrects himself: <br><br><em>' +
          "Yes, Commander. That's right. But that was five years ago. I was one of the last real squires left after you dis… after you went away, Commander. They promoted me to Captain after that.</em>" +
          '<br><br><strong>Drake:</strong> <em>' +
          "Yeah. I'm curious as to why they put YOU in charge. (Long pause) Anyway. Better get started. Send out the call, Captain.</em>" +
          '<br><br><strong>Captain Flint:</strong> <em>Yes, Commander Drake. Deus Vult!</em><br><br>' +
          ' After Captain Flint departs, Sir Drake lingers for a moment, his eyes sweeping over the courtyard; a once-proud training ground now overgrown with grass and neglect.  <br>' +
          '<br><strong>Drake:</strong> ',
      );
      el('em', {}, () => {
        text('(Sighs) Not a pretty sight, ');
        show(s.mctitle, '$mctitle');
        html(
          ". The Fall actually began when I was still a squire. But fifty years ago, this courtyard would echo with the clash of steel and the shouts of thirty or forty elite soldiers - proud knights tuning their skills to perfection. It's remarkable what faith can forge in a warrior's heart. Those men could stand against armies five times their size. 'The Iron Order' was a name spoken with reverence, and fear, across all of Ikaanos. <br>" +
            '<br> We must rebuild that spirit - that fire of devotion and discipline that once defined us.  <br>' +
            '<br> Again, thank you for helping me see things more clearly, ',
        );
        show(s.mctitle, '$mctitle');
        text('.');
      });
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        if (s.mctraitgod >= 100) {
          text("What I did was God's work. Thank The Lord, Commander. Not me. I am but his humble servant.");
        } else {
          text('It was an honor, Sir. Good luck rebuilding The Order.');
        }
        text(' I am here, if you need my assistance. ');
      });
      text(' ');
      if (s.killedken === undefined) {
        html(
          '<br><br><strong>Drake:</strong> <em>' +
            'Thank you. I still have one personal score to settle. I will not need any help with that, however. I got something very special planned for the murderer of my son.</em>' +
            ' ',
        );
      }
      html(
        '<br><br><strong>Power (Catholics):</strong><div class="green">+30</div>.<br><strong>' +
          'Men (Catholics):</strong><div class="green">+1</div>.<br><strong>Standing (Catholics):</strong>' +
          '<div class="green">+2</div>.<br>',
      );
      s.faction.christian.power += 30;
      s.faction.christian.men += 1;
      s.faction.christian.standing += 2;
      html('<br><br><br>');
      s.quest_catho4 = 7;
      include('MissionComp');
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.m3scaving === 58) {
    text(' ');
    if (s.mcrel.faith <= 3) {
      t.fac = s.faction.moon;
    }
    text(' ');
    if (s.mcrel.faith === 4) {
      t.fac = s.faction.viking;
    }
    text(' ');
    if (s.mcrel.faith === 5) {
      t.fac = s.faction.christian;
    }
    text(' ');
    if (s.mcrel.faith === 8) {
      t.fac = s.faction.muslim;
    }
    text(' ');
    t.dev = 0;
    text(' ');
    t.int = 0;
    text(' ');
    t.cred = 0;
    text(' ');
    t.fo = 0;
    text(' ');
    t.inf = 0;
    text(' ');
    t.reg = 0;
    text(' ');
    t.event = true;
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.performance;
    text(' ');
    s.chance += s.mastercharm;
    text(' ');
    s.chance /= 2;
    text(' ');
    s.chance = Math.round(s.chance);
    text(' ');
    t.base = s.chance;
    text(' ');
    if (s.mcrel.devotion <= 29) {
      s.chance -= 30;
      t.dev -= 30;
      text(' ');
    }
    text(' ');
    if (s.mcrel.devotion <= 59) {
      s.chance -= 10;
      t.dev -= 10;
      text(' ');
    }
    text(' ');
    if (s.mcrel.devotion >= 90) {
      s.chance += 10;
      t.dev += 10;
      text(' ');
    }
    text(' ');
    if (s.mcrel.devotion >= 100) {
      s.chance += 10;
      t.dev += 10;
      text(' ');
    }
    text(' ');
    if (s.mcrel.devotion >= 130) {
      s.chance += 10;
      t.dev += 10;
      text(' ');
    }
    text(' ');
    if (s.masterint >= 90) {
      text(' ');
      s.chance += 10;
      text(' ');
      t.int += 10;
      text(' ');
    }
    text(' ');
    if (s.masterint >= 110) {
      s.chance += 10;
      t.int += 10;
      text(' ');
    }
    text(' ');
    if (s.masterint >= 120) {
      s.chance += 10;
      t.int += 10;
      text(' ');
    }
    text(' ');
    if (s.credit >= 15000) {
      s.chance += 5;
      text(' ');
      t.inf += 5;
    }
    text(' ');
    if (s.credit >= 25000) {
      s.chance += 5;
      text(' ');
      t.inf += 5;
    }
    text(' ');
    if (s.credit >= 50000) {
      s.chance += 5;
      text(' ');
      t.inf += 5;
    }
    text(' ');
    if (s.credit >= 100000) {
      s.chance += 5;
      text(' ');
      t.inf += 5;
    }
    text(' ');
    if (s.mctraitpreach >= 100) {
      s.chance += 15;
    }
    text(' ');
    if (s.mcwear === 'robe') {
      s.chance += 10;
    }
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    t.rel = -70;
    text('  ');
    t.rel += t.fac.influence;
    text(' ');
    t.rel = Math.round(t.rel);
    text(' ');
    s.chance += t.rel;
    text(' ');
    if (s.wopos === 20) {
      text(' ');
      s.chance -= 25;
      text(' ');
      t.reg -= 25;
      text(' ');
    }
    text('  ');
    if (s.wopos === 25) {
      s.chance -= 20;
      t.reg -= 20;
      text(' ');
    }
    text('  ');
    if (s.wopos === 70) {
      s.chance += 10;
      text(' ');
      t.reg += 10;
      text(' ');
    }
    text('  ');
    for (t.foo of values(s.npc)) {
      text(' ');
      if (t.foo.traitrel === s.mcrel.faith && t.foo.devotion >= 90 && t.foo.dayblock === 999 && t.foo.charisma >= 50) {
        text(' ');
        t.fo += 10;
        text(' ');
        if (t.foo.girlid === 54) {
          t.fo += 15;
          if (t.foo.happiness <= 99) {
            t.foo.happiness += 1;
          }
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.fo >= 1) {
      s.chance += t.fo;
    }
    text(' ');
    if (s.adpos === 0) {
      text(' You are able to deliver a sermon about ');
      if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
        text('The Two Moons');
      }
      text(' ');
      if (s.mcrel.faith === 4) {
        text('the glorious Aesir Gods');
      }
      text(' ');
      if (s.mcrel.faith === 5) {
        text('the teachings of Jesus Christ');
      }
      text(' ');
      if (s.mcrel.faith === 8) {
        text(' the tenets of the Muslim faith');
      }
      html(
        '  at this location – hoping your words will guide a new flock of lost souls back toward the light.  <br>' +
          '<br><strong>Base Success chance:</strong> ',
      );
      hovertip('(Performance + INT)/2', () => {
        el('div', { class: 'green' }, () => {
          show(t.base, '_base');
          text('.');
        });
      });
      html('<br><strong>INTELLIGENCE Modifier:</strong>');
      el('div', { class: 'green' }, () => {
        text('+');
        show(t.int, '_int');
        text('.');
      });
      html('<br><strong>Devotion Modifier:</strong> ');
      if (t.dev >= 1) {
        el('div', { class: 'green' }, () => {
          text('+');
          show(t.dev, '_dev');
          text('.');
        });
      } else if (t.dev <= -1) {
        el('div', { class: 'red' }, () => {
          show(t.dev, '_dev');
          text('.');
        });
      } else {
        text('+0.');
      }
      html('<br><strong>Influence Modifier:</strong> ');
      hovertip(
        () => {
          html(
            '<strong>Influence 15,000+:</strong> +15.<br><strong>Influence 25,000+:</strong> +5. <br><strong>' +
              'Influence 50,000+:</strong> +5. <br><strong>Influence 100,000+:</strong> +5.',
          );
        },
        () => {
          el('div', { class: 'green' }, () => {
            text('+');
            show(t.inf, '_inf');
            text('.');
          });
        },
      );
      html('<br><strong>Region modifier:</strong> ');
      if (t.reg >= 0) {
        el('div', { class: 'green' }, () => {
          text('+');
          show(t.reg, '_reg');
          text('.');
        });
      } else if (t.reg <= -1) {
        el('div', { class: 'red' }, () => {
          show(t.reg, '_reg');
          text('.');
        });
      } else {
        text('+');
        show(t.reg, '_reg');
        text('.');
      }
      html('<br>');
      if (s.mctraitpreach >= 100) {
        html('<strong>Preacher Trait:</strong><div class="green">+15.</div><br>');
      }
      html(' <strong>Followers:</strong>  ');
      hovertip(
        () => {
          text(' ');
          for (t.foo2 of values(s.npc)) {
            text(' ');
            if (
              t.foo2.traitrel === s.mcrel.faith &&
              t.foo2.devotion >= 90 &&
              t.foo2.dayblock === 999 &&
              t.foo2.charisma >= 50
            ) {
              text(' - ');
              show(t.foo2.girlname, '_foo2.girlname');
              html(' (+10).<br>');
            }
            text(' ');
          }
          text(' ');
        },
        () => {
          el('div', { class: 'green' }, () => {
            text('+');
            show(t.fo, '_fo');
            text('.');
          });
        },
      );
      html('<br><strong>Religion Modifier:</strong>');
      el('div', { class: 'red' }, () => {
        show(t.rel, '_rel');
        text('.');
      });
      html('<br><br>');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      s.stampoints -= 5;
      text(' ');
      if (s.wopos === 20) {
        text(
          '  You spend some time spreading the sacred words of your faith across the open grounds of Hamilton Square, moving between the bustling main plaza and the crowded streets around Amber Mall. ',
        );
      }
      text(' ');
      if (s.wopos === 50) {
        text(
          '  You spend some time spreading the sacred words of your faith along the piers of The Docks, moving between the busy harborfront and the narrow lanes where fishermen and dockhands gather after their toil. The stench of fish and the acrid fumes from nearby loading facilities hang heavy in the air, clinging to everything like a greasy film. ',
        );
      }
      text(' ');
      if (s.wopos === 25) {
        text(
          "  You begin to preach the sacred words of your faith amid the rust-stained alleys of South Redhaven, where the air smells of Irendorian salt, oil and burning firewood from the fishermens' smoke houses. The workers pause from their toil, some listening, others too burdened by fatigue to care. ",
        );
      }
      text(' ');
      if (s.wopos === 70) {
        text(
          "   You begin to preach the sacred words of your faith on the cracked streets of Stokke Hills, where grayish masses of downtrodden workers stop for a moment to see what you might offer – be it either salvation or good entertainment that'll chase away their everyday desperation for a couple of hours. ",
        );
      }
      html('<br><br> You round it up by saying: <br><br>');
      t.ran = random(1, 20);
      el('em', {}, () => {
        text(' ');
        if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
          text(' ');
          if (t.ran === 1) {
            text(
              ' Brothers and sisters, lift your eyes to the twin lights of Govinda and Dravin, for they watch over Raana as eternal guardians, guiding us through shadow and storm alike. ',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              ' The Moons are our mirrors in the sky, showing us that even in darkness, light can be divided yet still whole, distant yet still united. ',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              ' When Govinda rises pale and Dravin burns red, remember - faith too has two faces: peace and struggle, and both are needed to shape the soul. ',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              ' The Two Moons do not compete, they coexist. Let that be our lesson, that harmony is not silence, but the sacred balance that holds Raana together. ',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              ' Each night the Moons pull the tides and whisper to the waves; so too do they pull at our hearts, stirring the currents of our spirit. ',
            );
          }
          text(' ');
          if (t.ran === 6) {
            text(
              ' Govinda shines upon our mercy, and Dravin upon our wrath. To walk their path is to master both. That is the sacred union – everything must be at balance. ',
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(' The Moons see every act done beneath their glow; let your deeds be worthy of their light. ');
          }
          text(' ');
          if (t.ran === 8) {
            text(
              ' When despair grips you, look to the heavens. Even when one Moon fades, the other remains - proof that faith is never wholly lost. ',
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              ' The Moons rise not for kings nor beggars, but for all. Under their gaze, every soul is equal and every prayer is heard.  ',
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              " Govinda guards the dreamer; Dravin guards the doer. Between sleep and action, between peace and flame, we find our purpose. We are the Moons' servants, in life and in death. ",
            );
          }
          text(' ');
          if (t.ran === 11) {
            text(
              ' Do not curse the night, for it is the realm of the Moons. In their glow lies clarity that the sun, Celassi, cannot grant. ',
            );
          }
          text(' ');
          if (t.ran === 12) {
            text(
              ' The faithful of the Two Moons must never turn from the unknown. For in the unseen lies the truth, hidden as one Moon behind the other. ',
            );
          }
          text(' ');
          if (t.ran === 13) {
            text(
              ' Each eclipse is a sacred moment when the Moons embrace - reminding us that endings are but transformations of light. When Orpheus, the watcher, crests Govinda, we should all rejoice at how the guardian opens his eyes and lets his judgement fall upon us. ',
            );
          }
          text(' ');
          if (t.ran === 14) {
            text(
              ' Govinda whispers patience, while Dravin demands action. Only when we heed both voices do we walk the true lunar path. ',
            );
          }
          text(' ');
          if (t.ran === 15) {
            text(
              ' The Two Moons see not our wealth nor our power, only the sincerity of our hearts reflected in their glow. ',
            );
          }
          text(' ');
          if (t.ran === 16) {
            text(
              ' When storms rage and the sky hides their light, remember - they are still there. Behind the clouds. Behind the desperation. Faith is not seeing, but knowing. Remember that, my children! ',
            );
          }
          text(' ');
          if (t.ran === 17) {
            text(
              ' Dravin burns to test our resolve, Govinda cools to soothe our wounds. In their rhythm lies the eternal cycle of trial and renewal. Oh, it is a sacred loop, that has been for eons and will remain for eons. ',
            );
          }
          text(' ');
          if (t.ran === 18) {
            text(
              ' The Moons illuminate your souls. What they reveal is ours to confront, ours to change, ours to redeem. Remember that, my dear children. ',
            );
          }
          text(' ');
          if (t.ran === 19) {
            text(
              ' Each prayer rises on moonlight, each sin cast in shadow. But even shadows belong to the light that made them. Oh Govinda! Oh Dravin! I cast myself at your mercry! ',
            );
          }
          text(' ');
          if (t.ran === 20) {
            text(
              ' Remember this, children of Raana: as long as Govinda and Dravin share the sky, we are never alone in the darkness. ',
            );
          }
          text('  ');
        } else if (s.mcrel.faith === 4) {
          text(' ');
          if (t.ran === 1) {
            text(
              ' Raise your voices to the Aesir, for their blood runs in the thunder and their breath stirs the winds that drive our fate. ',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              ' The Allfather sees all paths, yet leaves us free to walk them. Strength is not in obedience, but in the courage to choose rightly. ',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              ' Do not fear the storm - it is the mighty Aesir speaking, reminding us that chaos is the forge of creation. ',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              ' To honor the Aesir is to face the world unflinching. They bless no coward, and they hear no prayer whispered in fear. ',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(" Odin's wisdom is bought with sacrifice; remember this when you seek knowledge without cost. ");
          }
          text(' ');
          if (t.ran === 6) {
            text(
              ' The Aesir watch from the halls of Asgard, but their strength lives in mortal hearts. Each deed of valor is a prayer they understand. ',
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(
              " When fire consumes, and steel sings, it is Thor's laughter echoing through the world. In battle and in trial, his hammer falls for the worthy. He prepares us for Jörmungandr, who dwelled not only on Earth, but also here, in New-Midgard. ",
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              ' The runes are not mere symbols - they are the language of fate itself. Those who learn them touch the edge of the divine. Remember that, sons and daughters of New-Midgard! Study the runes and you will be granted the wisdom that unlocks true knowledge. ',
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              ' In the mead halls of the afterworld, only the brave find seat. So live as though each dawn were your last chance to earn it. For the Aesir! ',
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              " Freya walks through the soil, Thor travels across the skies and Odin's wisdom is sleeping inside each and everyone of you, my children. Remember to honor the Aesir! ",
            );
          }
          text(' ');
          if (t.ran === 11) {
            text(
              ' The Aesir do not promise peace. No, they promise purpose. But what is our purpose here, on New-Midgard? Many Sky Realms away from the birthplace of the Gods? That is the true mystery; knowing that mystery, is to unlock the divine within you. ',
            );
          }
          text(' ');
          if (t.ran === 12) {
            text(
              ' The flow of the Gods is around you, alive and powerful. Can you not feel them? How can anyone deny them? They are so alive; not statues in a dusty cathedral, not words of wisdom in an old book. No, they are here, watching, interacting…  ',
            );
          }
          text(' ');
          if (t.ran === 13) {
            text(
              ' Raise your cups to the fallen, for death in courage is no end. The Valkyries carry the bold to halls brighter than sunfire. Live with honor, and you shall be rewarded! ',
            );
          }
          text(' ');
          if (t.ran === 14) {
            text(' Odin sacrificed an eye for wisdom; what have you given for the truth you claim to seek? ');
          }
          text(' ');
          if (t.ran === 15) {
            text(
              ' When you feel the weight of the world upon your shoulders, remember Tyr - who bound the wolf so others might be free. ',
            );
          }
          text(' ');
          if (t.ran === 16) {
            text(
              ' Let your word be as unbroken as a forged blade, for the gods despise oath breakers more than they do the faithless. ',
            );
          }
          text(' ');
          if (t.ran === 17) {
            text(
              ' The Aesir do not demand worship -they demand deeds. A man’s prayer is his action, his altar the life he builds. ',
            );
          }
          text(' ');
          if (t.ran === 18) {
            text(
              ' When night falls and stars gleam cold, remember - those are the eyes of the gods, watching to see who still dares to rise. ',
            );
          }
          text(' ');
          if (t.ran === 19) {
            text(
              ' The wolf will howl, the serpent will stir, and Ragnarök will come. Yet even at the end, the brave will not kneel. We, followers of The Aesir, are the brave! Join us and you shall feel true power roaring through your veins! ',
            );
          }
          text(' ');
          if (t.ran === 20) {
            text(
              ' Stand tall beneath the heavens, watch the Moons, for you are kin to gods who walked New-Midgard before time. Their fire burns in your blood - do not let it fade. ',
            );
          }
          text('  ');
        } else if (s.mcrel.faith === 5) {
          text(' ');
          if (t.ran === 1) {
            text(
              ' Lift your hearts to the Lord, for His mercy stretches over all creation, and His love reaches even the smallest and lowliest among us. ',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              ' Do not walk in darkness alone, children, for Christ is the light that guides our steps and strengthens our hearts in times of trial. ',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              ' The cross is not merely wood and nails - it is the promise that our suffering can bear meaning and that salvation is within reach. On this world, and on others. ',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              " Forgive as Christ forgave, for in mercy we find the reflection of God's own heart and the path to true peace. ",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              ' Faith is a lamp in the storm; when the winds of doubt howl, cling to the word of the Lord and be unshaken. Can you not feel his presence? It is everywhere. Just a thought away. ',
            );
          }
          text(' ');
          if (t.ran === 6) {
            text(
              ' Love your neighbor as yourself, for every act of kindness is a prayer, and every prayer draws you closer to Heaven. ',
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(
              ' Even the smallest offering, given in faith, carries the weight of devotion and is counted among the treasures of God. Remember that, my children. ',
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              ' Christ did not turn from the suffering; neither must we. In serving the meek, we honor His sacrifice. ',
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              " Let your heart be a dwelling for the Spirit, a place where compassion, patience and truth take root and flourish. With the power of the Spirit, we can overcome the trials of this new world and prepare Christ's kingdom here, on Raana. ",
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              ' When despair surrounds you, remember the resurrection; even in the darkest tomb, life returns, and hope prevails. ',
            );
          }
          text(' ');
          if (t.ran === 11) {
            text(
              ' Pray without ceasing, for the voice of God is always near, waiting to guide those who seek his council with sincerity. ',
            );
          }
          text(' ');
          if (t.ran === 12) {
            text(
              ' Turn away from greed and anger. Walk in humility, for the meek inherit the earth and the faithful inherit His kingdom. ',
            );
          }
          text(' ');
          if (t.ran === 13) {
            text(
              " Christ's love is not earned by might or wealth, but given freely to all who open their hearts to Him. He won't reward Timberlords, Church-builders or those who bathe in gold. No, he will reward the faithful, even if you don't even own the clothes that cover your body. ",
            );
          }
          text(' ');
          if (t.ran === 14) {
            text(
              ' In the face of injustice, act with courage and righteousness, for God calls us to be instruments of His peace. ',
            );
          }
          text(' ');
          if (t.ran === 15) {
            text(
              ' Even when the world falters, the Lord remains steadfast. Trust in His guidance, and you shall not be lost. ',
            );
          }
          text(' ');
          if (t.ran === 16) {
            text(
              ' Blessed are the merciful, for in mercy they reflect the image of Christ and bring His light to the shadows. Amen! ',
            );
          }
          text(' ');
          if (t.ran === 17) {
            text(
              ' Do not let your heart harden; each person you meet carries the potential for love, forgiveness and redemption. Amen! ',
            );
          }
          text(' ');
          if (t.ran === 18) {
            text(
              ' The Lord sees every prayer, hears every cry, and knows every secret of our hearts. Let nothing be hidden from Him. ',
            );
          }
          text(' ');
          if (t.ran === 19) {
            text(
              " Walk in faith even when the path is unclear, for the Lord's hand guides those who follow His word with devotion. ",
            );
          }
          text(' ');
          if (t.ran === 20) {
            text(
              " Spread the gospel not only in word but in action, and let your life be a testament to the enduring power of God's love. For His love is everywhere, on many worlds, in many universes. Amen! ",
            );
          }
          text('  ');
        } else if (s.mcrel.faith === 8) {
          text(' ');
          if (t.ran === 1) {
            text(
              ' Turn your hearts to Allah, for His mercy encompasses all things, and His guidance lights the path of the faithful. Allahu akbar! ',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              ' Remember that prayer is a bridge between your soul and Allah; bow in humility, and your spirit will find peace.  ',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              ' Charity purifies the heart, and every act of kindness is counted in the sight of Allah, who sees what is hidden. Allahu akbar! ',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              ' The Quran is a lamp in darkness; read it with sincerity, and let its wisdom illuminate your way. Allahu akbar! ',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              ' Fasting trains the body and strengthens the soul, teaching patience, gratitude, and devotion to Allah alone.  ',
            );
          }
          text(' ');
          if (t.ran === 6) {
            text(
              ' Allah does not burden a soul beyond its capacity; trust in Him, for He knows what we can bear and what we need.  ',
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(
              ' Speak truthfully and act justly, for the faithful are measured not by wealth or power, but by righteousness. Allahu akbar! ',
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              ' In times of trial, remember that every hardship carries wisdom, and every prayer calls upon the mercy of Allah.  ',
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              ' Seek knowledge, for it is a form of worship; the more you understand the world, the closer you come to Allah’s design.  ',
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              ' Patience in adversity is beloved to Allah, and those who endure with faith are rewarded beyond measure.  ',
            );
          }
          text(' ');
          if (t.ran === 11) {
            text(' Forgive others, as Allah forgives, and let your heart remain free of malice and resentment.  ');
          }
          text(' ');
          if (t.ran === 12) {
            text(
              " Every sunrise and sunset are a sign of Allah's majesty; reflect upon His creation and strengthen your devotion. Allahu akbar! ",
            );
          }
          text(' ');
          if (t.ran === 13) {
            text(
              ' The faithful community is a shield; support one another, for unity is cherished in the eyes of Allah.  ',
            );
          }
          text(' ');
          if (t.ran === 14) {
            text(
              " Do not despair, for Allah's mercy is vast, and no soul is beyond His compassion if it turns sincerely in repentance.  ",
            );
          }
          text(' ');
          if (t.ran === 15) {
            text(
              ' Sincerity in worship is more valuable than outward display; the heart of the faithful is where Allah dwells.  ',
            );
          }
          text(' ');
          if (t.ran === 16) {
            text(" Honor your parents and elders, for respect and gratitude bring you closer to Allah's pleasure.  ");
          }
          text(' ');
          if (t.ran === 17) {
            text(
              ' Let your actions reflect your faith; justice, honesty, and charity are the marks of a true believer.  ',
            );
          }
          text(' ');
          if (t.ran === 18) {
            text(
              ' Remember death is a certainty; live in obedience to Allah so that your soul may find eternal peace.  ',
            );
          }
          text(' ');
          if (t.ran === 19) {
            text(
              ' Repentance is always open; no matter how far one strays, turning back to Allah restores the heart.  ',
            );
          }
          text(' ');
          if (t.ran === 20) {
            text(
              ' Spread kindness and wisdom, for every good deed is seen and rewarded by Allah, even if unnoticed by others.  ',
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        if (s.relsuc === undefined) {
          s.relsuc = 0;
        }
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " Your words strike a chord in many of the onlookers, who'll walk home with new reflections on their faith. <br>" +
            '<br>',
        );
        if (s.chance >= 60) {
          text(' ');
          s.relsuc += 1;
          text(' ');
          t.eff = 0.005;
          text(" Your religion's ");
          el('strong', {}, () => {
            text('Influence (+');
            show(t.eff, '_eff');
            text(')');
          });
          text(' has increased! ');
          t.fac.influence = Math.round((t.fac.influence + t.eff) * 1000) / 1000;
          text(' ');
        } else {
          text(' ');
          if (t.ran >= 15) {
            s.relsuc += 1;
          }
          text(' ');
          t.eff = 0.001;
          text(" Your religion's ");
          el('strong', {}, () => {
            text('Influence (+');
            show(t.eff, '_eff');
            text(')');
          });
          text(' has increased! ');
          t.fac.influence = Math.round((t.fac.influence + t.eff) * 1000) / 1000;
          text(' ');
        }
        text(' ');
        if (s.relsuc === 15 && t.fac.standing <= 7) {
          t.fac.standing += 1;
          s.relsuc = 16;
          html('<br><br> Your <strong>Standing (+1)</strong> has increased! ');
        }
        text(' ');
        if (s.relsuc >= 30 && t.fac.power <= 500) {
          t.fac.power += 10;
          delete s.relsuc;
          html("<br><br> Your faith's <strong>Power Value (+10)</strong> has increased! ");
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br> Unfortunately, your preachings are only met with ignorance and contempt. ');
        t.ran2 = random(1, 20);
        html('<br><br><strong>Onlooker:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(" Not another word, preacher, we've heard enough of your nonsense. ");
          }
          text(' ');
          if (t.ran === 2) {
            text(" (Laughs) Keep your gods to yourself, I've got nets to mend and bills to pay. ");
          }
          text(' ');
          if (t.ran === 3) {
            text(' Hah, do you really think we care about your holy stories here? ');
          }
          text(' ');
          if (t.ran === 4) {
            text(" You call that wisdom? You're just wasting your breath. ");
          }
          text(' ');
          if (t.ran === 5) {
            text(' I’ve no time for prayers or sermons, so move along. Yer blocking my way. ');
          }
          text(' ');
          if (t.ran === 6) {
            text(" Faith won’t fill my belly, preacher, only work does. That's a godhonest fact! ");
          }
          text(' ');
          if (t.ran === 7) {
            text(" Keep talkin', stranger. No one's be listenin' here. ");
          }
          text(' ');
          if (t.ran === 8) {
            text(" HA! I've lived seventy years and I've seen enough gods come and go. ");
          }
          text(' ');
          if (t.ran === 9) {
            text(' Don’t bother me with your nonsense - I have fish to gut. ');
          }
          text(' ');
          if (t.ran === 10) {
            text(" Buu! Your words mean nothing to people who struggle to survive each day. You're a false prophet! ");
          }
          text(' ');
          if (t.ran === 11) {
            text(" We've heard sermons before, and we're still hungry and tired. Buuu!! ");
          }
          text(' ');
          if (t.ran === 12) {
            text(' Save your speeches for someone who cares, I have work to do. ');
            if (s.mcrel.faith >= 4) {
              text("If you don't stop, I'll call Skyguard.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 13) {
            text(' Ha! ');
            if (s.mcrel.faith <= 3) {
              text('Moons');
            } else {
              text('Sermons');
            }
            text(" and gods won't fix the storms that ruin my nets. ");
          }
          text(' ');
          if (t.ran === 14) {
            text(' Keep your prayers! They won’t pay my rent. ');
          }
          text(' ');
          if (t.ran === 15) {
            text(' I don’t need your faith; I need food for my children! ');
          }
          text(' ');
          if (t.ran === 16) {
            text(" Stop shouting, preacher, your words are empty and annoying. I'm tryin' to run a business here. ");
          }
          text(' ');
          if (t.ran === 17) {
            text(' Your ');
            if (s.mcrel.faith <= 3) {
              text('moons');
            } else {
              text('spirits');
            }
            text(" and gods can't calm the monsoon or take away the raiders. Get lost, asshole! ");
          }
          text(' ');
          if (t.ran === 18) {
            text(' Do you think anyone here is listening? HA. We have real problems. ');
          }
          text(' ');
          if (t.ran === 19) {
            text(
              " Faith? I've had enough promises from gods and men alike. People, don't give this looney any attention! ",
            );
          }
          text(' ');
          if (t.ran === 20) {
            text(
              " Keep your sermon to yourself, I don't need your preaching today. Now move, you're disturbing my business. ",
            );
          }
          text(' ');
        });
        text(' ');
        if (t.ran <= 10 && s.chance <= -20 && s.credit >= 1000) {
          html('<br><br> Your <strong>Influence (-20)</strong> has decreased! ');
          s.credit -= 20;
          text(' ');
        }
        text(' ');
        if (t.ran >= 18) {
          html('<br><br>Your <strong>Devotion (-1)</strong> has decreased! ');
          s.mcrel.devotion -= 1;
        }
        text(' ');
      }
      text('  ');
      if (s.performance <= 99 && t.ran <= 2) {
        html('<br><br> Your <strong>Performance skill (+1)</strong> has increased! ');
        s.performance += 1;
        text(' ');
      }
      text(' ');
      if (s.mastercharm <= 89 && t.ran >= 18) {
        html('<br><br> Your <strong>CHARISMA (+1)</strong> has increased! ');
        s.mastercharm += 1;
        text(' ');
      }
      text(' ');
      if (s.daycount >= 210 || s.stampoints <= 9) {
        t.preachblock = true;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 59) {
    text(' ');
    if (s.adpos === 0) {
      text(
        " Ken Brayden's strip club is a tidy, well-furnished place, open only to select customers. Still, after you tell the guards you have an important matter to discuss with the owner, they let you ",
      );
      if (s.followers >= 1) {
        text('and your crew');
      }
      text(' inside. ');
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>(Whispers) They're dumber than Berylls. Heh - didn't take my sidearm. </em> ");
      }
      html(
        '<br><br>' +
          " The guards lead you down a mostly empty hall - only two girls are working at the moment, drifting their slender bodies around brass poles and throwing occasional glances at the few people who're watching. <br>" +
          '<br>' +
          " There's a party of two at the far end of the hall. One of them, a typical emkid dressed in the latest fashion, wearing shades, is obviously Ken Brayden. <br>" +
          "<br><strong>Guard:</strong> <em>Don't try anything funny. Okay? Mr. Brayden. Got one for ya.</em>" +
          '<br><br><em><strong>NOTE!</strong>' +
          " While The Skyguard seldom cares if someone attacks a crime lord's establishment, the mess you'll leave after a fight might negatively affect your <strong>" +
          'Influence</strong>' +
          '. Brayden is also a vassal of House Carozza. Killing him might decrease your standing with the Carozza Faction.</em>' +
          '  ',
      );
      if (s.quest_catho4 === 3) {
        text(' ');
        s.adpos = 1;
        text(' ');
        t.blockad = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 && t.blockad !== true) {
      html(' <strong>Ken:</strong> ');
      el('em', {}, () => {
        text('Yeah? ');
        if (s.mcpower >= 300) {
          text('Oh, ');
          show(s.mctitle, '$mctitle');
          text(". Fuck. What are you do…? I've paid my freebooter's holding. Ask Chief Gnarley. Okay.");
        } else {
          text('What the fuck do you want? ');
          if (s.mctraitpin >= 100) {
            text('… Do I know you?');
          }
        }
      });
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        if (s.mcpower >= 300) {
          text("No, I'm not here to collect money. I'm here on a different errand.");
        } else {
          text('Oh, just a simple request. Or demand. Depends on how ugly you want to make this, Kenny. ');
        }
        text(
          ' You have a ring in your possession. A Catholic relic, taken from the finger of a child you murdered. I want it back. ',
        );
      });
      html(
        '<br><br> Mr. Brayden lets out a short, mocking laugh, his voice dripping with false innocence: <br>' +
          "<br><strong>Ken:</strong> <em>Oh-ho. I have no idea what you're talkin' about. </em> ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          '(Calm voice) Let me put it this way. Give me the ring now, and all this ends quietly. <br>' +
          " Refuse, and I'll make you regret it - not with empty words, but by taking apart everything that keeps you safe: your influence, your reputation and this pussy-drenched peace you surround yourself with. Trust me, you'll wish you'd handed it over. </em>" +
          '<br><br>',
      );
      if (s.mcpower >= 300) {
        el('center', {}, () => {
          el('div', { class: 'green tex18px' }, () => {
            text('Sufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/300)!');
          });
        });
        html(
          '<br>' +
            ' Your voice reverberates with authority - as though the weight of your name and household stand behind you like shining gods looking down on Mr. Brayden. <br>' +
            '<br><strong>Ken:</strong> <em>' +
            "(Long pause) Eh. Fine. You can have it. It's too cumbersome anyway. I was actually thinkin' about giving it away before you came. (Cocky smile) Guess you got lucky.</em>" +
            "<br><br><strong>Jasper's Ring added to Inventory!</strong><br><br>",
        );
        include('Journal');
        text(' ');
        s.quest_catho4 = 4;
        text(' ');
      } else {
        el('center', {}, () => {
          el('div', { class: 'red tex18px' }, () => {
            text('Insufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/300)!');
          });
        });
        html(
          '<br><strong>Ken:</strong> <em>' +
            'Is that a threat? You and your lot get one chance to leave with your heads intact. Nobody insults Mr. Brayden and lives. Lucky for you we’re in civilized territory - otherwise my men would use you for target practice. <br>' +
            '<br> Get out! </em> ',
        );
        s.action11 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.mctraitpin >= 100) {
        html(' <strong>KINGPIN TRAIT EFFECT!</strong><br><br><strong>You:</strong> ');
        el('em', {}, () => {
          if (s.action11 === true) {
            text("Alright, alright. Sorry about that. Let's start over.");
          }
          text(
            " You probably know me, right? The Bamburg Heist? My dealings with the Nifty Dollar Crew? We're in the same boat here, Brayden. Let me buy the ring. One kingpin to another. I'll make it worth your while. I'll owe you one. Okay?",
          );
        });
        html('<br><br><strong>Ken:</strong> ');
        el('em', {}, () => {
          html(
            "Dude! I recognize you now. Fuck. I'm so stupid. It's these shades. (Laughs) Lookin' fancy has its drawbacks. Alright. I think the ring just fell into my possession by some magic (smiles). It's a damn fine piece though.  <br>" +
              '<br>' +
              " Give me what it's worth and I won't bother if you slip it back to those cross fuckers you're tryin' to hustle. Yeah, I know you're up to no good, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text(". But I won't stick my finger in your business anymore. I promise.");
        });
        t.cost = 3000;
        html('<br><br><strong>Ken Brayden is willing to sell the ring for $3,000.</strong> ');
      } else {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          if (s.action11 === true) {
            text("Okay. I get it. Let's start over. Allow me to propose a generous business offer.");
          } else {
            text("Let's resolve this like businessmen then, okay?");
          }
          text(' I know you have the ring. Name your price.');
        });
        html(
          '<br><br><strong>Ken:</strong> <em>' +
            "Oh, that's more like it. Business is the language of the pros, right? Right?</em><br><br><strong>" +
            'You:</strong> <em>Right…</em><br><br><strong>Ken:</strong> <em>' +
            'Oops… The ring just appeared out of nowhere, like some kind of spooky magic. How fortunate, for the both of us.</em>' +
            "<br><br> One of Ken's bodyguards chuckles loudly in response to his boss' joke. <br><br><strong>" +
            'Ken:</strong> <em>' +
            "The cross-fuckers really want this piece back, right? Tell you what. I'm generous today. Give me $50,000 and it's theirs. They can pry it over their small cocks and wear it for mass. Win-win.</em>" +
            '<br><br><strong>Ken Brayden is willing to sell the ring for $50,000.</strong> ',
        );
        t.cost = 50000;
        text(' ');
      }
      text(' ');
      if (s.cash < t.cost) {
        html(
          '<br><br><strong>You:</strong> <em>' +
            "I don't have that kind of money right now. I'll be back as soon as possible.</em><br><br><strong>" +
            'Ken:</strong> <em>' +
            "Put too much coin into your precious church? (Laughs) Not surprised. What a fuckin' waste.</em> ",
        );
      }
      html("<br><br><strong>NEW QUEST OPTION ADDED!<br>(Ken's Place &gt; Buy Ring)</strong><br><br>");
      include('Journal');
      text(' ');
      s.quest_catho4 = 3;
      text(' ');
    }
    text('  ');
    if (s.adpos === 5) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("Here's the money. ");
        if (s.mctraitgod >= 100) {
          text('Blasphemy…');
        } else {
          text("You're a tough nut, Kenny.");
        }
      });
      html(
        '<br><br><strong>Ken:</strong> <em>' +
          'Pleasure doing business with you, Sir. (Evil smile) Have a nice day. Tell Jesus I said hi.</em><br>' +
          "<br><strong>Guard:</strong> <em>(Chuckles) Hope he'll enjoy his new cock-ring.</em><br><br>",
      );
      include('Journal');
      text(' ');
      s.quest_catho4 = 4;
      text(' ');
      s.removebutt = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 60) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(
        ' You spend almost 15 minutes navigating the abandoned factories of Greater Stokke Hills, once a thriving city-within-a-city, brimming with manufacturing plants and mechanized production facilities, now hopelessly destroyed by age, neglect and greedy scavengers. ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        t.ran = random(1, 4);
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Watch that pipe! Looks dangerously sharp.');
          }
          text(' ');
          if (t.ran === 2) {
            text("What a sad sight. This city was really 'great' once.");
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "I think they built those old automobiles here. Yeah - see the chassis still lyin’ around? Look like the skeletons of dead charucks, don't they?",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text("Watch your step. This hole here must've been an old elevator. A 50-foot drop. ");
            if (s.armorwear === 'hulc') {
              text('Not even that HULC armor of yours would save you, Commander.');
            }
          }
          text(' ');
        });
        text(' ');
      }
      html(
        '<br><br>' +
          " After making your way through a desolated loading facility, you follow Father Devereaux's map carefully and descend down a dwindling staircase that leads to a sturdier section of the complex.  ",
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>We've got to be underground by now. Damn - it feels like we've been walking forever.</em> ");
      }
      text(' ');
      if (s.state === 0) {
        s.gpow += 565;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(
        ' You spend another 15 minutes navigating a maze of underground tunnels before finally reaching the chamber which supposedly contains the fabled GMO seeds. The entrance is blocked by a sturdy door, just as Father Deveraux said. ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        t.ran = random(1, 4);
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Finally. That was quite a trek.');
          }
          text(' ');
          if (t.ran === 2) {
            text("Is this it? We've passed over a dozen doors already.");
          }
          text(' ');
          if (t.ran === 3) {
            text('(Looks at map) Yeah. Must be right.');
          }
          text(' ');
          if (t.ran === 4) {
            text("It's so silent down here.");
          }
          text(' ');
        });
        text(' ');
      }
      html(
        '<br><br>' +
          " It's a high-tech Durasteel door of a lesser type that usually requires a passkey to enter. Unfortunately, someone has meticulously removed the keypad, making all non-forced entry impossible. <br>" +
          '<br> You have to blast <strong>(500+ units of Gunpowder)</strong> this door to gain access. ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        t.ran = random(1, 4);
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Well, I guess there's only one way through, Commander.");
          }
          text(' ');
          if (t.ran === 2) {
            text('We have enough charges to blow this beauty?');
          }
          text(' ');
          if (t.ran === 3) {
            text('Damn. Wonder why they did that.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Looks like it was removed by a professional. I wonder why.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.gpow <= 499) {
        html("<br><br><em><strong>You currently don't have enough gunpowder to set a charge!</strong></em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' You wedge the compact gunpowder carefully in a gap between the door and its frame and make your way back to an adjacent hallway before setting off the charge. <br>' +
          '<br>' +
          ' The blast is terribly loud and create shockwaves that cause a small rain of stones and other debris from the ceiling above you. ',
      );
      s.explo3 = true;
      text(' ');
      if (t.genmerc !== undefined && t.genmerc !== 'Bud') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>(Laughs) Half of Stokke Hills must've heard that.</em> ");
      }
      text(' ');
      if (t.budhere === true) {
        html("<br><br><strong>Bud:</strong> <em>Damn, yo! We're fucking awesome!</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        html(
          ' <strong> C-Boards (x44) added to Inventory!<br> WEGA cannisters (x3) added to Inventory!<br>' +
            ' Rare artifacts (x2) added to Inventory! </strong> ',
        );
        s.ownartifact3 += 2;
        text(' ');
        s.cboards += 44;
        text(' ');
        s.awega += 3;
        text(' ');
        s.take = 1;
        text(' ');
        delete s.catho5loot1;
        text(' ');
        s.adpos2 = 4;
        text(' ');
      } else if (s.adpos2 === 3) {
        html(
          ' The high-tech vacuum container opens with a loud hiss. <br><br><strong>' +
            'GMO Seeds (x65,780) added to Inventory!</strong><br><br>' +
            " The scratching noise seems to be coming from another durasteel door further down one of the corridors. You're no longer sure it's purely mechanical. ",
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>I don't like that sound.</em> ");
        }
        s.quest_catho5 = 2;
        html('<br><br>');
        include('Journal');
        text(' ');
        s.adpos2 = 4;
        text(' ');
      } else {
        text(' ');
        s.metalstair = true;
        text(
          " You step into a facility that clearly hasn't been touched by scavengers. Crude nanite lamps cast a dim glow over a vast chamber filled with vats, growing beds and other relics from before the Severance. The air is still thick with lingering smoke from the blast. ",
        );
        if (s.quest_catho5 === 1) {
          html(
            '<br><br>' +
              ' You spot five glass tubes - vacuum-sealed and filled with what looks like wheat seeds - resting in a high-tech containment case. Those must be the seeds mentioned by Father Devereaux.',
          );
        }
        text(' ');
        if (s.catho5loot1 === 1) {
          html(
            '<br><br>' +
              ' There are several items of interest here - things that could prove useful or fetch a decent price at Redhaven Market. ',
          );
        }
        text(' ');
        if (s.catho5loot2 === 1) {
          html("<br><br> There's ");
          if (s.catho5loot1 === 1 || s.quest_catho5 === 1) {
            text('also');
          }
          text(
            " a strange scratching sound coming from somewhere further inside the facility. Maybe it's a broken, mechanical device causing the sound.   ",
          );
        }
        text('   ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        " You walk past a large growing bed, big as a tennis court, filled with sand-like dirt, and stop at a barred metal door. There's obviously someone or something behind it – you've found the source of the strange, scraping sound. <br>" +
          '<br>' +
          " Suddenly, you're able to hear a faint male voice from the other side of the door; it's very course, like as if he hasn't had water for days: <br>" +
          '<br><em>Reeelease… us…</em> ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          if (t.genmerc !== 'Ayden') {
            text('(Nervous eyes)');
          }
          text(' Are you sure you want to open that door, Commander?');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(
        ' The door immediately slides sideways as you remove the metal beams, revealing a heap of rotten flesh that throws itself over you and your followers! ',
      );
      s.crash = true;
      text(' ');
      s.monsters = true;
      text(' ');
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>Fuck! What the hell's that?!</em> ");
      }
      text(' ');
      delete s.catho5loot2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        " You've defeated the abominations and take a moment to survey the area - and the cramped alcove from which they emerged. <br>" +
          '<br>' +
          ' The stench of rotting flesh hangs heavy in the air, blanketing the room in a rancid fog. Debris, dried filth and scattered remnants of belongings - perhaps once owned by the creatures when they were still… human - cover the floor inside the small room. <br>' +
          '<br>' +
          ' Among the debris, you spot a few books and some interesting notes tucked inside a worn leather satchel, its edges marked by what appear to be human bite marks. ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(
          ' <em>' +
            "I didn't know these creatures were able to speak. You heard it too? They… said something before we opened the door.</em>" +
            '<br><br><strong>You:</strong> <em>' +
            "Yeah. I don't know what's going on here. Let's get out as soon as possible. We have what we came for.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      s.take = 1;
      html(
        '<div class="padd20right padd20left written"> Hello friend!<br>' +
          " My dealer has some really nice, juicy stuff for us to try. I think it's right up your alley. I don't know why he's so generous. Guess The Moons continue to bless us. HA! <br>" +
          '<br>' +
          " I will gather the old crew at Moe's Tavern. Meet us there. I know you're a big guy and need a charuck dose to get a swell effect but he says this stuff is enough to catapult us into denaar heaven in seconds. You have to try it! <br>" +
          '<br> Moons bless,<br> Angar White </div><br><div class="blink_me"> <strong>' +
          'New Census entry added (Town Hall)!</strong> </div>',
      );
      s.catho5letter = 1;
      s.missiontake = true;
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 61) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After asking a poorly equipped militiaman for Bishop Lavigne, you're quickly escorted into the local church - a relatively new structure built from pristine haalwood and adorned with an array of Christian symbols. <br>" +
          '<br>' +
          " There, you find a man in his late 40s who's just finished praying at a modest stone altar together with two other men dressed in monk robes. <br>" +
          '<br><strong>Bishop Lavigne:</strong> ',
      );
      el('em', {}, () => {
        text('Ah. You must be ');
        show(s.mctitle, '$mctitle');
        text(
          '. I\'ve been expecting you. Father Devereaux sent a message about a batch of "godsent" seeds the archivists have been searching for.',
        );
      });
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text('Yes. I have them here, bishop. ');
        if (s.followers >= 1) {
          text("I'll have one of my followers drop them off outside.");
        } else {
          text('Let me know where you want me to put them.');
        }
        text(' ');
      });
      html(
        '<br><br><strong>Bishop Lavigne:</strong> <em>' +
          " Thank you. We'll begin testing them after the next harvest. I'm not sure they'll bring the \"massive output increase\" Father Devereaux spoke of, but they'll be thoroughly tried in the northern fields soon enough.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          " Let's hope they live up to the promise. It wasn't easy getting hold of them.</em><br><br><strong>" +
          'Bishop Lavigne:</strong> ',
      );
      el('em', {}, () => {
        text(" I didn't mean to belittle your efforts, ");
        show(s.mctitle, '$mctitle');
        html(
          ". I'm simply cautious of miracles that sound too fantastic. At best, a failure would only bring disappointment - but at worst… it could taint our soil forever. <br>" +
            '<br> (Smiles) But thank you, again, for your effort.  ',
        );
      });
      html('<br><br><strong>GMO seeds removed from Inventory!</strong><br><br>');
      include('MissionComp');
      s.quest_catho5 = 6;
      html('<br><br><strong>Standing (Catholics):</strong>');
      el('div', { class: 'green' }, () => {
        if (s.mcrel.faith === 5) {
          text('+5. ');
          s.faction.christian.standing += 5;
          text(' ');
        } else {
          text('+3. ');
          s.faction.christian.standing += 3;
          text(' ');
        }
      });
      html('<br><strong>Power (Catholics):</strong><div class="green">+30.</div>');
      s.faction.christian.power += 30;
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "Tell me more about this place, bishop. It's a rather small community but I see vast fields. You've done a good job in cultivating these lands.</em>" +
          '<br><br><strong>Bishop Lavigne:</strong> ',
      );
      el('em', {}, () => {
        if (s.mch.yardslot20.type === 17) {
          text('And so have you, ');
          show(s.mctitle, '$mctitle');
          text(
            '. I know you own lands a mile south of Arvannis. That should give you a fine conception of the toil and sweat required to properly farm this part of Ikaanos. The soil is exceptionally fertile, however, giving The Church incomes and food to support its meager flock.',
          );
        } else {
          text(
            "Ah. Thank you. But it didn't come without sacrifice. Taming the regions of Darkmere has required sweat and blood, and we've been at it since The Dark Ages.",
          );
        }
        html(
          '<br><br>' +
            " This outskirts community consists of the Diocese of Arvannis and two smaller villages up north, Duncan's Marrow and Caelond. All in all, 700 Christian souls live here. ",
        );
        if (s.quest_catho4 >= 6) {
          text(
            'It gladdens me Sir Drake is back in our community. We have our own militia at Arvannis but we are in desperate need of more… advanced weaponry and skills from The Mother Church. In that department, things are finally looking better.',
          );
        } else {
          text(
            "'Living here' does require a strong devotion, however. We are constantly getting harassed by zealots and raider gangs. Arvannis have its own militia, but they are poorly equipped against adversaries with a military background. Thirty crossbows and quarterstaffs are no match against five automatic rifles – even a small company of soldiers could do great harm against our community.",
          );
        }
        text(' ');
      });
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        if (s.quest_catho4 >= 6) {
          text('Yes, thankfully.');
        } else {
          text("Let's hope things will improve soon, bishop.");
        }
        text(' Anyway, I have to head back. God be with you.');
      });
      html('<br><br><strong>Bishop Lavigne:</strong> ');
      el('em', {}, () => {
        text('And you, ');
        show(s.mctitle, '$mctitle');
        text('. ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' As you pass through the small community of Arvannis, you come across an interesting scene unfolding outside one of its stables. <br>' +
          '<br>' +
          ' A young woman, barely in her twenties, is passionately preaching about something to a small gathering of amused Christians. <br>' +
          '<br><strong>Girl:</strong> <em>' +
          "(Booming voice) He who lies beneath the crust will bring our ruin. Our faith now faces its greatest trial - God has prepared us for the final battle. I've seen him, the devil, battling the sacred saints at the gate, but even if they wield the strength of God in their swords, not even a saint's blade can cut through the veil of evil.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      s.missiontake = true;
      html(
        " You decide to approach the girl, who's obviously been at it for some time judging from her rosy checks and panting breath. <br>" +
          '<br><strong>Girl:</strong> <em>' +
          "We must unite in battle and aid the gatekeepers who've stood in the devil's path for eons. They're growing weary, waiting for humanity to finally prove itself. Take heed, brothers and sisters - the final day is upon us.</em>" +
          '<br><br><strong>Farmer:</strong> <em>' +
          'Can you believe it? HA. This is quite amusing. I tell ya, best show in Arvannis. (Laughs) Not that our inn offers much entertainment.</em>' +
          "<br><br><strong>You:</strong> <em>Who's this girl? I've never seen her before.</em><br><br><strong>" +
          'Farmer:</strong> <em>' +
          "I think they call her Rhea. Rhea of Caelond. She's off one's rocker. Wasn't quite like this a couple of months ago. Just a normal farm girl, even went dancin' a couple of times. Now, she's… doin' nothing but preaching. Bishop's gotta do something about her before things turn worse.</em>" +
          '<br><br><strong>You:</strong> <em>Ah, I see.</em><br><br>' +
          " Rhea falls silent as you speak with the farmer, her gaze drifting upward toward the sky, eyes locked on something that isn't there. <br>" +
          '<br><strong>Farmer:</strong> <em>' +
          "You won't get much out of her now. She'll be standing there, for hours. Well, well, back to the fields, I guess. Have a nice day, brother.</em>" +
          ' ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 62) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.knock = true;
      html(
        ' After walking past a sun-bleached alley where a group of children kick a worn soccer ball around, you arrive at what you hope is The White Residence and give the door a gentle knock. Within moments, a woman in her forties opens it, studying you silently before speaking: <br>' +
          '<br><strong>Woman:</strong> <em>Yes? How can I help you?</em><br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text("I'm ");
        show(s.mctitle, '$mctitle');
        text(". Is Angar here? I'd like to speak with him.");
      });
      html('<br><br><strong>Woman:</strong> ');
      el('em', {}, () => {
        text("No, my brother's not home. He's… actually been missing for months. ");
        if (s.credit >= 60000) {
          text(
            "Wait a second. Your face is familiar. You're his Lordship from Redhaven. An honor, Sir. Sorry I can't help.",
          );
        } else {
          text("Are you a cop? I can't give you any help I'm afraid. He just went up in smoke.");
        }
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          'Mind if I step inside for a moment? I just have a couple of questions.</em><br><br><strong>' +
          'Woman:</strong> ',
      );
      el('em', {}, () => {
        text('Sure. Sure. I can offer some tea but not much else in terms of luxury, ');
        if (s.credit >= 60000) {
          text('My Lord');
        } else {
          text(" I'm afraid");
        }
        text('.');
      });
      html("<br><br><strong>You:</strong> <em>No worries. This won't take long.</em> ");
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        ' You step inside the small apartment which consists of two crammed rooms, one is a combined kitchen-living-dining room, where middle-aged woman places herself on a creaky wooden chair. <br>' +
          '<br><strong>Woman:</strong> <em>' +
          "So, what do you want to know? As I said, Angar has been missing for several months, I think maybe four months by now. I'm his sister, as I also probably mentioned. We took over our mother's place when she died. Yeah, she actually owned this place, we don't rent it. Our dad worked over 50 hard years at Westside Assembly plant, scraping enough gold to purchase his own house when he retired. Getting by in…</em>" +
          '<br><br>' +
          " The woman is obviously very talkative and could probably go on for hours if you don't take command of the conversation. <br>" +
          '<br><strong>You:</strong> <em>Impressive, Mrs. White. Very impressive. So can…</em><br><br><strong>' +
          'Woman:</strong> <em>' +
          "(Smiles) It's Miss White. I still haven't found the right man in my life. (Giggles) Maybe someday The Moons will drop a shining knight in my lap.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Ah, Miss White. (Smiles) Did you notice anything odd with your brother before he went missing? Did he receive any strange visitors? Did he talk about something he usually didn't talk about?</em>" +
          '<br><br><strong>Woman:</strong> <em>' +
          "(Long pause) I probably shouldn't say this, I don't want to smear his good name but… Angar had a… a problem… a denaar problem. Maybe it finally took him. I don't know. I'm a woman strong enough to stay away of all that. Yes, you can expect nothing else from me but discipline and a stead-fast belief in what The Moons tell us to do.  <br>" +
          '<br>' +
          ' He did say some pretty strange things before he went missing, if I recall correctly. He and his buddies… They called themselves "The Tankards", were always looking for new experiences, be it worldly adventures or a "high", as he called it. I never minded him taking those amphetamine pills he used when he worked at The Assembly Plant but the denaar. A completely different matter. Angar was… is a big fellow so he took quite much of the stuff. <br>' +
          '<br>' +
          " Anyway, I remember this time when we ate supper one night. Scene's still very clear to me, we had beets and venison, a delicious stew I made. I'm a good cook. Really good. He said his buddies had some expori… experimental stuff they wanted him to try, that could make him stronger, more clear in the head, and all that. But I said, \"No, Angie, stay away from that crap!\" And he started shoutin' about how he and his buddies were lucky to have such a good supplier, someone who only wanted to give them the best stuff, in return for tellin' him, tellin' the supplier I mean, the effects and what happened and all that. <br>" +
          '<br>' +
          " It sounded really dangerous. He even said that their supplier gave them space to be in, sometimes underground, sometimes at this old, furnished house. And how the supplier was with them, lookin' at how they reacted.  <br>" +
          '<br>' +
          ' He terrified me with them words. "Drugs are never the way" I said. We never discussed it again. Two weeks later, he went missing. <br>' +
          "<br> So, that's everything I know. You want something to eat? I got a meal on the stove. </em> ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "No, thank you, I'm fine. I'll let you know if I… find Angar. Have a nice day, Miss White.</em><br>" +
          '<br><strong>Woman:</strong> <em>You too, dear. You know where to find me (wink).</em><br><br>' +
          '<strong>TASK RESOLVED: Investigate letter.</strong> ',
      );
      s.catho5letter = 3;
      text('  ');
      s.missiontake = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>Sure. Why not. I have time.</em><br><br><strong>Woman:</strong> <em>' +
          "That's nice to hear dear. Just give me a minute. Food's coming right up.</em><br><br>" +
          ' The woman walks over to an old iron stove and pours a watery stew into two wooden bowls.   <br><br>' +
          '<strong>Woman:</strong> <em>There you go. Now tell me more about you…</em><br><br>' +
          ' You spend close to an hour discussing everything from your personal history to the current state of the republic. The woman is indeed yearning for company and talks constantly, filling in every gap of silence with anecdotes about her hard-working father, her gardening-competent mother and how she and her brother Angar has lived together alone in the small house for over a decade. <br>' +
          '<br>' +
          " You're able to depart with a full stomach and a lot of new information about Westside and its people. <br>" +
          '<br> Your <strong>Academic skill (+1)</strong> has increased! ',
      );
      s.aca += 1;
      text(' ');
      addmins(30);
      s.daycount += 5;
      s.masterhunger += 25;
      html('<br><br><strong>TASK RESOLVED: Investigate letter.</strong> ');
      s.catho5letter = 3;
      text(' ');
      s.missiontake = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 63) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing outside the old Arvannis cave – which lies just a few yards away from the banks of The Red River. <br>" +
          "<br> It's obviously in use, judging from the fire burning at the cave's entrance. <br><br>",
      );
      if (t.genmerc !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          t.ran = random(1, 4);
          text(' ');
          if (t.ran === 1) {
            if (s.quest_4y1 === undefined) {
              text("(Laughs) Doesn't look very Christian, Commander. Unless it's a hermit's place.");
            } else {
              text("Let's hope our big friend isn't home.");
            }
          }
          text(' ');
          if (t.ran === 2) {
            text('(Whispers) Hey. You heard that growl from inside the cave? Sounded like some kind of animal.');
          }
          text(' ');
          if (t.ran === 3) {
            text('I wonder how far in it goes.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Interesting. You want me to go first?');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.quest_4y1 === undefined) {
        html(
          ' As you make your way into the cave, a tall, herculean man suddenly jumps out from a natural alcove and places himself in your path. <br>' +
            "<br><strong>Man:</strong> <em>Hey! Get lost or I'll smash your skulls! This is our place.</em><br>" +
            '<br>' +
            " The man has a very special accent and his stuttering syllables tell you he's not used to talking to people. ",
        );
        if (s.masterint >= 60) {
          html(
            '<br><br><div class="green">Successful INTELLIGENCE check!</div>' +
              ' You can hear a low, growling sound coming from further inside the cave. ',
          );
        }
        text(' ');
      } else {
        html(
          " You make your way into the cave again. The hulking figure you've encountered earlier is still here, looking more and more irritated. <br>" +
            '<br><strong>Man:</strong> <em>' +
            "You again? I could sense the smell of city critters miles away. Get out! We don't like visitors. </em>" +
            '  ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(" <strong>You:</strong> <em>Sorry. Didn't mean to barge in. Who are you?</em><br><br>");
      if (s.mctraitmountain >= 100) {
        html(
          '<div class="green">Successful Mountain Man Trait check!</div><br><br>' +
            ' The hulking man turns silent, looking at you from head to toe, as if he almost recognizes you. <br>' +
            '<br><strong>Man:</strong> ',
        );
        el('em', {}, () => {
          text(
            "(Long pause) I am of the Connor Tribe. A hunter. An outcast. That hasn't stopped me from fulfilling my sacred vows, to hunt the ",
          );
          linkReplace(
            'forest whisperers',
            () => {
              html(
                '<strong>' +
                  "forest whisperers (the Connor Tribe sees beryll apes as something evil; they are vicious entities that can 'whisper' humans into becoming their slaves)</strong>",
              );
            },
            true,
          );
          text(' and cleanse this world from their evil.');
        });
        html(
          '<br><br><strong>You:</strong> <em>' +
            'The Connor Tribe. Hmm, my ancestors came from the same region, the mountains of the north. It is not often I see a… brother. </em>' +
            '<br><br><strong>Man:</strong> <em>' +
            'Brother or not – this place is not yours to claim. Leave us. I have nothing more to say.</em> ',
        );
      } else {
        html(
          '<div class="red">Failed Mountain Man Trait check!</div><br><br><strong>Man:</strong> <em>' +
            'I belong to the Connor Tribe. I am a hunter. (Long pause) I have nothing more to say. Leave us or you will be another prey of my axe. (Loud shout) GO!</em>' +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.adpos2 !== 1) {
        text(' ');
        addmins(12);
        text(' ');
        s.daycount += 2;
        html(
          " After defeating the cave's occupant, you spend some time investigating his former home. <br><br>" +
            " He's obviously been living a very austere life – you find some pelts, skins and basic hunting equipment but nothing that is of any greater value – except perhaps the skull of what appears to be a beryll ape. <br>" +
            '<br>' +
            " The cave isn't particularly large - a single main chamber adorned with First Wave cave paintings, and three smaller alcoves that the man has probably used for storage. ",
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(
            ' <em>' +
              "That was one tough guy. Alright, you secure the cave, I'll cover our backs. There may be more of those cats lurking around.</em>" +
              ' ',
          );
        }
        text(' ');
        s.quest_4y1 = 3;
        text(' ');
      } else {
        html(
          ' <strong> Beryll skull added to Inventory!<br> Combat knife added to Inventory!<br>' +
            ' Pelts (x13) added to Inventory!<br> Skins (x6) added to Inventory! </strong> ',
        );
        s.take = 1;
        text(' ');
        s.ownapeskull += 1;
        text(' ');
        s.ownknife += 1;
        text(' ');
        s.pelts += 13;
        text(' ');
        s.skins += 6;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 64) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(
        " You decide to seek out Sir Baltazar Drake – a task that takes you to a building adjacent to the great militia courtyard, where The Church's Commander is currently talking to another man ",
      );
      if (s.cathmilxp >= 10) {
        text('with a familiar face – you recognize him from the militia training sessions');
      } else {
        text('clad in heavy leather armor');
      }
      html('.  <br><br><strong>Drake:</strong> ');
      el('em', {}, () => {
        text('Ah, ');
        show(s.mctitle, '$mctitle');
        text('. We were just about to head back to the courtyard. Allow me to introduce Thad Angleholm.');
      });
      html('<br><br><strong>Thad:</strong> ');
      el('em', {}, () => {
        text('Good day, ');
        if (s.mcrel.faith === 5) {
          text('brother');
        } else {
          text('Mr. ');
          show(s.pcLastName, '$pcLastName');
        }
        text('.');
      });
      html(
        '<br><br><strong>Drake:</strong> <em>' +
          "I have deemed Mr. Angleholm here as a worthy member of The Iron Order once it is formally reinstated. It's a mighty task, however, requiring not only the mission of head-hunting potential members among our congregation but also supplying the order with enough durasteel and weaponry.</em>" +
          '  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.mcrel.faith === 5) {
          text("Praise be - The Iron Order's restoration is welcome news indeed");
        } else {
          text("It's great news that The Iron Order is being restored");
        }
        text('. Let me know if you need any assistance, Sir Drake.');
      });
      html(
        '<br><br><strong>Drake:</strong> <em>' +
          '(Nods in appreciation) Your earlier aid has already been a great blessing to us. If your heart calls you to serve further, the Church will of course gladly welcome your devotion. <br>' +
          '<br>' +
          ' I have to inform you, though; The Iron Order faces a monumental need, both in supplies and in those willing to serve. Our master blacksmiths in Arvannis require durasteel to forge great swords and we are in demand of both high-tech ammunition and refined steel to reinforce our armory. <br>' +
          '<br>' +
          " Yet the greatest challenge lies not in the gathering of materials, but in finding men whose skill and faith are worthy of wielding such arms. I can provide you with the details of what we're looking for. I shall, of course, do my best to find men of the right spirit for the cause - but with more knight-scouts, we can rebuild The Iron Order that much faster. </em>" +
          '<br><br><strong>You:</strong> <em>Give me the details. Maybe I have resources to spare.</em><br><br>' +
          '<strong>TASK ADDED (Optional):</strong> Provide 750 units of Durasteel (Holy Virgin &gt; Tasks).<br>' +
          '<strong>TASK ADDED (Optional):</strong> Provide 750 Energy Cells (Holy Virgin &gt; Tasks).<br>' +
          '<strong>TASK ADDED (Optional):</strong> Provide 3,000 units of Steel (Holy Virgin &gt; Tasks). <br>' +
          '<br><strong>NPC TASK ADDED (Optional):</strong>' +
          ' Provide 5 devoted knights (NPC Menu &gt; Actions &gt; Iron Order). <br><br><strong>' +
          'REQUIREMENTS</strong><br><div class="padd20left"> - <strong>Sex:</strong> Male.<br> - <strong>' +
          'Ranged weapon skill:</strong> 90+.<br> - <strong>Melee weapon skill:</strong> 90+.<br> - <strong>' +
          'Faith:</strong> Christian.<br> - <strong>Devotion:</strong> 80+. </div>',
      );
      s.quest_catho6 = 1;
      s.catho6task1 = 1;
      s.catho6task2 = 1;
      s.catho6task3 = 1;
      s.catho6task4 = 0;
      s.catho6task5 = 1;
      s.missiontake = true;
      s.faction.christian.ironmen = 2;
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>What if I wanted to join The Iron Order?</em><br><br>' +
          ' Sir Drake glances briefly at Sir Thad before turning back to you with a confident smile. <br><br>' +
          '<strong>Drake:</strong> ',
      );
      el('em', {}, () => {
        html(
          ' That would require you to live here, among the brothers, leaving your past behind. The comforts to which you are accustomed would be as distant as another world. We uphold strict celibacy, and no intoxicating substance may be used. I am not certain that your present way of life could accommodate such demands. <br>' +
            '<br>' +
            ' Before The Iron Order fell, we did have members who were patronage knights - full, honorary acolytes who worked beyond our walls, much as you have been assisting the Church so far. Still, such a path requires steadfast devotion and a disciplined life, which may prove difficult for men living among the many distractions of a place like Ikaanos. <br>' +
            "<br> Maybe that is something you'd be interested in, ",
        );
        show(s.mctitle, '$mctitle');
        text('? ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          ' It would be a true honor, Commander Drake. I would bear the name of The Iron Order where ever I go. Tell me what is required of me.</em>' +
          '<br><br><strong>Drake:</strong> <em>' +
          " It gladdens me you're willing to take such a leap. (Smiles) I am not ignorant of the diversions your household offers, brother. <br>" +
          '<br>' +
          'First, we must solidify the foundations of our order before welcoming patronage knights. When that is achieved, I am ready to anoint you as a member of the Sacred Cross, through a ceremonial rite performed here in The Iron Chapel, should you still be interested. But even as you walk amidst the temptations of Ikaanos, your heart must remain steadfast in the teachings of our Lord Jesus Christ.</em>' +
          '<br><br><strong>NEW INTERACTION UNLOCKED (Holy Virgin &gt; Tasks &gt; The Iron Order)!</strong><br>' +
          '<br><strong>REQUIREMENTS</strong><div class="padd20left"> - <strong>Members (Iron Order):</strong>' +
          ' 5+.<br> - <strong>Faith (You):</strong> Christian.<br> - <strong>Devotion (You):</strong> 80+.<br>' +
          ' - <strong>Ranged weapon skill (You):</strong> 90+.<br> - <strong>Melee weapon skill (You):</strong>' +
          ' 90+.<br> </div><br><strong>NOTE!</strong>',
      );
      el('div', { class: 'padd20left' }, () => {
        html(
          ' - You cannot change your Faith as a knight of The Iron Order.<br>' +
            ' - You may resign from The Iron Order after joining. Resigning will however bar you from ever becoming a knight again. <br>' +
            " - While serving as a knight of The Iron Order, there's a 15% daily risk of losing <strong>" +
            'Catholic Standing (-1, down to a minimum of 10)</strong> if your ',
        );
        el('strong', {}, () => {
          text('Household Corruption (current: ');
          show(s.corfester, '$corfester');
          text(')');
        });
        html(' is three times greater than <strong>Depravity (Catholics)</strong>.   ');
      });
      html(
        '<br>' +
          " Sir Drake will actively search for new members to The Iron Order. There's a 10% daily chance (modified by The Catholic's Power Value) that he'll succeed. You can track the number of members at Holy Virgin &gt; Faction Overview &gt; Iron Order. ",
      );
      s.quest_catho6 = 2;
      text(' ');
      s.mctraitiron = 0;
      text(' ');
      s.missiontake = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          ' I must be honest with you, Sir Drake. I do not believe that life is meant for me. I will continue to serve the Church in every way I can, even providing knights should I find someone worthy, but to become a patronage knight myself would, I fear, diminish the very luster of The Iron Order.</em>' +
          '<br><br><strong>Drake:</strong> <em>' +
          'You speak wisely, my friend. I think that is for the best. Anyway, we should get going. We can find rest in Heaven. Here, on Raana, our holy mission cannot bear idleness. <br>' +
          '<br>Sir Thad! To the courtyard.</em><br><br><strong>Sir Thad:</strong> <em>Yes, Commander!</em> ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 65) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' As the shadows engulf Westside Square, you walk into the ancient Iron Chapel that lies just west of The Holy Virgin. <br>' +
          '<br>' +
          ' Here, a group of three knights - Commander Drake, Sir Thad, and Sir Julian - stand ready to receive you into the Iron Order. <br>' +
          '<br><strong>Drake:</strong> ',
      );
      el('em', {}, () => {
        text('Welcome, novice ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          '. Tonight, you kneel not as a wanderer, but as a servant of the Almighty. By the light of the Cross and the iron of our creed, you shall take your first step into the sacred brotherhood of the Order. <br>' +
            '<br> Are you, ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text(', ready to take the vows? ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>I am.</em><br><br>' +
          ' Commander Drake gives a nod to one of the knights, who steps into a nearby alcove and returns carrying a ',
      );
      linkReplace(
        'blackened longsword',
        () => {
          html(
            '<strong>blackened longsword</strong>' +
              '—the Aurillac blade, a revered 14th-century relic from the old kingdom of France',
          );
        },
        true,
      );
      html(
        '. You notice its hilt bears the weathered insignia of the ancient Templar Order. <br><br><strong>' +
          'Drake:</strong> ',
      );
      el('em', {}, () => {
        text('Kneel, novice ');
        show(s.pcFirstName, '$pcFirstName');
        text('.');
      });
      html(
        '<br><br>' +
          ' You kneel before Commander Drake, bowing your head in a gesture of respect and humble reverence. Commander Drake moves the sword forward and places it on your left shoulder. <br>' +
          '<br><strong>Drake:</strong> ',
      );
      el('em', {}, () => {
        text('I anoint thee, ');
        show(s.pcFirstName, '$pcFirstName');
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text(
          ' as Knight of The Iron Order. By the grace of God and the authority of His Church, thou art consecrated to stand against heresy, shield the faithful from the menaces of Raana and uphold the sacred law of God and Jesus Christ.',
        );
      });
      html(
        '<br><br> The commander lifts the sword and places it on your right shoulder before continuing: <br>' +
          '<br><em>' +
          ' Rise now, a defender of the Faith, sworn to the Cross bound by steel and guided forever by the light of our Lord. </em>' +
          '<br><br> The other knights place their hands on their chests and repeat in unison: <br><br><em>' +
          'Bound by steel and guided forever by the light of our Lord. Deus Vult!</em> ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(' You rise up and nod appreciatively at Sir Drake, who returns the nod with a smile: <br><br>');
      el('em', {}, () => {
        text('You shall now be known as Sir ');
        show(s.pcFirstName, '$pcFirstName');
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text(' within the Christian community of Raana, and beyond. Welcome, Sir ');
        show(s.pcFirstName, '$pcFirstName');
        text('.');
      });
      html('<br><br><strong>You:</strong> <em>An honor, Commander Drake.</em><br><br><strong>Drake:</strong> ');
      el('em', {}, () => {
        text(
          'Go now, and offer your prayers to our Lord. May His strength guide your hand along the path of the righteous and may your deeds upon Raana bear witness to the teachings of His Son. We shall speak again soon, Sir ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". Return in a few days' time. An assembly of the Order draws near, where we will decide our next course of action.",
        );
      });
      html(
        '<br><br>' +
          ' As silence settles over the chapel, the other knights withdraw, their footsteps fading into the echoing stone halls. <br>' +
          '<br> On a nearby table rests an Iron Order cape that has evidently been left for you to take. <br>' +
          '<br><strong>Knight cape added to Inventory!</strong><br><br><div class="blink_me"> <strong>' +
          'New Trait gained:</strong> Iron Knight. </div>',
      );
      s.missiontake = true;
      s.ironpray = 0;
      s.ironcrusades = 0;
      s.mctraitiron = 100;
      s.quest_catho6 = 3;
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 66) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(
        " You make it just in time for today's <em>Assembly of The Iron Order</em>" +
          ". It's the first real meeting since after you joined its ranks and you're welcome with open arms by the handful of brothers who have gathered here today. <br>" +
          '<br>' +
          ' Your Iron Brothers are a rare breed of men; hardened by battle, their bodies sculpted by discipline and faith, with eyes bearing witness to the cruelties of war and persecution. <br>' +
          '<br><strong>Drake:</strong> ',
      );
      el('em', {}, () => {
        text(' Welcome, brothers. Before we begin, let us first honor our two new members - Sir ');
        show(s.pcFirstName, '$pcFirstName');
        html(' and Sir Gabriel Arwent.  <br><br> For those who have not yet made their acquaintance, Sir ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          " hails from Redhaven and has long stood as a faithful servant of The Church. Now, he has taken the noble step to join our sacred ranks and decided to share the weight of the Iron Order's calling.  <br>" +
            '<br>' +
            ' Sir Gabriel has recently arrived from the Prometheus region, where he served with great distinction as a court guard to the Bishop of New Paris. His steadfast devotion and proven valor make him a worthy addition to our brotherhood. ',
        );
      });
      s.faction.christian.ironmen += 1;
      html(
        '<br><br>' +
          ' Both you and Sir Gabriel, a relatively young man in his early 30s, are greeted with nods and gestures of respect by the other brothers. <br>' +
          '<br><strong>Gabriel:</strong> <em>' +
          '(French accent) A pleasure, gentlemen. My Évêque has long wondered when The Order of The Iron would rise again. I rejoice!</em>' +
          '<br><br><strong>Drake:</strong> ',
      );
      el('em', {}, () => {
        text('Please. Sir Gabriel, Sir ');
        show(s.pcFirstName, '$pcFirstName');
        text(', sit. We have a long ');
        if (s.daycount >= 190) {
          text('night');
        } else {
          text('day');
        }
        text(' ahead of us.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(
        " Sir Drake spends the next two hours informing the brotherhood about The Church's current situation and lays out his forthcoming plans, detailing the Order's new assignments, the shifting tides within the city and the growing threats that could endanger the Christian community of Ikaanos. <br>" +
          '<br> He assigns each ',
      );
      linkReplace(
        'Master Knight',
        () => {
          html(
            '<strong>' +
              'Master Knight (fully sworn Iron Order knights who have proven their worth through faithful service within the Order)</strong>',
          );
        },
        true,
      );
      html(
        " to specific tasks, then unfolds a detailed map of Ikaanos before the gathering. He's marked the known zealot hotspots and the scattered Christian villages that are in most need of the Order's protection. <br>" +
          '<br><strong>Drake:</strong> <em>' +
          "…While New Paris is currently considered safe, we have noted a military buildup inside several CTM zealot villages that lie in its proximity. It might be nothing, or they might prepare for something. It's too early to tell. <br>" +
          '<br>' +
          " Remember, while we've made peace, through the enactment of religious freedom laws, with The Church of The Two Moons, their 'officially' unaffiliated sects continue the same war we fought during The Dark Ages. The Skyguard looks the other way. We have too long been reduced to paying off Freebooter holdings or praying the zealots grow weary of besieging our congregations. That ends now. The Iron Order's highest duty is to show those zealots we will not shrink from combat - to make clear that Christ's mighty hand stands ready to wield the sword in defense of the faithful.</em>" +
          '<br><br> Drake then looks at you: <br><br>',
      );
      el('em', {}, () => {
        text('Sir ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          ' here is currently our only patronage knight. At his disposal stands a potentially mighty household, which indirectly strengthens the reach of our Order. I will speak with him about assigning certain special tasks and delegations that take advantage of that household, so his power may be further used in service of our cause. <br>' +
            '<br>' +
            ' I also believe Sir Gabriel could benefit from experiencing Ikaanos first-hand with the help of our patron. I will assign him to you, for now, Sir ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text('. ');
      });
      html(
        '<br><br><strong>Gabriel:</strong> <em>' +
          'That sounds most welcome, Commander. I am still unfamiliar with the rhythms of this bustling city, and it has been a full decade since I last walked its streets.</em>' +
          '<br><br><strong>TASK ADDED:</strong> The Silfren Crusade (The Iron Order).<br><strong>' +
          'TASK ADDED:</strong> Gabriel Arwent (The Holy Virgin &gt; Tasks).<br>',
      );
      s.quest_catho6 = 8;
      include('Gabriel');
      text(' ');
      s.irontask1 = 1;
      text('  ');
      s.irontask2 = 1;
      text(' ');
      s.irontask3 = 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 67) {
    html(' <strong>Drake:</strong> ');
    el('em', {}, () => {
      html(
        'Our scouts stationed at Kahill Outpost report a surge of veteran zealots gathering at an abandoned CTM training ground in Silfren Woods. <br>' +
          '<br>' +
          ' These fanatics, driven by their unholy creed to purge "the enemies of The Moons," now threaten to march upon Ikaanos and disturb our congregation here, or harass the villages outside New Paris. We cannot allow this blasphemy to spread - they must be stopped. <br>' +
          '<br> I will lead the charge on the river-bound flank. I appoint our patronage knight, Sir ',
      );
      show(s.pcFirstName, '$pcFirstName');
      text(', to lead the assault on the gate. ');
      if (s.npc.av53.state >= 1) {
        text('He will be assisted by Sir ');
        show(s.npc.av53.girlname, '$npc.av53.girlname');
        text('.');
      }
      html('<br><br> DEUS VULT! ');
    });
    html('<br><br> The other ');
    print(setup.formatNumber(s.faction.christian.ironmen - 2));
    html(
      ' Iron Knights respond with a resounding: <br><br><em>Deus Vult!</em><br><br><div class="blink_me">' +
        ' <center> <strong>NEW ENEMY POIs ADDED!<br> (Silfren woods)</strong> </center> </div><br>' +
        " After defeating the zealots at Silfren Woods, there is a 10% daily change they'll respawn. You can track new crusader calls in the <strong>" +
        'News tooltip</strong> (Home &gt; News). <br>',
    );
    s.missiontake = true;
    s.quest_catho6 = 9;
    s.irontask1 = 2;
    s.ironsilf1 = 1;
    s.ironsilf2 = 1;
    s.ironsilf3 = 1;
  }
  text(' ');
  if (s.m3scaving === 68) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You stumble upon an unsettling scene as you make your way through the militia courtyard. Two Moon Priests have somehow managed to barge into the Church grounds and are now loudly debating with Father Marinelli and Father Dacré. The atmosphere is charged – it feels like a clash of titans; the flamboyant CTM priests with their chiseled bodies against the calm-natured, revered minds of The Catholic Church. <br>' +
          '<br><strong>CTM priest:</strong> <em>' +
          ' We will not allow it, Marinelli. Your wretched missionaries are not welcome in Emerald City. HA! What did you expect to achieve by sending them there? The words of a dying god hold no sway against the radiant celestial bodies that endlessly infuse the people of Raana with their power.</em>' +
          '<br><br>' +
          " Despite the CTM priest's throbbing veins and barely contained fury, looking like he's about to lunge out against the priests, Father Marinelli responds without losing his composure: <br>" +
          '<br><em>' +
          "Isn't it up to the people to decide which god is alive? You mistake the patience of Heaven for weakness. Yet it endures when all others burn out and fade.</em>" +
          '<br><br><strong>CTM priest:</strong> <em>' +
          "(Laughs) What are you talking about, frail little man? You hide behind riddles because you have no strength left in your so-called god - or in your pathetic little church. Words don't move the heavens; power does, and we've seen it with our own eyes. You have no idea of the forces that stir in this world.</em>" +
          '<br><br><strong>Father Dacré:</strong> <em>' +
          "No one has, my child. That is the beauty of God's grace. He is the divine mystery, acting in ways that are incomprehensible for us humans.</em>" +
          '<br><br><strong>CTM priest:</strong> <em>' +
          'Don’t "child" me, old man. (Turns to his fellow priest) This debate is a waste of breath. Let\'s go – there are matters far more deserving of our attention than… than this debacle. <br>' +
          '<br>' +
          ' But you have been warned! If we see your missionaries in Em city again, they will feel the full force of The Moons. I can guarantee it. </em>' +
          '<br><br>' +
          ' The two CTM priests quickly move out of the courtyard, their flowing robes billowing behind them, giving the impression that they are gliding rather than walking. <br>' +
          '<br>' +
          ' One of them casts you a disdainful glare as they pass the double doors leading out into Westside. ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' The priests give you a bemused look as you approach them. <br><br><strong>You:</strong> <em>' +
          'What was that all about?</em><br><br><strong>Father Marinelli:</strong> <em>' +
          '(Smiles) No need to worry, brother. A pair of angry orators, nothing more, challenging the laws that protect all faiths. Laws set by the very state that supports them.</em>' +
          '<br><br>' +
          ' Father Dacré throws a weary glance toward the gates through which the CTM priests exited. <br><br>',
      );
      el('em', {}, () => {
        text("I don't know, Father, I have a bad feeling about this. They're getting more and more aggressive. ");
        if (s.quest_catho4 >= 7) {
          text(
            ' The Church of the Two Moons does not take the reinstatement of the Holy Iron Order lightly. Our missionaries are no longer defenseless in their simple robes – they are now shielded by solid steel, not easily bullied or pushed aside. They are going to act, accordingly.',
          );
        } else {
          text(
            "They know we're trying to reform our Church here in Westside, and won't accept if we'd reinstate The Holy Iron Order, which you talk so warmly about.",
          );
        }
      });
      html(
        '<br><br><strong>Father Marinelli:</strong> <em>' +
          'There is nothing to fear, Father Dacré. Everything that is happening, happens for a reason.</em><br>' +
          '<br><strong>Father Dacré:</strong> ',
      );
      el('em', {}, () => {
        text(
          'Yes. I suppose so, Father. Anyway, I should get going. We got another shipment coming in from New Paris that needs to be properly accounted. (Pause) Brother ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text('. Father. Have a good day.');
      });
      html(
        '<br><br> Father Marinelli gives you a slight smile, both comforting and reassuring.  <br><br>' +
          '<strong>Father Marinelli:</strong> <em>' +
          "There's another problem in our hands. A problem I think might be related to what you just saw. Please, walk with me, brother.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' Father Marinelli moves slowly among the ancient pillars of the courtyard, silent for several minutes, likely giving himself time to steady his thoughts after the confrontation that just passed. <br>' +
          '<br><strong>Father Marinelli:</strong> <em>' +
          "My great-great-great grandfather helped build this hall. I admit I take deep pride in upholding its importance. Community is everything. Every newborn Christian child, every farmer in Arvannis, they're connected, in the sacred mission of continuing the work of The Church. <br>" +
          '<br>' +
          " But there's a reason for concern regarding our community that I'd like you, our man of the world, to take a deeper look into.  <br>" +
          '<br>' +
          " Five of our brothers have recently gone missing, here in Westside and in Marston Avenue. They were simple, honest Christian men: factory hands, carpenters. If one or two vanished, we might chalk it up to raiders or lost faith. But five? That's three too many. I knew some of them; they aren't the sort to end up in denaar dens or abandon their families. I fear they have been kidnapped or, worse, rounded up like vermin, taken by zealots or gangs acting for the CTM. The very same men you just saw. <br>" +
          '<br>' +
          ' This is a very serious matter. If you find any evidence, bring it to me at once. If you can discover their whereabouts, all the better, though I know that may be asking too much.  <br>' +
          '<br>' +
          " I'd like you to meet someone who's been avid in helping us tracking down our lost brothers. She's not of the same worldly type as you; however, I think she could offer some help. </em>" +
          '<br><br><strong>You:</strong> <em>Alright. Sure, why not.</em> ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' Father Marinelli walks into "the annex" – a smaller courtyard adjacent to the larger one, dotted with old aspen trees and flower beds.  <br>' +
          '<br>' +
          " You see a young, blond girl kneeling underneath one of the aspen trees. She's obviously busy praying, but rises quickly as Father Marinelli enters the gardens. <br>" +
          "<br><strong>Father Marinelli:</strong> <em>Sister Rhea. I'd like you to meet someone.</em><br><br>" +
          '<strong>Rhea:</strong> <em>' +
          '(Bows in respect) Reverend Marinelli, saints be blessed. How can I be of service?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "Wait, you're that girl from the farm, right? I believe I saw you preaching there.</em><br><br>" +
          ' Rhea looks up at you, gazing silently for a moment. <br><br><strong>Father Marinelli:</strong> <em>' +
          "You might have. Sister Rhea here has recently joined the Church of Westside after migrating from Arvannis. Our… village in Darkmere wasn't really a good place to fully practice her devotion. Instead, she's become my protégé. </em>" +
          '<br><br><strong>Rhea:</strong> <em>' +
          "I cannot express my gratitude in words, Reverend. (Looks at you) There is so much work to be done here in Ikaanos, the cauldron of despair, God's greatest test. I pray His grace will guide my steps as I walk this path.</em>" +
          '<br><br><strong>Father Marinelli:</strong> ',
      );
      el('em', {}, () => {
        text('Brother ');
        show(s.pcLastName, '$pcLastName');
        text(
          " here will help you investigate the disappearances we've discussed earlier. He and his followers are more than enough to protect and guide you through the dangerous streets of our district.",
        );
      });
      html(
        '<br><br><strong>Rhea:</strong> <em>' +
          "I believe I walk with God's hand protecting me, but if that is your will, Reverend, I am sure it is the Lord's will as well.</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          'Good. We all know the dangers associated with the zealots, and…</em><br><br><strong>Rhea:</strong>' +
          ' <em>' +
          'It is not… Sorry for interrupting you, Reverend, but the angels have told me the reasons. I had a vision. As I explained. They were not killed by soldiers, they were charmed, not by gold or other riches, but by true demonic powers. (Points toward you) If you really want to send me aid, bring me an exorcist, not a rifleman.</em>' +
          '<br><br><strong>Father Marinelli:</strong> ',
      );
      el('em', {}, () => {
        text(' I believe Brother ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ' has far more to offer than the skills of a mere rifleman, Sister Rhea. He will be your aid – that is beyond debate.',
        );
      });
      html(
        '<br><br>' +
          " Rhea takes a deep breath, like as if she wants to oppose Father Marinelli's orders, but exhales without offering any objection: <br>" +
          "<br><em>Of course, Reverend. If it is the Lord's wish.</em><br><br><strong>" +
          'Father Marinelli:</strong> <em>Now go, sister. Wait outside.</em><br><br>' +
          ' Rhea picks up a small satchel from the ground, grabs a quarterstaff and walks out of the gardens in silence.  ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' <strong>Father Marinelli:</strong> <em>' +
          "She's a very special young girl, Rhea. The reason I took her in is a constant subject of my prayers. Some of the other priests have politely questioned my decision to make her part of the Westside congregation, but I believe she has far more to offer than just her hands and her body.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Yes. I've seen her before. I guess she became too much for the people of Arvannis to handle?</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          '(Laughs) Quite so, brother. Quite so. I will not lie about that. She claims that angels speak through her, and there are accounts of Rhea performing miracles of healing on the outskirts of Arvannis. She also declares herself a Chosen One, appointed by God to safeguard the Catholic Church. We are cautious, of course. Father Devereaux insists on a thorough investigation before granting her any real influence over our affairs, including a careful examination of her claims as a Holy Maiden.  <br>' +
          '<br>' +
          " In the meantime, I truly believe she can be of help, Holy Maiden or not. We need her kind of spirit among us. (Laughs) Even so, sending her to Emerald City as a missionary probably wouldn't be the wisest move at the moment. <br>" +
          '<br>' +
          ' So, Sister Rhea is waiting for you here when you\'re ready. She knows where the families of the missing men live. Escort her, and be the "worldly" man I think we need for this mission. You have my blessing – and my blessing to keep that young girl in check. Farewell and good luck. </em>' +
          '<br><br><strong>You:</strong> <em>Thank you, Father.</em><br><br>',
      );
      include('Journal');
      text(' ');
      s.quest_catho10 = 3;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 69) {
    text(' ');
    addmins(12);
    text(' ');
    s.daycount += 2;
    text(' ');
    if (s.adpos === 0) {
      html(
        " You catch Rhea just as she's about to leave her assigned dorm – a dilapidated pre-Severance apartment building now repurposed by the Church. She's changed her clothes into something more durable than the cotton work shirt she carried earlier.   <br>" +
          '<br>',
      );
      if (s.mctraitgod >= 100) {
        html(
          ' The girl sees you and starts to approach but suddenly freezes mid-step, eyeing you from head to toe. <br>' +
            '<br><strong>Rhea:</strong> <em>' +
            "I didn't notice it at first. You're almost… radiant. You're… You're having the same visions as I am, aren't you? Dreams that take you across angelic vistas, brighter than the illusions that normally haunt you during sleep. … Tell me if I'm wrong. But I think not.</em>" +
            '<br><br><strong>You:</strong> <em>' +
            "Oh. That's partly true, Sister. I am a profound believer of the teachings of our Lord. And I feel he's visiting me during my dreams. You're also special. In a very distinct way. I can't say I have the same visions as you but I do think we have more in common than most believers. </em>" +
            '<br><br><strong>Rhea:</strong> <em>' +
            "(Nods in reverence) Then I am sorry for calling you a simple rifleman. I will do my best to serve you, brother in faith. Now, let's get moving. We can speak more as we travel.</em>" +
            ' ',
        );
      } else {
        html(
          ' The girl notices you, signaling your presence with a slight nod. <br><br><strong>Rhea:</strong>' +
            ' <em>' +
            "Let's move… brother. We must hurry. I'll lead the way. As commanded by Reverend Marinelli, we will stop by Lucas' household first.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.credit >= 100000 || s.courtlevel >= 4) {
        html(
          "<br><br> Rhea seems oblivious to the fact that you're a <em>very</em>" +
            " prominent lord of Ikaanos. She's either completely unaware of the great titles you carry or view them as totally unimportant.  ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 === 0) {
        html(
          ' You walk through the withered streets of lower Westside and enter upper Marston Avenue after about 15 minutes. The streets around here are relatively calm, traversed by weary factory workers, peddlers and out-of-luck day laborers. <br>' +
            '<br><strong>Rhea:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.mctraitgod >= 100) {
            text(
              " This city is truly a worthy adversary of Gomorrah, brother. A city filled with sins and decadence. I admit I'm still having trouble finding my way through this abyss, although I confidently allow the Lord's staff to guide me. I still sense his full might when I'm holding it in my hands and I know He will show me my true purpose. ",
            );
          } else {
            html(
              " I have to admit, I'm still not used to this city. It's vibrant in ways I could never have imagined. I came here once, as a young girl, before my life changed, but those experiences do little to shield me from the throbbing energy that seems to pulse through everything. It's almost enough to give me a headache. <br>" +
                '<br>' +
                " But still, I walk guided by the Lord's staff, I grasp it with comfort and allow him to lead me where I'm supposed to go. ",
            );
          }
          text(' ');
        });
        text(' ');
        if (t.budhere === true) {
          html(
            '<br><br><strong>Bud:</strong> <em>' +
              "(Laughs) I've heard many rumors about the Lord's staff. Some better than others, sister.</em><br>" +
              '<br><strong>Rhea:</strong> <em>' +
              "Rumors? The Lord's my eternal shepherd; my soul and body rest safely in His care.</em> ",
          );
        } else if (t.anselhere === true) {
          html(
            '<br><br><strong>Ansel:</strong> <em>' +
              '(Laughs) Yeah, you sisters can always use a good staff to guide you.</em><br><br><strong>' +
              'Rhea:</strong> <em>That is very true, my friend.</em> ',
          );
        } else if (t.aydenhere === true) {
          html("<br><br><strong>Ayden:</strong> <em>Commander, I'll cover your backs. You go ahead.</em> ");
        } else if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(
            ' <em>' +
              "I'll take a step back and make sure we're not being followed. Might be best considering all this zealot craziness going on.</em>" +
              ' ',
          );
        }
        text(' ');
      } else {
        html(
          " <strong>You:</strong> <em>You've proclaimed yourself to be a Holy Maiden, am I right?</em><br><br>" +
            " Rhea's gaze is steadily looking forward as you continue down Painter's Street. <br><br><strong>" +
            'Rhea:</strong> <em>' +
            "I am God's bride. I have taken a vow of celibacy. My mind and my body are his alone. I am an instrument on Raana, an instrument for the Lord's will.</em>" +
            '<br><br><strong>You:</strong> <em>' +
            "According to the Catholic raanic scriptures, isn't it God's highest will for Christians to reproduce? Even priests are no longer bound by the vows of celibacy.</em>" +
            '<br><br> Your words somehow manage to throw Rhea off guard. <br><br><strong>Rhea:</strong> ',
        );
        el('em', {}, () => {
          text(
            "(Blushes) I… I already said I am God's bride. It is a sacred vow that binds me to Him alone. To give my flesh to another would distract me from my holy mission, and in doing so, I would commit a sin. ",
          );
          if (s.mctraitgod >= 100) {
            text('I think you are very well aware of that, brother ');
            show(s.pcFirstName, '$pcFirstName');
            text('.');
          }
        });
        html(
          '<br><br><strong>You:</strong> <em>' +
            'But how was your life before you started having visions? You never dated? Went to dances?</em><br>' +
            '<br>' +
            " Rhea remains silent for a very long time. You almost start to believe she's ignoring you when she finally answers: <br>" +
            '<br><em>' +
            'I was just a simple peasant girl. Plain and without the… curvature that attracts men. I was never as popular as other girls, so I was mostly left alone, and never indulged with a fellow brother. I went to a few dances, in my days of vanity, but it never led to anything. For that, I am grateful. I carry the pureness of our Lord in my heart.</em>' +
            ' ',
        );
        if (t.budhere === true) {
          html(
            '<br><br><strong>Bud:</strong> <em>' +
              "Yeah. You're very fit, sister. Almost too fit. I figure that'd spook those hip-chasin' brothers you find all over the countryside.</em>" +
              "<br><br> Rhea doesn't answer Bud – she only fixes him with a cold, distant stare. ",
          );
          if (t.anselhere === true) {
            html(
              '<br><br><strong>Ansel:</strong> <em>' +
                "Eh, I don't know why they'd refuse you. I love myself a slim pair of hips. </em><br><br>" +
                " Rhea's face turns red, either out of anger or embarrassment – most likely a combination of both. ",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.adpos2 === 0) {
        html(
          " Rhea guides you through a narrow passageway that opens into a small square dominated by three pre-Severance storage buildings, durasteel-coated blocks once raised by Raana's early settlers, built strong enough to withstand the unnatural storms that ravaged the colonized worlds of the 23rd century.  <br>" +
            '<br>' +
            ' Today, three centuries later, many of these settler modules serve as apartments for poor families. Most have long since been stripped of their durasteel coatings by scrappers. ',
        );
        if (t.anselhere === true) {
          html(
            '<br><br><strong>Ansel:</strong> <em>' +
              " Oh. Brings back memories. These boxes. Scrappers call em' d-steel catches. I've seen a few of them still intact, further down south. </em>" +
              '<br><br>' +
              " Rhea walks across the square until you reach a module that has been covered in a grayish plaster that's partly deteriorated.  ",
          );
        }
        html(
          '<br><br><strong>Rhea:</strong> <em>' +
            "Over there. Brother Lucas used to live inside that… ungodly building or whatever you want to call it, before he went missing. Let's see if anyone's home.</em>" +
            ' ',
        );
      } else if (s.adpos2 === 1) {
        text(' ');
        s.knock = true;
        html(
          ' You give the newly installed wooden door a firm knock. It opens less than a minute later to reveal a Hakusani woman in her late 30s. A teenage girl peers out from behind her, curiously studying the strangers at her door. <br>' +
            '<br><strong>Hakusani woman:</strong> <em>' +
            "Yes, how can I… Sister Rhea! I didn't see you at first. How can I help?</em><br><br><strong>" +
            'Rhea:</strong> ',
        );
        el('em', {}, () => {
          text('Sister Akemi. ');
          if (s.mctraitgod >= 100) {
            text('Brother ');
            show(s.pcFirstName, '$pcFirstName');
          } else {
            text('This man');
          }
          text(' here has some questions about your husband, brother Lucas.');
        });
        text(' ');
      } else if (s.adpos2 === 2) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text("Hello, Akemi. My name's brother ");
          show(s.pcFirstName, '$pcFirstName');
          text(
            " and I've been sent here by the church to investigate the disappearances, including your husband Lucas. You don't have any idea w…",
          );
        });
        html(
          '<br><br><strong>Woman:</strong> <em>' +
            " No, he's gone. Like the earth itself swallowed him up. It happened a few weeks ago. Lucas had breakfast like any other day, then left for his shift at Westside… and never came back. They got him before he even reached the plant. He just vanished. (Faint sobbing) I don't understand. Someone must have taken him. But there's been no ransom, no word, nothing to say he's still alive. And he wasn't anyone important – so why would those zealots go after him?</em>" +
            '<br><br><strong>Rhea:</strong> <em>' +
            "I suspect something else happened to brother Lucas. You didn't notice anything odd about him before he vanished?</em>" +
            "<br><br><strong>Woman:</strong> <em>Nothing. I've been thinking and thinking. I… I…</em><br><br>" +
            ' The teenage girl suddenly speaks out with a timid voice: <br><br><em>' +
            "Dad wasn't himself that morning. I told you, mom. He…</em><br><br><strong>Woman:</strong> <em>" +
            " He had his worries, dear. Sometimes he could be quiet, withdrawn. Those long shifts at the plant wear a man down. You'll understand someday – once you've got a man of your own.</em>" +
            ' ',
        );
      } else if (s.adpos2 === 3) {
        html(
          ' <strong>You:</strong> <em>What do you mean, girl? He "wasn\'t himself"?</em><br><br><strong>' +
            'Teenage girl:</strong> <em>' +
            "He didn't say a word. Just ate his oatmeal, rose up, with a dead look in his face, like… he looked like a fish lying on the peddler's stand in Redhaven market. </em>" +
            '<br><br><strong>Woman:</strong> <em>' +
            'Oh, stop it, Aiko. Don’t trouble these important folks with your nonsense.</em><br><br><strong>' +
            'Teenage girl:</strong> <em>' +
            "It's the truth, mom. I've told you already. And he had those nightmares just a few days before he became like that. It gotta be those priests from Em City – they're the ones trying to get us all killed.</em>" +
            '<br><br><strong>Woman:</strong> <em>(Gives her daughter a disdainful look).</em><br><br><strong>' +
            "You:</strong> <em>Aiko, you don't know where he might've gone?</em><br><br><strong>" +
            'Teenage girl:</strong> <em>' +
            'No, sorry. I just noticed dad was different. I have no idea where they took him.</em><br><br>' +
            '<strong>You:</strong> <em>Alright. Thank you.</em> ',
        );
      } else if (s.adpos2 === 4) {
        html(
          ' <strong>You:</strong> <em>' +
            "How's everything else around here? Got much to keep you busy? I hope the raiders down south haven't been giving you too much trouble.</em>" +
            '<br><br><strong>Teenage girl:</strong> <em>' +
            "It's okay, I guess. I have enough friends, so we can move around safely here. Rick and Tomas even have their own crossbows. And I know a thing or two about figh…</em>" +
            '<br><br><strong>Woman:</strong> ',
        );
        el('em', {}, () => {
          text('I think Sister Rhea and Brother ');
          show(s.pcFirstName, '$pcFirstName');
          html(
            ' here have more important things to do than listening to your stories, dear. Now go back inside. Your little brother is waking up. <br>' +
              '<br>' +
              ' Thanks again, we manage. My father is helping us out with food and I know the Church will pay our property taxes if things… if it turned out Lucas is dead. ',
          );
        });
        text(' ');
      } else if (s.adpos2 === 5) {
        html(
          ' <strong>You:</strong> <em>' +
            " Please, take these coins – and my blessing. I hope they'll help you stay afloat until Lucas finds his way back home.</em>" +
            '<br><br><strong>Woman:</strong> <em>' +
            "Thank you, Sir. God bless you! I'll make sure to return it once our family is back in the saddle.</em>" +
            '<br><br><strong>$300 removed from Inventory!</strong> ',
        );
        s.cash -= 300;
        text(' ');
        s.take = 1;
        text(' ');
        s.missiontake = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.adpos2 === 0) {
        html(
          ' You leave the distraught family and head down through Tyker street, which leads all the way into the heart of Marston Avenue. <br>' +
            '<br><strong>Rhea:</strong> <em>' +
            "The next family that've been hit by tragedy are The Johnsons. I don't think we'll get any infor…</em>" +
            '<br><br>' +
            ' Your path is suddenly blocked by a middle-aged man dressed in rags. Dirt covers his face and he fidgets nervously with the straps of a worn backpack. <br>' +
            '<br><strong>Man:</strong> <em>' +
            "(Raspy voice) You're the Christians lookin' for those poor souls gone missin', ain't ya? I saw that shiny blue outfit of yours from a mile away, young lady. You're so beautiful it hurts to look at you.</em>" +
            '<br><br>' +
            ' The man stinks of alcohol – his air of depravity is so strong Rhea has to take a step back when he approaches you. <br>' +
            '<br><strong>Rhea:</strong> <em>' +
            "That's… That's right, mister. Speak out if you have something to say.</em><br><br>" +
            ' The old man looks up at Rhea and responds with a wry smile: <br><br><em>' +
            "I real' need to spare my voice, it's growin' weary from all the toil. Maybe you good folks cou' spare a few coins to make my life a littl' less hard to live?</em>" +
            '<br><br><strong>Rhea:</strong> <em>' +
            ' You demand gold when you might be holding the whereabouts of missing Christian souls? Be careful, grandfather. Choose your path wisely in this world – God is watching.</em>' +
            '<br><br><strong>Man:</strong> <em>' +
            "(Laughs) Well he ain't watchin' me. That's for sure. Gold, or give me a dance if you're skint. I've not had another do somethin' for me in a lifetime.</em>" +
            '<br><br>' +
            " Rhea studies the man for a long time before responding, looking like she's observing an enemy: <br>" +
            '<br><em>' +
            "(Loud voice) You take me for a simple goldwalker? If it's a dance you want, you're asking the wrong person.</em>" +
            '<br><br>',
        );
        if (t.budhere === true) {
          html(' <strong>Bud:</strong> <em>(Laughs) You can do it, sis!</em> ');
        } else if (t.anselhere === true) {
          html(' <strong>Ansel:</strong> <em>(Smiles) Sometimes you gotta earn it the hard way, sister.</em> ');
        } else if (t.aydenhere === true) {
          html(" <strong>Ayden:</strong> <em>Don't listen to him, Rhea.</em> ");
        } else if (t.genmerc !== undefined) {
          text(' ');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>(Laughs) You're far away from Furry's, old man.</em> ");
        }
        text(' ');
      } else if (s.adpos2 === 1) {
        html(
          " Here's more than enough to give you ten dances at the local tavern.  <br><br><strong>Man:</strong>" +
            ' <em>' +
            "Oh. I'm disappointed. But also relieved, I'm guessin' we'd cause quite a scene if your girl showed her hips around here (laughs).</em>" +
            '<br><br> Rhea shoots an angry gaze at the old man: <br><br><em>' +
            "I'm not someone's girl, grandfather.</em><br><br><strong>You:</strong> <em>" +
            'Alright. Now spill it. The intel better be good, old man.</em> ',
        );
      } else if (s.adpos2 === 2) {
        html(
          ' <strong>You:</strong> <em>' +
            "Rhea. I don't have enough gold to spare. Please, remember, Christ bore the cross for us. You can bear this for the souls of our missing brothers.</em>" +
            '<br><br> Rhea takes a deep sigh and looks at the sky for a moment before responding: <br><br><em>' +
            "Then I'll do it. For them, I can endure anything. But it stops at dancing. I will not give away my flesh. Understood?</em>" +
            '<br><br>' +
            ' You nod and Rhea moves into position in front of the elderly man. You can hear how she whispers to herself before taking the first step: <br>' +
            '<br><em>Lord. Into Your hands I commit my fear and my body.</em><br><br>' +
            ' Rhea then starts to dance, and every movement betrays her discomfort – her eyes flicker nervously across the crowd; you, the old man',
        );
        if (s.followers >= 1) {
          text(' and your Followers – as well as half-a-dozen');
        } else {
          text(' and half-a-dozen');
        }
        html(
          ' passersby that stop to look at the peculiar scene, a young, innocent woman dancing in front of the very face of the depravity that represents Ikaanos. She moves with a mix of reluctance and determination, knowing that this humiliation is a sacrifice for the sake of others. For five long minutes, she endures the eyes of the onlookers, her body offering obedience and her spirit clinging to faith, until the moment finally passes when the elderly man claps his hands. <br>' +
            '<br><strong>Man:</strong> <em>' +
            "Wonderful. Better than anythin' I've seen at Furry's. Welcome to Ikaanos, young lady. I know yer not from around. Better get used to the way the world works here.</em>" +
            '<br><br><strong>Rhea:</strong> <em>(Mumbles a prayer).</em><br><br><strong>' +
            'Catholic Church effect added:</strong> <em>"The Dance of the Holy Maiden."</em><br><br>',
        );
        s.rheadance = 1;
        html('<strong>You:</strong> <em>I hope for your sake the info you got is good. Speak.</em> ');
        s.missiontake = true;
        text(' ');
      } else if (s.adpos2 === 3) {
        html(
          ' The old man sneers and smiles broadly at you: <br><br><em>' +
            "If you're lookin' for those men, you’ll have to head far south – into territories only scrappers like me dare. I saw two of 'em hangin' outside that old temple in Kasey's Park. Not the Yidrah one, no – I keep a thousand feet clear of that place. I'm talkin' the old temple, Temple of the Waning Moon it's called. Abandoned since I was a street urchin. Mostly squatters go there, but now… there's somethin' else puffin' about. Don't rightly know what, but that's where you should start.</em>" +
            '<br><br><strong>You:</strong> <em>I knew it. Zealots.</em><br><br> Rhea looks at you',
        );
        if (s.rheadance >= 1) {
          text(', her gaze still heavy with humiliation');
        } else {
          text(', her gaze filled with uncertainty');
        }
        html(
          ': <br><br><em>' +
            "Then I… I don't think that's the right place. We can have a look, brother, but my visions tell me there are other things stirring here.</em>" +
            '<br><br><strong>You:</strong> <em>' +
            "At least it's something. Better make sure we're properly geared up. Kasey's can be a wild place.</em>" +
            '<br><br>' +
            ' The old man has vanished during your conversation with Rhea, swallowed by the twisting alleys surrounding the square. <br>' +
            '<br>',
        );
        s.quest_catho10 = 4;
        include('Journal');
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.m3scaving === 70) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      text(
        ' You enter the Temple of the Waning Moon – a derelict building that has been abandoned for almost a century.    ',
      );
      if (t.budhere === true) {
        html(
          '<br><br><strong>Bud:</strong> <em>' +
            "What a dump. Looks like the roof's collapsed. Not a good hangout place.</em> ",
        );
      } else if (t.aydenhere === true) {
        html(
          '<br><br><strong>Ayden:</strong> <em>' +
            "Look at that roof. Must've collapsed recently. Looks almost like a garden now.</em> ",
        );
      } else if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(
          ' <em>' +
            'Hmm… Roof seems to have collapsed, Commander. We better move carefully. This building is compromised.</em>' +
            ' ',
        );
      }
      html(
        '<br><br><strong>Rhea:</strong> <em>' +
          "What a wretched place. I can feel the presence of a demonic terror in here. Let's move through that corridor. Let's go.</em>" +
          '<br><br>' +
          ' Rhea heads forward, taking point, moving carelessly as if she was shielded by an invisible power. ',
      );
      if (t.anselhere === true) {
        html(
          '<br><br><strong>Ansel:</strong> <em>' +
            "I actually lived here for a few days. Must've been five years ago or something. I know the roof's gone but there are some nice alcoves where you can sleep.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' You follow Rhea through a small maze of corridors and collapsed hallways, forcing you to climb over heaps of rubble and navigating across caved-in walls. <br>' +
          '<br>' +
          " There's however a strange presence of order in here, despite the dilapidation. You see potted plants, obviously watered through the holes in the ceiling, but they are <em>" +
          "cared</em> for, by someone who's visiting this place on a regular basis. ",
      );
      if (t.budhere === true) {
        html('<br><br><strong>Bud:</strong> <em>(Laughs) You saw that big rat? Yo, not cool.</em> ');
      } else if (t.anselhere === true) {
        html(
          '<br><br><strong>Ansel:</strong> <em>' +
            "(Smiles) That's the alcove over there. Yep. Home sweet home. These plants weren't here back then though. Must be some raikan dude who's moved in.</em>" +
            ' ',
        );
      } else if (t.aydenhere === true) {
        html('<br><br><strong>Ayden:</strong> <em>You smell that, Commander? Something rotten.</em> ');
      } else if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>That smell… You feel it? Must be a corpse in here somewhere.</em> ');
      }
      html(
        '<br><br>' +
          ' Rhea suddenly stops at a richly-decorated wall and studies the intricate reliefs for a couple of minutes. <br>' +
          "<br><strong>Rhea:</strong> <em>I don't think this temple was built by Moon worshippers. Look.</em>" +
          '<br><br>',
      );
      if (s.aca >= 80) {
        html(
          '<div class="green">Successful Academic skill checker!</div><br><br><strong>You:</strong> <em>' +
            "Yes. You're right. I believe this is a Hindu temple, originally. With Muslim influences. If I recall correctly, this sacred place was once known as Gopala Mandir, before the wretched Moon brothers took over.</em>" +
            ' ',
        );
      } else {
        html(
          '<div class="red">Failed Academic skill checker!</div><br><br><strong>You:</strong> <em>' +
            'I have no idea. It does look strange though.</em> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " After making your way through a large antechamber, you suddenly hear strange noises coming from what must the temple's main hall. <br>" +
          '<br>' +
          ' Rhea moves forward, hugging the wall as she creeps toward the opening that overlooks a vast chamber centered around a pool filled with murky, green-tinged water. <br>' +
          '<br>' +
          ' What you see next fills you with cold, absolute terror. A naked woman is bathing in the pool together with two grotesque abominations that might once have been men. Their flesh is rotten and gray; their skin hardened like old stone. They can no longer form human words; only broken, inhuman moans escape them – sounds that could be twisted remnants of either pleasure or agony. <br>' +
          '<br> You also spot a barely-clothed man standing next to the pool, holding a primitive spear. <br>' +
          '<br><strong>Rhea:</strong> <em>' +
          'What… Oh, Lord, evil has nested in this water… but it shall drown in divine fire!</em><br><br>' +
          ' Rhea steps forward and enters the chamber of horror with a determined gaze! ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>Wait, we m…!</em><br><br>' +
          ' Rhea barges in, shouting like the crazed zealots her own Church fears: <br><br><em>' +
          ' Abominations, your wickedness ends beneath the Light! In the name of God and Jesus Christ, I command you back to the gates of hell!</em>' +
          '<br><br>',
      );
      if (t.budhere === true) {
        html(" <strong>Bud:</strong> <em>Crap! That girl's insane!</em> ");
      } else if (t.anselhere === true) {
        html(' <strong>Ansel:</strong> <em>No! Stupid, fucking girl! </em> ');
      } else if (t.aydenhere === true) {
        html(' <strong>Ayden:</strong> <em>(Readies his weapon) Not wise, sister!</em> ');
      } else if (t.genmerc !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Damn! Stupid girl.</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        " You quickly move forward and enter the chamber, even if you've obviously lost the moment of surprise. <br>" +
          '<br>' +
          " A second after you step into the large room, the spearman throws his weapon toward Rhea with inhuman strength, piercing the girl's chest. <br>" +
          '<br> Rhea stops in her steps and falls down, fatally injured. <br><br><strong>Woman:</strong> <em>' +
          'Fools! Children, take them! Pull them into the water!</em> ',
      );
      s.swordhit2 = true;
      text(' ');
      s.ouchpussy2 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      if (s.adpos2 !== 1) {
        text(' You rush over to Rhea after the fight is over and carefully pull the spear out of her body, ');
        if (s.ownstimb >= 1) {
          text("preparing one of your tendstims, hoping it's not too late.");
        } else {
          text(
            "cursing your lack of tendstims. There's no way she can survive this – considering the shaft has pierced her chest.",
          );
        }
        html(
          '<br><br>' +
            ' You gasp as you see how her wounds slowly close in front of you. Her eyes are flickering as she comes back to life – she is obviously in no need of healing. <br>' +
            '<br> It is nothing short of a miracle.  ',
        );
        if (t.cathere === true) {
          html(
            '<br><br><strong>Caitlin:</strong> <em>' +
              '(Whispers) This is incredible. Take a sample of her blood. Quickly. I have to study it.</em> ',
          );
        } else if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>This is… incredible. You see that?</em> ');
        }
        text(' ');
        if (s.medicine >= 40) {
          html(
            '<br><br><div class="green">Successful Medicine skill checker!</div>' +
              " You can take a sample of the girl's blood if you want to study her physical components further.",
          );
        }
        text(' ');
      } else {
        html(
          ' Rhea is still too disoriented to notice when you scope up some of her blood and place it in a small container. <br>' +
            '<br>',
        );
        s.take = 1;
        html(
          '<strong>Blood sample collected!</strong><br><br><strong>NOTE!</strong>' +
            " You need Caitlin's clinic in order to examine Rhea's blood sample.  ",
        );
        s.rheablood = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      if (s.adpos2 !== 1) {
        html(
          ' <strong>You:</strong> <em>' +
            "Are you okay? What just happened? That spear would be enough to kill a person in under 30 seconds. It's almost as if you never…</em>" +
            '<br><br><strong>Rhea:</strong> <em>' +
            '(Disoriented gaze) I… The… Are they driven… away? The abominations?</em><br><br><strong>' +
            'You:</strong> ',
        );
        el('em', {}, () => {
          if (s.mctraitgod >= 100) {
            text(
              "Praised be. This is a miracle. God shielded you, Rhea. There is no doubt anymore. You are a chosen one! And yes, we drove them back to the gates of hell. God's sword brough us victory.",
            );
          } else {
            text('Yes, the threat is gone. We destroyed them. ');
          }
        });
        html(
          '<br><br> Rhea blinks hard, trying to pull herself back to reality, her movements very unsteady. <br>' +
            '<br><strong>Rhea:</strong> <em>Saints be praised. I must…</em><br><br>' +
            ' The girl sinks to her knees, her words slipping out in a dazed, trembling prayer: <br><br><em>' +
            ' Thank you… for giving me strength when I had none. For guiding my hand, and keeping me from falling. May this victory bring light where there was only darkness. </em>' +
            '<br><br>',
        );
        if (t.budhere === true) {
          html(
            ' <strong>Bud:</strong> <em>' +
              'This was a classic witch hunt, yo. And successful. Give me five brother!</em> ',
          );
        } else if (t.anselhere === true) {
          html(
            ' <strong>Ansel:</strong> <em>' +
              "I'll never stay here again. That's for sure. Wouldn't mind banging that witch but bleh, bathing with… the living dead. Not my cup of tea.</em>" +
              ' ',
          );
        } else if (t.aydenhere === true) {
          html(' <strong>Ayden:</strong> <em>We should head back ASAP, Commander.</em> ');
        } else if (t.genmerc !== undefined) {
          text(' ');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>A real witch hunt. Never thought I'd experience one. </em> ");
        }
        text(' ');
      } else {
        html(
          ' Rhea is still too disoriented to notice when you scope up some of her blood and place it in a small container. <br>' +
            '<br>',
        );
        s.take = 1;
        html(
          '<strong>Blood sample collected!</strong><br><br><strong>NOTE!</strong>' +
            " You need Caitlin's clinic in order to examine Rhea's blood sample. ",
        );
        s.rheablood = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' You start to investigate the main hall and the adjacent alcoves. This place has obviously been inhabited for some time, equipped with fresh sleeping beds, a primitive altar with female figurines, various personal items and a sitting area lined by large pots containing food. <br>' +
          '<br> Rhea studies the dead spearmen, her breath gasping as she gently rolls one onto his back. <br>' +
          '<br><strong>Rhea:</strong> <em>' +
          "This is Lucas. Oh, Lord. And the other one. I think he's Rodan Johnson. These are the missing souls. We were too late.</em>" +
          '<br><br>' +
          ' Her gaze shifts to the corpses of the abominations floating in the murky pool. She shudders briefly, a flicker of recognition passing over her face – as if she understands, at last, who they were. <br>' +
          "<br> There's also an old, leatherbound book lying on the altar. <br><br><strong>" +
          'Power (Catholics):</strong><div class="red">-10.</div><br><br>',
      );
      s.faction.christian.power -= 10;
      include('Journal');
      text(' ');
      s.quest_catho10 = 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(' You spend some time studying the book. <br><br>');
      if (s.occult >= 40) {
        html(
          '<div class="green">Successful Occult skill checker!</div><br><br>' +
            " The book is dotted with unknown arcane symbols but thanks to your deep knowledge in the occult arts, you're able to make some sense out of them. <br>" +
            '<br>' +
            ' The symbols, combined with hastily written instructions involving drugs, sermons, sexual rituals and deep meditation sessions suggest that the book is a manual of some kind, primarily for female users. <br>' +
            '<br><strong>You:</strong> <em>' +
            "Interesting. We'll take this book to the Church. Maybe they can study it further.</em>    ",
        );
      } else {
        html(
          '<div class="red">Failed Occult skill checker!</div><br><br>' +
            ' The book is filled with strange, arcane symbols that make no sense to you. It seems to be more of a diary than a real occult book, its writings almost too sloppy to read. <br>' +
            '<br><strong>You:</strong> <em>' +
            "(Mutters) Gibberish. Let's take this to Father Marinelli. Maybe he knows what it is.</em> ",
        );
      }
      text(' ');
      s.sirenbook = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        ' <strong>Food rations (x66) added to Inventory!<br> Textiles (x5) added to Inventory!<br>' +
          ' Merchandise (x50) added to Inventory!<br> Rare artifacts (x2) added to Inventory!<br> </strong> ',
      );
      s.foodstuff += 66;
      text(' ');
      s.textile += 5;
      text(' ');
      s.swag += 50;
      text(' ');
      s.ownartifact3 += 2;
      text(' ');
      s.take = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 71) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' Caitlin examines the blood sample taken from Rhea after defeating the terror at the waning moon. <br>' +
          '<br><strong>Caitlin:</strong> <em>' +
          ' Alright, Sir. Let’s see what this tells us. It’s still fresh and shows no signs of contamination.</em>' +
          '<br><br>' +
          ' She walks over to the barely-portable hematology analyzer, a 23rd century relic from the pre-Severance era that has been retrofitted with post-Severance technology. <br>' +
          '<br><strong>Caitlin:</strong> <em>' +
          ' This should, hopefully, give us a full analysis of her blood. I mostly use it to identify diseases and detect early signs of degenerative conditions but it should be enough.</em>' +
          '  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        ' Caitlin slides the sample tray into the machine and powers it on. Five minutes later, the analyzer begins spitting data onto its monochrome display. She carefully records each line, comparing her notes against a well-worn reference chart. <br>' +
          '<br>' +
          ' After another 20 minutes, the machine suddenly starts beeping, and a new alert flashes across the monochrome screen – an anomaly warning. Caitlin straightens up at once, her eyes narrowing as she leans in to study the unexpected readings. <br>' +
          "<br><strong>Caitlin:</strong> <em>Interesting. I've not seen anything like it before.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>Please, explain. What have you found?</em><br><br><strong>' +
          'Caitlin:</strong> <em>' +
          "Her blood is saturated with microscopic constructs, but not of any design I recognize. They're integrated into her cells, reinforcing tissue structure and accelerating regeneration. Sir… this isn't natural. Not even in pre-Severance terms.  <br>" +
          '<br>' +
          " There seems to be foreign cell clusters circulating through her bloodstream; self-replicating, adaptive. They're repairing damage before it properly registers. Whatever these things are, they're rewriting her biology on the go. Fascinating. I'm reading three distinct types of anomalies in her bloodstream. One set seems to handle tissue repair, another monitors and stabilizes her vitals, and the third… I can't classify. It's doing something more complex: adaptive, maybe even directive. They're almost acting like rapid cancer cells, but they're definitely not cancer.  <br>" +
          '<br>' +
          ' May I ask… where is this girl from? Has she ever mentioned any unusual lineage or circumstances of birth? </em>' +
          '<br><br><strong>You:</strong> <em>' +
          "She's nothing more than a peasant girl from Arvannis. Raised in the countryside, lived a quiet life. She's never shown anything strange until recently – not that she ever told me. She's just… ordinary. Or she was.</em>" +
          '<br><br><strong>Caitlin:</strong> <em>' +
          'A peasant girl, you say… That makes this all the more extraordinary. If she really is from a quiet countryside life, how did these get into her? Were they inherited, implanted, or something she was exposed to without knowing? I need to know everything about her environment, her upbringing – every detail could explain this anomaly.</em>' +
          '<br><br><strong>You:</strong> <em>' +
          "I don't know much about her, Caitlin. She's quiet about her past, and secretive about her life… except for her faith. Her devotion to God is the only thing she's been truly articulate about. </em>" +
          '<br><br>' +
          " Caitlin sighs, as if she's seeing something extraordinary that is just out of her reach.  <br><br>" +
          '<strong>Caitlin:</strong> ',
      );
      el('em', {}, () => {
        text(
          "In all my years of study, I've never seen anything quite like this… Her blood – it's almost alive in ways I can't fully measure. I'll run more tests and dig deeper, but I suspect it won't tell us everything. Let me know if you uncover anything else about her, ",
        );
        show(s.pcFirstName, '$pcFirstName');
        text('. This… this could be almost as significant as the cure for fetid blindness.');
      });
      html(
        "<br><br><strong>You:</strong> <em>I'll keep you updated.</em><br><br> Caitlin's <strong>" +
          'Affection (+2)</strong> and <strong>Respect (+2)</strong> toward you have increased! ',
      );
      s.npc.av13.masterlove += 2;
      text(' ');
      s.npc.av13.respect += 2;
      text(' ');
      s.missiontake = true;
      text(' ');
      s.rheablood = 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 72) {
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Strip, Caitlin. I want you. Now!');
        }
        text(' ');
        if (t.ran === 2) {
          text("You're not leaving this room until I've fucked you, Caitlin. Strip. ");
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "You're gonna leave this room with my cum wetting those tight panties of yours. Strip. I won't take no for an answer.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('I want to fuck you, Caitlin. That dress of yours is so hot. I can barely contain myself.');
        }
        text(' ');
        if (t.ran === 5) {
          text("I'm gonna examine you, Caitlin. Strip, and get up on the table.");
        }
        text(' ');
      });
      html('<br><br>');
      if (s.npc.av13.likesadist >= 60) {
        html(' Caitlin smiles, obviously aroused by your dominant ways.  <br><br><strong>Caitlin:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("And I want you, Sir. I'll get naked right away.");
          }
          text(' ');
          if (t.ran === 2) {
            text("Oh. I like when you're commanding me, Sir.");
          }
          text(' ');
          if (t.ran === 3) {
            text("(Smiles) And you're definitely not getting a no from me, Sir.");
          }
          text(' ');
          if (t.ran === 4) {
            text("I never thought you'd ask (starts removing her clothes).");
          }
          text(' ');
          if (t.ran === 5) {
            text('(Starts to strip suggestively) Alright, Sir. Be thorough. ');
          }
          text(' ');
        });
        text(' ');
      } else if (s.npc.av13.willpower <= 4) {
        html(
          " Caitlin shoots you a nervous gaze but doesn't seem to oppose your suggestion. <br><br><strong>" +
            'Caitlin:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Oh, but my visitors… Alright, Sir. I will. I know it's my duty.");
          }
          text(' ');
          if (t.ran === 2) {
            text("Ehh… Okay. Of course, Sir. I know it's my duty.");
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "(Long silence) Alright, I know it's my duty to pleasure you, Sir. Just… please, we have to keep quiet. ",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text('Of… Of course, ');
            show(s.npc.av13.callname, '$npc.av13.callname');
            text(". I'll get naked right away.");
          }
          text(' ');
          if (t.ran === 5) {
            text("There? Oh, okay. Of course, Master. I'll get naked and ready myself.");
          }
          text(' ');
        });
        text(' ');
      } else {
        html(' Caitlin smiles at you, with a faint hint of hesitation. <br><br><strong>Caitlin:</strong>  ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Ehh. I don't know, dear. What about my clients? Well, alright, if we're really quiet. ");
          }
          text(' ');
          if (t.ran === 2) {
            text("Eh… Okay, I know it's my duty dear. But… please be quiet. There's a client just behind the door.");
          }
          text(' ');
          if (t.ran === 3) {
            text('That sounds messy. Well, alright, if you promise to be quiet. Give me one second.');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'Maybe I should start wearing normal lab coats then. (Smiles) alright, just because I love you. Give me a couple of seconds.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "Oh… Well, I don't exactly hate the idea but… We have to be careful, okay? And quiet. There's a client just outside the door.",
            );
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br> Caitlin obeys your command and stands naked and ready after a short moment. ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "Alright, dear. Why don't you get up on the table so I can examine you. You'd have to strip first, of course.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text("Let's do it. In here. Yes, you know exactly what I mean, dear.");
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'I want to make love to you. Please, it would be really hot doing it here, inside the examination room.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "Why don't the two of us get naked and make love here, in the examination room. Yes, you heard me, dear. I promise you'll enjoy it.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text("You and me, naked, on that table over there. What do you say? I promise I'll stay quiet.");
        }
        text(' ');
      });
      html('<br><br> Caitlin smiles ');
      if (s.npc.av13.masterlove <= 49) {
        text('(fakely)');
      }
      html(' and responds after a short moment of hesitation: <br><br>');
      el('em', {}, () => {
        text(' ');
        if (s.npc.av13.masterlove >= 75 || s.npc.av13.likesadist >= 60) {
          text(' ');
          if (t.ran === 1) {
            text('Oh. Okay. (Smiles) Why not. We have to test the quality of that table anyway. ');
          }
          text(' ');
          if (t.ran === 2) {
            text("(Laughs) Okay. You caught me on a good day. I'll undress. Give me a second.");
          }
          text(' ');
          if (t.ran === 3) {
            text("(Smiles) You're definitely not getting a no from me, Sir.");
          }
          text(' ');
          if (t.ran === 4) {
            text("I'm happy you asked. Just give me a second.");
          }
          text(' ');
          if (t.ran === 5) {
            text('Oh, well, why not (wink). Just let me get out of these clothes. Examine me thoroughly now, okay?');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text("Oh, okay, Master. I'll make myself ready.");
          }
          text(' ');
          if (t.ran === 2) {
            text("Of course Sir, you're the owner of this clinic. I am but your humble servant.");
          }
          text(' ');
          if (t.ran === 3) {
            text("Oh, well, this is your clinic after all. You own it. And me. I'll make myself ready.");
          }
          text(' ');
          if (t.ran === 4) {
            text("Of… Of course, Master. I'll strip right away.");
          }
          text(' ');
          if (t.ran === 5) {
            text('I am your servant, Master. Just give a minute to undress.');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br> Caitlin is standing naked and ready after a short moment. ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.adpos2 === 1) {
        html(
          " You grab Caitlin by her hips and lift the girl's naked body up onto the examination table before plowing your throbbing hardon deep into her womb.  <br>" +
            '<br>' +
            " The next fifteen minutes are rough – you dominate Caitlin with an endless flurry of hard thrusts that make it hard for the girl to keep quiet. The girl's nervousness of being discovered cause her to tighten up, which further fuels your lust as her pussy lips squirm around your manhood in delightful cramps. ",
        );
        s.npc.av13.pussywear += 15;
        s.npc.av13.tempstamina -= 2;
        s.stampoints -= 2;
        if (s.npc.av13.pussyxp <= 49) {
          s.npc.av13.health -= 1;
        }
        html('<br><br>');
        if (s.npc.av13.likesadist >= 60) {
          html(" Caitlin's <strong>Affection (+2)</strong> toward you has increased! ");
          s.npc.av13.masterlove += 2;
          text(' ');
        } else if (s.npc.av13.masterlove >= 75) {
          html(
            " Caitlin's <strong>Stress (+2)</strong> and <strong>Affection (+1)</strong>" +
              ' toward you have increased! ',
          );
          s.npc.av13.masterlove += 1;
          text(' ');
          s.npc.av13.stress += 2;
          text(' ');
        } else {
          html(
            " Caitlin's <strong>Stress (+4)</strong> and <strong>Affection (-2)</strong>" +
              ' toward you have been modified! ',
          );
          s.npc.av13.masterlove -= 2;
          text(' ');
          s.npc.av13.stress += 4;
          text(' ');
        }
        text(' ');
      } else {
        text(
          " You give Caitlin a kiss before lifting her petite body up onto the examination table. After gently caressing the girl's pussy and overwhelming her breasts with kisses, you push your ",
        );
        if (s.cock >= 3) {
          text('huge');
        }
        html(
          ' manhood deep inside her womb. <br><br>' +
            " The next fifteen minutes are as intense as they are loving, your naked bodies wet from sweat, while Caitlin does her best to keep herself from moaning out too loud, nervous she'll disturb potential visitors or other nurses that are currently working at the clinic. ",
        );
        s.npc.av13.pussywear += 5;
        html('<br><br>');
        if (s.npc.av13.likesadist >= 60) {
          html(" Caitlin's <strong>Affection (+1)</strong> toward you has increased! ");
          s.npc.av13.masterlove += 1;
          text(' ');
        } else if (s.npc.av13.masterlove >= 75) {
          html(
            " Caitlin's <strong>Stress (+2)</strong> and <strong>Affection (+2)</strong>" +
              ' toward you have increased! ',
          );
          s.npc.av13.masterlove += 2;
          text(' ');
          s.npc.av13.stress += 2;
          text(' ');
        } else {
          html(
            " Caitlin's <strong>Stress (+3)</strong> and <strong>Affection (-1)</strong>" +
              ' toward you have been modified! ',
          );
          s.npc.av13.masterlove -= 1;
          text(' ');
          s.npc.av13.stress += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' You push yourself into Caitlin one last time and fill her pussy with ');
      if (s.cum >= 3) {
        text('eight');
      } else {
        text('four');
      }
      html(
        ' loads of hot cum that immediately start to trail down her inner thighs, leaving the examination sheet soiled with your manjuices.  <br>' +
          '<br>' +
          ' You eventually pull away from her shivering body, placing yourself on one of the chairs in the room. <br>' +
          '<br><strong>Caitlin:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.npc.av13.masterlove >= 75 || s.npc.av13.likesadist >= 60) {
          text(' ');
          if (t.ran === 1) {
            text('(Panting) Oh… Moons… That was…');
          }
          text(' ');
          if (t.ran === 2) {
            text('(Pants heavily)');
          }
          text(' ');
          if (t.ran === 3) {
            text("Wow… You're so… fulfilling, Sir…");
          }
          text(' ');
          if (t.ran === 4) {
            text('Thank you… Dear… That was… great.');
          }
          text(' ');
          if (t.ran === 5) {
            text("(Moans loudly) Aww, crap… Why can't I never be quiet when we're doing it…");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('(Inaudible moans)');
          }
          text(' ');
          if (t.ran === 2) {
            text('(Faint moans)');
          }
          text(' ');
          if (t.ran === 3) {
            text('Ooh… Look at all the mess…');
          }
          text(' ');
          if (t.ran === 4) {
            text('I… I think something broke in the cabinet, Sir…');
          }
          text(' ');
          if (t.ran === 5) {
            text('I need to… take a shower…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.npc.av13.pussyxp <= 79) {
        html("<br><br> Caitlin's <strong>Vaginal skill (+1)</strong> has increased! ");
        s.npc.av13.pussyxp += 1;
        text(' ');
      }
      text(' ');
      s.npc.av13.tempstamina -= 4;
      text(' ');
      s.stampoints -= 4;
      text(' ');
      s.npc.av13.cumpussy += 1;
      text(' ');
      s.npc.av13.seload += 2;
      text(' ');
      s.npc.av13.hygiene -= 5;
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 73) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing at the entrance of a small cave. There's a sharp, acrid smell coming from within, strong enough to cause your eyes to water. <br>" +
          '<br>',
      );
      if (s.quest_centi >= 1) {
        text(' You can hear the haunted clattering from the huge insects coming from inside. ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>Here we go again, Commander.</em> ');
        }
        text(' ');
        if (t.kansashere === true && t.genmerc !== 'Kansas') {
          html("<br><br><strong>Kansas:</strong> <em>They won't stand a chance this time, brother.</em> ");
        }
        text(' ');
      } else {
        text("  The air feels heavy, and there's a quiet clattering in the distance that you can't place. ");
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>What is that… Sounds almost like… like stones hitting stones?</em> ');
        }
        text(' ');
        if (t.kansashere === true && t.genmerc !== 'Kansas') {
          html(
            '<br><br><strong>Kansas:</strong> <em>' +
              'Another grand adventure awaits us, brother. The bloated Spheremasters of USS Seneca are really missing out on the true jewels of Raana.</em>' +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.quest_centi = 2;
      html(
        " The clattering has turned silent and you're able to survey the cave. <br><br>" +
          ' It consists of one big room, with small, burrowing tunnels leading away into unknown abysses. <br>' +
          '<br>' +
          ' The floor is covered with skeletons, human and inhuman, as well as a range of weaponry, artifacts and other merchandise.  ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(
            'I hope that was all of them. Look. Adventurers and mountaineers seem to have been their top menu choice. ',
          );
          t.men = true;
        });
        text(' ');
      }
      text(' ');
      if (t.kansashere === true && t.genmerc !== 'Kansas') {
        html('<br><br><strong>Kansas:</strong> ');
        el('em', {}, () => {
          html('Hell yes! We did it, brothers! <br><br>Take the whole haul, ');
          show(s.pcFirstName, '$pcFirstName');
          text("  - I'm already loaded. Just promise me a proper party when we get back. ");
          if (t.men === true) {
            text("(chuckles) And we'll leave the adventurers off the menu.");
          }
        });
        text(' ');
      }
      text(' ');
      if (t.cleahere === true) {
        html(
          '<br><br><strong>Clea:</strong> <em>' +
            "I believe those are called noxipedes. I've heard stories about them before – a scavenger's worst nightmare. Their chitin hide is almost impossible to pierce without high-grade weaponry.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong> Automatic rifle added to Inventory!<br> R55 revolver added to Inventory!<br>' +
          ' Merchandise (x124) added to Inventory!<br> Gold (x4) added to Inventory!<br>' +
          ' Uncommon artifacts (x6) added to Inventory!<br> Rare artifacts (x3) added to Inventory!<br>' +
          ' </strong> ',
      );
      s.ownautorifle += 1;
      text(' ');
      s.ownr55 += 1;
      text(' ');
      s.swag += 124;
      text(' ');
      s.gold += 4;
      text(' ');
      s.ownartifact2 += 6;
      text(' ');
      s.ownartifact3 += 3;
      text(' ');
      s.take = true;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.m3scaving === 74) {
    text(' ');
    t.cost = 0;
    text(' ');
    t.inflcost = 0;
    text(' ');
    t.boost = 0;
    text(' ');
    t.bribe = 0;
    text(' ');
    t.pow = 0;
    text(' ');
    t.credy = 0;
    text(' ');
    t.palcredy = 0;
    text(' ');
    t.dis = 1;
    text(' ');
    t.rank = 0;
    text(' ');
    t.dev = 0;
    text(' ');
    include('MCClothes');
    text(' ');
    t.base = s.manipulate;
    text(' ');
    t.base += s.masterint;
    text(' ');
    t.base += t.mastercharm;
    text(' ');
    t.base /= 3;
    text(' ');
    t.base = Math.round(t.base);
    text(' ');
    if (t.base >= 130) {
      t.base = 130;
    }
    text(' ');
    if (s.mcpower <= 29) {
      t.base -= 25;
      t.pow -= 25;
    }
    text(' ');
    if (s.mcpower >= 2000) {
      t.base += 4;
      t.pow += 4;
    }
    text(' ');
    if (s.mcpower >= 10000) {
      t.base += 4;
      t.pow += 4;
    }
    text(' ');
    if (s.mcpower >= 15000) {
      t.base += 8;
      t.pow += 8;
    }
    text(' ');
    if (s.mctraitgod >= 75) {
      t.base += 20;
    }
    text('   ');
    if (s.mctrait_cathleader >= 100) {
      t.base += 20;
    }
    text(' ');
    if (s.credit >= 25000) {
      t.base += 2;
      t.credy += 2;
    }
    text(' ');
    if (s.credit >= 1000000) {
      t.base += 5;
      t.credy += 5;
    }
    text(' ');
    if (s.adpos3 === 1) {
      t.bribe += 50000;
      t.boost += 15;
    }
    text(' ');
    if (s.adpos4 === 1) {
      t.inflcost += 10000;
      t.boost += 15;
    }
    text('  ');
    if (s.masterfilth <= 49 && s.masterfilth >= 25) {
      t.base -= 15;
      t.dirty = 1;
      t.dirtbase = -15;
    }
    text(' ');
    if (s.masterfilth <= 24 && s.masterfilth >= 5) {
      t.base -= 30;
      t.dirty = 2;
      t.dirtbase = -30;
    }
    text(' ');
    if (s.masterfilth <= 4) {
      t.base -= 45;
      t.dirty = 3;
      t.dirtbase = -45;
    }
    text('  ');
    if (s.faction.christian.standing <= 10) {
      t.rank -= 15;
    }
    text(' ');
    if (s.faction.christian.standing <= 14) {
      t.rank -= 5;
    }
    text(' ');
    if (s.faction.christian.standing <= 19) {
      t.rank -= 5;
    }
    text(' ');
    if (s.faction.christian.standing >= 25) {
      t.rank += 5;
    }
    text(' ');
    if (s.faction.christian.standing >= 40) {
      t.rank += 5;
    }
    text(' ');
    if (s.faction.christian.standing >= 60) {
      t.rank += 15;
    }
    text('  ');
    if (s.faction.christian.standing >= 75) {
      t.rank += 15;
    }
    text('  ');
    if (s.mcrel.devotion <= 19) {
      t.dev -= 25;
    }
    text(' ');
    if (s.mcrel.devotion <= 29) {
      t.dev -= 25;
    }
    text(' ');
    if (s.mcrel.devotion <= 59) {
      t.dev -= 15;
    }
    text(' ');
    if (s.mcrel.devotion >= 90) {
      t.dev += 5;
    }
    text(' ');
    if (s.mcrel.devotion >= 100) {
      t.dev += 5;
    }
    text(' ');
    if (s.mcrel.devotion >= 130) {
      t.dev += 5;
    }
    text('  ');
    if (s.adpos2 === 1) {
      text(' ');
      t.inflcost += 7500;
      text(' ');
      t.base += 5;
      text(' ');
      if (s.faction.christian.depravity >= 50) {
        t.base -= 25;
      }
      text(' ');
      if (s.faction.christian.depravity >= 25) {
        t.base -= 25;
      }
      text(' ');
      if (s.faction.christian.depravity <= 7) {
        t.base -= 15;
      }
      text(' ');
      if (s.faction.christian.depravity <= 5) {
        t.base -= 25;
      }
      text(' ');
      if (s.faction.christian.depravity <= 0) {
        t.base -= 2500;
      }
      text(' ');
      if (s.faction.ikaanos.corruption >= 90) {
        t.base -= 15;
      }
      text(' ');
      if (s.faction.ikaanos.corruption >= 60) {
        t.base -= 15;
      }
      text(' ');
      if (s.faction.ikaanos.corruption <= 24) {
        t.base += 25;
      }
      text(' ');
      if (s.faction.ikaanos.corruption <= 9) {
        t.base += 25;
      }
      text(' ');
    }
    text('  ');
    if (s.adpos2 === 2) {
      text(' ');
      t.inflcost += 15000;
      text(' ');
      t.base -= 15;
      text(' ');
      if (s.faction.christian.standing >= 90) {
        t.base -= 75;
      }
      text(' ');
      if (s.faction.christian.standing >= 70) {
        t.base -= 65;
      }
      text(' ');
      if (s.faction.christian.standing >= 50) {
        t.base -= 45;
      }
      text(' ');
      if (s.faction.christian.standing >= 25) {
        t.base -= 35;
      }
      text(' ');
      if (s.faction.christian.standing <= 12) {
        t.base += 10;
      }
      text(' ');
      if (s.faction.christian.standing <= 10) {
        t.base += 15;
      }
      text(' ');
      if (s.quest_catho2 >= 6) {
        t.base += 5;
      }
      text(' ');
      if (s.quest_catho3 >= 6) {
        t.base += 5;
      }
      text(' ');
      if (s.quest_catho4 >= 6) {
        t.base += 5;
      }
      text(' ');
      if (s.quest_catho5 >= 6) {
        t.base += 5;
      }
      text(' ');
      if (s.quest_catho6 >= 6) {
        t.base += 5;
      }
      text(' ');
      if (s.quest_catho7 >= 6) {
        t.base += 5;
      }
      text(' ');
      if (s.quest_catho8 >= 6) {
        t.base += 5;
      }
      text(' ');
      if (s.quest_catho9 >= 6) {
        t.base += 5;
      }
      text(' ');
      if (s.quest_catho10 >= 6) {
        t.base += 5;
      }
      text(' ');
    }
    text('  ');
    if (s.adpos2 === 3) {
      text(' ');
      t.inflcost += 7500;
      text(' ');
      t.base -= 25;
      text(' ');
      if (s.faction.christian.depravity >= 75) {
        t.base -= 200;
      }
      text(' ');
      if (s.faction.christian.depravity >= 50) {
        t.base -= 80;
      }
      text(' ');
      if (s.faction.christian.depravity >= 25) {
        t.base -= 40;
      }
      text(' ');
      if (s.faction.christian.depravity >= 15) {
        t.base -= 25;
      }
      text(' ');
      if (s.faction.christian.depravity >= 10) {
        t.base -= 10;
      }
      text(' ');
      if (s.faction.christian.depravity <= 7) {
        t.base += 15;
      }
      text(' ');
      if (s.faction.ikaanos.corruption >= 90) {
        t.base += 15;
      }
      text(' ');
      if (s.faction.ikaanos.corruption >= 60) {
        t.base += 15;
      }
      text(' ');
      if (s.faction.ikaanos.corruption <= 24) {
        t.base -= 25;
      }
      text(' ');
      if (s.faction.ikaanos.corruption <= 9) {
        t.base -= 25;
      }
      text(' ');
    }
    text('  ');
    if (s.adpos2 === 4) {
      text(' ');
      t.inflcost += 1500;
      text(' ');
      t.base += 15;
      text(' ');
      if (s.faction.christian.money >= 1500000) {
        t.base += 20;
      }
      text(' ');
      if (s.faction.christian.power >= 750) {
        t.base += 10;
      }
      text(' ');
      if (s.faction.christian.power >= 500) {
        t.base += 10;
      }
      text(' ');
      if (s.faction.christian.power <= 249) {
        t.base -= 10;
      }
      text(' ');
      if (s.faction.christian.money <= 400000) {
        t.base -= 100;
      }
      text(' ');
      if (s.faction.christian.money <= 100000) {
        t.base -= 100;
      }
      text(' ');
    }
    text('  ');
    if (s.adpos2 === 5) {
      text(' ');
      t.inflcost += 7500;
      text(' ');
      t.base -= 15;
      text(' ');
      if (s.faction.christian.money >= 1500000) {
        t.base += 20;
      }
      text(' ');
      if (s.faction.christian.money <= 300000) {
        t.base -= 100;
      }
      text(' ');
      if (s.faction.christian.power >= 1250) {
        t.base -= 60;
      }
      text(' ');
      if (s.faction.christian.power >= 1000) {
        t.base -= 40;
      }
      text(' ');
      if (s.faction.christian.power >= 750) {
        t.base -= 30;
      }
      text(' ');
      if (s.faction.christian.power <= 499) {
        t.base += 15;
      }
      text(' ');
      if (s.faction.christian.power <= 199) {
        t.base += 15;
      }
      text(' ');
      if (s.faction.ikaanos.control >= 90) {
        t.base -= 65;
      }
      text(' ');
      if (s.faction.ikaanos.control >= 60) {
        t.base -= 25;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 24) {
        t.base += 25;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 9) {
        t.base += 25;
      }
      text(' ');
    }
    text('  ');
    if (s.adpos2 === 7) {
      text(' ');
      t.inflcost += 7500;
      text(' ');
      t.base += 15;
      text(' ');
      if (s.faction.christian.money >= 1500000) {
        t.base += 20;
      }
      text(' ');
      if (s.faction.christian.money <= 300000) {
        t.base -= 150;
      }
      text(' ');
      if (s.faction.christian.power >= 1250) {
        t.base += 60;
      }
      text(' ');
      if (s.faction.christian.power >= 1000) {
        t.base += 40;
      }
      text(' ');
      if (s.faction.christian.power >= 750) {
        t.base += 30;
      }
      text(' ');
      if (s.faction.christian.power <= 199) {
        t.base -= 15;
      }
      text(' ');
      if (s.faction.ikaanos.control >= 90) {
        t.base += 25;
      }
      text(' ');
      if (s.faction.ikaanos.control >= 60) {
        t.base += 15;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 24) {
        t.base -= 25;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 9) {
        t.base -= 65;
      }
      text(' ');
    }
    text(' ');
    if (s.action === 0) {
      html(
        '<br>' +
          ' The Apostolic Council, the body entrusted with overseeing The Mother Church, convenes once every seven days to deliberate on matters of doctrine, governance and the welfare of the congregation. <br>' +
          '<br><strong>Days until next meeting:</strong> ',
      );
      if (s.apodays === 0) {
        text('Today (between 3 pm and 5 pm)!');
      } else {
        show(s.apodays, '$apodays');
        text(' (between 3 pm and 5 pm).');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 1) {
      html('<div class="tex6px"><br></div>');
      el('div', { class: 'row ulsmall' }, () => {
        if (s.adpos2 !== 1) {
          link('Anti Depravity', 'M3Scaving', () => {
            s.adpos2 = 1;
          });
        } else {
          html('<p class="ulsmallselect">anti depravity</p>');
        }
        text(' ');
        if (s.adpos2 !== 3) {
          link('Pro Depravity', 'M3Scaving', () => {
            s.adpos2 = 3;
          });
        } else {
          html('<p class="ulsmallselect">pro depravity</p>');
        }
        text(' ');
        if (s.adpos2 !== 5) {
          link('Pro Military', 'M3Scaving', () => {
            s.adpos2 = 5;
          });
        } else {
          html('<p class="ulsmallselect">pro military</p>');
        }
        text(' ');
        if (s.adpos2 !== 7) {
          link('Pro Civilian', 'M3Scaving', () => {
            s.adpos2 = 7;
          });
        } else {
          html('<p class="ulsmallselect">pro civilian</p>');
        }
      });
      html('<br>');
      el('div', { class: 'row ulsmall' }, () => {
        if (s.adpos2 !== 2) {
          link('Standing (+)', 'M3Scaving', () => {
            s.adpos2 = 2;
          });
        } else {
          html('<p class="ulsmallselect">standing (+)</p>');
        }
        text(' ');
        if (s.adpos2 !== 4) {
          link('Trade (+)', 'M3Scaving', () => {
            s.adpos2 = 4;
          });
        } else {
          html('<p class="ulsmallselect">trade (+)</p>');
        }
        text(' ');
        if (s.adpos2 !== 6 && s.goooo === true) {
          link('Something+', 'M3Scaving', () => {
            s.adpos2 = 6;
          });
        } else {
          html('<p class="ulsmallused">empty slot</p>');
        }
        text(' ');
        if (s.adpos2 !== 8 && s.goooo === true) {
          link('Something+', 'M3Scaving', () => {
            s.adpos2 = 8;
          });
        } else {
          html('<p class="ulsmallused">empty slot</p>');
        }
      });
      html('<br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft ulsmall' }, () => {
          html('<strong>- BOOSTERS -</strong><br><div class="tex5px"><br></div>');
          if (s.adpos4 !== 1 && s.credit >= 20000) {
            link('influence (-10k)', 'M3Scaving', () => {
              s.adpos4 = 1;
            });
          } else if (s.adpos4 === 1) {
            html('<p class="ulsmallselect">influence (-10k)</p>');
          } else if (s.credit <= 19999) {
            html('<p class="ulsmallused">influence (-10k)</p>');
          }
          html('<div class="tex3px"><br></div>');
          if (s.adpos3 !== 1 && s.cash >= 50000) {
            link('bribe (-$50k)', 'M3Scaving', () => {
              s.adpos3 = 1;
            });
          } else if (s.adpos3 === 1) {
            html('<p class="ulsmallselect">bribe (-$50k)</p>');
          } else if (s.cash <= 49999) {
            html('<p class="ulsmallused">bribe (-$50k)</p>');
          }
          html('<div class="tex10px"><br></div>');
          link('reset', 'M3Scaving', () => {
            s.adpos3 = 0;
            s.adpos = 0;
            s.adpos4 = 0;
          });
          html('<div class="tex3px"><br></div>');
          if (t.inflcost > s.credit) {
            html('<div class="tex10px"><br></div><strong><em>Insufficient Influence!</em></strong> ');
          } else {
            text(' ');
            if (s.adpos2 >= 1) {
              link('BEGIN!', 'M3Scaving', () => {
                s.action = 3;
              });
            } else {
              html('<p class="ulsmallused">BEGIN!</p>');
            }
            text(' ');
          }
        });
        el('div', { class: 'vendorleft center' }, () => {
          el('div', { class: 'row left' }, () => {
            html(
              '<div class="nameholder1 padd20right"> <strong>INFLUENCE:</strong><br> <strong>CASH:</strong><br>' +
                ' </div>',
            );
            el('div', { class: 'valueholder padd40left' }, () => {
              if (t.inflcost >= 1) {
                text('-');
              }
              print(setup.formatNumber(t.inflcost));
              html('.<br>');
              if (t.bribe >= 1) {
                el('div', { class: 'red' }, () => {
                  text('-$');
                  print(setup.formatNumber(t.bribe));
                  text('.');
                });
              } else {
                text('$0.');
              }
            });
          });
          el('div', { class: 'left padd40left' }, () => {
            html('<div class="tex12px"><br></div>');
            el('li', {}, () => {
              el('strong', {}, () => {
                action('Base chance:', () => {
                  s.tutorial = 363;
                  popup('QuestTexts');
                });
              });
              text(' ');
              show(t.base, '_base');
              text('.');
            });
            el('li', {}, () => {
              html('<strong>Standing bonus:</strong> ');
              if (t.rank < 0) {
                el('div', { class: 'red' }, () => {
                  show(t.rank, '_rank');
                  text('.');
                });
              } else if (t.rank >= 1) {
                el('div', { class: 'green' }, () => {
                  text('+');
                  show(t.rank, '_rank');
                  text('.');
                });
              } else {
                show(t.rank, '_rank');
                text('.');
              }
            });
            el('li', {}, () => {
              html('<strong>Devotion modifier:</strong> ');
              if (t.dev < 0) {
                el('div', { class: 'red' }, () => {
                  show(t.dev, '_dev');
                  text('.');
                });
              } else if (t.dev >= 1) {
                el('div', { class: 'green' }, () => {
                  text('+');
                  show(t.dev, '_dev');
                  text('.');
                });
              } else {
                show(t.dev, '_dev');
                text('.');
              }
            });
            el('li', {}, () => {
              html('<strong>From boosters:</strong> ');
              if (t.boost >= 1) {
                el('div', { class: 'green' }, () => {
                  text('+');
                  show(t.boost, '_boost');
                  text('.');
                });
              } else {
                show(t.boost, '_boost');
                text('.');
              }
            });
            if (s.mctraitgod >= 100) {
              html('<li><strong>God\'s Chosen:</strong> <div class="green">+20.</div></li>');
            }
            text(' ');
            if (s.mctrait_cathleader >= 100) {
              html('<li><strong>Three Wise:</strong> <div class="green">+20.</div></li>');
            }
          });
        });
      });
    }
    text('   ');
    if (s.action === 3) {
      text(' ');
      s.apodays = 7;
      text(' ');
      addhours(3);
      text(' ');
      s.daycount += 30;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = t.base;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 35;
      text('  ');
      if (s.diff >= 3) {
        s.chance -= 30;
      }
      text('  ');
      t.event = true;
      text(' ');
      s.chance += t.rank;
      text(' ');
      s.chance += t.dev;
      text(' ');
      s.chance += t.boost;
      text(' ');
      if (t.inflcost >= 1) {
        text(' ');
        s.credit -= t.inflcost;
        text(' ');
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.credit -= 10000;
      }
      text('   ');
      if (t.bribe >= 1) {
        text(' ');
        t.bribe /= 2;
        text(' ');
        s.cash -= 50000;
        text('  ');
        if (s.faction.ikaanos.corruption >= 90 || s.faction.christian.power <= 199) {
          text(' ');
          t.bribe *= 0.75;
        }
        text(' ');
        t.bribe = Math.round(t.bribe);
        text(' ');
        if (t.bribe >= 1) {
          text(' ');
          s.faction.christian.money += t.bribe;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.adpos2 === 1) {
        text(' ');
        t.ran = random(1, 10);
        html(
          " While not proclaiming your devotion, you strive earnestly to fortify the Church's ethical core by addressing matters that strengthen its teachings and stops the flow of depravity coming from the city around you. <br>" +
            '<br><strong>You:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Blessed be those who strengthen the walls of righteousness, for their labor shall not be in vain.');
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'The Lord seeth the faithful and commendeth their steadfast hearts. Let not the taint of Raana fool us.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'May the light of virtue shine upon those who guide others in the ways of truth. We are tested, fully and vigorously, by the Lord. ',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'He that upholds the law of the Lord shall find his path made straight. We cannot let our brothers and sisters fall into temptation.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "Rejoice in the works of the upright and pure, for they bring glory unto the Lord's kingdom on Raana.",
            );
          }
          text(' ');
          if (t.ran === 6) {
            text(
              'The hand that preserves holiness is blessed beyond measure. We must, with the Iron Hand, uphold the pure virtues of our Lord.',
            );
          }
          text(' ');
          if (t.ran === 7) {
            text(
              'Faithful are those who labor in service of the sacred, and their reward endureth. The taint of Raana can not be made the victor.',
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              'Let none falter in defending virtue, brothers and fathers, for their deeds are seen in Heaven. We must stride forward, steadfast and virtuous. The Lord sees us. Today, we must make the right decisions. ',
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              'The righteous heart bringeth peace and order where chaos might rise. Know that, brothers, and know that the Lord sees us today, and what we choose to enact.',
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              "He that walketh in the path of the Lord shall find favor and strength in all things. That path must be truthful and virtuous, however, and it is up to us, The Church's governors, to rake that path for our sheep. ",
            );
          }
          text(' ');
        });
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              ' Your resounding voice is clearly heard and leave a lasting impression upon the governors of the Church. <br>' +
              '<br><strong>Depravity (Catholics):</strong><div class="red">-1.</div>',
          );
          s.faction.christian.depravity -= 1;
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " Unfortunately, you're talking to deaf ears and fail to affect the Church's governing body today. ",
          );
        }
        text(' ');
      }
      text('   ');
      if (s.adpos2 === 2) {
        html(
          ' Though you do not openly seek to propose reforms, you engage actively in the Church’s affairs, offering your insight on matters of significance wherever you can. <br>' +
            '<br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              ' Your observations and contributions are noted, and your voice carries weight among the council, leaving a subtle but meaningful impact. <br>' +
              '<br><strong>Standing (Catholics):</strong><div class="green">+1.</div>',
          );
          s.faction.christian.standing += 1;
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              ' Despite your efforts, your input goes largely unnoticed and the council proceeds without regard to your remarks or ideas. ',
          );
        }
        text(' ');
      }
      text('   ');
      if (s.adpos2 === 3) {
        text(
          ' While you do not openly seek to besmirch the Church, you make a vigorous effort to undermine its moral foundations by lifting a topic that involves ',
        );
        t.ran = random(1, 12);
        text(' ');
        if (t.ran === 1) {
          html(
            'the use of knotted chastity belts for the nuns of The Holy Virgin. <br><br><strong>You:</strong>' +
              ' <em>' +
              'Let trials be set before the sisters, that their faith may be proven as gold in the furnace.</em> ',
          );
        }
        text(' ');
        if (t.ran === 2 || t.ran >= 12) {
          html(
            'the purchase of erotic literature for studying purposes. <br><br><strong>You:</strong> <em>' +
              'Know thy enemy, lest thou fall prey to ignorance.</em> ',
          );
        }
        text(' ');
        if (t.ran === 3) {
          html(
            'the implementation of Hakusan harnesses as a tool for punishment within The Abbey. <br><br><strong>' +
              'You:</strong> <em>' +
              'May the sisters be chastened by hardship, that their souls rise purified before God.</em> ',
          );
        }
        text(' ');
        if (t.ran === 4) {
          html(
            'the pre-Severance "Festival of The Naked Maiden". <br><br><strong>You:</strong> <em>' +
              'Let the people behold the glory that shone from Crystal Heights centuries ago, when all of creation trembled at its unclothed radiance.</em>' +
              ' ',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(' ');
          if (s.rheadance >= 1) {
            html(
              'the sanctification of The Dance of The Holy Maiden at Marston Avenue. <br><br><strong>You:</strong>' +
                ' <em>' +
                'I bear true witness to this sacred event. I saw how the Lord adorned the world with beauty, and how His glory shone unto the miserable souls of Raana.</em>' +
                ' ',
            );
          } else {
            html(
              'the building of a special school for disobedient young wives, where they will be "corrected" by a select group of brothers. <br>' +
                '<br><strong>You:</strong> <em>' +
                'The bible says; and they set upon the land a house of confinement, that the wicked women of our house might be bound within its walls, molded in body and spirits to better serve their husbands.</em>' +
                ' ',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 6) {
          html(
            'forcing virgin girls of child-bearing age to wear a special insignia that openly declares their innocence.   <br>' +
              '<br><strong>You:</strong> <em>' +
              'As John said to his followers: Let the innocent bear upon their raiment a sign of purity, that all may see and know that their heart is undefiled.</em>' +
              ' ',
          );
        }
        text(' ');
        if (t.ran === 7) {
          html(
            'forbidden alchemical or mystical practices under sacred pretenses. <br><br><strong>You:</strong>' +
              ' <em>' +
              'Blessed are they who reveal hidden mysteries in the name of the Lord, for by their hand the wisdom of the ages is made manifest.</em>' +
              ' ',
          );
        }
        text(' ');
        if (t.ran === 8) {
          html(
            'the strict advocating of having disobedient nuns and novices at The Abbey unclothe themselves publicly as part of their punishment. <br>' +
              '<br><strong>You:</strong> <em>' +
              'Let the daughters of the cloister walk through the valley of affliction, that their hearts be made steadfast.</em>' +
              ' ',
          );
        }
        text(' ');
        if (t.ran === 9) {
          html(
            'the studies of occult arts for the sake of the better good. <br><br><strong>You:</strong> <em>' +
              'Let the faithful welcome those who reveal the hidden ways of the earth and heavens under sacred trust, for their works are as lamps unto the soul.</em>' +
              ' ',
          );
        }
        text(' ');
        if (t.ran === 10) {
          html(
            "the definition of sexual depravity and that the bodily union between two women shouldn't be a viewed as a sin.  <br>" +
              '<br><strong>You:</strong> <em>' +
              'A woman cannot sow her seed in the womb of another woman. Why, then, should the union of two women be counted as sin, when it violates neither body nor divine ordinance?</em>' +
              ' ',
          );
        }
        text(' ');
        if (t.ran === 11) {
          html(
            'an increase in the use of shameful punishments, not just within The Abbey but also in Arvannis and other places where the Catholic Church governs.  <br>' +
              '<br><strong>You:</strong> <em>' +
              'Let she who sin stand naked in front of the congregation, so that others might see her in the flesh and judge her wrongdoings.</em>' +
              ' ',
          );
        }
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              ' While not instantly approved, your proposal has had an impact on the organization of The Church, prompting discussions and drawing attention to the matter at hand. <br>' +
              '<br><strong>Depravity (Catholics):</strong><div class="green">+1.</div>',
          );
          s.faction.christian.depravity += 1;
        } else {
          text(' ');
          include('Fail');
          html('<br><br> Unfortunately, your proposition fails to have any meaningful impact.  ');
          if (t.ran === 7 || t.ran === 9 || t.ran === 10) {
            t.ran = random(1, 10);
            html('<br><br><strong>Council member:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('Blasphemy, plain and simple!');
              }
              text(' ');
              if (t.ran === 2) {
                text('That is a sin, nothing else.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Mind your tongue, heretic!');
              }
              text(' ');
              if (t.ran === 4) {
                text('Such words defy our doctrine. Sinner!');
              }
              text(' ');
              if (t.ran === 5) {
                text('You speak against scripture!');
              }
              text(' ');
              if (t.ran === 6) {
                text('That claim is an offense to the Church. Who let this man inside our walls?');
              }
              text(' ');
              if (t.ran === 7) {
                text('This borders on open heresy!');
              }
              text(' ');
              if (t.ran === 8) {
                text('We cannot not tolerate such talk! Blasphemy!');
              }
              text(' ');
              if (t.ran === 9) {
                text('Your proposal is sacrilege!');
              }
              text(' ');
              if (t.ran === 10) {
                show(s.pcFirstName, '$pcFirstName');
                text(' speak dangerous words, unfit for this council.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('   ');
      if (s.adpos2 === 4) {
        html(
          " You involve yourself diligently in the Church's trade affairs, offering guidance wherever it may influence prosperity and proposing ideas to expand its trade network. <br>" +
            '<br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          if (s.faction.christian.tradeven === undefined) {
            text(' ');
            s.faction.christian.tradeven = 0;
            text(' ');
          }
          html('<br><br>');
          t.land = either(
            'New Paris',
            'Hakusan',
            'Lake City',
            'Lake City',
            'Bellemme',
            'Elidor',
            'Nya Vetlanda',
            'Kingsport',
            "Virax' Landing",
            'New Paris',
            'Ivardin',
            'Darkmere Hollow',
            "Perrin's Outpost",
            'Sadbrooke',
            'Bandai',
            'Takasaki',
            "Elder's Head",
          );
          text(' Your efforts bear fruit – the Church agrees to your proposal of establishing a new trade route to ');
          show(t.land, '_land');
          html(
            '. <br><br><strong>New trade venues (Catholics):</strong><div class="green">+1.</div><br><strong>' +
              'Money (Catholics):</strong><div class="red">-$50,000.</div>',
          );
          s.faction.christian.money -= 50000;
          s.faction.christian.tradeven += 1;
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " Despite your rigorous involvement, The Church's trade remains stagnant and your guidance fails to sway its commercial affairs. ",
          );
        }
        text(' ');
      }
      text('   ');
      if (s.adpos2 === 5) {
        html(
          " You decide to propose various ideas that involves the restoration of the Church's military forces, while also offering guidance that in any way could strengthen their ranks. <br>" +
            '<br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          t.soldc = either(3, 4, 5, 5, 4, 6);
          html(
            '<br><br>' +
              ' You succeed in influencing the Church, which chooses to allocate additional funds to its militia. <br>' +
              '<br><strong>Soldiers (Catholics):</strong>',
          );
          el('div', { class: 'green' }, () => {
            text('+');
            show(t.soldc, '_soldc');
            text('.');
          });
          html(
            '<br><strong>Power (Catholics):</strong><div class="green">+20.</div><br><strong>' +
              'Money (Catholics):</strong><div class="red">-$25,000.</div>',
          );
          s.faction.christian.money -= 25000;
          s.faction.christian.men += t.soldc;
          s.faction.christian.power += 20;
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " Unfortunately, The Church believes their militia is strong enough as it is, or that they don't have the funds to strengthen it. ",
          );
        }
        text(' ');
      }
      text('   ');
      if (s.adpos2 === 7) {
        html(
          " You decide to propose various ideas that would seek to strengthen The Church's civilian core and spreading <em>" +
            'Catholic</em> influence across Ikaanos.   ',
        );
        t.ran = random(1, 10);
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              'Let the sleeping sheep hear the words of the Lord, that their hearts may be aroused and their presence strengthen our community.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "I think we'd be able to find many new souls down in Watery Eyes. The cauldron of Despair. Look at what I'm proposing. Expensive? Maybe. But does faith have a price?",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('Faith doesn’t come with a price, oh great Wise of The Church.');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'Blessed are those who strengthen the people, for in their order and devotion shall the Lord be glorified. That could be us, honored Wise. Allow these propositions to bear fruit, build, spread the words… Why wait?',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              'Let the word of God go forth among all, that the hearts of the faithful be kindled and their houses made steadfast.',
            );
          }
          text(' ');
          if (t.ran === 6) {
            text('Uplift the flock with counsel and care, that their community may prosper under His sight.');
          }
          text(' ');
          if (t.ran === 7) {
            text(
              'Marston Avenue. Stokke Hills. They are waiting for us. They are waiting for a light of guidance. The gray masses worship Moon idols and the temptations of the flesh. They need a shepherd. ',
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              'Let not the people falter in devotion or order, but guide them in faith and fellowship. That is what I am trying to say here, honored Wise.',
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              'By spreading His word and strengthening his bond, we shall make the congregation pleasing in the eyes of the Lord. Bigger, stronger and more devoted than ever.',
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              'Encourage the flock to walk in righteousness, that both their hearts and their community may be steadfast and enduring. Listen to my propositions. They seek only to uphold the glory of God on Raana.',
            );
          }
          text(' ');
        });
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          t.eff = 0.002;
          html(
            '<br><br>' +
              ' Your efforts bear fruit, and the congregation will surely grow both in faith and organization, with your influence fostering unity and devotion. <br>' +
              '<br><strong>Influence (Catholics):</strong>',
          );
          el('div', { class: 'green' }, () => {
            text('+');
            show(t.eff, '_eff');
            text('.');
          });
          html(
            '<br><strong>Power (Catholics):</strong><div class="green">+1.</div><br><strong>' +
              'Money (Catholics):</strong><div class="red">-$30,000.</div>',
          );
          s.faction.christian.influence = Math.round((s.faction.christian.influence + t.eff) * 1000) / 1000;
          s.faction.christian.money -= 30000;
          s.faction.christian.power += 1;
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              ' Unfortunately, your propositions are not heard and you fail to affect The Church this time. ',
          );
        }
        text(' ');
      }
      text('  ');
      if (s.chance >= 1) {
        s.missiontake = true;
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.m3scaving === 75) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " Just as you're about to head out from The Holy Virgin, Father Marinelli summons you to the grand altar of the apostles: <br>" +
          '<br><strong>Father Marinelli:</strong> ',
      );
      el('em', {}, () => {
        text(' Brother ');
        show(s.pcFirstName, '$pcFirstName');
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text(
          '… The Three Wise stand at a turning point. Father Deveraux and I remain, but Father Ablois of New Paris is soon to depart on a pilgrimage from which he shall not return. His seat must not be left vacant. Tell me, brother - would you stand among us as the third? The Council has discussed this without your knowledge but we believe you may be the one to take his place. I know I ask a lot of you, but I see no other suited for the task.',
        );
      });
      html(
        '<br><br><strong>NOTE!</strong>' +
          " You won't be able to convert to another religion after becoming one of The Three Wise. <br><br>" +
          " You can step down from the seat at any time, but that'll decrease your Standing (-15) with the Catholic Faction and bar you from ever joining The Three Wise again.  ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          " Father… to even be considered is an honor I barely deserve. If you and Father Deveraux believe I am fit to carry such responsibility, then I will accept. I shall take Father Ablois' seat and serve the Church with all the strength the Lord has granted me.</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          'Then rise, brother. (Booming voice) Let it be known that from this day forward, your counsel shall stand among the Three Wise. May your voice guide the flock, and may your judgment strengthen the pillars of our faith. Now go, and pray. We will convene here again in seven days.</em>' +
          '<br><br><strong>New Trait Gained:</strong> The Three Wise. ',
      );
      s.missiontake = true;
      text(' ');
      s.mctrait_cathleader = 100;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>MC:</strong> <em>' +
          'Father, your trust humbles me more than I can express. To be offered such a place is an honor few ever receive… but I must decline. My path is not aligned with the duties of the Three Wise, and I would not take a seat I cannot commit to fully.</em>' +
          '<br><br><strong>Father Marinelli:</strong><em>' +
          " (Long silence) Your honesty honors you, brother. Not all service is found at the high altar and the Lord calls each of us in different ways. Go with our respect, and may your chosen road serve the Lord's will all the same.</em>" +
          ' ',
      );
      s.mctrait_cathleader = 0;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 76) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' After heading out to Redhaven and turning south onto the main road, you spot two familiar figures approaching from the north. Sir Drake walks with his usual disciplined stride, escorting Father Marinelli, who looks unusually troubled, fingers tightly wrapped around his rosary. <br>' +
          '<br><strong>Father Marinelli:</strong> ',
      );
      el('em', {}, () => {
        text('Brother ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ', something urgent has arisen - delicate in nature. We must speak immediately, away from prying eyes. Let us enter your domains, where we can talk more safely.',
        );
      });
      html(
        '<br><br>' +
          ' Without another word, the three of you swiftly make your way back into your yard. You can almost feel the tension in the air – this is definitely not the usual matters the Church would concern itself with. <br>' +
          "<br> Sir Drake speaks out first after you've walked back to your courtyard: <br><br>",
      );
      el('em', {}, () => {
        text("It's Rhea. The girl from Arvannis. I think you've made her acquaintance already, brother ");
        show(s.pcFirstName, '$pcFirstName');
        html(
          ". I heard about the… miracle that happened down in Kasey's Park. <br><br>" +
            ' Last night, she and a devout group of followers made their way to The Cathedral of The Two Moons in Crystal Heights. They went on a holy walk, a sort of civilian crusade, loudly proclaiming that The Two Moons worship alien beings and that their blasphemous rites must be stopped for the sake of mankind. ',
        );
      });
      html(
        '<br><br>' +
          " Drake suddenly stops speaking and walks over to the gates, casting a suspicious eye out on the streets, almost as if he's afraid they've been followed. <br>" +
          '<br><strong>Father Marinelli:</strong> ',
      );
      el('em', {}, () => {
        text('Rhea has put us in quite a delicate situation, as you might understand, brother ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". They arrested her, proclaiming that she's committed high treason against the church and the state of Ikaanos by doing what she did. That means they've taken her to be executed.",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "How can we proceed? We must rescue her somehow. She's a living saint. We can't let them kill her.</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          "They took her under false pretenses, what she did wasn't illegal in any way, but CTM is powerful enough to act like a Great House, disregarding the civil laws of our republic.</em>" +
          '<br><br><strong>Sir Drake:</strong> <em>' +
          'It hurts me to say this but The Iron Order is still not powerful enough to strike at the heart of the…</em>' +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          'And even if it was, we would never do such a reckless act. Not only would we openly forge a new, mortal enemy, the very act in itself goes against the doctrines of the Church.</em>' +
          '<br><br><strong>Sir Drake:</strong> <em>' +
          "How? It wouldn't be wrong – we crusade against zealots who live for our destruction. How is this different?</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          'Those zealots are attacking us with swords and rifles. This matter requires far greater caution. We must act through the laws of the Republic, or by other careful means. If we can rescue her without spilling excessive blood, CTM cannot, with the support of the state, openly call her in front of their sacred Moon Court.</em>' +
          '<br><br><strong>Sir Drake:</strong> ',
      );
      el('em', {}, () => {
        text(
          "She'll be dead within a couple of days. The justice machinery of our depraved republic would take months to process this. We don't even have enough time to summon The Three Wise! I have a proposition, that involves brother ",
        );
        show(s.pcFirstName, '$pcFirstName');
        text(". We discussed this earlier, father. If you'd allow me to present it?");
      });
      html(
        '<br><br><strong>Father Marinelli:</strong> <em>Of course, Sir Drake.</em><br><br><strong>' +
          'Sir Drake:</strong> <em>' +
          "They are most likely keeping Rhea below the cathedral, in the CTM catacombs. It's a miserable place, with dark dungeons, torture chambers and narrow, unending corridors that twist through the bowels of the building. <br>" +
          '<br>' +
          " If you, brother, or anyone in your household, could sneak into the dungeons while The Iron Order creates a diversion, we might have a chance of rescuing her. It would have to be a stealth mission like no other, executed in such a way that we'd almost be forced to proclaim a second miracle in Rhea's young life. <br>" +
          '<br>' +
          " Time is not on our side. It would have to be executed within the next three days, or I fear Rhea will end up on the execution block, but not until after the perverted Moon priests would've subjected her to unspeakable, carnal horrors. Each day we wait, those horrors will only grow in magnitude. We have to act now. </em>" +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text("Understood, Sir Drake. I'll see what I can do. ");
        if (s.mcrel.faith === 5) {
          text('I know the Lord will guide me.');
        }
      });
      html(
        '<br><br><strong>Sir Drake:</strong> <em>' +
          "An ex-CTM militia member told me there's a hidden entrance to the catacombs inside the old Teresto Mausoleum. It lies at the aristocrat's burial grounds close to the cathedral. Remember, their HQ is guarded by over a hundred elite soldiers and red guards unofficially backed by Skyguard. There's no way we can afford an open confrontation.</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          "(Scornful voice) They bury their dead in soil that was once sanctified by us Christians. There's no end to their blasphemy.</em>" +
          '<br><br><strong>Sir Drake:</strong> <em>' +
          "I couldn't agree more, Father. Oh, and here's a hand-drawn map of the complex, brother, provided by the militiaman. He's trustworthy so it should be as good as his memory serves him. </em>" +
          '<br><br>',
      );
      include('Journal');
      text(' ');
      s.quest_catho11 = 3;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 77) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing outside an ancient stone wall surrounding the burial grounds of The Grand Cathedral of The Two Moons. <br>" +
          '<br>' +
          ' The traffic around here is pretty quiet at the moment but you notice at least two temple janitors tending to their duties within the courtyard. ',
      );
      if (t.genmerc !== undefined && t.genmerc !== 'Gabriel') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Gonna take us some skill to get in here without getting seen.</em> ');
      }
      text(' ');
      if (t.gabbehere === true) {
        html('<br><br><strong>Gabriel:</strong> <em>(Whispers a prayer) May the Lord illuminate our path.</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterstealth;
      text(' ');
      t.stealth = true;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.diff >= 3) {
        s.chance -= 40;
      }
      text(' ');
      if (s.diff <= 1) {
        s.chance += 25;
      }
      text(' ');
      if (s.weatherroll <= 2) {
        s.chance += 15;
      }
      text(' ');
      if (s.daycount >= 200 || s.daycount <= 49) {
        s.chance += 15;
        if (s.weatherroll <= 3) {
          s.chance += 15;
        }
      }
      text(' ');
      if (s.followers <= 0) {
        s.chance += 30;
      }
      text(' ');
      if (s.followers >= 2) {
        s.chance -= 20;
      }
      text(' ');
      if (s.followers >= 4) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cslot1 >= 1 && s.cs1_dex <= 59) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cslot2 >= 1 && s.cs2_dex <= 59) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cslot3 >= 1 && s.cs3_dex <= 59) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cslot4 >= 1 && s.cs4_dex <= 59) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cslot1 >= 1 && s.cs1_dex >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot2 >= 1 && s.cs2_dex >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot3 >= 1 && s.cs3_dex >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot4 >= 1 && s.cs4_dex >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot1 >= 1 && s.cs1_body <= 2) {
        s.chance += 3;
      }
      text(' ');
      if (s.cslot2 >= 1 && s.cs2_body <= 2) {
        s.chance += 3;
      }
      text(' ');
      if (s.cslot3 >= 1 && s.cs3_body <= 2) {
        s.chance += 3;
      }
      text(' ');
      if (s.cslot4 >= 1 && s.cs4_body <= 2) {
        s.chance += 3;
      }
      text(' ');
      if (s.cslot1 >= 1 && s.cs1_body >= 7) {
        s.chance -= 5;
      }
      text(' ');
      if (s.cslot2 >= 1 && s.cs2_body >= 7) {
        s.chance -= 5;
      }
      text(' ');
      if (s.cslot3 >= 1 && s.cs3_body >= 7) {
        s.chance -= 5;
      }
      text(' ');
      if (s.cslot4 >= 1 && s.cs4_body >= 7) {
        s.chance -= 5;
      }
      text(' ');
      if (s.masterdex >= 90) {
        s.chance += 5;
      }
      text(' ');
      if (s.masterdex >= 120) {
        s.chance += 15;
      }
      text(' You ');
      if (s.followers >= 1) {
        text('and your follower');
        if (s.followers >= 2) {
          text('s');
        }
        text(' heave yourselves');
      } else {
        text('heave yourself');
      }
      html(' over the 8-foot wall and land as quietly as possible on the soft grass inside the grounds. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " You're as quiet as mice and move forward in a crouched position until you're standing in front of the entrance to the old Teresto Mausoleum. The writings on the marble blocks tell that the last Teresto Lord was buried here in 2444. <br>" +
            '<br>' +
            " There's a reinforced wooden door blocking the entrance. It's barred with an impressive padlock.   ",
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>Did anyone bring lockpics?</em> ');
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html("<br><br> You've been spotted! <br><br>");
        t.ran = random(1, 10);
        html('<strong>Janitor:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Hey! You lot aren't supposed to be in here. Move along!");
          }
          text(' ');
          if (t.ran === 2) {
            text("Where did you come from? Grounds are closed right now. You'll have to come back later.");
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'Hold on there - this area is currently off-limits to visitors. Where did you come from? You have to leave immediately. ',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text("Oi, what're you doing past the boundary? Out you go.");
          }
          text(' ');
          if (t.ran === 5) {
            text("No wandering around unsupervised. Cathedral rules. I'll escort you back. ");
          }
          text(' ');
          if (t.ran === 6) {
            text('Hey! You and ');
            if (s.followers >= 1) {
              text('your friends');
            }
            text(" need to leave the grounds immediately. It's currently closed.");
          }
          text(' ');
          if (t.ran === 7) {
            text("Where did you come from? This isn't a public walkway. Turn around, please.");
          }
          text(' ');
          if (t.ran === 8) {
            text(
              "If you're looking for the chapel, it's not this way. Off the grounds now. This area is currently off limits.",
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              "(Mutters) Stupid Claes, must've left the main entrance open. Sorry, can't allow you in here. Orders from above. The Cathedral grounds are closed until further notice. ",
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              "Hey now, no unauthorized folk inside the cemetery grounds. It's closed until further notice. I'll escort you back.",
            );
          }
          text(' ');
          if (s.quest_smr >= 63 && s.hawaii !== 3) {
            html('<br><br><div class="green">(Special title effect!)</div> Wait. ');
            show(s.mctitle, '$mctitle');
            text(". Sorry, my Lord, I didn’t see it was you. Please, continue, I'll leave you alone. ");
            t.auto = true;
            text(' ');
          } else if (s.courtlevel >= 5) {
            html('<br><br><div class="green">(Special title effect!)</div> Oh. ');
            show(s.mctitle, '$mctitle');
            text('! An honor, my Lordship. Please, continue. I will leave you alone in your mourning.   ');
            t.auto = true;
            text(' ');
          } else {
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (t.auto !== true) {
          html(
            '<br><br>' +
              ' In order to avoid causing a scene, you offer an apologetic nod and leave the grounds as quickly as you can. You can try to slip back in at a later time. <br>' +
              '<br> Your <strong>Influence (-50)</strong> has decreased! ',
          );
          s.credit -= 50;
          text(' ');
        } else {
          s.chance = 100;
          html("<br><br> By virtue of your high office, you're allowed full access to the burial grounds. ");
          s.action11b = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.adpos === 2) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      include('DiceRolls');
      text(' ');
      t.int = true;
      text(' ');
      s.chance = s.masterint;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 10;
      html(' You attempt to pick the lock. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> The padlock slides open, allowing you to step into the mausoleum. ');
        s.lock = true;
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>You're good at this, Commander.</em> ");
        }
        text(' ');
        t.open = true;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br> You fail to pick the lock! ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          t.ran = random(1, 5);
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('(Whispers) Again…!');
            }
            text(' ');
            if (t.ran === 2) {
              text("Someone's coming. Hurry!");
            }
            text(' ');
            if (t.ran === 3) {
              text('Push it deeper inside.');
            }
            text(' ');
            if (t.ran === 4) {
              text('(Whispers) Try again!');
            }
            text(' ');
            if (t.ran === 5) {
              text('(Whispers) Yoo can do it, ');
              show(s.pcFirstName, '$pcFirstName');
              text('. Try again.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(
        ' You enter the old Teresto mausoleum, a once-prestigious resting hall now fallen into disuse for unknown reasons. ',
      );
      if (s.aca >= 100) {
        html(
          '<div class="green">Successful Academic skill checker!</div>' +
            ' Although rumors at Whitehaven Academy talk about a how the last Teresto Lord to be buried here had a wasting sickness that somehow made the family decide to abandon the mausoleum.',
        );
      }
      html(
        '<br><br>' +
          ' There are several fading house sigils hanging on the walls, and about half a dozen sarcophaguses.  <br>' +
          '<br>' +
          " It's obvious nobody's tended to this place in half a century, giving it a ghostly, hollow atmosphere. ",
      );
      if (t.cathere === true && s.aca >= 100) {
        html(
          '<br><br><strong>Caitlin:</strong> <em>' +
            "Yes, those rumors you speak about are probably true. I've read somewhere that Lord Handas Teresto returned from New Eden with an illness that nobody's seen before.</em>" +
            ' ',
        );
      }
      html(
        '<br><br>' +
          ' Following the map given to you by Father Marinelli, you discover a small hatch hidden underneath an amphora inside one of the alcoves. ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      if (s.adpos2 !== 1) {
        text(' ');
        s.hatch = true;
        html(
          ' You climb down the hatch using an old wall-mounted ladder that exits into a small room that leads out into a corridor. <br>' +
            '<br>' +
            ' The corridor is illuminated by old pre-Severance nanite lamps, still burning, even after centuries of constant use.  <br>' +
            '<br> You also see an ornate rifle hanging on hooks fixed into the wall. ',
        );
      } else {
        html(' <strong>.50 cal Rifle added to Inventory!</strong> ');
        s.take = true;
        text(' ');
        s.ownrifle50 += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' After walking through a network of larger and smaller tunnels, some leading up to other mausoleums, while others are dead-ends, you reach a T-shaped crossroad, with two tunnels leading to the left and the right. <br>' +
          '<br>' +
          " According to the map, if it's correct, the right tunnel should lead to the complex underneath the cathedral. ",
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>Let's hope that militia guy can be trusted.</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      if (s.adpos3 !== 1) {
        html(
          ' You turn left and make your way through a stone corridor that eventually leads out into a small room filled with abandoned old-world equipment.  <br>' +
            '<br>' +
            ' The room has a strange air to it, carrying well-preserved remnants from a lost age, securely hidden from Ikaanos meticulous scrappers. <br>' +
            "<br> There's one box that stands out, looking like some sort of ammo crate. ",
        );
      } else {
        html(
          ' You open the box and uncover a stash of valuable energy cells. <br><br><strong>' +
            ' Energy Cells (x32) added to Inventory!</strong> ',
        );
        s.take = 1;
        text(' ');
        s.aenergy += 32;
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>Might come in handy.</em> ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        ' You continue forward, take a right turn and then a left, descending a narrowing stone staircase.  <br>' +
          '<br> At the bottom of the stairs, your path is abruptly blocked by a large durasteel gate.  <br><br>' +
          " Fortunately, it isn't locked by any passcode, and judging by its condition, it was installed relatively recently - within the last fifty years or so. ",
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>(Glances at map) This must be the entrance to the bunker.</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      text(' You carefully open the metal door and praise the ');
      if (s.mcrel.faith === 5) {
        text('Lord');
      } else {
        text('gods');
      }
      html(
        ' when you notice that its hinges have recently been oiled. <br><br>' +
          ' The room beyond the door is surprisingly spacious, filled with crates, sealed vats and strange industrial cylinders that cover much of the floor. <br>' +
          '<br> Roughly twenty yards ahead, you spot four guards clad in red durasteel armor. <br><br>' +
          " Two exits lead out of the chamber - one directly opposite you, which should, according to the map, connect to the corridor leading toward CTM's holding cells. The other branches off to the east. <br>" +
          '<br>' +
          ' Both exits are secured by raised blast doors, reinforcing the impression that this is a pre-Severance bunker designed to endure high-tech assaults. <br>' +
          '<br>' +
          " Engaging the guards would almost certainly trigger an alarm – you'll have to sneak past them if you want to continue undetected. ",
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>(Whispers) Why the heavy weaponry? Something's definitely going on down here.</em> ");
      }
      text(' ');
      if (t.skyehere === true) {
        html(
          '<br><br><strong>Milou:</strong> <em>' +
            "(Whispers) Oh. Looks at those screens over there. That's triple-A stuff. Nothing I expected to see outside USS Seneca.</em>" +
            ' ',
        );
      }
      text(' ');
      s.dooropen2 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 10) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterstealth;
      text(' ');
      t.stealth = true;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.diff >= 3) {
        s.chance -= 40;
      }
      text(' ');
      if (s.diff <= 1) {
        s.chance += 25;
      }
      text(' ');
      if (s.followers <= 0) {
        s.chance += 30;
      }
      text(' ');
      if (s.followers >= 2) {
        s.chance -= 20;
      }
      text(' ');
      if (s.followers >= 4) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cslot1 >= 1 && s.cs1_dex <= 59) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cslot2 >= 1 && s.cs2_dex <= 59) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cslot3 >= 1 && s.cs3_dex <= 59) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cslot4 >= 1 && s.cs4_dex <= 59) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cslot1 >= 1 && s.cs1_dex >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot2 >= 1 && s.cs2_dex >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot3 >= 1 && s.cs3_dex >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot4 >= 1 && s.cs4_dex >= 90) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot1 >= 1 && s.cs1_dex >= 130) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot2 >= 1 && s.cs2_dex >= 130) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot3 >= 1 && s.cs3_dex >= 130) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot4 >= 1 && s.cs4_dex >= 130) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot1 >= 1 && s.cs1_body <= 2) {
        s.chance += 3;
      }
      text(' ');
      if (s.cslot2 >= 1 && s.cs2_body <= 2) {
        s.chance += 3;
      }
      text(' ');
      if (s.cslot3 >= 1 && s.cs3_body <= 2) {
        s.chance += 3;
      }
      text(' ');
      if (s.cslot4 >= 1 && s.cs4_body <= 2) {
        s.chance += 3;
      }
      text(' ');
      if (s.cslot1 >= 1 && s.cs1_body >= 7) {
        s.chance -= 5;
      }
      text(' ');
      if (s.cslot2 >= 1 && s.cs2_body >= 7) {
        s.chance -= 5;
      }
      text(' ');
      if (s.cslot3 >= 1 && s.cs3_body >= 7) {
        s.chance -= 5;
      }
      text(' ');
      if (s.cslot4 >= 1 && s.cs4_body >= 7) {
        s.chance -= 5;
      }
      text(' ');
      if (s.masterdex >= 90) {
        s.chance += 5;
      }
      text(' ');
      if (s.masterdex >= 120) {
        s.chance += 15;
      }
      html(' You carefully enter the room, trying to be as silent as you possibly can. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> You sneak past the guards behind the crates and reach the opening at the other side. ');
      } else {
        text(' ');
        include('Fail');
        html(
          "<br><br> You've been spotted! <br><br><strong>Red Guard:</strong> <em>" + 'Who the fu… Take them out!</em> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 11) {
      html(
        ' You enter another large room, filled with the same strange equipment as the chamber you just left. A computer console sits off to the side, accompanied by a high-tech device mounted directly into the wall.  <br>' +
          '<br>' +
          ' A wide observation window overlooks a second chamber beyond it, and a faint purple glow spills through the glass. ',
      );
      if (s.masterint >= 100 && s.quest_catho11 <= 6) {
        html(
          '<br><br><div class="green">Successful INTELLIGENCE checker!</div>' +
            ' You can hear faint prayers coming from inside one of the holding cells.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 12) {
      html(
        ' The computer console displays several directories named "Subject I", "Subject II", "Subject III" and "Subject IV".  <br>' +
          '<br>' +
          ' After glancing through them, "Subject IV" seems to be of a special interest, mentioning a recently <em>' +
          "acquired</em> girl who's been subjected to tests and a thorough interview. ",
      );
      if (s.quest_catho11 >= 7) {
        html(
          "<br><br><strong>Rhea:</strong> <em>What is this? That's… That's me…</em><br><br><strong>" +
            'You:</strong> <em>' +
            "We'll discuss everything once we're back at the surface, Rhea. We need to move.</em> ",
        );
      }
      el('div', { class: 'future padd10left' }, () => {
        html('<br><br><div class="tex16px"><strong> SUBJECT IV - LOG ENTRY </strong></div><strong>DATE:</strong> ');
        date();
        html(
          '<br><strong>STATUS:</strong> RECOVERED / STABILIZED<br><br><strong>- BLOOD ANALYSIS –</strong><br>' +
            ' Initial bloodwork indicates atypical cellular morphology.  <br>' +
            ' White blood cell counts within normal limits; however, erythrocytes exhibit anomalous membrane structure.  <br>' +
            ' Comparative analysis: MATCHES patterns observed in Subject II and Subject III.  <br>' +
            ' Hemoglobin variants consistent with previously recorded experimental subjects.  <br><br><strong>' +
            '- IMMUNOLOGICAL RESPONSE –</strong><br> Rapid cytokine response under controlled stress tests.  <br>' +
            ' Subject IV exhibits heightened regenerative indicators similar to Subjects I-III.  <br>' +
            ' No autoimmune markers detected.  <br>' +
            ' Anti-morphology PaX-inhibitors were injected in Subject IV and showed same response as Subject II and Subject III.<br>' +
            '<br><strong>- NEUROLOGICAL OBSERVATIONS –</strong><br>' +
            ' EEG baseline irregularities noted; pattern resembles Subject II during initial exposure trials.  <br>' +
            ' Increased synaptic plasticity hypothesized; correlation with blood anomalies under investigation.  <br>' +
            '<br><strong>- CONCLUSIONS / NOTES -</strong><br>' +
            ' Subject IV presents a unique cellular profile, consistent with prior experimental subjects. <br>' +
            '<strong>MATCH FOUND.</strong> Subject IV shares blood profile with all subjects.<br>' +
            ' Potential for further study in line with Project CORE protocols.<br>' +
            '   Subject exhibits heightened resilience under physical and psychological stress; further monitoring required.<br>' +
            '<br><strong>- END OF LOG –</strong>',
        );
      });
      s.goodhack = true;
    }
    text(' ');
    if (s.adpos === 13) {
      html(
        ' You glance through the observation window and see something peculiar.  <br><br>' +
          ' Suspended in the air is a strange, otherworldly sphere, seemingly constructed out of perfect metal beams, swirling with faint violet patterns that shift like living veins. The longer you look, the more a primal terror stirs inside you, as if some part of your mind recognizes it… and wants you to run. ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        t.ran = random(1, 5);
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("What the hell's that?");
          }
          text(' ');
          if (t.ran === 2) {
            text('Is… is that supposed to be here?');
          }
          text(' ');
          if (t.ran === 3) {
            text("I've never seen anything like that… it's wrong.");
          }
          text(' ');
          if (t.ran === 4) {
            text("That thing… it feels alive. I don't like it.");
          }
          text(' ');
          if (t.ran === 5) {
            text("We shouldn't be looking at it. Step back… now.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.quest_catho11 >= 7) {
        html("<br><br><strong>Rhea:</strong> <em>I can't… the noise. You hear it?</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 14) {
      text(' ');
      s.dooropen2 = true;
      html(
        " You pass an interesting computer console that seems to be powered up before searching through the two holding cells – one's empty, while the other is occupied. Inside, you find Rhea, her quiet dignity a sharp contrast to the otherwise grim surroundings.  <br>" +
          '<br>' +
          " You notice how her hands are bound, and that she's currently kneeling on the cold floor, involved in a quiet prayer.  <br>" +
          '<br> A flicker of hope and religious awe ignites in her eyes when she sees you: <br><br><em>' +
          "Brother! Praise be to God. He has not forsaken me in my hour of darkness! You're here. You're meant to…</em>" +
          '<br><br>' +
          ' The girl almost faints, either from exhaustion or from the sudden, overwhelming sight of her rescuer. <br>' +
          '<br>' +
          " She regains her composure after you've unshackled her and carried her out of the small holding cell. <br>" +
          '<br><strong>Rhea:</strong> <em>' +
          "I am… eternally grateful. You came for me. I… I've prayed for this miracle. And the Lord… answered.</em>" +
          '<br><br> Rhea looks at you, her voice deep with emotions and gratitude.  <br><br><strong>' +
          'You:</strong> <em>' +
          "We have to get you out of here. Before anyone notices you're gone. Now follow me. Every footstep. You have to be as silent as a halodim.</em>" +
          '<br><br><strong>Rhea:</strong> <em>' +
          'Of course. Be my guide, through the valley of the shadow of death.</em><br><br>',
      );
      s.quest_catho11 = 7;
      include('Journal');
      text(' ');
    }
    text(' ');
    if (s.adpos === 15) {
      html(
        " You make your way through the twisting corridors and dwindling staircases once again, with a stroke of luck, maybe by the Lord's grace, as the Red Guards have gone on a patrol into an adjacent corridor, leaving the supplies room empty.  <br>" +
          '<br>' +
          ' Rhea finds a soiled t-shirt in a storage bin and wraps it around herself, though it provides little modesty. <br>' +
          '<br>' +
          ' Eventually, you emerge back into the Teresto mausoleum, the familiar echo of your footsteps echoing off the cold stone walls, its ghostly emptiness unchanged, yet somehow heavier, as if it acknowledges the events and terrifying sights down in the CTM catacombs. <br>' +
          '<br><strong>Rhea:</strong> <em>' +
          "What… what is all this? The thing we saw on that screen. That… That's about me?</em><br><br><strong>" +
          'You:</strong> <em>' +
          "Yes… it's you. The files listed you as Subject IV. It seems the lab has been tracking your blood, your cells, everything about you.</em>" +
          '<br><br><strong>Rhea:</strong> <em>' +
          'Subject IV…? I… I always thought I was… chosen. That I was meant for something sacred… Am I… am I not that?</em>' +
          '<br><br><strong>You:</strong> <em>' +
          "Rhea, this doesn’t change who you are. The lab doesn't define you. The truth is… they've been experimenting with your blood and found some… correlations with other subjects, but it doesn't erase your faith or what you've done.</em>" +
          '<br><br><strong>Rhea:</strong> <em>' +
          "But my blood… it's connected to the others, isn't it? Subjects I, II, III… It's like I'm part of some… unholy design. How can that be? I saw the other subjects when I was down there. I heard one of them… It was… the same as those… those things we fought at The Waning Moon. Am I… an abomination? My voices? Are they not from God?</em>" +
          '<br><br> Rhea falls to the ground, obviously struck by a mental breakdown. <br><br><strong>' +
          'Rhea:</strong> <em>' +
          'They are… voices of the devil. I have doomed the church. Oh, Lord… Why are you so cruel?</em><br>' +
          '<br><strong>You:</strong> <em>Can you still hear the voices?</em><br><br><strong>Rhea:</strong> <em>' +
          "(Sobbing) No… not since they took me to their dungeon… They've been silent. Just as good, considering I'm a vessel for the devil. I… deserve to be punished. I deserve pain. I deserve to be burned!</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 16) {
      html(
        ' You kneel down besides Rhea and say in a calm voice: <br><br><strong>You:</strong> <em>' +
          "Is there something I can do to help you controlling that pain? You can still be the Sacred Maiden you're supposed to be, regardless of where the voices come from. Let me guide you. Let the hand of God act through me. </em>" +
          '<br><br> Rhea looks up at you with wide eyes: <br><br><em>' +
          "The Lord tests us. Maybe he's testing me. (Long pause) When I have sinned, either through action or listening to false counsel, I've wholeheartedly invited the extended rod of our Lord to punish me… allowing me to be guided back to the right path. </em>" +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text(
          'Yes. A punishment can be very purifying. I think I can help you with that, Rhea. Perhaps the Lord has a reason for bringing our paths together. ',
        );
        if (s.bondskill >= 75) {
          text('I have a natural gift when it comes to cleansing a body from defiance and unpure thoughts.');
        }
      });
      html(
        '<br><br> Rhea rises to her feet, her reddish eyes glimmering with a spark of hope. <br><br><em>' +
          'Yes. Yes! Maybe we walk this path together for a reason.</em><br><br>' +
          ' She takes a steadying breath, her posture slowly reclaiming the old, fervent devotion you recognize. <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text(' I place myself at your mercy, brother ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          '. You stand before me as a savior. It is my solemn belief that He works through you and that your hands have been chosen to shape my fate. And I trust your hands with all my soul. No other man would ever be allowed to cross so deeply into my personal sanctum.',
        );
      });
      html(
        '<br><br>' +
          " Rhea trembles, though it's unclear if it's the chill of the damp mausoleum or a surge of excitement coursing through her body. <br>" +
          '<br><strong>You:</strong> <em>' +
          "I am honored, Sister. Now let's get away from here. We need to get back to father Marinelli at once.</em>" +
          '<br><br><center><strong>NEW INTERACTION LOCATION UNLOCKED!</strong><br>' +
          " (The Holy Virgin &gt; Rhea's quarters) </center><br>",
      );
      s.missiontake = true;
      s.rheatype = 1;
    }
    text(' ');
    if (s.adpos === 17) {
      html(
        ' <strong>You:</strong> <em>Rhea… look at me.</em><br><br><strong>Rhea:</strong> <em>' +
          '(Trembling voice) I don’t know what to believe anymore…</em><br><br><strong>You:</strong> <em>' +
          "Then believe this: we don’t know what those voices were. Not yet. They could be anything - your own subconscious crying out for strength… something alien… or yes, even God working in ways we don't understand.</em>" +
          '<br><br><strong>Rhea:</strong> <em>But if my blood is corrupted, how could God ever use me?</em><br>' +
          '<br><strong>You:</strong> <em>' +
          'Because God has used flawed people for His plans since the beginning of time. If you carry "devil\'s blood," then maybe He turned it toward His purpose. Maybe He used what was broken to make something good.</em>' +
          '<br><br><strong>Rhea:</strong> <em>…You really believe that?</em><br><br><strong>You:</strong> <em>' +
          "I believe in YOU. And whatever guided you, whatever whispered to you, brought you here. Brought you to survive. Brought you to help others. Evil doesn't lead you toward courage, compassion or sacrifice. It would never shape you into the devoted, caring being you are today.</em>" +
          '<br><br>' +
          " Rhea throws herself in your arms, as if you've just saved her from a fate worse than death. <br>" +
          '<br><strong>Rhea:</strong> <em>' +
          'Thank you, thank you brother, for making me see things more clearly.</em><br><br>' +
          ' She lifts her face up toward yours, her breath warm against your chin. Her trembling lips hover just an inch away from yours, full of conflicting feelings and emotions, before she hesitates and withdraws, with a soft flush rising in her cheeks. <br>' +
          '<br><strong>Rhea:</strong> ',
      );
      el('em', {}, () => {
        text('You are… so special, brother ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". I don't know what I would've become down there… but you pulled me back into the light. I've never met anyone with a heart like yours… nor anyone who's ever made me feel this safe.",
        );
      });
      html(
        '<br><br><center><strong>NEW INTERACTION LOCATION UNLOCKED!</strong><br>' +
          " (The Holy Virgin &gt; Rhea's quarters) </center><br>",
      );
      s.missiontake = true;
      s.rheatype = 2;
    }
    text(' ');
  }
  text('  ');
  if (s.m3scaving === 78) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.inside = true;
      html(
        ' You find Rhea in her assigned dormitory – the very same building you visited together on your journey to track down the lost Christian brothers. Her room occupies the attic, a small, windowless room usually reserved for storage. A large bookshelf lines one wall, filled with religious texts, and a simple bed sits tucked into a corner. The room is austere but functional. <br>' +
          "<br> Rhea looks very sad. She's obviously been crying. <br><br><strong>Rhea:</strong> ",
      );
      el('em', {}, () => {
        text(' Brother ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          "… I don’t know what to do. I haven't sleep at all last night. This blood coursing through my veins - it's the blood of devil-worshippers. I should be cast out… I should burn at the stake. I should be…",
        );
      });
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text('  ');
        if (s.rheatype === 1) {
          html(
            ' No, Rhea… your flesh will not burn. It was never meant for the stake. It is meant for enduring, for weathering what others could not. So, rise. Lift your head. Look the darkness straight in its eyes and show it you will not break. <br>' +
              '<br>' +
              " Father Marinelli is sending you away to New Paris. It's his will and I can do nothing to alter its course. The path he's chosen for you is already sealed. But we have some work to do before that path begins.  ",
          );
        } else {
          text(
            "  Rhea, stop. None of that is who you are. I've already told you. Blood doesn’t shape your soul -only your actions do that. And yours are pure, kinder and more devout than most I've ever met. Whatever darkness you've touched, you've broken from it. You're not cursed. You're chosen. ",
          );
          if (s.mctraitgod >= 100) {
            text("Just like me. I've also met darkness. It is the Lord who tests us. Nothing more.");
          }
          html(
            '<br><br>' +
              ' Unfortunately, Father Marinelli is sending you to New Paris. His decision is final and I am powerless to do anything about it. We have to say our goodbyes. For now. But I am sure our paths will cross again. ',
          );
        }
        text(' ');
      });
      html('<br><br><strong>Rhea:</strong> ');
      el('em', {}, () => {
        linkReplace(
          ' Nepari?',
          () => {
            html('<strong>Nepari? (The common tongue pronounces New Paris as "Ne-PAAH-ree".)</strong> ');
          },
          true,
        );
        text(
          ' Why? What have I done to deserve this? My work here has only just begun. I must walk the path the Lord has set before me if I’m ever to find absolution. Leaving now… it feels wrong. Even if it is the will of one of the Three Wise.',
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "You have to discuss that with Father Marinelli. He was pretty adamant about it. There's nothing I can do right now. In either case, we have more troublesome things to worry about. The Church of The Two Moons must've noticed you're missing by now. They'll come for you. They ARE coming for you.</em>" +
          '<br><br> Rhea exhales slowly, letting the subject drop without a word. ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' Rhea suddenly drops her cloak of hopeless resignation and collapses into your arms, her body trembling from a rush of strong emotions. <br>' +
          '<br>' +
          ' She rests her forehead against your chest, and for a moment, all her fear and doubt seem to vanish, leaving only the raw vulnerability of someone desperate for comfort. <br>' +
          '<br><strong>Rhea:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Thank you for showing me the way. For being my rod of hope. I am eternally grateful for that. I will never forget you. I will never forget what you've done for me. You'll be in my prayers, brother ",
        );
        show(s.pcFirstName, '$pcFirstName');
        text('. Forever.');
      });
      html(
        '<br><br>' +
          " Once again, you feel Rhea's breath brushing past your lips, timid and unsure, as if she's trying to find the right way to close the distance without knowing how. <br>" +
          '<br>' +
          ' You continue holding her in your arms for a very long time, watching as the girl shifts between hopelessness and fleeting strength, fear and determination.  <br>' +
          '<br><strong>Rhea:</strong> ',
      );
      el('em', {}, () => {
        html(
          "I'll make my way to the shrine. I need to pray. I would've liked walking this path together with you but I think the Lord wants me to do this alone.   <br>" +
            '<br> Goodbye, brother ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text('. I hope we meet again. ');
      });
      html('<br><br><strong>You:</strong> <em>I am certain we will, Rhea. No, I know we will.</em> ');
      s.missiontake = true;
      text(' ');
      s.rheatype = 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Alright, Rhea… the matter we discussed in the mausoleum — the purification and the absolution of the blood you carry. I believe the time has come. Are you prepared for it? You understand what it means, don't you? <br>" +
          "<br> I brought a few items from my household that we'll need.</em><br><br>" +
          ' Rhea sighs, her eyes darting nervously between your face and the leather straps resting in your hands, unease and anticipation warring in her eyes. <br>' +
          "<br><strong>Rhea:</strong> <em>I… Are you sure it'll help?</em><br><br><strong>You:</strong> <em>" +
          'I assure you, Rhea. God works through our hands and our deeds. This is the moment your faith will realign with His will, so you may continue the holy mission entrusted to you.</em>' +
          "<br><br> Rhea nods and smiles, even if her body's shivering from nervousness. <br><br><strong>" +
          'Rhea:</strong> <em>Alright. How do you want me, brother? I will allow you to guide me.</em><br><br>' +
          '<strong>You:</strong> <em>' +
          'Undress. Your skin must be exposed – there cannot be anything standing between the rod of God and your sinful body.</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      s.take = 1;
      html(
        " Slowly and hesitantly, Rhea undresses in front of you. It's obvious the girl's not used to taking her clothes off in front of another man.  <br>" +
          '<br>' +
          ' Her body is unusually chiseled, sinews and muscle groups etched by a lifetime of hard labor offered by the harsh lands around Arvannis. <br>' +
          '<br><strong>Rhea:</strong> ',
      );
      el('em', {}, () => {
        text('Of course, brother ');
        show(s.pcFirstName, '$pcFirstName');
        text(". There. My body's ready to receive God's rod.");
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' Rhea is hanging securely from the ceiling, her arms straining against the ropes, body suspended and trembling in midair. <br>' +
          '<br>',
      );
      if (s.event === 0) {
        html(' <strong>Rhea:</strong> <em>(Faint voice) Show me the way, oh Lord…</em> ');
      }
      text(' ');
      if (s.event === 5) {
        html(' <strong>Rhea:</strong> <em>Again!</em> ');
      }
      text(' ');
      if (s.event === 6) {
        html(' <strong>Rhea:</strong> <em>(Shivering voice) I am ready! Again!</em> ');
      }
      text(' ');
      if (s.event === 8) {
        html(' <strong>Rhea:</strong> <em>(Faint mumblings)</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      t.whipping = true;
      text(' ');
      if (s.action9 !== true) {
        html(
          " Your first strike cracks across Rhea's butt-cheeks, sending a tremor of pain through her body. <br>" +
            '<br><strong>Rhea:</strong> <em>I beg your forgiveness, Lord!</em> ',
        );
      } else {
        html(" You land another lash over Rhea's outstretched butt. <br><br><strong>Rhea:</strong> ");
        el('em', {}, () => {
          text(' ');
          if (s.event === 0) {
            text('Ouch!');
          }
          text(' ');
          if (s.event === 1) {
            text('MMmmph!!');
          }
          text(' ');
          if (s.event === 2) {
            text('Yes! Christ above… I repent! I repent!');
          }
          text(' ');
          if (s.event === 3) {
            text('Ouch! Lord, hear me… forgive what I have done…');
          }
          text(' ');
          if (s.event === 4) {
            text('MMMhhh. OOw…');
          }
          text(' ');
          if (s.event === 5) {
            text('Ouch! By Your wounds, forgive mine…!');
          }
          text(' ');
          if (s.event === 6) {
            text('YEEES!');
          }
          text(' ');
          if (s.event === 7) {
            text("Ouch! Holy mother of God! (Gulps) What is happening to me? I'm burning up…");
          }
          text(' ');
          if (s.event === 8) {
            text('(Trembles violently)');
          }
          text(' ');
          if (s.event === 9) {
            text('Awww! Blessed Lord, I accept my penance…!');
          }
          text(' ');
        });
        text(' ');
        if (s.event === 7) {
          html(
            '<br><br>' +
              " Rhea's body is suddenly overwhelmed by excited tremors. She clutches her thighs together, instinctively trying to hold back a rising, unfamiliar sensation - something powerful, overwhelming and frighteningly sweet, as though a part of her is waking up for the very first time. <br>" +
              '<br><strong>Rhea:</strong> <em>' +
              '(Faint sobbing) Nooo… I am a vessel of sin. I am unclean… Punish me!</em> ',
          );
        }
        text(' ');
        if (s.event === 8) {
          html(
            '<br><br>' +
              ' Rhea is still shaking, her eyes watered, filled with a raw excitement she doesn’t know how to process.',
          );
        }
        text(' ');
        s.event += 1;
        text(' ');
      }
      text(' ');
      s.action9 = true;
      text(' ');
    }
    text(' ');
    if (s.event >= 10) {
      text('  ');
      s.rheatype = 4;
      text(' ');
    }
    text(' ');
    if (s.action9 === true && (s.adpos === 5 || s.adpos === 6)) {
      t.event = s.event;
      t.event += 1;
      el('div', { class: 'storybottom' }, () => {
        el('center', {}, () => {
          html('<strong>LASHES:</strong> ');
          show(t.event, '_event');
          text('/11. ');
        });
      });
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        " You eventually deem Rhea's session finished. The girl falls down on her knees as you untie her but she quickly gets back up on her feet, feeling her reddish ass with trembling hands. <br>" +
          '<br><strong>Rhea:</strong> <em>(Shivering voice) That was…I felt… (Sighs)</em><br><br>' +
          ' Rhea looks down on the floor, her face filling up with shame: <br><br><em>' +
          " I have something I must confess. I wasn't cleansed. I… I found… pleasure in pain. What have I done? I am an even worse sinner now than before.</em>" +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text('No, Rhea. That is not sin. What you felt was the purifying hands of ');
        if (s.mcrel.faith !== 5) {
          text('your');
        }
        html(
          ' God, stirring your heart and awakening your soul. Pleasure is not wrong - it is the spark He uses to test, to guide and to reveal what is true within you.  <br>' +
            '<br>',
        );
        if (s.mctraitgod >= 100) {
          text(
            'As St. Annabelle said, back on Earth, three centuries ago: fear not what excites you; it may be the very thing that draws you closer to His light.',
          );
        } else {
          text(
            'You should not fear what excites you. The pureness coming from releasing all those tensions is what you must use to guide yourself back to the right path.',
          );
        }
        text(' ');
      });
      html(
        '<br><br>' +
          ' Rhea stops shivering, her gaze wandering between your whipstick and her own naked body. <br><br>' +
          '<strong>Rhea:</strong> <em>' +
          "Then… I thank you, brother, for showing me the way. These feelings are new to me, even if I've felt the purifying force of… of pain before. But never in this way.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          " That's good, Rhea, but our work is far from over. The path back to the kingdom of God is long, arduous and filled with trials. Every step demands vigilance, repentance and unwavering faith. I hope you are ready for that. I will be your staff to lean upon as you walk through the shadowed valleys of Raana. Even when you're in New Paris, I urge you to write to me. I see it as my mission to guide you onto the right path again.</em>" +
          '<br><br>' +
          " Rhea meets your gaze; her eyes filled with a strange excitement you've never seen in her before: <br>" +
          '<br><em>' +
          'Yes… yes, of course. I am ready. And I will prepare myself, body and soul, for what must be done. I will not falter, and I will follow through, whatever the cost.</em>' +
          '<br><br><strong>You:</strong> <em>' +
          "I'll leave you, for now, sister Rhea. There's a storm coming. A storm that'll put all Christian souls on trial.</em>" +
          '<br><br><strong>Rhea:</strong> <em>' +
          " I understand. I'll go down to the chapel and pray. If it is the Lord's will, He may show me the way forward, guiding my next steps.</em>" +
          '<br><br><strong>You:</strong> <em>We will meet again; I am sure of it. Good bye, sister.</em><br>' +
          '<br>' +
          " Rhea, still naked, nods respectfully and walks over to her bed, where she stays until you've left the room.  ",
      );
      s.missiontake = true;
      text(' ');
      s.rheatype = 4;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 79) {
    text(' ');
    addmins(12);
    text(' ');
    s.daycount += 2;
    html(
      ' You step into the command office at Fort Sera, asking for Major Valkess, who joins you after a couple of minutes. <br>' +
        '<br><strong>Valkess:</strong> <em>Yes, Commander?</em><br><br><strong>You:</strong> <em>' +
        " I need you to send a squad to Arvannis and reinforce our allies. We're running out of time - CTM zealots are on the move and will reach the town within hours.</em>" +
        '<br><br><strong>Valkess:</strong> <em>' +
        " Understood. I'll have Sergeant Williams prepare a platoon immediately. I've heard the Catholics' elite militia, the Iron Order, has been re-instated. Will they be joining us?</em>" +
        '<br><br><strong>You:</strong> <em>' +
        "Yes. They are already there. I need to head out right away with a strike team. We'll rendezvous at the village.</em>" +
        '<br><br><strong>Valkess:</strong> <em>Of course, Commander!</em><br><br>',
    );
    include('Journal');
    text(' ');
    s.missiontake = true;
    text(' ');
    s.catho_sera = 1;
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 80) {
    text('  ');
    if (s.faction.christian.ironmen <= 12) {
      s.faction.christian.ironmen += 4;
    }
    text(' ');
    s.faction.christian.men += 10;
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      t.irons = s.faction.christian.ironmen;
      text(' ');
      t.irons *= 0.7;
      text(' ');
      t.irons = Math.round(t.irons);
      text(
        " It's not difficult to locate The Iron Order knights, who occupy the main square inside Arvannis. They are ",
      );
      show(t.irons, '_irons');
      html(
        ' men strong, almost at full force, and Sir Drake, adorned in the ceremonial Iron Order cape, greets you with a weary, resigned smile.  <br>' +
          '<br><strong>Drake:</strong> ',
      );
      el('em', {}, () => {
        text('Brother ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". You came. Thank you. We'll need every blade and every prayer if we are to claim victory in the Lord's name. ",
        );
        if (s.catho_sera >= 1) {
          text(
            ' A platoon just arrived from the fortress in Marston Swamps… they are indeed an answer to my prayers. Together, we will stand strong against the zealots.',
          );
        }
      });
      text(' ');
      if (s.catho_sera >= 1) {
        html(
          '<br><br>' +
            ' You glance toward the 40-or-so soldiers dispatched from Fort Sera, combat-armored, rifle-wielding warriors under the command of Sergeant Ypres.  <br>' +
            '<br><strong>Sgt. Ypres:</strong> <em>Commander! We are ready.</em> ',
        );
      }
      html(
        '<br><br> Sir Drake gazes over the horizon before turning back to you: <br><br><em>' +
          'I believe they are closing in. Our enemies will be upon us within the hour. If only…</em><br><br>' +
          " He's suddenly cut off mid-sentence as a powerful female voice booms across the main square of Arvannis: <br>" +
          '<br><em>Soldiers of Faith! Hear me!</em> ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' You turn toward the source of the voice - and there she is. Rhea Recuso, striding forward from the edge of the square, her presence cutting through the built-up tension like a blade. She jumps up on one of the ammo carts and looks out across the gathered soldiers. <br>' +
          '<br>' +
          " It feels like witnessing her fate come full circle – she's standing almost exactly where you first saw her, back then, a simple peasant girl, now looking like an emotionally hardened warrior of faith, dressed in combat armor.  <br>" +
          '<br><strong>Rhea:</strong> <em>' +
          'We stand at the brink of our ruin! Only the strength of our faith can carry us through the shadow that threatens our homes.</em>' +
          '<br><br> A local Arvannian snorts at Rhea and says out loud: <br><br><em>' +
          "Someone get this firecracker off that wagon. She's a hurricane in boots!</em><br><br><strong>" +
          'Drake:</strong> <em>No, let her speak.</em><br><br>' +
          ' Rhea continues, lifting her hands toward the distant smoke pillars coming from the zealot camp: <br>' +
          '<br><em>' +
          ' For too long the servants of The Two Moons have tried to break us. They burned our homes, defiled what was sacred and raised their false idols - calling otherworldly demons their gods, worshipping creatures that know nothing about mercy. <br>' +
          '<br>' +
          ' They seized the Great Temple of Crystal Hills that belonged to the faithful, thinking they could silence our prayers and bury our hope beneath their darkness. But hear me now! <br>' +
          '<br> The Lord, He who shaped the stars, does not abandon His own. <br><br>' +
          ' Today is the hour of justice. We must rise in holy strength and reclaim what was stolen and stand as our forefathers once stood. <br>' +
          '<br> </em> ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " Rhea's speech has managed to silence those who first doubted her. After looking out across the crowd in a moment of silence, she continues: <br>" +
          '<br><em>' +
          ' When the Crusaders of old marched into their battles, they carried a cry upon their lips - an ancient vow to fulfill the divine will of our Lord. The cry that our sacred Iron Brothers now carry with unshakable faith. <br>' +
          '<br> They shouted: Deus Vult!<br><br> And the earth trembled beneath their feet. <br><br>' +
          ' So, lift your voices, soldiers of God! Lift them high so that the heavens themselves bear witness to your courage! </em>' +
          '<br><br> The crowd remains silent for a moment, until one Iron Knight shouts out: <br><br><em>' +
          'Deus Vult!</em><br><br>' +
          " He's followed by another brother, and then another. Soon, the entire crowd is shouting out the old war cry of their ancestors, creating an almost vibrating roar that seems to echo through the heavens themselves. <br>" +
          '<br><em> Deus Vult! Deus Vult! </em> ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' While the crowd continues to sheer, a lightly armored Arvannian approaches Sir Drake and exchange a few words before running back to from where he came. <br>' +
          '<br> Drake interrupts the crowd by jumping up on the same wagon as Rhea. <br><br><strong>' +
          'Drake:</strong> <em>' +
          ' Soldiers of Arvannis! Our enemies are upon us! Stand firm in your faith, and we shall claim victory this day. Faith cannot be defeated; we will hold our ground and shape our destiny upon the battlefield. …Man the walls!</em>' +
          '<br><br>' +
          ' Rhea leaps from the wagon and joins the Arvannian militia stationed along the walls, her presence bolstering their resolve as they prepare for the coming assault. <br>' +
          '<br> Drake then turns towards you: <br><br><strong>Drake:</strong> ',
      );
      el('em', {}, () => {
        text('Brother ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          '. I need your strike team to flank the army. Take out any groups that are preparing to launch their assault while we focus on holding back their main army. <br>' +
            '<br> Go! ',
        );
      });
      s.ctmen1 = 1;
      s.ctmen2 = 1;
      s.ctmen3 = 1;
      s.quest_catho11 = 11;
      html('<br><br>');
      include('Journal');
      html('<br><br><strong>Note!</strong> Victory in combat is <em>not required</em> to advance this quest. ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      t.men = 25;
      text(' ');
      t.iron = 4;
      text(' ');
      if (s.ctmen1 === 2) {
        t.iron += 1;
        text(' ');
        t.men += 4;
        text(' ');
      }
      text(' ');
      if (s.ctmen2 === 2) {
        t.iron += 1;
        t.men += 4;
        text(' ');
      }
      text(' ');
      if (s.ctmen3 === 2) {
        t.iron += 1;
        t.men += 4;
        text(' ');
      }
      text(' ');
      if (s.catho_sera >= 1) {
        t.iron -= 1;
        t.men -= 4;
      } else {
        t.iron += 1;
        t.men += 5;
      }
      html(
        ' You report back to Sir Drake and attempt to get a clear picture of your overall casualties and the status of Arvannis.  <br>' +
          '<br><strong>Drake:</strong> ',
      );
      el('em', {}, () => {
        text(' We managed to drive them back, brother. But the cost was steep. ');
        if (s.catho_sera >= 1) {
          text(
            'The platoon from Fort Sera fought with valor, holding the line and refusing to let the CTM forces breach our gates.',
          );
        }
      });
      html('<br><br><strong>Iron Knights:</strong>');
      el('div', { class: 'red' }, () => {
        text('-');
        show(t.iron, '_iron');
        text('.');
      });
      html('<br><strong>Soldiers (Catholics):</strong>');
      el('div', { class: 'red' }, () => {
        text('-');
        show(t.men, '_men');
        text('.');
      });
      html('<br>');
      if (s.catho_sera >= 1) {
        html('<strong>Soldiers (Fort Sera):</strong><div class="red">-19.</div><br>');
        s.faction.warlord1.men -= 19;
      }
      html(
        ' <strong>Power (CTM):</strong><div class="red">-250.</div><br><strong>Soldiers (CTM):</strong>' +
          '<div class="red">-94.</div><br><br><br>' +
          " Rhea emerged from the fight unscathed, even if her soot-covered face and weary look tell that she's been a steadfast participant in the battle that just took place.  ",
      );
      if (s.masterint >= 70) {
        html(
          '<br><br><div class="green">Successful INTELLIGENCE checker!</div>' +
            " You notice two smaller cuts on Rhea's arms, likely caused by a light blade or dagger. They don't seem to be healing as rapidly as you saw back at The Waning Moon. ",
        );
      }
      html(
        '<br><br>' +
          ' You notice how the Arvannians look at her with dignified respect, the very same people that spat at her just a few weeks ago. <br>' +
          '<br><strong>Drake:</strong> <em>' +
          "I've dispatched two scouts to Westside but I need you to escort Rhea back to our headquarters at The Holy Virgin. Before…</em>" +
          '<br><br><strong>Rhea:</strong> <em>But I want to stay here, this is wh…</em><br><br><strong>' +
          'Drake:</strong> ',
      );
      el('em', {}, () => {
        text('That is out of the question. You are ordered to go with Brother ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". You've done enough for Arvannis already. You are also to be escorted to New Paris in a few weeks but we need to clear the area around Arvannis before I can deem that trip safe.",
        );
      });
      html(
        '<br><br><strong>Rhea:</strong> <em>' +
          '(Long pause) If that is your command, Sir. But I can take care of myself.</em><br><br>',
      );
      s.faction.moon.men -= 94;
      s.faction.moon.power -= 250;
      if (s.faction.moon.power <= 49) {
        s.faction.moon.power = 50;
      }
      if (s.faction.moon.men <= 49) {
        s.faction.moon.men = 50;
      }
      s.faction.christian.ironmen -= t.iron;
      s.faction.christian.men -= t.men;
      if (s.faction.christian.men <= 2) {
        s.faction.christian.men = 2;
      }
      delete s.ctmen1;
      delete s.ctmen2;
      delete s.ctmen3;
      s.quest_catho11 = 13;
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m3scaving === 81) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' After asking for Father Marinelli, you and Rhea make your way into the militia courtyard, where you find the anxious proprietor issuing instructions to the few remaining Iron Knights who had been guarding The Holy Virgin during the assault on Arvannis. <br>' +
          '<br> Father Dacré is present as well, standing off to the side, his expression tense. <br><br>' +
          ' Marinelli turns to you with a relieved smile: <br><br>',
      );
      el('em', {}, () => {
        text('Oh, brother ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          '. Sir Donner just received word through one of our radio transmitters and passed it on to me. The victory at Arvannis… it will be remembered. It will be written into our history books. <br>' +
            '<br> Thank you for taking part in defending the Christian Faith, brother ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text('. ');
        if (s.mctraitgod >= 100) {
          text('You were indeed chosen for this path—set upon it from the very moment you drew your first breath.');
        }
      });
      html(
        '<br><br>' +
          ' Father Marinelli pulls you into a warm embrace before turning his attention to Rhea, who has been standing quietly at your side: <br>' +
          '<br><em>' +
          'And you, young sister… I hear you played no small part in the battle as well. They say your words stirred the hearts of the Arvannians and strengthened their resolve.</em>' +
          '<br><br> He gives her a gentle, amused smile: <br><br><em>' +
          'For that, I suppose I can overlook the small detail that you disobeyed my very clear instructions to remain in your dormitory.</em>' +
          '<br><br> Rhea lowers her head for a moment, before meeting his eyes: <br><br><strong>Rhea:</strong>' +
          ' <em>' +
          "I know I disobeyed, Father… but I couldn’t stay hidden. Something inside me kept urging me forward. I feel, deep down, that the Lord intends more for me than silence and safety. I am destined for a noble, higher cause. Here in Ikaanos. Please, don't send me away to New Paris. I beg you.</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          " I think we may have to reconsider the plans we once made for you, sister, in light of what has taken place today. Don't you agree, Father Dacré?</em>" +
          '<br><br>' +
          ' Father Dacré gives Rhea an affectionate look, resting his hand gently at the back of her neck. <br>' +
          '<br><strong>Father Dacré:</strong> <em>' +
          "Oh, yes. The Maiden from Arvannis. After what you've shown today, sister, I am convinced the Church needs you here more than ever.</em>" +
          '<br><br><strong>Father Marinelli:</strong> <em>' +
          "I believe it will be a difficult task to find a position that caters to Rhea's unique character, but that is something we have to discuss later. <br>" +
          '<br>' +
          ' In a few days, I will head to The Senate, where the Church, supported by our Muslim allies, plans to confront the violence that the CTM has brought upon us. It is a delicate balance; the fate of countless lives hangs on our words - failure is not an option. But I think the worst is over now after our victory at Arvannis. While Moon zealots will most likely continue to harass us, their church would never try an outright siege of the Holy Virgin. At least not for now. </em>' +
          '<br><br>',
      );
      if (s.courtlevel >= 4) {
        html(
          ' <strong>You:</strong> <em>As Senator, I will do my best to make your voice heard, Father.</em><br>' +
            '<br><strong>Father Marinelli:</strong> <em>' +
            'And for that, I am truly grateful. But I believe this debate must proceed without the visible backing of your household. Not only for your own safety, but also to preserve the integrity of our cause. Too many eyes are watching, and any overt support could be twisted into a political maneuver rather than a defense of what is right. </em>' +
            '<br><br><strong>You:</strong> <em>' +
            'Of course, Father. I understand and respect your views on this matter.</em> ',
        );
      } else {
        text(' ');
      }
      html('<br><br><strong>Father Marinelli:</strong> ');
      el('em', {}, () => {
        text(
          'Anyway, I will be a busy man for the next week or two, cleaning up this mess and making sure our Church is properly secured. Thanks again for your help, brother. Now go ',
        );
        if (s.mcrel.faith === 5) {
          text('and give the Lord your thanks.');
        } else {
          text('and tend to your own flock.');
        }
      });
      html(
        '<br><br><br><center> <strong>CATHOLIC FACTION ARCH COMPLETED!</strong> </center><br><strong>' +
          'Standing (Catholics):</strong>',
      );
      el('div', { class: 'green' }, () => {
        text('+');
        if (s.mctraitgod >= 100) {
          text('10 ');
          s.faction.christian.standing += 10;
          text(' ');
        } else {
          text('7');
          s.faction.christian.standing += 7;
          text(' ');
        }
      });
      html('<br><br><br>');
      s.complete = true;
      s.quest_catho11 = 14;
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' Just as you are about to part ways, Rhea steps forward once more, her eyes bright with determination: <br>' +
          '<br>',
      );
      el('em', {}, () => {
        html(
          " Before you go, father… I need to tell you something. I don't want to be confined to the walls of the Church, staying safe in a dorm or chapel. I want to serve out in the world, among the people of Raana, spreading the faith wherever it's needed.  <br>" +
            '<br>' +
            ' The Lord has something in store for all of us and I believe I know my place now, after… exploring Ikaanos together with Brother ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text(
          '. I wish to join his household so I can do this work by his side. He has… acted as my guide and must continue doing so. He has shown me the way. ',
        );
      });
      html(
        '<br><br><strong>Father Dacré:</strong> <em>You are a good talker but that is out of the que…</em>' +
          '<br><br> Father Marinelli interrupts Father Dacré halfway through his sentence: <br><br>',
      );
      el('em', {}, () => {
        text("I've come to see how fond you are of brother ");
        show(s.pcFirstName, '$pcFirstName');
        text(
          ", and it is clear that the two of you have shared much together. If it is the Lord's will that you walk this path, Rhea, then I see nothing that should stand in your way. I trust Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        html(
          ' wholeheartedly, and I believe he could guide you with honor, care and faithfulness if you would step forward into this new chapter.  <br>' +
            "<br> I would allow you to do that if you feel it's the right path. But brother ",
        );
        show(s.pcFirstName, '$pcFirstName');
        text(' has the final word. ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          'Sister Rhea is most welcome to stay at my household. It would be an honor to continue guiding her through the shadows of Ikaanos.</em>' +
          '<br><br> Rhea smiles',
      );
      if (s.rheatype === 4) {
        html(
          '  and you notice a shiver of excitement running through her body as you declare your will to take her in, a strong emotion that she quickly tries to hide. <br>' +
            '<br><strong>Rhea:</strong> ',
        );
        el('em', {}, () => {
          text("I can't… I can't wait, brother ");
          show(s.pcFirstName, '$pcFirstName');
          text('. I am ready. Just say the word.');
        });
        text(' ');
      } else {
        html(
          "  and looks up at your with a happiness in her eyes that you've never seen in the girl before. <br>" +
            '<br><strong>Rhea:</strong> <em>Thank you, brother. We have great deeds ahead of us.</em> ',
        );
      }
      html('<br><br><strong>Father Marinelli:</strong> ');
      el('em', {}, () => {
        text('I then declare you, Rhea Recuso, not a knight, but an iron squire, the servant of ');
        if (s.mctraitiron >= 100) {
          text('Sir');
        } else {
          text('Lord');
        }
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text(
          ', who is now your Master and Commander. Go with him, fulfill your destiny. We will be here if you need us, sister.',
        );
      });
      html(
        '<br><br><center> <div class="blink_me"> <strong>NEW NPC LOCATION ADDED!<br>' +
          '(Westside Heights)</strong> </div> </center>',
      );
      include('Rhea');
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "I think I'’s best if Rhea remains where she is. I don't believe I could keep her safe. The Catholic Church holds a special place in my heart, but as a man of the world, I am tied to many other obligations that demand my attention. Rhea would risk becoming just another servant in my household – neglected and forgotten.  <br>" +
          '<br> I am sorry, Rhea, but our paths must part here.</em><br><br>' +
          " Rhea's face remains cold, but you're able to see true sadness deep down in her eyes – an echo of the bond she had hoped to share with you. <br>" +
          '<br><strong>Rhea:</strong> <em>' +
          'I… I understand, brother. Perhaps our fates were not as entwined as I believed. I will… do my duty, wherever it lies.</em>' +
          '<br><br> Father Dacré steps forward, placing a firm hand on her shoulder: <br><br><em>' +
          'We will take great care of you, Rhea. You don’t have to worry. I will make it my personal responsibility to see that every need of yours is attended to. (Broad smile) Trust me.</em>' +
          ' ',
      );
    }
    text(' ');
  }
}
