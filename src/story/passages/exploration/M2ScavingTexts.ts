// Migrated from Twine passage "M2ScavingTexts" (tags: nobr).
import {
  action,
  audio,
  either,
  el,
  goto,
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

export const meta = { name: 'M2ScavingTexts', tags: ['nobr'] };

export default function p_M2ScavingTexts() {
  if (s.m2scaving === 1) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' As you enter Virax Springs and head down the corridors to search for a Ryzan brother that can help you, one of the young masseuses, dressed in nothing but a slim bikini, suddenly starts running toward you. Her eyes seem to be locked on one of your followers. <br>' +
          "<br><strong>Young girl:</strong> <em>Lovisa! It's you!</em><br><br>" +
          ' The masseuse throws herself over Lovisa and the two girls continue to embrace each other for almost a minute. <br>' +
          '<br><strong>Lovisa:</strong> ',
      );
      el('em', {}, () => {
        text("Tori! By The Moons! I'm so happy to see you. Sorry, this is Tori, my twin sister. Tori, this is Mr. ");
        show(s.pcLastName, '$pcLastName');
        text('.');
      });
      html('<br><br><strong>Tori:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.npc.av42.masterlove <= 28) {
          text('Oh. I know very well who this is, Lovisa. Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. Welcome… back.');
        } else {
          text('Oh. (Long pause) Welcome Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('.');
        }
        html('<br><br>');
        if (s.npc.av1.wear === 'naked' && s.npc.av1.armorwear === 'none') {
          text(' Lovisa… Why… Why are you naked? ');
          t.nake = true;
          text(' ');
        } else {
          text(
            " Lovisa. How have you been? I've been thinking about you every night since we got separated by those Kymanto brutes. Is everything okay with you? ",
          );
        }
        text(' ');
      });
      html('<br><br><strong>Lovisa:</strong> ');
      el('em', {}, () => {
        if (t.nake === true) {
          text("Because… It's my Master's wish. Anyway… (Long pause)");
        }
        text(' ');
        if (s.npc.av1.masterlove <= 14) {
          text("(Whisper) It's complicated. Tori. Stay away from this man. He's not good! ");
          t.bad = true;
        } else if (s.npc.av1.masterlove <= 49) {
          text('Things are going pretty well. I live over at Mr. ');
          show(s.pcFirstName, '$pcFirstName');
          text("'s home in Redhaven. Oh, it would be like a dream if you could come stay with us.");
        } else if (s.npc.av1.masterlove <= 69) {
          text("Things are… good. Yes. They really are. I'm living a happy life over at Mr. ");
          show(s.pcLastName, '$pcLastName');
          text("'s household. You should really come and stay with us!");
        } else {
          text("Things are like… like a dream! I'm very happy with Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(' here. You should come live with us. ');
        }
        text(' ');
        if (s.npc.av1.status === 10 && s.npc.av1.masterlove >= 15) {
          text("We are also married by the way! Nothing I'd expect happen to a simple girl like me.");
          t.mar = true;
        }
      });
      html('<br><br><strong>Tori:</strong> ');
      if (t.bad === true) {
        html(
          " <em>(Whisper) Ehm. Okay? What's going on?? Maybe I can help?</em><br><br>" +
            ' Tori clears her throat and returns to a normal voice. She gives you a professional smile, even if her general expression is filled with distaste and scheming calculation: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text('If you ever need another assistant or maid, talk to the brotherhood, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(". They're always shuffling their human merchandise. I'd prove my worth. I guarantee it.");
        });
        text(' ');
      } else {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.mar === true) {
            html("You've earned it, Lovisa. You're a very special woman. Be proud!<br><br>");
          }
          text(' Well, ehm, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ", if you're ever looking for a new assistant or maid, I'm happy to be of service. The Brotherhood like shuffling their human merchandise so an opportunity might arise soon. I think that would make little Lovisa here very happy.  ",
          );
        });
        text(' ');
      }
      html('<br><br><strong>NEW INTERACTION UNLOCKED (Virax Springs!)</strong> ');
      s.quest_tori = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          'Tell me about your skills. What are your qualities – except for that cute face (smile).</em><br><br>' +
          '<strong>Tori:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.npc.av1.masterlove <= 14) {
          html(
            ' (Fake smile) Oh, you\'re so funny, Sir. I\'m a "quality"-servant to the bones. I know my way around a household, a garden and can even suffice in the outskirts. <br>' +
              '<br>' +
              " I do a little bit of everything. I won't let you fuck me, of course. But you probably knew that already (wink).   ",
          );
        } else {
          html(
            " Well, Sir, except for my face (laughter), I'm really servant material. I know my way around a household, a garden and can even cater to myself and a camp in the outskirts. <br>" +
              "<br> I do a little bit of everything. I won't let you fuck me, of course. I'm not a whore. ",
          );
        }
        html("<br><br> Let me prove my worth. As I said, you won't be disappointed.  ");
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' You inquire about the young masseuse known as Tori Helm, and the possibility to change ownership over to your household. <br>' +
          '<br>',
      );
      if (s.mcpower >= 5) {
        el('center', {}, () => {
          el('div', { class: 'green tex18px' }, () => {
            text('Sufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/5)!');
          });
        });
        html(
          '<br><strong>Brother:</strong> <em>' +
            'Ehm. (Long Pause). The thing is, all slaves bound to the brotherhood are under our care. For life. <br>' +
            '<br>' +
            " This particular girl, however, she could benefit from getting a… different view on things. To tell you the truth, she's an obstinate little wrix that does more harm than good. We could transfer her to your household but if you ever want to get rid of her, which I know you eventually will, she's going back here. Deal?  </em>" +
            '<br><br><strong>You:</strong> <em>Sounds good to me.</em><br><br><strong>' +
            'ROAMING NPC LOCATION UNLOCKED (Tori Helm)! </strong> ',
        );
        s.quest_tori = 2;
        text(' ');
      } else {
        el('center', {}, () => {
          el('div', { class: 'red tex18px' }, () => {
            text('Insufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/5)!');
          });
        });
        html(
          '<br><strong>Caretaker:</strong> <em>' +
            "(Laughter) If the Brotherhood would receive a golden dollar each time someone asked about our girls, we'd be able to build a cathedral by now. No, sorry, Sir. Can't help you there. Besides, all slaves bound to the Brotherhood are here for life. We never get rid of them. They're under our divine care.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 2) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' Since slave transfer protocols are not publicly available, you ask one of the clerks about arranging a meeting with the high-magistrate of justice, who deals with seized land assets and other colony-related affairs. <br>' +
          '<br>',
      );
      if (s.mcpower >= 20) {
        el('center', {}, () => {
          el('div', { class: 'green tex18px' }, () => {
            text('Sufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/20)!');
          });
        });
        html('<br><strong>Clerk:</strong> ');
        el('em', {}, () => {
          text('Oh, ');
          show(s.mctitle, '$mctitle');
          text(". Of course, he's a busy man but I'm sure he could spare a minute or two. This way, Sir. ");
        });
        html(
          '<br><br>' +
            ' You follow the clerk through a brightly-lit corridor, decked with paintings and pre-Severance photography that display a long-gone city with clean streets, automobiles and other technological wonders.   <br>' +
            '<br>' +
            " In the end of the corridor, you're shown into a more era-aligned office with a worn haal-wood desk, Hakusan wall-hangings and shelves heavy with administration books. <br>" +
            '<br>' +
            ' Mr. Ranci, the justiciar of Hamilton Square, and a respected member of The Senate, gets up from behind the desk and greets you with a handshake. <br>' +
            '<br><strong>High-magistrate Ranci:</strong> <em>Ah. Yes, how can I help you?</em> ',
        );
        t.okask = true;
        text(' ');
      } else {
        el('center', {}, () => {
          el('div', { class: 'red tex18px' }, () => {
            text('Insufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/20)!');
          });
        });
        html(
          '<br><strong>Clerk:</strong> <em>' +
            "(Fake smile) I'm sorry, Sir, but magistrate Ranci is a very busy man and he doesn’t attend common public matters. You're free to use the archives if you're looking for something.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "Greetings, high-magistrate. I'll get right to the point. I'm looking for a married couple, Mr. Gregory Helm and Mrs. Valeria Helm. They were seized by the IC government after their former owner, Mr. Charles Robárt's estate was liquidated. </em>" +
          '<br><br><strong>High-magistrate:</strong> <em>' +
          'Hmm. Mr. Robárt. I remember that case. Not exactly the brightest land owner in Ikaanos. His demise was mostly self-inflicted. </em>' +
          '<br><br>' +
          ' Mr. Ranci walks over to a huge cabinet where he spends almost ten minutes eyeing through folders and old ledgers. <br>' +
          '<br><em>' +
          " Let me see… Ah, yes. Here it is. Mr. Robárt's household kept eleven slaves in total. Two girls aged 17, one woman aged 40, one man aged 42 and three girls aged 10, 16 and 18, and… Oh, and another batch of young girls… So, the woman and the middle-aged man must be the ones you're searching for. (Incoherent mumblings) Oh, and yes, the names match… Mr. and Mrs. Helm.  <br>" +
          '<br>' +
          " They're currently stationed at the Groover Ranch up in Feeder's Canyon. Mr. Helm has a mechanics assignment, Mrs. Helm is in the kitchen. Low-tier, both of them.   <br>" +
          '<br> You want to relay a message?  </em> ',
      );
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Would it be possible to transfer these two slaves, Mr. and Mrs. Helm, over to my household? For your information, I'm a fully licensed slave trader, working with Kymanto Hall, so all documents are in order.</em>" +
          '<br><br>',
      );
      s.quest_tori = 4;
      if (s.mcpower >= 25) {
        el('center', {}, () => {
          el('div', { class: 'green tex18px' }, () => {
            text('Sufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/25)!');
          });
        });
        html(
          '<br><strong>High-magistrate Ranci:</strong> <em>' +
            "I… I don’t see why we couldn’t arrange something. It's rather odd a slave handler of your caliber is interested in middle-age cattle with no apparent qualities but who am I to judge (chuckle). I can start the transfer – for a small fee, of course. The slaves should arrive in roughly one week's time if we go ahead with this.</em>" +
            ' ',
        );
        t.slavego = true;
        text(' ');
        s.missiontake = true;
        text(' ');
        if (s.cash <= 9999) {
          html('<br><br><strong>Insufficient funds to begin transfer!</strong> ');
        }
        text(' ');
      } else {
        el('center', {}, () => {
          el('div', { class: 'red tex18px' }, () => {
            text('Insufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/25)!');
          });
        });
        html('<br><strong>High-magistrate Ranci:</strong> ');
        el('em', {}, () => {
          text('(Chuckle) ');
          show(s.mctitle, '$mctitle');
          text(
            ". Not only do I find this interest of yours peculiar, it's also impossible unless I want to break the IC state protocol. Too much of a hassle, sorry. I'd advice you to seek what you're looking for at the slave auctions in Crystal Heights. ",
          );
          if (s.faction.ikaanos.lib >= 90) {
            text('Oh, I forgot. The slave halls were recently closed.');
          }
        });
        text(' ');
      }
      html('<br><br><div class="blink_me"><strong>Journal updated!</strong></div>');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>Yes, you can start the transfer, magistrate.</em><br><br><strong>' +
          'High-magistrate:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Alright, I'll prepare a message for the local sheriff. I'll send them directly to the Kymanto slave holding facility at Kymanto Hall. Have a good day, ",
        );
        show(s.mctitle, '$mctitle');
        text('.');
      });
      html('<br><br>');
      s.missiontake = true;
      html('<div class="blink_me"> <strong>Journal updated!</strong> </div>');
      s.quest_tori = 5;
      s.helm1 = true;
      s.helm2 = true;
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 3) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.quest_tori = 13;
      text(
        ' The Helm family is now finally together again after years of hardship at the hands of various slave owners. The sight of the two parents hugging their daughters is a tear-inducing experience that stirs at least a small emotional reaction inside your body. ',
      );
      if (s.npc.av1.masterlove <= 14 || s.npc.av1.happiness <= 9) {
        html(
          '<br><br>' +
            " Gregory and Valeria are somewhat disturbed by Lovisa's state of mind, however. It's obvious that she's had to endure some form of unpleasantness in your household. ",
        );
        t.othersay = true;
        html(
          '<br><br> Their <strong>Happiness (-4)</strong> and <strong>Affection (-3)</strong>' +
            ' toward you have decreased! ',
        );
        for (t.chp of values(s.npc)) {
          text(' ');
          if (t.chp.girlid === 214 || t.chp.girlid === 362) {
            t.chp.masterlove -= 3;
            t.chp.happiness -= 4;
          }
          text(' ');
        }
        html(
          '<br><br><strong>Valeria:</strong> <em>You look awfully tired, Lovisa.</em><br><br><strong>' +
            "Lovisa:</strong> <em>No… I'm… I'm fine, mom (fake smile).</em> ",
        );
        t.both = true;
        text(' ');
        s.action11 = true;
        text(' ');
      }
      text(' ');
      if (s.npc.av1.masterlove >= 65 && s.npc.av1.happiness >= 65) {
        html(
          '<br><br>' +
            " Both Gregory and Valeria are pleasantly surprised by Lovisa's cheerful state of mind. It's obvious that she's very fond of her new home. ",
        );
        t.othersay = true;
        html(
          '<br><br> Their <strong>Happiness (+4)</strong> and <strong>Respect (+3)</strong>' +
            ' toward you have increased! ',
        );
        for (t.chp of values(s.npc)) {
          text(' ');
          if (t.chp.girlid === 214 || t.chp.girlid === 362) {
            t.chp.respect += 3;
            t.chp.happiness += 4;
          }
          text(' ');
        }
        html('<br><br><strong>Lovisa:</strong> ');
        el('em', {}, () => {
          text('Oh I have so much to show you! ');
          if (s.techmod >= 2) {
            text('And dad, you should see Mr. ');
            show(s.pcLastName, '$pcLastName');
            text("'s HUGE computer. You'll love it.");
          }
        });
        text(' ');
        t.lovlove = true;
        text(' ');
      }
      text(' ');
      if (s.npc.av42.masterlove <= 14 || s.npc.av42.happiness <= 9) {
        html('<br><br>');
        if (t.both === true) {
          text(
            ' Their other daughter, Tori, is also expressing signs of distress, which further solidifies their worries over the actual state of your household. ',
          );
        } else {
          text(
            " Gregory and Valeria are somewhat disturbed by Tori's state of mind, however. It's obvious that she's had to endure some form of unpleasantness in your household. ",
          );
        }
        html(
          '<br><br> Their <strong>Happiness (-4)</strong> and <strong>Affection (-3)</strong>' +
            ' toward you have decreased! ',
        );
        for (t.chp of values(s.npc)) {
          text(' ');
          if (t.chp.girlid === 214 || t.chp.girlid === 362) {
            t.chp.masterlove -= 3;
            t.chp.happiness -= 4;
          }
          text(' ');
        }
        t.othersay = true;
        html("<br><br><strong>Gregory:</strong> <em>Tori, what's that mark on your leg? You look almost sick.</em>");
        s.action11 = true;
        html(
          '<br><br><strong>Tori:</strong> <em>' +
            "That's… That's nothing, dad. I fell down the walls. They don’t have any railings at this place (fake smile). It would look too modern or something.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.npc.av42.masterlove >= 65 && s.npc.av42.happiness >= 65 && t.both !== true) {
        html('<br><br>');
        t.othersay = true;
        if (t.lovlove === true) {
          text(
            " Their other daughter Tori seems genuinely happy as well, which further propels Gregory's and Valeria's affection toward their new household. ",
          );
        } else {
          text(
            " Both Gregory and Valeria are pleasantly surprised by Tori's cheerful state of mind. It's obvious that she's very fond of her new home. ",
          );
        }
        html(
          '<br><br> Their <strong>Happiness (+4)</strong> and <strong>Respect (+3)</strong>' +
            ' toward you have increased! ',
        );
        for (t.chp of values(s.npc)) {
          text(' ');
          if (t.chp.girlid === 214 || t.chp.girlid === 362) {
            t.chp.respect += 3;
            t.chp.happiness += 4;
          }
          text(' ');
        }
        html(
          "<br><br><strong>Tori:</strong> <em>This place is great! You'll love it here.</em><br><br><strong>" +
            'Valeria:</strong> <em>' +
            "(Sobbing) I've missed you both so much. Oh my little girls! I'm so sorry we couldn’t protect you. But we're here now. Nothing bad will ever happen, I promise!</em>" +
            '<br><br><strong>Tori:</strong> <em>' +
            "It's good, mom. We know you couldn't. Raana is a hard, depraved world. Your hands were tied.</em>" +
            '<br><br> Gregory remains silent but pats his daughter in a bleak attempt at comforting her. ',
        );
      }
      text(' ');
      if (t.othersay !== true) {
        html(
          '<br><br><strong>Valeria:</strong> <em>' +
            "(Sobbing) I've missed you both so much. Oh my little girls! I'm so sorry we couldn’t protect you. But we're here now. Nothing bad will ever happen, I promise!</em>" +
            '<br><br><strong>Tori:</strong> <em>' +
            "It's good, mom. We know you couldn't. Raana is a hard, depraved world. Your hands were tied.</em>" +
            '<br><br> Gregory remains silent but pats his daughter in a bleak attempt at comforting her. ',
        );
      }
      html(
        "<br><br> Lovisa's and Tori's <strong>Happiness (+15)</strong> and <strong>Affection (+5)</strong>" +
          ' toward you have increased! ',
      );
      s.npc.av1.happiness += 15;
      text(' ');
      s.npc.av1.masterlove += 5;
      text(' ');
      s.npc.av42.happiness += 15;
      text(' ');
      s.npc.av5.masterlove += 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('Welcome, Mr. and Mrs. Helm, to the ');
        show(s.pcLastName, '$pcLastName');
        text(
          " household. I believe you'll fit right in here with us. Tori and Lovisa have been really excited about your return (smile).",
        );
      });
      html(
        "<br><br> Gregory's and Valeria's <strong>Affection (+3)</strong> and <strong>Respect (+10)</strong>" +
          ' toward you have increased! ',
      );
      for (t.chp of values(s.npc)) {
        text(' ');
        if (t.chp.girlid === 214 || t.chp.girlid === 362) {
          t.chp.respect += 10;
          t.chp.masterlove += 3;
        }
        text(' ');
      }
      html('<br><br><strong>Valeria:</strong> ');
      el('em', {}, () => {
        text("Thank you. We are grateful for what you've done for our family. ");
        if (s.action11 === true) {
          text('I think I have to go and tend for my daughters now, if you excuse me (worried smile).');
        } else {
          text(
            'Just putting Tori and Lovisa back together again was… a priceless Moon-gift (bows). I am at your command, my Lord.',
          );
        }
      });
      html(
        '<br><br><strong>Gregory:</strong> <em>' +
          "(Clears throat) Name's Gregory, if you didn’t already knew that. You probably did. Anyway, I'm a great mechanic and computer hardware specialist, if you need any help with that. Or anything else that requires a mind that's wired toward the technical.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Alright. Now that the hugging's over, you all have chores to do. This is not a place for procrastination. It's a tough world out there. Any forms of sloppiness will be punished.</em>" +
          "<br><br> Gregory's and Valeria's <strong>Happiness (-4)</strong> and <strong>Respect (+3)</strong>" +
          ' toward you have been modified! ',
      );
      for (t.chp of values(s.npc)) {
        text(' ');
        if (t.chp.girlid === 214 || t.chp.girlid === 362) {
          t.chp.respect += 3;
          t.chp.happiness -= 4;
        }
        text(' ');
      }
      html('<br><br><strong>Gregory:</strong> ');
      el('em', {}, () => {
        text("Absolutely, Sir! We're on our way. Just show us to our quarters. ");
        if (s.action11 === true) {
        } else {
        }
      });
      html(
        '<br><br><strong>Valeria:</strong> <em>' +
          "Yes. Understood. I do hope you'll let us stay together as a family. I'm not asking for a suite, just a simple room will do. For now.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Alright, slaves! Line up. Don’t think this is an old pre-Severance family TV-series. You're going to get put to work – just like your daughters have been. Hard labor. Also, all female slaves in this household should always stand ready to serve their master or any of his mercenaries, if I'd give that command. Understood?</em>" +
          "<br><br> Gregory's and Valeria's <strong>Happiness (-3)</strong>, <strong>WILLPOWER (-5)</strong>" +
          ' and <strong>Affection (-6)</strong> toward you have decreased! ',
      );
      for (t.chp of values(s.npc)) {
        text(' ');
        if (t.chp.girlid === 214 || t.chp.girlid === 362) {
          t.chp.happiness -= 3;
          t.chp.masterlove -= 6;
          text(' ');
          t.chp.willpower -= 5;
          text(' ');
        }
        text(' ');
      }
      html("<br><br> Gregory nods in silence. His wife isn't as quiet, however: <br><br>");
      el('em', {}, () => {
        if (s.action11 === true) {
          text(
            "So that is what you've been doing to our daughters? You're a sick man! Just like the rest of all perverted slave masters in Ikaanos. Alright, I'll offer myself. But never touch Lovisa and Tori again. Got it?",
          );
        } else {
          text("Don’t you touch my daughters! You'll be sorry if you do! I can offer myself but not them. Okay?");
        }
      });
      html(
        '<br><br><div class="blink_me"> <center> <strong>Permanent effect added (Valeria Helm)</strong><br>' +
          '  +50 acceptance chance bonus if asking for sex (Demanding tone) </center> </div>',
      );
      s.valperv = true;
      s.missiontake = true;
    }
    text(' ');
    if (s.adpos >= 1) {
      html('<br><br>');
      include('MissionComp');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 4) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " While making your way through the crowded corridors of The Academy, you're suddenly approached by a young lecturer that you've bumped into before – Seve Pásztor, stationed under Professor Nadarian Wolf in the anthropology department.   <br>" +
          '<br><strong>Seve:</strong> <em>' +
          "Sorry to disturb you professor. Mind if we have a word? It won't take long.</em><br><br>" +
          " Seve's desperation is almost palpable; she pulls you into one of the alcoves before you're able to respond and looks at you with distressed, almost pleading eyes: <br>" +
          '<br><em>' +
          "You're one of the most powerful persons working at The Academy so I… I figured you'd be the one to talk to. The thing is, I've come under a rather distressful situation and played all the cards The Lord has given me.</em>" +
          '<br><br>' +
          ' Seve turns silent for a couple of seconds, obviously having trouble keeping her tears away. <br>' +
          '<br><em>' +
          'I have a proposition for you. Regarding me and… something that might benefit your household.</em>  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " <strong>You:</strong> <em>Alright. Let's hear it, Miss Pásztor.</em><br><br>" +
          " Seve takes a deep breath, obviously trying to gather herself, like she's speaking in front of a magistrate that holds her fate in his hands. <br>" +
          '<br><strong>Seve:</strong> ',
      );
      el('em', {}, () => {
        html(
          "I'm about to get fired from my assignment. Don’t ask me why. I have no family to lean back on and I'm heavily in debt.  <br>" +
            '<br>' +
            " (Long pause) We both know what that means. I'll be forced to sign myself over to my creditors who'll eventually sell me as a slave. I've been a fool – naïve and trusting in that The Lord's paved a straight path for me. Now, I stand at the door of yet another maze HE wants me to navigate through.  <br>" +
            '<br>' +
            " I was just wondering if there's a spot open in your household. If you clear my debts, I'm willing to sign a permanent slave contract and work for House ",
        );
        show(s.pcLastName, '$pcLastName');
        html(
          '. Any assignment you see fit.  <br><br>' +
            " My last alternative is to be put on sale at Crystal Hills. Only God knows where I'll end up. Probably to some gruesome slave master who'll abuse me. I'm still a virgin and they would throw themselves over me like wolves and… Sorry (faint sob). I'm talking too much.   <br>" +
            "<br> Anyway. That's what I wanted to discuss. I kneel at your feet, Professor. Please, help me!  ",
        );
      });
      text(' ');
      s.sevefirstask = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.sevefirstask === true) {
          text(
            "Now we can't have that, can we. I happen to have a room open for you. And enough work to keep you occupied. (Long pause) So… Welcome to House ",
          );
          show(s.pcLastName, '$pcLastName');
          text('!');
        } else {
          text('Alright, welcome to House ');
          show(s.pcLastName, '$pcLastName');
          text('!');
        }
        text(" I'll sign a check to clear your debts later after we return home.");
      });
      html(
        '<br><br> The girl has trouble keeping her tears away as she responds: <br><br><em>' +
          'Thank you, Professor. You are most kind and I am at your service. I knew there were still goodness in this world. This time, I will not act foolish, God is my witness.</em>' +
          '<br><br><br>',
      );
      t.blockadd = 1;
      delete s.sevefirstask;
      s.missiontake = true;
      t.outadd = 215;
      t.call = 215;
      include('IncludeSlave');
      text(' ');
      s.quest_seve = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      delete s.sevefirstask;
      html(
        ' <strong>You:</strong> <em>' +
          "Hmm. Interesting proposition. We'll have to see about that though. I'll let you know in a while.</em>" +
          '<br><br><strong>Seve:</strong> <em>' +
          "Alright, I understand if you need some time to think about it. I'll be here at The Academy. At least for a couple of weeks.</em>" +
          '<br><br><div class="blink_me"> <strong>NEW ROAMING LOCATION ADDED (Whitehaven Academy)!</strong>' +
          ' </div>',
      );
      s.missiontake = true;
      s.quest_seve = 1;
    }
    text(' ');
  }
  text('  ');
  if (s.m2scaving === 5) {
    text(' ');
    include('DiceRolls');
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    t.ran2 = random(1, 3);
    text(' ');
    if (s.adpos === 0) {
      text(' You move down to one of your basement rooms and make yourself ready to interrogate ');
      show(t.girlname, '_girlname');
      html('. <br><br>');
      if (s.followers === 1) {
        text('Your Follower is standing close by, adding a small bonus to all persuasion attempts. ');
      }
      text(' ');
      if (s.followers >= 2) {
        text(
          'Your crew of Followers are standing close by. Their presence will boost all attempts at persuading your target.',
        );
      }
      text(' ');
      s.pic = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= 5;
      text(' ');
      if (s.willpower >= 20) {
        s.chance -= 10;
      }
      text(' ');
      if (s.willpower >= 40) {
        s.chance -= 10;
      }
      text(' ');
      if (s.willpower >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.willpower >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.willpower >= 100) {
        s.chance -= 15;
      }
      text(' ');
      if (s.willpower >= 120) {
        s.chance -= 15;
      }
      text(' ');
      if (t.npc.kind >= 40) {
        s.chance += 10;
      }
      text(' ');
      if (t.npc.kind >= 50) {
        s.chance += 10;
      }
      text(' ');
      if (t.npc.kind >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.followers >= 1) {
        s.chance += 5;
      }
      text(' ');
      if (s.followers >= 2) {
        s.chance += 10;
      }
      text(' ');
      if (s.followers >= 3) {
        s.chance += 10;
      }
      text(' ');
      if (s.followers >= 4) {
        s.chance += 15;
      }
      text(' ');
      if (s.mcpower >= 10) {
        s.chance += 10;
      }
      text(' ');
      if (s.mcpower >= 30) {
        s.chance += 10;
      }
      text(' ');
      if (s.credit >= 10000) {
        s.chance += 10;
      }
      text(' ');
      if (t.npc.dayblock === 999) {
        s.chance -= 5;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      t.foc = 0;
      text(' ');
      for (t.fol of values(s.npc)) {
        text(' ');
        if (
          t.fol.dayblock === 999 &&
          t.fol.sex === 0 &&
          t.npc.sex === 1 &&
          t.fol.beauty >= 60 &&
          (t.fol.wear === 'naked' || t.fol.wear === 'harness' || t.fol.wear === 'harness2' || t.fol.wear === 'reveal')
        ) {
          text(' ');
          s.chance += 10;
          text(' ');
          t.foc += 10;
          text(' ');
          t.nakedfo = true;
          text(' ');
        }
        text(' ');
      }
      text(' You decide to use a more friendly approach while trying to interrogate ');
      show(t.girlname, '_girlname');
      text(' about what ');
      if (t.npc.sex === 0) {
        text("she's");
      } else {
        text("he's");
      }
      text(' hiding. ');
      if (t.nakedfo === true) {
        html('<br><br>');
        el('strong', {}, () => {
          text('Nude/Revealing Follower bonus (+');
          show(t.foc, '_foc');
          text(') active!');
        });
      }
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "Come on. Talk to me. I know you're hiding information. It would benefit both of us if you just spilled it out. Is it something personal? ",
          );
          if (s.weatherroll >= 7) {
            text("It's warm outside. Here's a glass of water.");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text('Whatever it is, maybe I can help somehow. Give me the details! ');
          if (t.nakedfo === true) {
            text('(Points at one of your female followers) You see what we can offer if you cooperate?');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text("Hiding stuff from me won't benefit anyone. You'd better off just telling me what it is.");
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        if (t.npc.traitsecret >= 13) {
          text(' ');
          if (t.ran2 === 1) {
            text('Your unusually calming words manage to ease your target to a least some extent, even if ');
            if (t.sex === 0) {
              text("she's");
            } else {
              text("he's");
            }
            text(' not ready to reveal any information just yet.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('After another thirty minutes of interrogating ');
            show(t.girlname, '_girlname');
            text(', you successfully unlock parts of ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(" story, even if it's not enough to make any use of it yet. ");
            if (s.masterlove <= 39) {
              text('You do it in a surprisingly friendly manner that manages to increase ');
              show(t.girlnames, '_girlnames');
              html(' <strong>Affection (+2)</strong> toward you.');
              s.masterlove += 2;
            }
          }
          text(' ');
          if (t.ran2 === 3) {
            text('After spending another thirty minutes interrogating your ');
            show(t.callit, '_callit');
            text(", you're able to deduce small parts of what ");
            if (t.sex === 0) {
              text("she's");
            } else {
              text("he's");
            }
            text(" concealing. It's progress, but not enough to make any major revelations.");
          }
          html('<br><br>');
          show(t.girlnames, '_girlnames');
          html(' <strong>Secretive Trait Value (-12)</strong> has decreased! ');
          if (t.npc.scarefactor >= 5) {
            html('<br><br>');
            if (t.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            html(' <strong>Anger (-2)</strong> toward you has also decreased. ');
            t.npc.scarefactor -= 2;
            text(' ');
            s.scarefactor -= 2;
            text(' ');
          }
          text(' ');
          t.npc.traitsecret -= 12;
          text(' ');
        } else {
          text(' ');
          t.info = true;
          text(' ');
          t.npc.traitsecret = 0;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " Despite spending almost thirty minutes talking methodically to your captive, you're unable to deduce any useful information.  ",
        );
      }
      text(' ');
      s.stampoints -= 2;
      text(' ');
    }
    text('  ');
    if (s.adpos === 2) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= 5;
      text(' ');
      if (s.willpower >= 20) {
        s.chance -= 10;
      }
      text(' ');
      if (s.willpower >= 40) {
        s.chance -= 10;
      }
      text(' ');
      if (s.willpower >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.willpower >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.willpower >= 100) {
        s.chance -= 15;
      }
      text(' ');
      if (s.willpower >= 120) {
        s.chance -= 15;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 20;
      text(' ');
      if (s.mcpower >= 100) {
        s.chance += 10;
      }
      text(' ');
      if (s.mcpower >= 500) {
        s.chance += 10;
      }
      text(' ');
      if (s.mcpower >= 1100) {
        s.chance += 15;
      }
      text(' ');
      if (s.nakedinterro === true) {
        s.chance += 20;
      }
      text(' ');
      if (s.followers >= 1) {
        s.chance += 5;
      }
      text(' ');
      if (s.followers >= 2) {
        s.chance += 10;
      }
      text(' ');
      if (s.followers >= 3) {
        s.chance += 10;
      }
      text(' ');
      if (s.followers >= 4) {
        s.chance += 15;
      }
      text(' ');
      if (s.credit >= 10000) {
        s.chance += 10;
      }
      text(' ');
      if (s.masterbeauty <= 29) {
        s.chance += 5;
      }
      text(' ');
      if (s.masterbeauty <= 19) {
        s.chance += 5;
      }
      text(' ');
      if (s.masterbeauty <= 9) {
        s.chance += 15;
      }
      text(' ');
      if (t.npc.dayblock === 999) {
        s.chance -= 5;
      }
      text(' You decide to outright threaten ');
      show(t.girlname, '_girlname');
      text(' about what might happen if ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' doesn’t tell you what ');
      if (t.npc.sex === 0) {
        text("she's");
      } else {
        text("he's");
      }
      html(' hiding. <br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('There are so many things I could do to you. I can make your life a living hell. SPEAK OUT! ');
        }
        text(' ');
        if (t.ran === 2) {
          text("If you don’t give me any details, I promise I'll make your life a living, fucking hell! ");
          if (t.sex === 0) {
            text("There's a rack waiting in the other room that I'll start using if you don’t tell me what I want.");
          }
        }
        text(' ');
        if (t.ran === 3) {
          text('SPEAK! You are nothing, you have no value. No allies. ');
          if (t.sex === 0) {
            text(
              "We can stop and take this to the dungeon if you want to? I'll fuck your brains out for five hours before we make another attempt.",
            );
          } else {
            text('This can turn very unpleasant unless you tell me what I want to know.');
          }
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        if (t.npc.traitsecret >= 21) {
          text(' ');
          if (t.ran2 === 1) {
            text('Your degrading words manage to scare your target to a least some extent, even if ');
            if (t.sex === 0) {
              text("she's");
            } else {
              text("he's");
            }
            text(' not ready to reveal any information just yet.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Your harsh approach startles ');
            show(t.girlname, '_girlname');
            text(
              ', who budges, at least to some extent, but still not enough to make any sense about the information ',
            );
            if (t.sex === 0) {
              text("she's");
            } else {
              text("he's");
            }
            text(' withholding from you.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "After spending another thirty agonizing minutes of interrogating your victim, you're able to frighten ",
            );
            show(t.girlname, '_girlname');
            text(" into a state of less secrecy, even if it's not enough to give you any real information. ");
            if (s.willpower >= 20) {
              text('Your manners also manages to decrease ');
              show(t.girlnames, '_girlnames');
              html(' <strong>WILLPOWER (-1)</strong>!');
              s.willpower -= 1;
            }
          }
          html('<br><br>');
          show(t.girlnames, '_girlnames');
          html(
            ' <strong>Secretive Trait Value (-20)</strong> and <strong>Affection (-5)</strong>' +
              ' toward you have decreased! ',
          );
          t.npc.traitsecret -= 20;
          text(' ');
          t.npc.masterlove -= 5;
          text(' ');
          s.masterlove -= 5;
          text(' ');
        } else {
          text(' ');
          t.info = true;
          text(' ');
          t.npc.traitsecret = 0;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " Despite spending almost thirty minutes terrorizing your captive, you're unable to deduce any useful information.  ",
        );
      }
      text(' ');
      s.stampoints -= 4;
      text(' ');
    }
    text(' ');
    if (t.info === true) {
      s.missiontake = true;
      if (s.quest_interro === undefined) {
        s.quest_interro = 0;
        s.quest_interro2 = 0;
      }
      s.quest_interro += 1;
      html('<div class="blink_me"> <strong>SECRET REVEALED!</strong> <br><br> </div>');
      if (s.quest_interro === 1) {
        text(' ');
        show(t.girlname, '_girlname');
        text(' is apparently sitting on some sensitive government information that could get ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(
          " killed! In the hands of a person like yourself, however, that information may instead be used to receive benefits within Ikaanos' ruling elite <strong>" +
            '(+1,000 Influence)</strong>!  ',
        );
        s.credit += 1000;
        text(' ');
      }
      text(' ');
      if (s.quest_interro === 2) {
        text(' ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(
            "Alright. Alright… I have this stash of weapons and other stuff that my comrades and I stole from The Skyguard some time ago. The thing is that our stash contains stuff that would point directly toward me. If The Skyguard eventually finds it, because I know they're looking, both of us will be in serious trouble! Yeah, that's you and me, ",
          );
          if (t.npc.sex === 0) {
            text('Sir');
          } else {
            text('buddy');
          }
          text('!');
        });
        html(
          '<br><br><div class="blink_me"> <strong>New POI added (Imogen\'s Barrow)!</strong> <br> <strong>' +
            'Journal updated!</strong> </div>',
        );
        s.quest_interro2 = 1;
      }
      text(' ');
      if (s.quest_interro === 3) {
        text(' ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(
            "(Long pause). Okay. I might as well tell you what I'm sitting on. … It's this cache of black gold that I once stole from a Carozza representative. They're after my head, which they'll take after taking my kneecaps and fingers. It's yours if you want it. As long as you promise to protect me. I'm safe here, at House ",
          );
          show(s.pcLastName, '$pcLastName');
          text('. Deal? Here are the coordinates.');
        });
        html(
          '<br><br><div class="blink_me"> <strong>New POI added (Kasey\'s Park)!</strong> <br> <strong>' +
            'Journal updated!</strong> </div>',
        );
        s.quest_interro2 = 2;
      }
      text(' ');
      if (s.quest_interro === 4) {
        text(' ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(
            "Alright. Here's the thing. Me and three other comrades were able to rob a cash transport heading to Fort Vishnu. We spent most of it partyin' and ",
          );
          if (t.sex === 0) {
            text(
              'the guys in my party, well, to be honest, me too, screwed luxury prostitutes until there were no more mouths and holes to use',
            );
          } else {
            text('screwing luxury prostitutes');
          }
          text(
            ". We hid the rest, intending to stay low until the dust cleared. We have to grab it before the others. I hope you'll give me a nice salary if we manage to find it?",
          );
        });
        html(
          '<br><br><div class="blink_me"> <strong>New POI added (Watery Eyes)!</strong> <br> <strong>' +
            'Journal updated!</strong> </div>',
        );
        s.quest_interro2 = 3;
        s.interro_spec = t.npc.girlname;
      }
      text(' ');
      if (s.quest_interro === 5) {
        text(' ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            ' Fuck… Okay. I… I just happen to\'ve seen some stuff that were not meant for human eyes. I feel like there\'s something "powerful" out there that knows what I know and wants me dead. Maybe telling that information to you will lift the curse from my shoulders…  </em>' +
            '<br><br> For the next 30 minutes, ',
        );
        show(t.girlname, '_girlname');
        text(' tells a harrowing story about how ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(
          ' stumbled upon a group of twisted beings, looking like animated corpses, participating in a ritualistic dance in a remote part of the greater Westside slums area. They were led by some sort of high-priest, also with the same undead appearance. But that priest was able to talk, unlike his subjects, and what he said, recounted by ',
        );
        show(t.girlname, '_girlname');
        html(
          ', fills you with both wonder and absolute horror. <br><br> Your <strong>Occult skill (+1)</strong>' +
            ' has increased!<br>',
        );
        show(t.girlnames, '_girlnames');
        html(' <strong>WILLPOWER (-5)</strong> has decreased! ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
        s.occult += 1;
        text(' ');
        s.willpower -= 5;
        text(' ');
        s.quest_interro2 = 0;
        text(' ');
      }
      text(' ');
      if (s.quest_interro === 6) {
        text(' ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "I guess I'll never get you out of my hair unless I tell you, right? Okay… I did this perfect heist just before you got your hands on me and hid my, ehm, reward, in a tree trunk out in the wilds. It's something extremely valuable. I'm afraid someone else will find it unless I hurry. I understand that… never mind. It's yours. I give up!</em>" +
            '<br><br><div class="blink_me"> <strong>New POI added (Darkmere)!</strong> <br> <strong>' +
            'Journal updated!</strong> </div>',
        );
        s.quest_interro2 = 6;
        s.interro_spec = t.npc.girlname;
      }
      text(' ');
      if (s.quest_interro === 7) {
        text(' ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Alright, alright. Enough! ');
          if (t.sex === 0) {
            text(
              "(Faint sobbing) I… have a friend, okay, and she's wanted by the Skyguard for things we've done together. She's a young girl and she's hiding out in the wilds right now, extremely scared. And I'm very worried about her.",
            );
          } else {
            text(
              "I have this… young girl that I've been \"taking care of\" for the past years. She's part of my old crew and I'm terribly worried about her. She's hiding out in the woods, probably terrified. We need to get to her ASAP before some raider gang captures her and turns her into their camp slut.",
            );
          }
          text(' Can you go and rescue her? Maybe she can come and stay with us?');
        });
        html(
          '<br><br><div class="blink_me"> <strong>New POI added (Imogen\'s Barrow)!</strong> <br> <strong>' +
            'Journal updated!</strong> </div>',
        );
        s.quest_interro2 = 7;
        s.interro_spec = t.npc.girlname;
      }
      text(' ');
    }
    text('  ');
    if (s.adpos === 99) {
      html(
        ' You strip the clothes of your female captive, hoping that the embarrassment will make things easier – at least for you. <br>' +
          '<br>',
      );
      if (s.likesadist <= 39) {
        html(
          ' Her <strong>Humiliation (+4)</strong> and <strong>Affection (-5)</strong>' +
            ' toward you have been modified! ',
        );
        s.masterlove -= 5;
        s.humiliation += 4;
        html('<br><br> "Threaten" attempts receive a +20 chance bonus from now on. ');
      } else if (s.likesadist <= 69) {
        text(' ');
        show(t.girlname, '_girlname');
        text("'s high Corruption negates any effects on her current situation, however.  ");
      } else {
        text(' ');
        show(t.girlname, '_girlname');
        html("'s <strong>Arousal (+3)</strong> has increased! ");
        s.arousal += 3;
        text(' ');
      }
      text(' ');
      s.tear = true;
      text(' ');
      s.pic = 45;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 6) {
    text(' ');
    if (s.adpos === 0) {
      text(" You've arrived at the tree trunk pointed out by ");
      show(s.interro_spec, '$interro_spec');
      html('. <br><br> The birds are chirping unusually loud around you');
      if (s.weatherroll <= 3) {
        text(', despite the bad weather');
      }
      text('. ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' You remove a large piece of cloth from the trunk, containing a dozen strange-looking canisters. They look like some form of ammunition. <br>' +
          '<br><strong>x12 WEGA cannisters added to Inventory!</strong> ',
      );
      s.take = 1;
      text(' ');
      s.awega += 12;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 7) {
    text(' ');
    if (s.adpos === 0) {
      text(' After arriving at the location given by ');
      show(s.interro_spec, '$interro_spec');
      html(
        ", you call out for the young girl that's supposedly hidden somewhere in the thick undergrowth around Duster's Pond. <br>" +
          '<br>' +
          " It only takes five minutes before you're hailed by what is indeed a young girl, tired and dirty after spending days, if not weeks, out here all alone. <br>" +
          '<br><strong>Girl:</strong> ',
      );
      el('em', {}, () => {
        text("Oh thank heavens you're here (panting). Are you part of our new crew? Only ");
        show(s.interro_spec, '$interro_spec');
        html(
          " knows I'm here. Did my friend send you to fetch me? <br><br>" +
            " Anyway, I need help. Help to get out of here. There's a gang of really bad people just a stone-throw away and they'll do horrible things to me if they find out where I'm hiding. <br>" +
            "<br> I throw myself at your mercy. Please, let's go. ",
        );
      });
      text(' ');
      if (
        s.cs1_name === s.interro_spec ||
        s.cs2_name === s.interro_spec ||
        s.cs3_name === s.interro_spec ||
        s.cs4_name === s.interro_spec
      ) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.interro_spec, '$interro_spec');
          text(':');
        });
        html(
          ' <em>' +
            "I'm here, Julie. You're with us now. Come, tell me all about your adventure. We got a new place to stay at.</em>" +
            '<br><br><strong>Julie:</strong> <em>' +
            "Oh thank The Moons… I never thought anyone would show up. Yeah, I'm ready.</em> ",
        );
      }
      html(
        '<br><br>' + " You're able to add this girl to your household as a slave, considering her affiliation with ",
      );
      show(s.interro_spec, '$interro_spec');
      text('. ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Come with me if you want to live.</em><br><br><strong>Girl:</strong> <em>' +
          'Alright. Show the way!</em><br><br><br>',
      );
      t.outadd = 216;
      include('IncludeSlave');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 8) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're able to purchase mining rights and other property documents at the Town Hall. <br><br>" +
          '<center><strong>AVAILABLE PROPERTIES</strong></center><br><br>',
      );
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft ulvendor' }, () => {
          link('Kahill mine', 'M2Scaving', () => {
            s.adpos = 1;
          });
        });
        el('div', { class: 'vendorleft ulvendor' }, () => {
          link('Darkmere Lumber', 'M2Scaving', () => {
            s.adpos = 2;
          });
        });
      });
    }
    text(' ');
    if (s.adpos === 1) {
      html('<br>');
      s.write = true;
      el('div', { class: 'padd80left ulvendor' }, () => {
        html('<strong>Contract owner:</strong> ');
        if (s.mch.yardslot10.type === 16) {
          show(s.pcFirstName, '$pcFirstName');
          text(' ');
          show(s.pcLastName, '$pcLastName');
        } else {
          text('Vladimir Teresto');
        }
        html(
          '.<br><strong>Location:</strong> Kahill outpost.<br><strong>Minerals found:</strong>' +
            ' Gold, silver.<br><strong>Rights:</strong> Full.<br><strong>Buildings:</strong> None.<br><strong>' +
            'Price:</strong> $350,000.<br>',
        );
      });
      html('<br><br>');
      el('div', { class: 'storybottom ulvendor' }, () => {
        if (s.adpos2 === 0) {
          text(' ');
          if (s.cash >= 350000 && s.mch.yardslot10.type === 0) {
            link('Purchase', 'M2Scaving', () => {
              s.adpos2 = 1;
              s.cash -= 350000;
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        } else {
          el('center', {}, () => {
            html(
              '<strong>Contract transferred!</strong><br><br><div class="blink_me"><strong>' +
                'NEW POI ADDED (Kahill outpost)!</strong></div>',
            );
            s.removebutt = true;
            s.mch.yardslot10.type = 16;
          });
        }
      });
    }
    text('  ');
    if (s.adpos === 2) {
      html('<br>');
      s.write = true;
      el('div', { class: 'padd80left ulvendor' }, () => {
        html('<strong>Contract owner:</strong> ');
        if (s.mch.yardslot20.type === 17) {
          show(s.pcFirstName, '$pcFirstName');
          text(' ');
          show(s.pcLastName, '$pcLastName');
        } else {
          text(' Cyker Holdings (peripheral branch)');
        }
        html(
          '.<br><strong>Location:</strong> Darkmere.<br><strong>Production:</strong> Lumber.<br><strong>' +
            'Rights:</strong> Full.<br><strong>Buildings:</strong> None.<br><strong>Price:</strong> $30,000.<br>',
        );
      });
      html('<br><br>');
      el('div', { class: 'storybottom ulvendor' }, () => {
        if (s.adpos2 === 0) {
          text(' ');
          if (s.cash >= 30000 && s.mch.yardslot20.type === 0) {
            link('Purchase', 'M2Scaving', () => {
              s.adpos2 = 1;
              s.cash -= 30000;
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        } else {
          el('center', {}, () => {
            html(
              '<strong>Contract transferred!</strong><br><br><div class="blink_me"><strong>' +
                'NEW POI ADDED (Darkmere)!</strong></div>',
            );
            s.removebutt = true;
            s.mch.yardslot20.type = 17;
          });
        }
      });
    }
    text('  ');
  }
  text(' ');
  if (s.m2scaving === 9) {
    text(
      ' The foreman of the great smelter of Westside Assembly Plant is willing to purchase any type of metal ore from Ikaanian mine owners. ',
    );
  }
  text(' ');
  if (s.m2scaving === 10) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.effect === true) {
        text(' ');
        audio('neme', 'play');
        text(' ');
        audio('enemydie2', 'volume', 0.7, 'play');
        text(' ');
      }
      text(' ');
      include('Clea');
      html(
        ' Suddenly, a group of three soldiers, led by a young woman wearing a high-tech armor, emerge from a nearby alley and joins the fight! <br>' +
          '<br>' +
          " The head assassin is instantly killed by a well-placed shot to the head by the woman's rifle. You also notice how the assassin's sword-wielding accomplices are injured by shots from the other two soldiers.    <br>" +
          '<br><strong>Woman:</strong> <em>Aurora, cover us! More rats are coming from the west!</em><br><br>' +
          ' While the newly arrived soldiers occupy themselves with another group of assassins that rushes out from an alley further up the streets, the remaining assassins moves forward to engage you!  ',
      );
      s.quest_clea = 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 11) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.npc.av39.traitdistrust = 0;
      html(
        " The smoke has barely settled before the woman and her crew have secured the desolate street's other exits. <br>" +
          '<br><strong>Woman:</strong> <em>' +
          'Alright. That was the last of them. We have roughly three minutes before a patrol moves in. Smattering carbines this far to the east is a little too close to Em City for Skyguard to ignore it.</em>' +
          '<br><br>',
      );
      if (t.aydenhere === true) {
        html(
          " <strong>Ayden:</strong> <em>You're Clea Vallas, right? I thought you were up north?</em><br><br>" +
            '<strong>Clea:</strong> <em>Correct. … Nah. The hunting season in Lake City is over.</em> ',
        );
      } else if (t.skyhere === true) {
        html(
          ' <strong>Lt. Skye:</strong> <em>Vallas? My Gods. I thought you were still up on The Sphere?</em><br>' +
            '<br><strong>Clea:</strong> <em>' +
            "(Laughter) I don’t want to spend any more time than absolutely necessary up there. It's too crammed. Anyway. You should get going.</em>" +
            ' ',
        );
      } else if (t.spacehere === true) {
        html(
          ' <strong>Space marine:</strong> <em>' +
            "(Whisper) That's Clea Vallas, Sir. A bounty hunter. I dunno what the fuck she's doing here.</em> ",
        );
      } else if (t.blackiehere === true) {
        html(
          ' <strong>Connor:</strong> <em>' +
            "(Whisper) Sir. That's Clea Vallas. She's a high-tier bounty hunter. Stay close to me. There's something fishy going on here.</em>" +
            ' ',
        );
      } else {
        html(
          ' <strong>Guard:</strong> <em>' +
            'Captain Vallas, we should move before the smoke clears. We don’t want more witnesses.</em> ',
        );
      }
      text(' ');
      if (t.ariahere === true) {
        html('<br><br>');
        if (s.npc.av11.willpower <= 14) {
          text(
            " Vallas suddenly fixes her eyes on Aria. The bounty huntress gives her, and you, a distasteful look when she notices your servant's obvious timidness. ",
          );
        } else {
          html(
            ' Vallas suddenly fixes her eyes on Aria Bianchi and gives the girl a respectful nod. <br><br>' +
              '<strong>Vallas:</strong> ',
          );
          el('em', {}, () => {
            text('Ah. The Swallow. Not really a surprise seeing you with Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('.');
          });
          html(
            '<br><br><strong>Aria:</strong> <em>' +
              "Well, well… Clea Vallas. Thanks for saving us. Although I believe we'd been able to fend these guys off by ourselves.</em>" +
              "<br><br><strong>Vallas:</strong> <em>(Laughter) You're welcome.</em> ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> <em>Who were those guys? Why did they attack us?</em><br><br>');
      if (s.quest_aria >= 25 && s.quest_aria <= 98) {
        html(' <strong>Vallas:</strong> ');
        el('em', {}, () => {
          text("Even if Chancellor Bianchi is currently in charge, Mordecai's loyalists are still active. ");
          if (t.ariahere === true) {
            text('They were probably targeting her.');
          }
        });
        text(' ');
        if (t.ariahere === true) {
          html(
            '<br><br><strong>Aria:</strong> <em>' +
              'They said something about The Red Robe. That roused my suspicions.</em><br><br><strong>' +
              'Vallas:</strong> <em>' +
              "The Red Robe is the spirit of Mordecai. Those who still believe he's alive.</em><br><br><strong>" +
              "Aria:</strong> <em>Trust me. He's not alive.</em><br><br><strong>Vallas:</strong> <em>" +
              'A man can live on in many ways, my dear. Anyway. Get moving!</em> ',
          );
        } else {
          html(
            ' <em>' +
              'Ready to clean up all the loose ends that lead to their demise. Anyway. Enough with the questions. We need to move!</em>' +
              ' ',
          );
        }
        text(' ');
      } else {
        html(' <strong>Vallas:</strong> ');
        el('em', {}, () => {
          if (t.ariahere === true) {
            text(
              "You walk with The Swallow. Do I have to say anything else. Enough with the questions. We have to move! Skyguard's here any minute!",
            );
          } else {
            text(
              "You're playing in dangerous territory. Those guys are after The Swallow and all her accomplices. No more questions. We have to move.",
            );
          }
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "What's your role in all this? I think I know who you are but why did you help us?</em><br><br>" +
          '<strong>Vallas:</strong> <em>' +
          "We don’t have time to discuss that now. (Long pause) Alright. Meet me at The Orient tomorrow and we'll have a sit-down. I'm there most days between 5pm and 8pm. NOW MOVE!</em>" +
          '<br><br><div class="blink_me"> <strong>Journal updated!</strong> </div>',
      );
      s.missiontake = true;
      s.quest_clea = 2;
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 12) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You find Clea Vallas sitting alone at a large table in the furthest corner of The Orient, where she's just about to order in some food. The woman seems to be alone. <br>" +
          '<br><strong>Clea:</strong> ',
      );
      el('em', {}, () => {
        text('Mr. ');
        show(s.pcLastName, '$pcLastName');
        html(
          '. Please, sit.  <br><br>' +
            " Tonight's on me. I'll order the faun fish for the both of us. Will keep us light on our feet. If anything would happen. Swarms of assassins are obviously looking for you so… (laughter) I'm just kidding. They'll probably take it easy for a couple of weeks after that decisive defeat.",
        );
      });
      html(
        '<br><br>' +
          " You place yourself on a chair next to Miss Vallas. The woman emanates a faint smell of sandalwood and she's obviously dressed herself for this occasion, wearing a gold-laced dress that reveals just enough to exhibit her beauty, while also maintaining a sophisticated air of mystery. <br>" +
          '<br>' +
          ' The two of you indulge in various conversations while the food is prepared, exchanging stories about adventures, bounties and other accomplished feats.    <br>' +
          '<br>' +
          ' After 30 minutes, the food is served by a waiter, who also fills your glasses with a dark red wine. Clea takes a sip from her glass and says: <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text('Ah. I love this. The taste of currant is just perfect. So… ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". You've obviously thrown your lot in with the rebels, yet here you sit, a man of wealth and power under the current regime. What's driving a slave owner like yourself to side with those looking to upend everything you benefit from? ",
        );
      });
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          'I honestly believe in the rebel cause. Yes, I am a licensed slave trainer. (Laughter) Even if I didn’t choose it freely. I inherited the family business from my brother, who in turn inherited it from my father. <br>' +
          '<br>' +
          ' I am not your typical kind of… "will-breaking-slut-training" slave owner – even if I\'ve seen the business from within and know about the enormous profits a trainer can make from going down that route.  </em>' +
          '<br><br>',
      );
      if (s.npc.av11.willpower <= 14) {
        html(' <strong>Clea:</strong> <em>(Suspicious voice) Hmm… I see.</em> ');
        s.npc.av39.traitdistrust += 2;
        text(' ');
      } else {
        html(
          ' <strong>Clea:</strong> <em>' +
            'Perfectly understandable (sips wine). Very brave of you to risk all that.</em> ',
        );
      }
      html('<br><br> Clea takes another sip of wine and remains silent for a minute before saying: ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "You're a woman who can see through lies. I'm gonna be honest with you. I'm in it for the power. It's a business transaction. I give them guns, ammo and cash. They give me lenience and influence.</em>" +
          '<br><br><strong>Clea:</strong> <em>' +
          'Understandable. Greed, lust and vanity. Why ignore the forces that fuel most men (wry smile).</em>' +
          '<br><br> Clea takes another sip of wine and remains silent for a minute before saying: ',
      );
      s.npc.av39.traitdistrust += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 || s.adpos === 2) {
      html(
        '<br><br><em>' +
          "Given your stake in the status quo, I'm a little curious about your views on slavery - the very foundation of our current society. What are your true feelings about this institution, where you indenture servants by forcing them to sign up their rights?</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          'I care for them, without interfering with their hopes and dreams. In return, they give me loyalty. An exchange of services. An exchange I try to do as respectfully as possible.</em>' +
          ' ',
      );
      t.slavemercs = 0;
      text(' ');
      for (t.sm of values(s.npc)) {
        text(' ');
        if (
          t.sm.status <= 2 &&
          t.sm.girlid <= 99 &&
          t.sm.girlid !== 55 &&
          t.sm.girlid !== 45 &&
          (t.sm.ostatus === 5 || t.sm.ostatus === 4)
        ) {
          text(' ');
          t.slavemercs += 1;
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
      if (t.slavemercs >= 3) {
        text(' ');
        s.npc.av39.traitdistrust += 2;
        html(
          ' <strong>Clea:</strong> <em>' +
            "Oh. I see. That involves persuading mercenaries and freeborns into slavery? I don’t really understand how but I acknowledge there are different paths to… solve people's problems. <br>" +
            '<br>' +
            ' Ahh. Anyway. This fish was lovely. I like it how they hold back on the carbs. I get so stuffed. Who knows, I might have to take on an assignment tonight. A woman of my nature must always be ready (ironic smile). </em>' +
            ' ',
        );
      } else {
        html(
          ' <strong>Clea:</strong> <em>' +
            "Hmm. You seem like an unusually bright guy – for being… a licensed slave master. I'll drink to that. <br>" +
            '<br>' +
            ' Anyway. This was great. The food, I mean. I really like their faun fish. Especially how they hold back on the carbs. I get so stuffed. Who knows, I might have to take on an assignment tonight. A woman of my nature must always be ready (smile). </em>' +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "Slaves are slaves for a reason and I shouldn’t be held into account on why they've either chosen or been convicted into their… indentured status. That gives me the right to use them as I please; sex toys, scavvies or for hard labor.</em>" +
          '<br><br>' +
          " There's a fain notion of distaste in Clea's eyes but she nods calmly in response to your words. After taking her last bite of fish, the woman empties her wine glass and says: <br>" +
          '<br>',
      );
      el('em', {}, () => {
        text(' You walk a strange path, Mr. ');
        show(s.pcLastName, '$pcLastName');
        html(
          ". Siding with the rebels while also maintaining an idea that goes against the very nature of The Swallow's original cause.   <br>" +
            '<br>' +
            " Anyway. This was great. The food, I mean. I really like their faun fish. Especially how they hold back on the carbs. I get so stuffed. Who knows, I might have to take on an assignment tonight. A woman of my nature must always be ready. I think we're finished here? ",
        );
      });
      text(' ');
      s.npc.av39.traitdistrust += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("About that. You're a gun for hire right? ");
        if (s.quest_aria <= 17) {
          text("There's a storm coming. Maybe you want to take part in it? I think you know what I'm talking about.");
        } else {
          text('I could have use for a woman with your skills.');
        }
      });
      html('<br><br><strong>Clea:</strong> ');
      el('em', {}, () => {
        if (s.quest_aria <= 17) {
          text(
            "You really want me on board for that? I am for hire, that's true and I take on any task with the uttermost professionalism. As long as you can afford it (smile). You know where to find me – I'm always here at The Orient in the afternoon. Anyway, I'll retire to my room for the night. It was… nice talking to you, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text('.');
        } else {
          html(
            "That is true. But I'm not cheap. If you'd ever need my services, you know where to find me. I'm here at The Orient most afternoons. <br>" +
              "<br>Anyway. I'm going to retire to my room for the night. It was… nice talking to you, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text('. ');
        }
      });
      html('<br><br><br>');
      s.missiontake = true;
      s.quest_clea = 4;
      html(
        '<center> <div class="blink_me tex18px"> <strong>' +
          ' New Roaming NPC location added (The Orient)! </strong> </div> </center>',
      );
      if (s.npc.av39.traitdistrust <= 0) {
        text(' ');
        s.npc.av39.masterlove += 10;
      }
      if (s.npc.av39.traitdistrust >= 1) {
        s.npc.av39.salary += 30;
      }
      if (s.npc.av39.traitdistrust >= 2) {
        text(' ');
        s.npc.av39.masterlove -= 5;
        text(' ');
        s.npc.av39.salary += 30;
      }
      if (s.npc.av39.traitdistrust >= 3) {
        text(' ');
        s.npc.av39.masterlove -= 5;
        text(' ');
        s.npc.av39.salary += 30;
      }
      if (s.npc.av39.traitdistrust >= 4) {
        s.npc.av39.salary += 30;
        text(' ');
        s.npc.av39.respect -= 5;
        text(' ');
      }
    }
    text(' ');
  }
  text('  ');
  if (s.m2scaving === 13) {
    text(' ');
    t.mcreq = 15;
    text(' ');
    if (t.blackiehere === true) {
      t.mcreq = 40;
    }
    text(' ');
    if (s.adpos !== 1) {
      html(
        " After asking for information about a state transfer, you're led into the office of one of the magistrate's trusted clerks, Mrs. Waybill, who looks up at you from a ledger that she's currently filling with numbers and odd-looking equations. <br>" +
          '<br><strong>Clerk:</strong> ',
      );
      el('em', {}, () => {
        text('How can I help you');
        if (s.mcpower >= 40) {
          text(', ');
          show(s.mctitle, '$mctitle');
        }
        text('?');
      });
      text(' ');
      if (t.blackiehere === true) {
        html(
          '<br><br>' +
            " You can feel The Black Guard's teeming anger, even if he's standing behind you. The clerk is also noticeably worried about the man's peculiar behavior.  <br>" +
            "<br> Bringing him here probably wasn't a very good idea.  ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "I'm just here on an administrative errand, Mrs. Waybill. We have an inheritance issue within our family and I need to locate a certain Mrs. Erica Sunderland and her daughter. Your excellent skills in finding people can probably solve this matter for me.</em>" +
          '<br><br>',
      );
      if (s.mcpower >= t.mcreq) {
        el('center', {}, () => {
          el('div', { class: 'green tex18px' }, () => {
            text('Sufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/');
            show(t.mcreq, '_mcreq');
            text(')!');
          });
        });
        html('<br><strong>Clerk:</strong> ');
        el('em', {}, () => {
          text('Of course, ');
          show(s.mctitle, '$mctitle');
          text(". Happy to be of service. I'll be right back. Just let me check the citizen archives.");
        });
        html(
          '<br><br>' +
            ' The clerk leaves you alone in her office, returning after roughly ten minutes, holding a large scroll in her hands. <br>' +
            '<br><strong>Clerk:</strong> ',
        );
        el('em', {}, () => {
          text('So… Mr. ');
          show(s.pcLastName, '$pcLastName');
          html(
            ". I'm sorry to inform you that Mrs. Sunderland has been sentenced for Asset Violations. That means her civic status has been annulled. She's a slave. Same goes for her daughter Celeste. … I'm not really allowed to tell you their whereabouts but if an inheritance is on the way, maybe that could help them somehow.  <br>" +
              '<br>' +
              ' Erica and Celeste Sunderland are currently the property of Johnny Templin, living in his household at Main Street in Crystal Heights. You didn’t hear it from me, though. ',
          );
        });
        html(
          '<br><br><strong>You:</strong> <em>' +
            'Ah. Thank you very much for your help, Mrs. Waybill. I owe you one.</em><br><br><strong>' +
            'Clerk:</strong> ',
        );
        el('em', {}, () => {
          text('(Blush) Oh, not at all, ');
          show(s.mctitle, '$mctitle');
          text('. Happy to be of service (smile).');
        });
        text(' ');
        if (t.blackiehere === true) {
          html(
            '<br><br><strong>Connor:</strong> <em>' +
              "Templin. (Whisper) That fucking bastard. He's a retired Skyguard major. Always had an eye for my wife when he was still in duty. I never liked him.</em>" +
              ' ',
          );
        }
        html('<br><br><div class="blink_me"> <center> <strong>Journal updated!</strong> </center> </div>');
        s.quest_black = 2;
        s.missiontake = true;
      } else {
        el('center', {}, () => {
          el('div', { class: 'red tex18px' }, () => {
            text('Insufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/');
            show(t.mcreq, '_mcreq');
            text(')!');
          });
        });
        html(
          '<br><strong>Clerk:</strong> <em>' +
            'Hmm… Let me check the transfer archives. One moment, Sir. You can wait here. Don’t touch anything.</em>' +
            '<br><br>' +
            ' The clerk leaves her office, returning after what feels like forever. She looks up at you with a tired, almost irritated gaze:  <br>' +
            '<br><strong>Clerk:</strong> ',
        );
        el('em', {}, () => {
          text('So, ');
          show(s.mctitle, '$mctitle');
          text(
            '. Seems like your "family" is meddling with criminals. I cannot give you any information about their whereabouts, other than that they\'ve been moved to a location where they\'ll be paying for their sins, whatever it might be.',
          );
        });
        text(' ');
        if (t.blackiehere === true) {
          html(
            '<br><br><strong>Connor:</strong> <em>' +
              "What the fuck did you just say? They've done fucking nothing!</em><br><br>" +
              " The clerk's gaze turns from irritated to outright scared and you have to pull your mercenary out from the room before he does any more damage – or before the clerk calls on security. <br>" +
              "<br><strong>You:</strong> <em>I'm terribly sorry, Mrs. Waybill. We'll leave.</em><br><br><strong>" +
              "Clerk:</strong> <em>You will! Or I'll have you thrown out! This behavior is not tolerated!</em> ",
          );
          if (s.faction.ikaanos.standing >= 5) {
            html('<br><br> Your <strong>Standing: Ikaanos (-1)</strong> has decreased! ');
            s.faction.ikaanos.standing -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.m2scaving === 14) {
    text(' ');
    if (s.quest_aria >= 25 && s.quest_aria <= 98) {
      t.ariadone = true;
    }
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing outside Templin House – a teeming workshop supplying Westside Assembly Plant with fine-mechanics and other advanced instruments used in the factory's production lines.  <br>" +
          '<br>' +
          " Templin House is run by the influential Major Johnny Templin, who served in the IC military up until The Border Wars. Major Templin is also known as one of Ikaanos' greatest wine connoisseurs, sporting his own 2,000-acre vineyard outside Lake City. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.ownerica = 1;
      text(' ');
      s.ownceleste = 1;
      html(
        " You're escorted by two guards to one of Mr. Templin's workshops where the aging but still energetic man greets you with a professional smile. His almost luminescent skin bears the obvious signs of a newly injected Revital dose. <br>" +
          '<br>' +
          " The man's slick suit, well-trimmed hair and unscarred features don’t reflect his many military feats, however; he looks more like a civilian entrepreneur than one of Ikaanos' most renowned commanders.   <br>" +
          '<br><strong>Major Templin:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.quest_aria >= 25 && s.quest_aria <= 98) {
          text(' ');
          show(s.mctitle, '$mctitle');
          text(". What an honor. Chancellor Aria's lapdo… top commander. How can I serve you? ");
        } else if (s.credit >= 15000) {
          text(' Ah, ');
          show(s.mctitle, '$mctitle');
          text('. What brings me the honor (smile)? ');
        } else if (s.mcpower >= 50) {
          text(' Well, well, look who just walked into my humble abode. The so-called king of Redhaven, ');
          show(s.mctitle, '$mctitle');
          text('. An honor (fake smile). What brings you this side of the river? ');
        } else {
          text(' How can I help you? Sorry, I didn’t get your name. Did Mr. Cyker JR send you? ');
          s.adpos2 = 1;
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('Ah. Mr. Templin. ');
        if (s.adpos2 === 1) {
          text("My name's ");
          show(s.pcFirstName, '$pcFirstName');
          text(' ');
          show(s.pcLastName, '$pcLastName');
          text('.');
        } else {
          text('An honor to see you too.');
        }
        text(
          " I shall make my business short. I'm here for pair of slaves I wish to purchase. A Mrs. Erica Sunderland and her daughter. They're just what I'm looking for. I want to release them from your household and bring them back with me. I hope that can be arranged? ",
        );
        if (s.quest_aria >= 25 && s.quest_aria <= 98) {
          text(' ');
          t.ari = 1;
        }
      });
      text(' ');
      if (t.ari === 1 && t.ariahere === true) {
        html(
          '<br><br><strong>Chancellor Aria:</strong> <em>' +
            'I don’t think I need to stress the importance of this matter. Right, major?</em> ',
        );
      }
      html('<br><br>');
      if (t.ariadone === true || s.credit >= 15000 || s.mcpower >= 50) {
        html('<div class="green">Successful event checker!</div>');
        s.missiontake = true;
        s.quest_black = 3;
      } else {
        html(
          '<div class="red">Failed event checker!</div><br><br>' +
            ' You need to have either an Influence of 15,000+, a Power Value of 50+ or completed "New World Order" to sway things in your favor with Mr. Templin.  ',
        );
      }
      html('<br><br><strong>Major Templin:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ariadone === true) {
          text(' (Long pause) ');
          if (t.ari === 2) {
            text('Of course not, Chancellor.');
          }
          html(
            " I got those two from an asset transfer not very long ago, in a very legal way, of course, but… but if something's changed in the way of ownerships, I really want to… stand by the law. My heart is with the Second Republic. I mean, the Third Republic. Sorry. There has been quite a few republics lately! I'll make sure to arrange the transfer right away.<br>" +
              '<br>' +
              " Erica and Celeste have performed well at my household. I'm very sorry to have to let them go (strange smile). <br>" +
              "<br> But they're all yours! ",
          );
          if (t.ariahere === true) {
            text('And Chancellor Bianchi, I hope you resieved that batch of Hakusani wine I sent you?');
          } else {
            text(
              'And send my regards to Chancellor Bianchi. I hope she received that batch of Hakusani wine I sent her the other week.',
            );
          }
          text(' ');
          if (t.ariahere === true) {
            html(
              '<br><br><strong>Aria:</strong> <em>' +
                "I actually believe I did. We'll enjoy that as soon as possible, Major Templin (professional smile).</em>" +
                ' ',
            );
          }
          text(' ');
          t.go = true;
          text(' ');
          s.quest_black = 4;
          text(' ');
        } else if (s.credit >= 15000) {
          text(
            ' Ah. Well. Erica and Celeste have performed well at my household. They\'re also a very beautiful "addition", if you know what I mean. I happen to know about your family\'s long history of slave ownership, Mr. ',
          );
          show(s.pcLastName, '$pcLastName');
          text('. ');
          if (s.back_slave >= 3) {
            text("And you're no exception, Sir. I've seen you at the marksets on many occasions.");
          }
          html(
            " I hope you'll be able to mold them into something better (wry smile). <br><br>" +
              " I'll tell you what, from one businessman to another. You actually caught me in just the right time. I'm in imminent need of weaponry. I'm equipping an expedition that's setting off toward Haalu and I need some high-tech carbines. I know your reputation and I know you're the man to talk to if you want quick deliveries of that sort. I'll trade you these two girls for… eh, say, 30 automatic rifles. That's my price. I believe that won't be any problems for a man of your caliber. ",
          );
          s.quest_black = 3;
          text(' ');
        } else if (s.mcpower >= 50) {
          text(
            " Ah. Well. Erica and Celeste have performed well at my household. They're also a very beautiful addition, if you know what I mean (smile). I happen to know about your long history of molding slaves, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text('. I knew Joseph ');
          show(s.pcLastName, '$pcLastName');
          html(
            " myself. I hope you'll be able to mold them into something better (strange smile). <br><br>" +
              " I'll tell you what, from one businessman to another. You actually caught me in just the right time. I'm in imminent need of weaponry. I'm equipping an expedition that's setting off toward Haalu and I need some high-tech carbines. I know your reputation and I know you're the man to talk to if you want quick deliveries of that sort. I'll trade you these two girls for, eh, say 30 automatic rifles. That's my price. ",
          );
          s.quest_black = 3;
          text(' ');
        } else {
          text(
            " No. Those are staying with me. I'm not interested in transferring any of my human goods right now. I'm waiting for a better opportunity (strange smile). I'm a very busy man so I need to go. The guards will escort you to the door. Good day, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text('.  ');
        }
        text(' ');
      });
      text(' ');
      if (s.quest_black === 3) {
        html("<br><br><strong>You:</strong> <em>Alright. Seems fair. I'll see what I can do.</em> ");
      }
      text(' ');
      if (s.quest_black >= 3) {
        html('<br><br><div class="blink_me"><strong>Journal updated!</strong></div>');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "Rifles delivered, Mr. Templin. I hope you'll stay true to your end of the agreement.</em><br><br>" +
          '<strong>Mr Templin:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Of course, I'm not a Davidian (laughter). Here are their contracts. You can find them in the backyard, inside the old brewery. I have to tell you one thing, however. These two women are not of the most disciplined type. They need to be molded, and molded hard, into servitude. ",
        );
        if (s.broway >= 20) {
          text('I know the ways of your brother. That\'s just the right "way" for Mrs. and Miss Sunderland.');
        }
      });
      html('<br><br><div class="blink_me"> <strong>Journal updated!</strong> </div>');
      s.missiontake = true;
      s.quest_black = 4;
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        " With the help of the directions from one of Mr. Templin's guards, you're able find Mrs. Sunderland and her 18-year-old daughter Celeste in an old Pre-Severance building they share with two other families. <br>" +
          '<br><strong>Mrs. Sunderland:</strong> <em>I… I heard we were being transferred? Who are you?</em>' +
          "<br><br><strong>You:</strong> <em>(Smile) It's a surprise.</em> ",
      );
      if (t.okadd !== true) {
        html('<br><center><strong>MAXIMUM NUMBER OF NPCS REACHED!</strong></center>');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      delete s.ownerica;
      text(' ');
      s.missiontake = true;
      text(' ');
      t.outadd = 217;
      text(' ');
      t.call = 217;
      text(' ');
      include('IncludeSlave');
      text(' ');
      if (s.ownceleste === undefined) {
        s.quest_black = 5;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      s.missiontake = true;
      text(' ');
      t.outadd = 218;
      text(' ');
      t.call = 218;
      text(' ');
      include('IncludeSlave');
      text(' ');
      delete s.ownceleste;
      text(' ');
      if (s.ownerica === undefined) {
        s.quest_black = 5;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 15) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' Connor runs out to meet his newly arrived wife and daughter – who cling themselves to their long-lost patriarch. <br>' +
          '<br> They kiss and hug each other for over a minute before Mr. Sunderland turns toward you. <br><br>' +
          '<strong>Connor:</strong> ',
      );
      el('em', {}, () => {
        text('I don’t know what to say, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          '. Thank you! I owe you my life and my eternal gratitude. What you have done cannot be repaid with worldly means.',
        );
      });
      html(
        '<br><br> Connor bows at you and gives his daughter a kiss on the forehead. <br><br><strong>' +
          "Connor:</strong> <em>By the way. What's this dress you're wearing, Celeste? I… don’t like it.</em>" +
          "<br><br><strong>Celeste:</strong> <em>It's something Mr. Templin gave me. I actually like it!</em>" +
          '<br><br>' +
          " Mr. Sunderland's smile vanishes, replaced by the stone-cold face you're more familiar with: <br>" +
          '<br>',
      );
      el('em', {}, () => {
        text("You're not wearing that thing in Mr. ");
        show(s.pcLastName, '$pcLastName');
        text("'s household, understood?");
      });
      html(
        '<br><br><strong>Celeste:</strong> <em>Alright, alright. Whatever. Nice to see you too, dad.</em><br>' +
          '<br><strong>Special Inventory item added (Celeste)!</strong><br><br> .<strong>Connor:</strong> ',
      );
      el('em', {}, () => {
        text("Anyway. Even if this has been a costly endeavor for you, I hope you'll grant me one last favor, Mr. ");
        show(s.pcLastName, '$pcLastName');
        text(
          ". That is to absolve my family's status as slaves. Allow them to live here as your servants; as free citizens of Ikaanos. You have that power. I know they got into this mess because of what I did. I'll repay you with my undying loyalty.",
        );
      });
      text(' ');
      s.take = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          "I'm sorry, Connor, but that will not happen. I don’t intend to keep them as hostages but they're still my property – freeing them would make me look weak. They remain here, bound to house ",
        );
        show(s.pcLastName, '$pcLastName');
        text(' as indentured servants.');
      });
      html(
        '<br><br><strong>Connor:</strong> <em>' +
          "(Long silence) I see. I guess I misunderstood how this would play out. Guess it's fair, in a way. I will not allow you to hurt or abuse them in any way, however. Consider that as a… friendly warning. <br>" +
          "<br> Celeste. Darling. Come, I'll show you to your new quarters. </em><br><br>" +
          " Celeste's and Erica's <strong>WILLPOWER (-10)</strong> have decreased! ",
      );
      for (t.sund of values(s.npc)) {
        text(' ');
        if (t.sund.girlid === 218 || t.sund.girlid === 217) {
          text(' ');
          t.sund.willpower -= 10;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        html('Please, Connor. You don’t have to ask me.  <br><br> I, ');
        show(s.pcFirstName, '$pcFirstName');
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text(
          ', hereby declare Celeste Sunderland and Erica Sunderland as freeborns - by the power invested in me by the state of Ikaanos and house Kymanto. They are from this moment fully absolved from indentured servanthood. ',
        );
      });
      html(
        '<br><br> Connor gives you a gratifying smile. <br><br><strong>Connor:</strong> <em>' +
          'The words of a true Master of Ikaanos. Thank you.</em><br><br><strong>Erica Sunderland:</strong> ',
      );
      el('em', {}, () => {
        text('Oh honey (sobbing). Now everything is like it was before. Thank you, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. Thank you for rescuing us.');
      });
      html(
        "<br><br> Connor's <strong>Happiness (+10), Affection (+20)</strong> and <strong>" +
          'Respect (+10)</strong> toward you have increased! <br><br><div class="blink_me"><strong>' +
          'New trait gained (Connor):</strong> Undying loyalty.</div><br><strong>' +
          "New status (Celeste, Erica):</strong> Servant. <br><br> Celeste's and Erica's <strong>" +
          'WILLPOWER (+5)</strong> has increased! ',
      );
      for (t.sund of values(s.npc)) {
        text(' ');
        if (t.sund.girlid === 218 || t.sund.girlid === 217) {
          text(' ');
          t.sund.willpower += 5;
          text(' ');
          t.sund.status = 3;
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
      include('MissionComp');
      html('<br><br>');
      s.npc.av23.happiness += 10;
      s.npc.av23.masterlove += 20;
      s.npc.av23.respect += 10;
      s.npc.av23.traitloyal = 100;
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 16) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.quest_guard >= 5) {
        text(' The pre-Severance watchtower of Marston Swamps is currently under your command. ');
        if (s.guardsera_men <= 9) {
          html(
            '<br><br><div class="red">NOTE!</div>' +
              ' This watchtower currently lacks enough soldiers to have an active effect! ',
          );
        }
        text(' ');
        if (s.faction.warlord1.men <= 70) {
          html(
            '<br><br><strong>FORT SERA IS CURRENTLY UNDERSTAFFED!  <br>' +
              ' This outpost cannot be reinforced. Fort Sera needs at least 71 soldiers at its HQ in order to fill outskirt positions. </strong>',
          );
        }
        text(' ');
      } else {
        html(
          ' You\'re looking up at an old pre-severance watchtower, occasionally maintained by Skyguard troops when they\'re performing "clean-ups" in these areas. <br>' +
            '<br>',
        );
      }
      text(' ');
      if (
        s.quest_guard === 4 &&
        s.guardbelow === undefined &&
        s.faction.warlord1.state >= 1 &&
        s.faction.warlord1.standing >= 100
      ) {
        html(
          ' This location has been <strong>cleared</strong>' +
            ' and can now be claimed by the neighboring Fort Sera, which is currently under your command.  <br>' +
            '<br> Fort Sera needs a total of at least ',
        );
        if (s.faction.warlord1.men >= 85) {
          html('<div class="green">85 men</div>');
        } else {
          html('<div class="red">85 men</div>');
        }
        text(' and ');
        if (s.faction.warlord1.money >= 250000) {
          html('<div class="green"> $250,000 (Treasury) </div>');
        } else {
          html('<div class="red">$250,000 (Treasury)</div>');
        }
        text(' in order to secure Marston Watch Tower. ');
      }
      text(' ');
      if (s.quest_guard === undefined || s.quest_guard === 0) {
        text(
          ' Right now, the tower is guarded by four tough-looking raiders, suggesting that it has recently been overtaken by an IC-hostile faction.  ',
        );
      }
      text(' ');
      if (s.quest_guard === 1) {
        text(" You've cleared the entrance from raiders and now have an undisturbed access to the front gates. ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.action4 = true;
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " You're standing in the tower's main entrance chamber – large enough to house wagons and other field army equipment. Unfortunately, this room seems to have been scavenged long ago and the raiders you've just defeated obviously didn’t use it for any tactical or domestic purposes.  <br>" +
          '<br>' +
          " There are two passageways to the west and east, and a steel ladder that goes up to the tower's overwatch. <br>" +
          '<br>' +
          " There's also a large staircase that leads down to a subterranean floor. This building is obviously larger than what it appears to be from the outside. ",
      );
      if (t.genmerc !== undefined && s.guardsay1 === 1) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          if (t.genmerc === 'Laika') {
            text('Only Tuwas would ever choose to live in a place like this.');
          } else {
            text(
              "Look over here, Captain. These rusty old tubes belong to a Westside howitzer. The IC army must've stored some really important stuff in here before they abandoned this place. ",
            );
            if (t.genmerc === 'Loden') {
              text("Yeah, I might be young but I've studied everything there is to know about The Great War, Sir.");
            }
          }
        });
        text(' ');
        delete s.guardsay1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 80) {
      html(
        " You're standing on the tower's overwatch floor, with an excellent view over most of Ikaanos – past the lush forests of Marston Swamps. <br>" +
          '<br>' +
          " The ceiling is a patch-work of steel plates that look like they're about to give in any second. <br>" +
          '<br>',
      );
      if (s.guardloot1 === 1) {
        text(
          ' You see two rifles and a box of .30-06 ammunition right next to one of the windows. The raiders obviously forgot to keep an active lookout up here.   ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 81) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(' <strong>x2 Rifles added to Inventory!<br> 76 rounds of .30-06 ammo added to Inventory! </strong> ');
      s.ownrifle += 2;
      text(' ');
      s.a306 += 76;
      text(' ');
      s.take = 1;
      text(' ');
      delete s.guardloot1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(
        ' The passageway ends in what appears to be a small corridor with three restrooms. The toilets are either shattered to pieces or filled to the brim with human excrements. ',
      );
      if (t.genmerc !== undefined && s.guardsay2 === 1) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Oh. … Nice. The luxury knows no limits.</em> ');
        delete s.guardsay2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      if (s.adpos2 !== 1) {
        text(" You enter a small hallway with an open door that leads into what must've been a cleaning closet. ");
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' <strong>x12 units of Merchandise added to Inventory!<br>' +
            ' x2 units of Copper added to Inventory! </strong> ',
        );
        s.swag += 12;
        text(' ');
        s.copper += 2;
        text(' ');
        s.adpos2 = 0;
        text(' ');
        s.take = 1;
        text(' ');
        delete s.guardloot2;
        text(' ');
      }
      text(' ');
      if (s.guardloot2 === 1) {
        text(
          ' While both the hallway and the cleaning closet are obviously scavenged, there are a few parts of equipment, including a large copper pipe, that you might be able to use or sell at the market.  ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      if (s.action4 === true) {
        text(' ');
        s.metalstair = true;
        text(
          " You walk down the large staircase and reach an impressive underground chamber, still illuminated by a handful of nanite-lamps, which must've burned down here for centuries.  ",
        );
        s.action4 = false;
        text(' ');
      } else {
        text(" You're standing in a large underground chamber. ");
      }
      html(
        "<br><br> There's a surprisingly intact steel door to the west.  <br><br>" +
          ' A large tunnel continues to the east. ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        " You head east, through a very long corridor that's illuminated by a rosary of bright nanite lamps. <br>" +
          "<br> You observe at least half a dozen empty alcoves but there's one larger room to the west",
      );
      if (s.guardloot3 === 1) {
        text(' that might contain something of interest');
      } else {
        text(" - a room that you've recently scavenged");
      }
      html(
        '. <br><br>' +
          " At the end of the corridor, there's another set of stairs that lead down even deeper into the underground. ",
      );
    }
    text(' ');
    if (s.adpos === 6) {
      text(" You're viewing a battered but still intact door, coated in what appears to be a durasteel alloy. ");
      if (s.watchdooro === undefined) {
        html('<br><br>The door is locked.');
      }
      text(' ');
      if (t.genmerc !== undefined && s.guardsay3 === 1) {
        if (s.cs1_girlid >= 18) {
          if (s.cs1_girlid !== 353) {
            t.genmerc = s.cs1_name;
          }
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          if (t.genmerc === 'Connor') {
            text('Those doors were built to withstand small arms fire. But look; the');
          } else {
            text('Look! The');
          }
          text(
            ' hinges are almost broken. We could probably push through this door, Captain. If we don’t care about making noise.',
          );
        });
        text(' ');
        if (t.genmerc !== 'Ansel' && t.anselhere === true) {
          html('<br><br><strong>Ansel:</strong> ');
          el('em', {}, () => {
            text('(Laughter). Noise? We don’t have to skulk around');
            if (t.genmerc === 'Loren' || t.genmerc === 'Enya' || t.genmerc === 'Laika') {
              text('. You girls are always so afraid (wry smile)');
            }
            text(". We're the fucking kings of Redhaven.");
          });
          text(' ');
        }
        text(' ');
        delete s.guardsay3;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterint;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      t.lock = true;
      text(' ');
      if (s.action9 !== true) {
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        html(' You decide to be more discrete by trying to pick the lock. <br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              " The locking mechanism moves into the door. You've gained access to the southern parts of the tower. ",
          );
          s.lock = true;
          text(' ');
          s.watchdooro = true;
          text(' ');
          s.adpos = 8;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html('<br><br> The locking mechanism is unfortunately of a rather advanced nature. ');
        }
        text(' ');
      } else {
        html(
          " You push through the door using brute force! <br><br> You've lost <strong>5 Stamina points</strong>" + '! ',
        );
        s.stampoints -= 5;
        text(' ');
        s.crash = true;
        text(' ');
        s.adpos = 8;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " You're standing in a large room that must've been used as a mess hall back when this tower was occupied by a real IC platoon.  <br>" +
          "<br> There's a door to the left, newly painted in red, that looks like an old Captain's room. <br>" +
          '<br>' +
          ' There are also three other openings leading to a kitchen, a storage chamber and what appears to be a dorm room. ',
      );
      if (t.genmerc !== undefined && s.guardsay4 === 1) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>I think I heard something…</em> ');
        delete s.guardsay4;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 10) {
      text(' ');
      if (s.quest_guard >= 2 && s.watchfinal !== true) {
        text(' ');
        if (s.adpos2 !== 1) {
          html(" You're standing in the Captain's quarters of Marston Watch Tower.  <br><br>");
        }
        text(' ');
        if (s.guardloot5 === 1 && s.adpos2 !== 1) {
          text(' You observe a pair of ammo crates and other items of interest in here. ');
        }
        text(' ');
        if (s.adpos2 === 1) {
          html(
            ' <strong> x5 Stimpacks added to Inventory!<br> x50 units of 7.62 ammunition added to Inventory!<br>' +
              ' x1 Butt plug (large) added to Inventory! </strong> ',
          );
          s.ownstimb += 5;
          text(' ');
          s.a556 += 50;
          text(' ');
          s.ownaplug2 += 1;
          text(' ');
          s.take = 1;
          text(' ');
          delete s.adpos2;
          text(' ');
          delete s.guardloot5;
          text(' ');
        }
        text(' ');
        t.postfight = true;
        text(' ');
      }
      text(' ');
      if (t.postfight !== true) {
        text(' ');
        if (s.quest_guard === 1) {
          text(' ');
          s.scare = true;
          text(' ');
          s.break = true;
          html(
            " As you walk through the red-painted door, you're greeted by the barrel of an automatic rifle! <br>" +
              '<br>' +
              ' Your approaching footsteps have obviously warned the man standing in front of you and he doesn’t look to be the talkative type. <br>' +
              "<br><strong>RAIDER KING:</strong> <em>It's your unlucky day, scavvie!</em> ",
          );
        } else {
          html(
            " After defeating the raider leader, you're able to observe, through a vail of gun smoke, how a girl, huddling just a few yards away, suddenly stands up, looking at you with an exhausted gaze. <br>" +
              '<br><strong>Girl:</strong> <em>Please…!</em> ',
          );
          delete s.watchfinal;
          text(' ');
          t.watchgirl = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 11) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      if (s.adpos2 !== 1) {
        text(' You enter a small dormitory with two bunk beds and a larger double bed.  ');
      }
      text(' ');
      if (s.guardloot6 === 1 && s.adpos2 !== 1) {
        html(
          '<br><br>' +
            ' Among the debris lying on the floor and inside an intact storage locker, you observe several items of interest.  ',
        );
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' <strong> x2 Stimpacks added to Inventory!<br> x25 units of Textile added to Inventory!<br>' +
            ' $252 added to Inventory! </strong> ',
        );
        s.ownstimb += 2;
        text(' ');
        s.textile += 25;
        text(' ');
        s.cash += 252;
        text(' ');
        s.take = 1;
        text(' ');
        delete s.adpos2;
        text(' ');
        delete s.guardloot6;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 12) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " You're standing inside a standard-issue IC kitchen. While it's dilapidated beyond repair, the room's plumbing still seems to be working. <br>" +
          '<br>',
      );
      if (s.guardloot9 === 1 && s.adpos2 !== 1) {
        text(' You also spot two crates filled to the brim with canned food, sausages and sacks of dried fruit. ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(' <strong>x105 Food Rations added to Inventory!</strong> ');
        s.foodstuff += 105;
        text(' ');
        s.take = 1;
        text(' ');
        delete s.adpos2;
        text(' ');
        delete s.guardloot9;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 13) {
      html(
        " The mess hall's storage chamber still houses a relatively intact row of shelves, filled with various equipment. <br>" +
          '<br>',
      );
      if (s.guardloot7 === 1 && s.adpos2 !== 1) {
        text(
          ' Some of that equipment seems rather interesting – ammunition, crafting materials and a complete heavy leather armor set. ',
        );
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' <strong>x55 units of 9mm ammunition added to Inventory!</strong><br><strong>' +
            'x16 units of .50 cal ammunition added to Inventory!</strong><br><strong>' +
            'x12 units of Copper added to Inventory!</strong><br><strong>' +
            'x24 units of Steel added to Inventory!</strong><br><strong>' +
            'x1 Heavy Leather armor (NPCs only) added to Inventory!</strong><br>',
        );
        s.a9mm += 55;
        s.a50 += 16;
        s.copper += 12;
        s.steel += 24;
        s.ownslhleather += 1;
        s.take = 1;
        delete s.adpos2;
        delete s.guardloot7;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 14) {
      text(' ');
      t.watchgirl = 2;
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          'Who are you? You don’t look like a raider girl… And those clothes seem awfully thin for a damp place like this. ',
        );
        if (s.mcrel.faith === 4 && s.mcrel.devotion >= 60) {
          text(
            "Hmm… And those tattoos. They're Aesir. I should know, I belong to the true faith myself. What clan are you? ",
          );
          t.as = true;
        }
      });
      html('<br><br><strong>Girl:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.as === true) {
          text(
            " Oh… Ehm, I belong to the Vetlandirs, in Watery Eyes. My father was Olof Denner, one of the warriors of Halmrullarna. … These men, they captured me a month ago. I've been their gritter slave, the personal property of the man you've just slain. I am yours now, my Lord. Please. You look like a kinder man than anyone in Duncan's crew and… I have nowhere else to go. You are bound by the Oath to take me in. I am of your faith! I beg you. ",
          );
        } else {
          text(
            " I… I never got to chose what to wear. These men. They captured me almost a month ago. I was just a simple rice farmer, employed at Burakumin village. An Aesir orphan. I've been their gritter slave, the personal property of the man you've just slain. I am yours now, warlord. Please. You look like a kinder man than anyone of Duncan's crew and… I have nowhere else to go.  ",
          );
        }
        text(' ');
      });
      html("<br><br><strong>You:</strong> <em>I'll see what I can do.</em><br><br><strong>Girl:</strong> ");
      el('em', {}, () => {
        text("(Shivering voice) Thank you. I'll be waiting in here, my Lord. Let me know when you're ready to leave. ");
        if (s.guardloot4 === undefined) {
          text(
            "Oh. It looks like you found my dress. And my father's gold necklace. That piece of jewelry is actually from Earth. It's ancient. I hope I can get it back if I serve you diligently.",
          );
        }
      });
      html(
        '<br><br><div class="blink_me"><center><strong>NEW NPC LOCATION ADDED!<br>' +
          '(Marston Tower &gt; Private Room)</strong></center></div>',
      );
    }
    text(' ');
    if (s.adpos === 20) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      if (s.adpos2 !== 1) {
        text(
          " You enter an almost-empty room that must've been used as a control station to power the tower's advanced machinery frameworks. ",
        );
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(' <strong>x3 Power Cores added to Inventory!<br> x5 C-boards added to Inventory! </strong> ');
        s.pcores += 3;
        text(' ');
        s.cboards += 5;
        text(' ');
        s.adpos2 = 0;
        text(' ');
        s.take = 1;
        text(' ');
        delete s.guardloot3;
        text(' ');
      }
      text(' ');
      if (s.guardloot3 === 1) {
        html(
          '<br><br>' +
            " There's one remaining control panel in here, with what appears to be a functional set of Power Cores. ",
        );
        if (s.tech >= 50) {
          html(
            'Your <div class="green">Science skill</div>' +
              ' meets the required level to safely harvest these Power Cores, including some integrated c-boards that might be sold at the market or used for other projects.',
          );
        } else {
          html(
            'Unfortunately, you <div class="red">lack the required Science skill (50+)</div>' +
              ' to harvest those Power Cores, including some integrated circuits that could be sold or melted down to gold.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 21) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(
        " The corridor makes a 180 degree turn toward the west as you carefully advance forward. You must be below the actual hill by now, having descended at least 40 yards since entering the watch tower's ground level. ",
      );
      if (t.genmerc !== undefined && s.guardsay6 === 1) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>This place is huge! We could house an army down here.</em> ');
        delete s.guardsay6;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 22) {
      html(
        ' After what feels like forever, the corridor finally ends in a broad hallway with three adjacent rooms. <br>' +
          '<br>' +
          " The cold dampness is very noticeable down here – it feels like you're almost under the sea level. ",
      );
    }
    text(' ');
    if (s.adpos === 23) {
      text(' ');
      if (s.adpos2 !== 1) {
        text(' You enter what first appears to be a garbage room, filled with scavenged materials and other items. ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        html(
          ' <strong>x1 Gold Necklace added to Inventory!<br> x102 units of Merchandise added to Inventory! <br>' +
            ' x24 units of Scrap Metal added to Inventory! <br> x10 units of Copper added to Inventory! <br>' +
            ' x1 Eden Dress (dirty) added to Inventory! <br> </strong> ',
        );
        s.ownnecklace3 += 1;
        text(' ');
        s.owneden += 1;
        text(' ');
        s.swag += 102;
        text(' ');
        s.scrap += 24;
        text(' ');
        s.copper += 10;
        text(' ');
        s.adpos2 = 0;
        text(' ');
        s.take = 1;
        text(' ');
        delete s.guardloot4;
        text(' ');
      }
      text(' ');
      if (s.guardloot4 === 1) {
        html(
          '<br><br>' +
            ' Everything is in complete disarray but you should be able to harvest some useful stuff from this pile of trash if you give it enough time. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 24) {
      html(
        " You're standing in what appears to be a scavenged armory, with empty weapon holders and pre-Severance metal posters that provide details about loading coil guns and other combat tactics.  <br>" +
          '<br>',
      );
      if (s.guardloot8 === 1) {
        text(' ');
        if (s.ranged <= 59) {
          html(
            'Your mediocre skills in <div class="green">Ranged combat</div>' +
              " would be noticeably enhanced if you'd spend an hour studying these posters.",
          );
        } else {
          text(
            "The posters don't share any new Ranged combat knowledge, however, as you're already a skilled marksman.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.guardloot8 === 2) {
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        text(' ');
        s.ranged += 1;
        html(' Your <strong>Ranged combat (+1)</strong> skill has increased! ');
        delete s.guardloot8;
        text(' ');
      }
      text(' ');
      if (t.genmerc !== undefined && s.guardsay7 === 1) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(
          " <em>Oh, look I found some bullets. I'll add them to our ammo satchel.</em><br><br><strong>" +
            '12 units of 7.62 ammunition added to Inventory!</strong> ',
        );
        s.a556 += 12;
        text('  ');
        delete s.guardsay7;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 25) {
      html(
        " You're standing inside a small room that seems to be reinforced – feeling more like a real bunker than the rest of the facility. <br>" +
          '<br>' +
          " There's a vault door to your right, unfortunately pried open and emptied, and a massive elevator door to your left. ",
      );
    }
    text(' ');
    if (s.adpos === 26) {
      html(
        ' The metal door leads into a small chamber, just 3x3 yards wide, completely taken up by a large shaft that leads down to an unknown depth. <br>' +
          '<br> You could descend the shaft with the help of ',
      );
      if (s.ownrope >= 2) {
        html('<div class="green">two units of Rope</div>');
      } else {
        html('<div class="red"> two units of Rope</div>');
      }
      text('. ');
      if (t.genmerc !== undefined && s.guardsay4 === 1 && s.ownrope >= 2) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>Are you serious? We're going down there?</em> ");
        if (t.genmerc !== 'Bud' && t.budhere === true) {
          html("<br><br><strong>Bud:</strong> <em>You're crazy bro, for even considering it!</em> ");
        }
        text(' ');
        delete s.guardsay4;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 27) {
      text(' ');
      s.jump = true;
      html(
        ' After carefully climbing down, the shaft, which is well over 20 yards deep, abruptly ends in large cave. <br>' +
          '<br>',
      );
      if (s.daycount >= 50 && s.daycount <= 200) {
        text(
          "A glimmer of daylight flows down from above, through holes in the cave's ceiling. You're able to observe how the massive chamber continues north, like a natural corridor through the vast underworld of Raana.",
        );
      } else {
        text(
          'Your nanite lamp barely illuminates the massive chamber in front of you, which continues forward toward the north.',
        );
      }
      text('  ');
      if (t.genmerc !== undefined && s.guardsay5 === 1) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>Wow. I didn’t expect this. Alright. I'll cover our backs. Let's move!</em> ");
        if (t.genmerc !== 'Bud' && t.budhere === true) {
          html('<br><br><strong>Bud:</strong> <em>Wow, this is so rad, bro!</em> ');
        }
        text(' ');
        delete s.guardsay5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 28) {
      html(
        ' You pass several smaller exits from the main cave corridor, exits that seem to burrow themselves even deeper into the core of the planet. They are however either too narrow or have an abysmal depth that makes all attempts of prospecting seem bleak. <br>' +
          '<br>',
      );
      if (s.guardbelow === 1) {
        html(
          " Suddenly, your exploration of Raana's natural wonders is interrupted by loud voices coming from up ahead! You barely have time to throw yourselves behind a natural alcove, from where you're able to observe two heavily armed men guarding a set of stone stairs leading up toward what seems to be the cave's exit. <br>" +
            '<br><strong>RAIDER:</strong> <em>' +
            "Alright, let's go get the stuff before Duncan starts jabbering again. And where the hell's your chestplate, dude?</em>" +
            '<br><br><strong>BANDIT:</strong> <em>' +
            "What? You're not my mother. I'm burning up! It's this Lake City deenar we scored yesterday. Strong shit.</em>" +
            '<br><br><strong>RAIDER:</strong> <em>' +
            "You're crazy! We have a fucking mission. … Alright. Let's move. To the shaft. Rebbie will have the rope ready. Gotta haul this goods and sell it ASAP.</em>" +
            ' ',
        );
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(' <em>We have to attack now before they step right on our toes!</em> ');
        }
        text(' ');
        delete s.guardbelow;
        text(' ');
      } else {
        text(" There's a set of stairs up ahead, leading to the surface. ");
        t.postcave2 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 29) {
      html(
        ' The cave turns silent again. <br><br>' +
          " Up ahead lies an exit that seems to be covered by branches. You're not able to hear any other guards on the outside. ",
      );
    }
    text(' ');
    if (s.adpos === 66) {
      text(' ');
      t.blockadd = 1;
      text(' ');
      s.missiontake = true;
      text(' ');
      t.outadd = 107;
      text(' ');
      t.call = 107;
      text(' ');
      include('IncludeSlave');
      text(' ');
      delete s.guardslave;
      text(' ');
    }
    text(' ');
    if (s.adpos === 77) {
      html(
        ' <strong>Claiming Marston Watch Tower for Fort Sera will have the following effects:</strong><br>' +
          '<ul> <li><strong>Soldiers (Fort Sera):</strong> <div class="red">-15.</div></li> <li><strong>' +
          'Treasury (Fort Sera):</strong> <div class="red">-$75,000.</div></li> <li><strong>' +
          'Soldiers (Marston Watch Tower):</strong> <div class="green">+15.</div></li> <li><strong>' +
          'Power Value (Fort Sera):</strong> <div class="green">+150.</div></li> <li>' +
          'A daily 15% risk of losing one guard due to raider attacks if <strong>City Control</strong>' +
          ' is below 40.</li> </ul><div class="tex10px"><br></div><strong>' +
          'These Effects are permanently active if there are at least 10 men at Marston Watch Tower:</strong>' +
          '<br><ul> <li><strong>Patrols:</strong> The <em>TOLL raider event</em>' +
          " at Cole's Canyon will be permanently removed.</li> <li><strong>Patrols:</strong>" +
          ' A 1% chance per every 10 men (max: 40%) to increase City Control by one point per day, up to a maximum of 60. </li>' +
          ' <li><strong>Treasury (Fort Sera):</strong> <div class="red">-$100/day</div>' +
          ' (Freebooters holding).</li> <li><strong>Treasury (Fort Sera):</strong> <div class="red">' +
          '-$50/day</div> (Maintenance).</li> <li><strong>Fort Sera toll incomes (You):</strong>' +
          ' <div class="green">+$50-250/day</div> (based on City Control/Prosperity).</li> <li><strong>' +
          'Influence (You):</strong> <div class="green">+50/day.</div></li> </ul><br>' +
          " You won't be able to scavenge Marston Watchtower after claiming it. Do you wish to continue? ",
      );
    }
    text(' ');
    if (s.adpos === 78) {
      text(' ');
      addhours(1);
      s.daycount += 10;
      s.epic = true;
      html(
        '<br><div class="blink_me tex18px"> <center> <strong>MARSTON WATCH TOWER HAS BEEN CLAIMED!</strong>' +
          ' </center> </div>',
      );
      s.faction.warlord1.money -= 75000;
      s.faction.warlord1.men -= 15;
      s.faction.warlord1.power += 150;
      s.guardsera_men = 15;
      s.guardsera_capt = 1;
      s.guardsera_cont = 1;
      s.quest_guard = 5;
    }
    text(' ');
    if (s.adpos === 88) {
      html('<center><div class="tex18px"><strong>CONTROL MENU</strong></div></center><br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft' }, () => {
          el('div', { class: 'center tex17px' }, () => {
            html('<strong>GARRISON</strong><br>');
            show(s.guardsera_men, '$guardsera_men');
            html('<br>');
          });
          if (s.guardsera_capt === 1) {
            text(' ');
            t.main = 50;
            text(' ');
            t.esca = 15;
            text(' ');
          } else if (s.guardsera_capt === 2) {
            text(' ');
            t.main = 20;
            text(' ');
            t.esca = 20;
            text(' ');
          } else if (s.guardsera_capt === 3) {
            text(' ');
            t.main = 100;
            text(' ');
            t.esca = 10;
            text(' ');
          }
          if (s.guardsera_cont === 1) {
            t.esca += 5;
          }
          html('<br>');
          el('div', { class: 'left padd80left' }, () => {
            html('<strong>Maintenance:</strong> -$');
            show(t.main, '_main');
            html('/day.<br><strong>Garrison depletion risk:</strong> ');
            show(t.esca, '_esca');
            html('%.<br>');
          });
          html('<br>');
          el('div', { class: 'ulsmall' }, () => {
            if (s.faction.warlord1.men >= 71) {
              text(' ');
              link('+1 soldier', 'M2Scaving', () => {
                s.faction.warlord1.men -= 1;
                s.guardsera_men += 1;
              });
              text(' ');
            } else {
              html('<p class="ulsmallused">+1 soldier</p>');
            }
            html('<div class="tex8px"><br></div>');
            action('rotate captain', () => {
              text(' ');
              goto('M2Scaving');
              text(' ');
              if (s.guardsera_capt === 1) {
                s.guardsera_capt = 2;
                text(' ');
                t.stop = true;
              }
              text(' ');
              if (s.guardsera_capt === 2 && t.stop !== true) {
                s.guardsera_capt = 3;
                t.stop = true;
              }
              text(' ');
              if (s.guardsera_capt === 3 && t.stop !== true) {
                s.guardsera_capt = 1;
                t.stop = true;
              }
              text(' ');
            });
            html('<div class="tex8px"><br></div>');
            if (s.guardsera_men >= 10 && s.guardsera_cont === 1) {
              text(' ');
              link('Patrols (on)', 'M2Scaving', () => {
                s.guardsera_cont = 0;
              });
              text(' ');
            } else {
              text(' ');
              link('Patrols (off!)', 'M2Scaving', () => {
                s.guardsera_cont = 1;
              });
              text(' ');
            }
          });
        });
        el('div', { class: 'vendorleft center tex17px' }, () => {
          html('<strong>CAPTAIN</strong><br>');
          if (s.guardsera_capt === 1) {
            text(' Lt. Underwood ');
            t.main = 50;
            text(' ');
            t.esca = 15;
            text(' ');
          } else if (s.guardsera_capt === 2) {
            text(' Lt. Chesterfield ');
            t.main = 20;
            text(' ');
            t.esca = 20;
            text(' ');
          } else if (s.guardsera_capt === 3) {
            text(' Major Washington ');
            t.main = 100;
            text(' ');
            t.esca = 10;
            text(' ');
          }
          html('<br><div class="tex8px"><br></div><strong>SWAMP RAIDERS</strong><br>');
          if (s.guardsera_men >= 10 && s.guardsera_cont === 1) {
            html('<div class="green">Under control</div>');
          } else {
            html('<div class="red">Active! </div>');
          }
          html('<br><div class="tex8px"><br></div><strong>FREEBOOTER\'S HOLDING</strong><br>');
          if (s.faction.warlord1.money >= 150) {
            html('<div class="green">Paid</div>');
          } else {
            html('<div class="red">Insufficient funds (Fort Sera)!</div>');
          }
          html('<br><div class="tex8px"><br></div><strong>TOLL</strong><br>');
          if (s.faction.warlord1.money >= 150 && s.guardsera_men >= 10) {
            html('<div class="green">Active</div>');
          } else {
            html('<div class="red">Inactive!</div>');
          }
        });
      });
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 17) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing outside the address of Lt. Lamar Brooks.  <br><br>" +
          " The pensions of an ex-military officer can't be very impressive – these parts of Westside are mostly occupied by Assembly Plant workers and impoverished merchants.  ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.knock = true;
      html(
        " After giving the door a good knock, it takes less than ten seconds before you're greeted by a black man in his late 50s. <br>" +
          '<br>' +
          " The person who opens the door is dressed in simple workshop attire and still carries a posture that tells he's far from actually settling down in a chair on some off-city porch.    <br>" +
          '<br><strong>Man:</strong> ',
      );
      el('em', {}, () => {
        text('Yes? How may I help you? I was just heading out. ');
        if (s.daycount >= 180) {
          text('The night');
        } else {
          text('My');
        }
        text(" shift's about to start so I'm in a bit of a hurry.");
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("Sorry to bother you. I won't be long. My name's Mr. ");
        show(s.pcLastName, '$pcLastName');
        text(' and I just have a few questions if you don’t mind? Ehm. You are Lt. Lamar Brooks, right?');
      });
      html('<br><br><strong>Lamar:</strong> ');
      el('em', {}, () => {
        text(
          "That's right. I'm Lt. Brooks. Or was. Haven't been associated with Skyguard for well over a decade. My son has taken over – he's a crawler driver actually. But I guess it's not him you seek. ",
        );
        if (s.mcpower >= 50 || s.credit >= 15000) {
          text('Hmm… Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(". That name does ring a bell. What's a man of your status do walking around here, in Westside Downs?");
        } else {
          text('So… how can I help you?');
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      t.charm = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.mcpower >= 50) {
        s.chance += 20;
      }
      text(' ');
      if (s.credit >= 15000) {
        s.chance += 20;
      }
      html(
        ' <strong>You:</strong> <em>' +
          "I'll get right to the point. I've read your protocol about the SWG installations in Ikaanos. I just need to know some additional details about the SWG-R22 tech lab in Stokke Hills. The entrance… Dangers… And so fourth. Can you help me with that?</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br><strong>Lamar:</strong> <em>' +
            "Heh. Why on Raana would you want to visit that place? It's still teeming with radiation from one of the broken… machines or computers down there. I didn’t get a proper look but you're bound to find nothing of interest. I even requisitioned a full HULC armor suit from the Space Marines in order to avoid getting cooked. We used that armor to give the place a swift look before closing it down. Permanently. <br>" +
            '<br>' +
            " There's an entrance underneath a large slab of concrete covered by an enormous pre-Severance truck. The entrance itself is a durasteel gate. Locked with an encrypted code. You'll never be able to reach that place. And I strongly suggest that you don’t even attempt it. There are raiders living in a fortress just a block away. They'll put your head on a pike if you go anywhere near their \"territory\".   <br>" +
            '<br>' +
            " Are you on a scientific mission or something? Are you from The Academy? They've asked about it before. </em>" +
            '<br><br><strong>You:</strong> <em>' +
            "Yes. That's correct. Thank you for the warning, Sir. And have a good day.</em><br><br><strong>" +
            'Lamar:</strong> <em>Oh. Okay. Well, glad I could help.</em><br><br>',
        );
        s.quest_swg = 4;
        s.missiontake = true;
        html('<div class="blink_me"><strong>New POI added (Stokke Hills)!</strong></div>');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br><strong>Lamar:</strong> <em>' +
            "I dunno. That would probably do more harm than good, telling people about that place. It should remain buried. So… I have a shift, as I said. Can you move? You're standing in the way.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      t.mani = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.mcpower >= 50) {
        s.chance += 20;
      }
      text(' ');
      if (s.credit >= 15000) {
        s.chance += 20;
      }
      html(
        ' <strong>You:</strong> <em>' +
          "Listen, Lieutenant. I have contacts within the military. We can do this the easy way or the hard way. Are you for or against the republic? (long pause) Your son, Camaro, was it? He could probably benefit from a raise. Wouldn’t that be a good thing for your family? I'd also say it's better to drive a crawler than ending up underneath it…?</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br><strong>Lamar:</strong> <em>' +
            "Where the hell are you suggesting? (Long pause) Alright. I dunno why on Raana anyone would want to visit that place? It's still teeming with radiation from one of the broken machines down there. I didn’t get a proper look but you're bound to find nothing of interest. I even requisitioned a full HULC armor suit from the Space Marines in order to avoid getting cooked. We used that armor to give the place a swift look before closing it down. Permanently. It should remain closed. <br>" +
            '<br>' +
            ' There\'s an entrance underneath a large slab of concrete covered by an enormous pre-Severance truck. The entrance itself is a durasteel gate. Locked with an encrypted code. You\'ll never be able to reach that lab. If you did, there are raiders living in a fortress just a block away. They\'ll put your head on a pike if you go anywhere near their "territory". Let\'s really "hope" that doesn’t happen, Sir (wry smile).   </em>' +
            '<br><br><strong>You:</strong> <em>Thank you for the warning, Sir. And have a good day.</em><br><br>' +
            '<strong>Lamar:</strong> <em>Not my pleasure. Please, leave.</em><br><br><div class="blink_me">' +
            '<strong>New POI added (Stokke Hills)!</strong></div>',
        );
        s.quest_swg = 4;
        s.missiontake = true;
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br><strong>Lamar:</strong> <em>' +
            'You come here, threatening my son?? Get out before I GET mad!</em> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.adpos3 === 1) {
          text(
            "What if I gave you a nice raise as well (smile)? Here. Maybe these golden coins might persuade you to give humanity's science a good boost? I never meant to threaten anyone.",
          );
        } else {
          text(
            " Maybe these golden coins might persuade you to give humanity's science a good boost? I assure you. We're doing this for Science's sake. Nothing else. It'll benefit Ikaanos in ways you cannot imagine.",
          );
        }
      });
      html('<br><br>');
      s.cash -= 200;
      html(
        '<strong>Lamar:</strong> <em>' +
          "Well… If you put it that way. (long pause) I'm actually about to lose my lease contract. This would be enough to get me back on my feet.</em>" +
          '<br><br><strong>Lamar:</strong> <em>' +
          "Anyway. Why on Raana would you event want to visit that place? It's still teeming with radiation from one of the broken… machines or computers down there. I didn’t get a proper look but you're bound to find nothing of interest for your \"scientific gains'\" sake. I even requisitioned a full HULC armor suit from the Space Marines in order to avoid getting cooked. We used that armor to give the place a swift look before closing it down. Permanently. <br>" +
          '<br>' +
          " There's an entrance underneath a large slab of concrete covered by an enormous pre-Severance truck. The entrance itself is a durasteel gate. Locked with an encrypted code. You'll never be able to reach that place. And I strongly suggest that you don’t even attempt it. There are raiders living in a fortress just a block away. They'll put your head on a pike if you go anywhere near their \"territory\".   <br>" +
          "<br> Are you from The Academy? They've asked about it before. </em><br><br><strong>You:</strong>" +
          " <em>Yes. That's correct. Thank you for the warning, Sir. And have a good day.</em><br><br><strong>" +
          'Lamar:</strong> <em>Oh. Okay. Well, glad I could help.</em><br><br><div class="blink_me"><strong>' +
          'New POI added (Stokke Hills)!</strong></div>',
      );
      s.quest_swg = 4;
      s.missiontake = true;
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 18) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      if (s.quest_swg === 4) {
        text(' ');
        s.swgloot1 = 1;
        text(' ');
        s.swgloot2 = 1;
        text(' ');
        s.swgloot3 = 1;
        text(' ');
        s.swgloot4 = 1;
        text(' ');
        if (s.mch.yardslot1.type === 5 && s.mch.yardslot1.level2 >= 2) {
          t.travel = 1;
        }
        text(' ');
        if (s.mch.yardslot2.type === 5 && s.mch.yardslot2.level2 >= 2) {
          t.travel = 1;
        }
        text(' ');
        if (s.swgbull === undefined) {
          s.swgbull = 995;
        }
        text(' ');
        if (s.adpos2 === 1) {
          text(' You spend an hour ');
          if (s.followers >= 1) {
            text('together with your Followers');
          } else {
            text('alone');
          }
          text(' dismantling the large machine covering the entrance to the SWG-R22 laboratory. ');
          s.build = true;
          text(' ');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.stampoints -= 1;
          text(' ');
          t.ran = random(1, 10);
          text(' ');
          if (t.ran === 1) {
            html('<br><br><strong>x1 unit of Scrap metal added to Inventory!</strong> ');
            s.scrap += 1;
            text(' ');
          }
          text(' ');
          if (t.ran === 2) {
            html('<br><br><strong>x1 unit of Copper added to Inventory!</strong> ');
            s.copper += 1;
            text(' ');
          }
          text(' ');
          if (t.ran === 3) {
            html('<br><br><strong>x1 unit of Merchandise added to Inventory!</strong> ');
            s.swag += 1;
            text(' ');
          }
          html('<br><br>');
          t.away = s.masterstrength;
          if (s.cs1_str >= 1) {
            t.away += s.cs1_str;
          }
          if (s.cs2_str >= 1) {
            t.away += s.cs2_str;
          }
          if (s.cs3_str >= 1) {
            t.away += s.cs3_str;
          }
          if (s.cs4_str >= 1) {
            t.away += s.cs4_str;
          }
          t.away *= 0.2;
          t.away = Math.round(t.away);
          s.swgbull -= t.away;
          if (s.swgbull <= 0) {
            s.quest_swg = 5;
            s.missiontake = true;
            s.swgbull = 0;
          }
          s.adpos2 = 0;
        } else {
          html(
            " You're standing in front of a large riot truck of the type Skyguard built right after The Severance, from old combustion engine schematics. The vehicle is scrapped from valuables long ago but still act as a heavy obstacle. <br>" +
              '<br> You can either <strong>scrap the machine</strong>' +
              ' into smaller bits or use horses and the combined strength of your Followers to move it out of the way. <br>' +
              '<br>',
          );
          t.strength = s.masterstrength;
          t.horse = 0;
          if (t.travel >= 1) {
            text(' ');
            t.horse = 200;
            text(' ');
            if (s.followers >= 1) {
              t.horse += 200;
            }
            text(' ');
            if (s.followers >= 2) {
              t.horse += 200;
            }
            text(' ');
            if (s.followers >= 3) {
              t.horse += 200;
            }
            text(' ');
            if (s.followers >= 4) {
              t.horse += 200;
            }
            text(' ');
          }
          if (s.cs1_str >= 1) {
            t.strength += s.cs1_str;
          }
          if (s.cs2_str >= 1) {
            t.strength += s.cs2_str;
          }
          if (s.cs3_str >= 1) {
            t.strength += s.cs3_str;
          }
          if (s.cs4_str >= 1) {
            t.strength += s.cs4_str;
          }
          t.totalis = t.strength + t.horse;
          html('<strong>Combined STRENGTH:</strong> ');
          show(t.strength, '_strength');
          html('.<br><strong>Combined STRENGTH (Horses):</strong> ');
          show(t.horse, '_horse');
          html('.<br><strong>Required STRENGTH:</strong> 1,000. ');
        }
        el('div', { class: 'storybottom' }, () => {
          el('center', {}, () => {
            html('<strong>HEALTH (TRUCK)</strong><br>');
            if (s.swgbull >= 150) {
              el('div', { class: 'green' }, () => {
                show(s.swgbull, '$swgbull');
                text('/1,000');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(s.swgbull, '$swgbull');
                text('/1,000');
              });
            }
          });
        });
      }
      text(' ');
      if (s.quest_swg === 5) {
        text(
          ' After removing the final parts of the truck, including a large layer of pulverized concrete beneath it, you now have access to a set of stairs that leads down to a high-tech durasteel door. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(
        ' You successfully tow the truck away, revealing a set of stairs that descend into the ground – down to a high-tech durasteel door. ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      text(
        " After descending down a set of old stairs, now accessible after removing the truck, you're standing in front of the pre-Severance security hatch, with a glowing access panel on a nearby wall.  ",
      );
    }
    text(' ');
    if (s.adpos === 7) {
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
              if (s.string1 === 8 && s.string2 === 6 && s.string3 === 4 && s.string4 === 4) {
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
    if (s.adpos === 8) {
      html(
        '<center> <div class="red blink_me">WARNING!</div><br>High levels of radiation detected! </center>' +
          '<br><br> Anyone entering the SWG-R22 facility without ',
      );
      hovertip('HULC or WEGA armor', () => {
        html('<div class="red">protective suits</div>');
      });
      html(
        ' equipped with anti-radiation layers suffers <strong>severe radiation</strong>' +
          ' damage (-1 STAMINA/turn).  ',
      );
      s.scare = true;
      text(' ');
      if (s.followers >= 1) {
        html('<br><br><strong>You:</strong> <em>I better go in alone.</em> ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>Alright. We'll cover the entrance. Hurry, Captain.</em> ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      text(' ');
      if (s.action5 !== true) {
        s.action5 = true;
        s.radiation = true;
      }
      html(
        " You're standing in a brightly lit corridor.  <br><br>" +
          ' The bunker is illuminated by an unusually large amount of ',
      );
      action('nanite lamps', () => {
        s.tutorial = 296;
        popup('QuestTexts');
      });
      html(
        " that must've been lit down here for centuries.  <br><br>" +
          ' There are several unused alcoves along the corridor, which seem to end in a T-shaped passageway further up ahead. ',
      );
    }
    text(' ');
    if (s.adpos === 10) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' You enter a hallway with two doors, leading left and right. <br><br>' +
          " There's also another passageway to the north that goes into another large room. ",
      );
    }
    text(' ');
    if (s.adpos === 11) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(
        " You're standing inside a large operating room. There are several computer racks in here with hardware that seems to have almost melted – either from age or from the strong radiation.  ",
      );
      if (s.swgloot3 === 1) {
        html(
          '<br><br>' +
            " There's however one mainframe computer installed in this room – placed in an anti-radiation C2R carcass equipped with relays and a full communication array. ",
        );
        if (s.tech >= 70) {
          html(
            'Your <div class="green">Science skill</div>' +
              ' is sufficient to safely remove the module and use it as a processing enhancer at home.',
          );
        } else {
          html(
            'Unfortunately, you lack the required <div class="red">Science skill (70+)</div>' +
              ' to safely dismantle its core module, which could be used at home as a processing enhancer.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.swgloot3 === 2) {
        html(
          '<br><br><strong>SWG Module added to Inventory!</strong><br><strong>' +
            'SWG Transmitter added to Inventory!</strong> ',
        );
        s.take = 1;
        text(' ');
        s.goodhack = true;
        text(' ');
        s.ownswg = 1;
        text(' ');
        delete s.swgloot3;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 12) {
      text(
        " You're standing inside what you suspect was the main radionics room – with strange-looking machinery and other gadgets that only a pre-Severance scientist would be able to recognize.  ",
      );
      if (s.swgloot1 === 1) {
        html(
          '<br><br>' +
            ' This room is also equipped with two RX44 transistors made out of 99.9% pure gold. Those would be easy to sell at the market, as soon as any residue radiation wears off.  ',
        );
      }
      text(' ');
      if (s.swgloot1 === 2) {
        html('<br><br><strong>x12 units of Gold added to Inventory!</strong> ');
        s.gold += 12;
        text(' ');
        s.take = 1;
        text(' ');
        delete s.swgloot1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 13) {
      text(" You're standing inside what must've been the laboratory's office. ");
      if (s.swgloot2 === 1) {
        html(
          '<br><br>' +
            " In an anti-radiation safe, that's fortunately unlocked, you also spot some interesting papers and books that you could study when the time isn’t as pressing as it is now. ",
        );
      }
      text(' ');
      if (s.swgloot2 === 2) {
        html('<br><br><strong>"The Beyond" added to Skill books!</strong> ');
        s.techbook5 = 1;
        text(' ');
        s.take = 1;
        text(' ');
        delete s.swgloot2;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.adpos >= 9 && s.armorwear !== 'wega' && s.armorwear !== 'hulc') {
      text(' ');
      if (s.masterstamina >= 2) {
        s.masterstamina -= 1;
        s.stampoints -= 1;
        html(
          "<br><br> Your <strong>STAMINA (-1)</strong> has decreased!<br> You've lost <strong>" +
            '1 Stamina point</strong>! ',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 19) {
    text(' ');
    if (s.adpos === 0) {
      s.write = true;
      s.adpos = 1;
    }
    text(' ');
    if (s.soldreg_1 === undefined) {
      text(' ');
      s.soldreg_1 = 0;
      text(' ');
      s.soldreg_2 = 0;
      text(' ');
      s.soldreg_3 = 0;
      text(' ');
      s.soldreg_4 = 0;
      text(' ');
    }
    text(' ');
    if (s.regest === undefined) {
      text(
        " The current state of The Republic grants you the possibility to donate money for the deployment of military regiments that'll be immediately added to Ikaanos' soldier pool. ",
      );
    } else {
      html('<center><strong>You can only establish one army group per day!</strong></center>');
    }
    html('<br><div class="tex9px"><br></div>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft' }, () => {
        el('div', { class: 'ntrait' }, () => {
          html(
            '<center><div class="tex14px"><strong>PLATOON (50)</strong></div></center><div class="tex2px"><br>' +
              '</div>',
          );
          el('div', { class: 'center' }, () => {
            html(' ($100,000)<br>');
            action('EFFECTS', () => {
              s.tutorial = 303;
              t.reg = 1;
              popup('QuestTexts');
            });
          });
          html('<div class="tex3px"><br></div>');
          if (s.cash >= 100000 && s.regest === undefined && s.faction.ikaanos.men <= 14999) {
            el('div', { class: 'ulsmall' }, () => {
              link('Deploy!', 'M2Scaving', () => {
                s.soldreg_1 += 1;
                s.removebutt = true;
                s.cash -= 100000;
                s.faction.ikaanos.men += 50;
                s.faction.ikaanos.power += 50;
                s.credit += 2000;
                s.regest = 1;
              });
            });
          } else {
            html('<p class="ulsmallused">Deploy!</p>');
          }
        });
        html('<br>');
        el('div', { class: 'ntrait' }, () => {
          html(
            '<center><div class="tex14px"><strong>BATTALION (500)</strong></div></center><div class="tex2px"><br>' +
              '</div>',
          );
          el('div', { class: 'center' }, () => {
            html(' ($1,200,000)<br>');
            action('EFFECTS', () => {
              s.tutorial = 303;
              t.reg = 3;
              popup('QuestTexts');
            });
          });
          html('<div class="tex3px"><br></div>');
          if (s.cash >= 1200000 && s.regest === undefined && s.faction.ikaanos.men <= 14999) {
            el('div', { class: 'ulsmall' }, () => {
              link('Deploy!', 'M2Scaving', () => {
                s.soldreg_3 += 1;
                s.removebutt = true;
                s.cash -= 1200000;
                s.faction.ikaanos.men += 500;
                s.faction.ikaanos.power += 600;
                s.credit += 50000;
                s.regest = 1;
              });
            });
          } else {
            html('<p class="ulsmallused">Deploy!</p>');
          }
        });
      });
      el('div', { class: 'vendorleft' }, () => {
        el('div', { class: 'ntrait' }, () => {
          html(
            '<center><div class="tex14px"><strong>COMPANY (150)</strong></div></center><div class="tex2px"><br>' +
              '</div>',
          );
          el('div', { class: 'center' }, () => {
            html(' ($300,000)<br>');
            action('EFFECTS', () => {
              s.tutorial = 303;
              t.reg = 2;
              popup('QuestTexts');
            });
          });
          html('<div class="tex3px"><br></div>');
          if (s.cash >= 300000 && s.regest === undefined && s.faction.ikaanos.men <= 14999) {
            el('div', { class: 'ulsmall' }, () => {
              link('Deploy!', 'M2Scaving', () => {
                s.soldreg_2 += 1;
                s.removebutt = true;
                s.cash -= 300000;
                s.faction.ikaanos.men += 150;
                s.faction.ikaanos.power += 150;
                s.credit += 10000;
                s.regest = 1;
              });
            });
          } else {
            html('<p class="ulsmallused">Deploy!</p>');
          }
        });
        html('<br>');
        el('div', { class: 'ntrait' }, () => {
          html(
            '<center><div class="tex14px"><strong>REGIMENT (1,000)</strong></div></center><div class="tex2px">' +
              '<br></div>',
          );
          el('div', { class: 'center' }, () => {
            html(' ($2,700,000)<br>');
            action('EFFECTS', () => {
              s.tutorial = 303;
              t.reg = 4;
              popup('QuestTexts');
            });
          });
          html('<div class="tex3px"><br></div>');
          if (s.cash >= 2700000 && s.regest === undefined && s.faction.ikaanos.men <= 14999) {
            el('div', { class: 'ulsmall' }, () => {
              link('Deploy!', 'M2Scaving', () => {
                s.soldreg_4 += 1;
                s.removebutt = true;
                s.cash -= 2700000;
                s.faction.ikaanos.men += 1000;
                s.faction.ikaanos.power += 2000;
                s.credit += 120000;
                s.regest = 1;
              });
            });
          } else {
            html('<p class="ulsmallused">Deploy!</p>');
          }
        });
      });
    });
  }
  text(' ');
  if (s.m2scaving === 20) {
    text(' ');
    if (s.adpos === 0) {
      text(' You have reached the address pointed out by ');
      show(s.bookclue1.girlname, '$bookclue1.girlname');
      html(
        ' – a row of pre-Severance brick buildings, erected just a decade before Raana lost all connection with Earth. Elsa should live in the second house to the left. <br>' +
          '<br>  These houses ',
      );
      if (s.faction.christian.state === 1) {
        text(
          'are under the administration of The Catholic Church in Westside, who hands out apartments to less-fortunate congregation members.',
        );
      } else {
        text(
          "were under the administration of The Catholic Church, before it collapsed. They're still harboring Christian families of the less-fortunate kind.",
        );
      }
      html(
        '<br><br>' +
          ' Judging from their dilapidated state, accelerated by the corrosive fumes from Westside Assembly Plant, these buildings are most likely beyond a state of repair. ',
      );
      if (t.amelhere === true) {
        html(
          '<br><br><strong>Amelia:</strong> <em>' +
            "I have an aunt living here. She's unfortunately more sour than the things coming out from the chimneys over at the factory.</em>" +
            ' ',
        );
      }
      text(' ');
      if (t.ariahere === true && s.faction.ikaanos.state === 2) {
        html(
          '<br><br><strong>Aria:</strong> <em>' +
            "This neighborhood really needs to be refurbished. I should add it to the list. Wouldn’t bother if it'd be south of Marston Avenue; but this close to the heart of Ikaanos? Doesn’t look good.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " After knocking on a cracked wooden door for almost a minute, your calls are answered by a stout, middle-aged man. He's panting, and his face and sweat-covered body suggest that you caught him while he was performing a stamina-draining task. <br>" +
          '<br><strong>Middle-aged man:</strong> ',
      );
      el('em', {}, () => {
        text('Yes, how can I help you? ');
        if (t.ariahere === true && s.faction.ikaanos.state >= 2) {
          text('Oh! The Chancellor! What an honor. Really, please, how… how can I be of service?');
          t.ar = true;
          s.action11 = true;
        }
      });
      text(' ');
      if (t.ar === true) {
        html(
          '<br><br><strong>Aria:</strong> <em>' +
            'Don’t mind me, good Sir. Just answer any questions this man here might have.</em><br><br><strong>' +
            'Middle-aged man:</strong> <em>Certainly, certainly. Of course, mam.</em> ',
        );
      }
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.adpos2 === 0) {
        html(
          '<strong>You:</strong> <em>' +
            "I'm looking for a young woman who's supposed to be living here. Elsa Wender. And who are you by the way?</em>" +
            '<br><br><strong>Middle-aged man:</strong> ',
        );
        el('em', {}, () => {
          if (s.action11 !== true && s.faction.christian.standing >= 70) {
            s.action11 = true;
            text(" Wait… It's you! ");
            show(s.mctitle, '$mctitle');
            text('. The great benefactor of the Catholic Church. Sorry, I didn’t recognize you at first. ');
          }
          if (s.action11 === true) {
            text(
              "Oh, I'm just the caretaker of this building. A simple man doing God's work. And to answer your question, Sir (smile), yes, Miss Wender is one of my children. Not… that we are related in any way. I just take care of her, and all the others who're staying here. You can call them tenants. I can lead you to her room if you want to see the girl?",
            );
          } else {
            text(
              "I should ask you the same question? I'm Mr. Folcroe, I'm the caretaker of this building. Doing God's work. Miss Wender is currently one of my tenants, yes. I can show you to her room if you want to see her? Do make it quick. We generally don’t allow guests.",
            );
          }
        });
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            'What can you tell me about her? How long has she been under your care?</em><br><br><strong>' +
            'Middle-aged man:</strong> ',
        );
        el('em', {}, () => {
          if (s.action11 === true) {
            text("(Big smile) Oh, what do you want to know? I'm at your service.");
          } else {
            text("(Suspicious stare) That's a lot of questions. (long pause)");
          }
          text(
            " Miss Wender has been a member of our congregation since she was a child. An orphan. Did a tour in Westside Abbey but she's more fit for… manual and worldly tasks. ",
          );
          if (s.action11 === true) {
            text(
              'A bit of a rebel. And things have turned for the worse when she started working up at Whitehaven. (shakes head) Those academy emkids are not the best influence if you know what I mean.',
            );
          } else {
            text("I'm a busy man so maybe we could get this visit over with?");
          }
        });
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.adpos === 3) {
      text(' ');
      s.softstair = true;
      html(
        ' The caretaker leads you down a narrow corridor with four simple doors. He shows you to a room on the left, which he enters without giving the door a knock. <br>' +
          '<br><strong>Middle-aged man:</strong> ',
      );
      el('em', {}, () => {
        text('Elsa. You got a visitor. ');
        if (s.action11 === true) {
          text("Behave. It's not the type of visitor you'll see every day.");
        }
        text(' ');
        if (s.action11 === true) {
          text('Take all the time you need, Sir (smile).');
        } else {
          text('Alright, Sir. You have ten minutes.');
        }
        text(' ');
      });
      html(
        '<br><br>' +
          ' Inside a small apartment room, measuring less than 5x5 yards, you find a young woman, who hurries up from a single bed standing in one of the corners. She looks exhausted. <br>' +
          '<br><strong>Elsa:</strong> <em>' +
          "Oh, hello. I… I wasn't expecting anyone. How… How can I help you?</em>  ",
      );
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      if (s.adpos2 === 0) {
        html(
          ' <strong>You:</strong> <em>' +
            "Hello Miss Wender. I'm… a friend's friend. I just have some questions. This won't take long.</em>" +
            '<br><br>',
        );
        for (t.che of values(s.npc)) {
          text(' ');
          if (s.bookclue3.girlid === t.che.girlid && t.che.dayblock === 999) {
            text(' ');
            s.action9 = true;
            text(' ');
          }
          text(' ');
        }
        html(' <strong>Elsa:</strong> ');
        if (s.action9 === true) {
          el('em', {}, () => {
            show(s.bookclue3.girlname, '$bookclue3.girlname');
            text('? What are you doing here? Did Diana send you?');
          });
          html('<br><br>');
          el('strong', {}, () => {
            show(s.bookclue3.girlname, '$bookclue3.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('No. Just listen to Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(". He's going to ask you some very important questions, okay?");
          });
          html('<br><br><strong>Elsa:</strong> <em>Oh. Okay. How can I help?</em> ');
        } else {
          html('<em>Okay. (long pause) What do you want? What questions?</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            "Ah nothing special, really. I'm here to ask about The Secret Garden Bookstore. You're one of Mrs. Bouchard's girls, right?</em>" +
            '<br><br>' +
            ' The young woman walks over to a cupboard filled with cans and herbs. She puts some basic utensils away and fiddles nervously with a strange-looking durasteel device. <br>' +
            '<br><strong>Elsa:</strong> <em>' +
            "(Long pause) That's right. I've been working there for three years. What about it?</em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' <strong>You:</strong> <em>' +
          'Have you seen anything… suspicious going on? I think Diana Bouchard is up to something that might not be very, ehm, healthy, especially not for her girl helpers.</em>' +
          '<br><br><strong>Elsa:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Eh, no, not really. We… have our share of eccentric customers every now and then but… nothing more exciting than that. And Mrs. Bouchard is a fine woman who only wants what's best for us girls. ",
        );
        if (s.action9 === true) {
          text('Right, ');
          show(s.bookclue3.girlname, '$bookclue3.girlname');
          text("? You've worked there. You'd know (strange stare).");
          t.an = true;
        }
      });
      text(' ');
      if (t.an === true) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.bookclue3.girlname, '$bookclue3.girlname');
          text(':');
        });
        html(' <em>Come on, Elsa. We just want to help.</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      if (s.action9 === true) {
        s.chance += 50;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 5;
      text(' ');
      t.charm = true;
      html(
        ' <strong>You:</strong> <em>' +
          "For your own sake, Elsa, I know something's going on. Please, think about all the other girls. And Mrs. Bouchard's <strong>" +
          'future</strong>' +
          " girls if not for yourself and your friends. I know everything. The Lesano Dance. The seances… It's not going to end well.</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        s.ownelsa = 0;
        html(
          '<br><br>' +
            " The girl turns away and starts sobbing. It doesn’t take long before tears are streaming down her face; you've obviously touched on a very sensitive matter. ",
        );
        if (s.action9 === true) {
          show(s.bookclue1.girlname, '$bookclue1.girlname');
          html(' puts her arms around her shoulders and speak with a soft voice. <br><br>');
          el('strong', {}, () => {
            show(s.bookclue1.girlname, '$bookclue1.girlname');
            text(':');
          });
          html(" <em>We'll protect you. Okay? No need to worry about anything.</em> ");
        }
        html(
          '<br><br><strong>Elsa:</strong> <em>' +
            "I never… I never intended to (sobbing continues) to be part of anything… She forced me. I had no choice. I don’t really know what's going on but she has powerful friends, up north, and they're preparing something. They call it… I don’t know what they mean but they say they're preparing for \"the return of The Yellow Queen\". The ones involved are a group of fanatics, worshipping a personification of… of something inhuman (sobbing continues).<br>" +
            '<br>' +
            "They use my herbal skills to prepare powerful extracts that're meant to sway people over to their cause. That'll turn them into… crazed servants. They intend to use it here, in Ikaanos. I don’t know exactly how, or when, but it's all building up very fast. Someone has to act. I'm too much of a coward. Mrs. Bouchard she… she's paying that fat caretaker outside to keep an eye on me. To keep me \"in check\". He's just like her, a perverted creep! <br>" +
            '<br>' +
            " That's all I know. I can give you a prepared vial of the potions she's forcing me to make. That'll show you I'm telling the truth. </em>",
        );
        s.quest_book4 = 2;
        s.adpos4 = 1;
        s.missiontake = true;
        html('<br><br><strong>JOURNAL UPDATED!</strong><br>');
      } else {
        text(' ');
        include('Fail');
        html(
          "<br><br> The girl's face turns cold as she looks up at you with tear-bulging eyes:  <br><br><em>" +
            "As I said. There's nothing going on, okay? Now, please, leave me alone. I got chores to attend to. Mr. Folcroe will get mad if I don’t do his laundry before bedtime.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' You tower yourself over the nervous-looking woman, using all your masculine dominance to sway her into start talking. <br>' +
          '<br><strong>You:</strong> <em>' +
          "If you don’t tell me the truth, I'll make sure that you end up as a floor crawler in a dilapidated tavern. Trust me, I have the power. You're nothing but a scared, young girl, an orphan, with no influence or valuable assets other than that pretty mouth of yours. A mouth we could put to good use if it's disobedient.</em>" +
          '<br><br>' +
          ' The young woman starts sobbing uncontrollably as you push her up against the cupboard. She shakes her head in despair and says: <br>' +
          '<br><em>' +
          "Please! I beg you! I never… I never intended to (sobbing continues) to be part of anything… Mrs. Bouchard forced me. I had no choice. You have to trust me. I don’t really know what's going on but she has powerful friends, up north, and they're preparing something. They call it… I don’t know what they mean but they say they're preparing for \"the return of The Yellow Queen\". It's… a group of fanatics, worshipping a personification of… of something inhuman. Or I don’t know. I'm just a simple girl. A pawn in their game. <br>" +
          '<br>' +
          ' They use my herbal skills to prepare powerful extracts that\'re meant to corrupt people and sway them over to their "sacred cause". That\'ll turn them into sex-crazed servants. They intend to use it here, in Ikaanos. I don’t know exactly how, or when, but it\'s all building up very fast. Mrs. Bouchard she… she\'s paying that fat caretaker outside to keep an eye on me. To keep me "in check". Their eyes are everywhere. <br>' +
          '<br>' +
          " That's all I know. I promise you. I can give you a prepared vial of the potions she's forcing me to make. That'll show you I'm telling the truth. </em>",
      );
      s.quest_book4 = 3;
      s.adpos4 = 1;
      s.missiontake = true;
      html('<br><br><strong>JOURNAL UPDATED!</strong><br>');
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        ' <strong>Elsa:</strong><em>' +
          " I got a couple of these ready. Here's one of them. Don’t give it to anyone you care about. They'll think of nothing but… chasing their next orgasm. It's… Sickening. I won't tell anyone you were here, okay? Please, don’t hurt me. I know I'm part of this but my hands were forced. They're using me.</em>" +
          '<br><br><strong>Elixir of Lesano added to Inventory!</strong>',
      );
      s.take = 1;
      s.ownlesano += 1;
      html(
        '<br><br><strong>You:</strong> <em>' +
          "You did the right thing, Elsa. I won't forget this. Now lay low and I'll take care of everything. No need to worry.</em>" +
          '<br><br><strong>Elsa:</strong> <em>' +
          'Thank you for believing me. Alright, I should prepare for bed. Even if my nights contain anything but sleep.</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 10) {
      html(
        ' As you help yourself out through the corridor and past the common kitchen, Mr. Folcroe, the caretaker, moves out from an adjacent room. <br>' +
          '<br><strong>Mr. Folcroe:</strong> ',
      );
      el('em', {}, () => {
        if (s.action11 === true) {
          text('Hey good Sir. Got what you came for?');
        } else {
          text('How did it go? I was about to check on you.');
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 11) {
      html(
        ' <strong>You:</strong> <em>' +
          "That's a really cute girl you have under your care. I hope she's not too much trouble.</em><br><br>" +
          '<strong>Mr. Folcroe:</strong> ',
      );
      el('em', {}, () => {
        if (s.action11 === true) {
          text(
            "Oh that's very true, Sir. She's a fine young lady (snickering). No husband. No kids. An easy… thing to take care of if you know what I mean.",
          );
        } else {
          text(
            'Hmm, no. Don’t get any ideas though. Are you courting her? I\'d advise you to stay away. She\'s not on the "available list", just so you know.',
          );
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 12) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.action11 !== true) {
          text(
            "Is that so? I guess Mrs. Bouchard is keeping her in a tight noose. She's working for her, right? Up at Whitehaven?",
          );
        } else {
          text("I certainly do (smile). She's working for Mrs. Bouchard up at Whitehaven, correct?");
        }
      });
      html(
        '<br><br><strong>Mr. Folcroe:</strong> <em>' +
          "That's correct. She's paying for her upkeep and… care, at my house. I only allow pious women to live here. They don't have the same wear-and-tear as men and usually keep things clean and tidy. To tell you the truth, this house has seen better days. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 13) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.mcpower >= 40) {
        s.chance += 15;
      }
      text(' ');
      s.chance -= 25;
      html(
        ' <strong>You:</strong> <em>' +
          'And do… ehm, Mrs. Bouchard allow you to use Miss Wender in other ways as a tenant, if you know what I mean?</em>' +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> The man is startled by your question but responds with a surprising honesty: <br><br>');
        el('em', {}, () => {
          if (s.action11 === true) {
            text(
              "Eh, My Lord… I… (Whispers) She… Mrs. Bouchard has made certain promises. That's all I can say. A promise that Elsa will be willing to allow me to take her as my lawfully wedded wife. You can't blame a man in my situation. Old wife left me over ten years ago. Got nothing else. It was an offer I couldn’t refuse. Regardless of what Miss Wender told you, everything is according to the rules here.",
            );
          } else {
            text(
              "What kind of question is that? I don’t know what Miss Wender has told you but all I can say is that Mrs. Bouchard has made certain promises. That Miss Wender is going to be willing to take… No. I don’t want to have this conversation with you. Who gave you this information? Get out. Now! I'm gonna have a really good talk with Miss Wender.",
            );
          }
        });
        html('<br><br><strong>You:</strong> <em>Alright. Thank you. Have a good day.</em> ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br> The man is startled by your question and responds in a hostile tone: <br><br><em>' +
            "I don’t know what Miss Wender has told you but this conversation is over. You're leaving, NOW, or I'll have Father Perelli's guards over here in a heartbeat.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 21) {
    text(' ');
    if (s.adpos === 0) {
      text(
        " You're in luck. After keeping an eye on The Secret Garden Bookstore for almost 30 minutes, you catch a very strange-looking woman leaving the shop, matching ",
      );
      show(s.bookclue2.girlname, '$bookclue2.girlname');
      text("'s description. She's hard to miss – the woman's unusually tall, measuring ");
      if (s.measure === 1) {
        text('almost 190 cm in height');
      } else {
        text('at least 6\'5" in height');
      }
      html(
        ', dressed like a horse rider from the Elidirian plains up north. <br><br>' +
          " She's carrying a sword and a small satchel. <br><br>" +
          ' You can either intercept her right away, and risk getting into trouble with nearby guards, or follow her and hope for a better opportunity to make your strike. <br>' +
          '<br>' +
          " You have to catch her before she's able to disappear into the masses in Hamilton Square – as she seems to be walking in that direction.   ",
      );
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.stealth = true;
      text(' ');
      s.chance = s.masterstealth;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= s.followers * 4;
      html(
        " You continue to follow the woman for another hundred yards or so, as she enters the less crowded alleys between Whitehaven and Hamilton square. Except for some densely occupied cafes where students discuss today's events over a hot cup of coffee, the streets are almost empty.  <br>" +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " You've managed to move up very close behind the woman, who still seems to be walking casually, not suspecting that she's being followed. ",
        );
        if (t.budhere === true) {
          html('<br><br><strong>Bud:</strong> <em>(Whisper) Dude, look at that sweet, bony ass!</em> ');
        }
        html('<br><br> Your <strong>Stealth skill (+1)</strong> has increased! ');
        s.masterstealth += 1;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          "<br><br> The woman repeatedly looks back, like she knows she's being followed. <br><br><strong>" +
            '"Suspicious" effect added!</strong>',
        );
        s.adpos4 = 1;
        html(
          '<br><br> Your <strong>Stealth skill (+1)</strong>' +
            ' has increased, despite your failed attempt at stalking the target! ',
        );
        s.masterstealth += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      html(' You decide to make your move! <br><br>');
      if (s.adpos4 === 1) {
        html(
          ' <strong>You:</strong> <em>Halt! I w....</em><br><br>' +
            " Your words are cut short as the woman unsheathes her sword and launches out in a surprise attack. She's screaming like a mad wrool cat, disregarding the fact that you're walking on a civilized street. ",
        );
      } else {
        html(
          ' <strong>You:</strong> <em>Halt! I want to speak with you, lady.</em><br><br>' +
            " The woman spins around and looks at you with crazed eyes, looking more like a cornered wrool cat than a peaceful ruralist. She unsheathes her sword, disregarding the fact that you're in the middle of a civilized street. <br>" +
            "<br><strong>Woman:</strong> <em>Back off or I'll gut you like a fish! I talk to no one!</em><br><br>" +
            ' You understand that this encounter cannot be resolved without the use of force. ',
        );
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.m2scaving === 22) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " Not less than 15 seconds after the fight has ended, three heavily armed Skyguard police offers come running out from a nearby alley. They've obviously heard or been notified about the fight taking place in this usually very peaceful neighborhood. <br>" +
          '<br>' +
          " One of the guards carries an officer's insignia. His eyes are covered by expensive blast-protective shades. <br>" +
          '<br><strong>Skyguard officer:</strong> <em>' +
          'Stop right there! Put down your weapons and identify yourself!</em>  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (t.ariahere === true && s.faction.ikaanos.state === 2) {
        s.action12 = true;
      }
      text(' ');
      if (s.action12 === true) {
        html(
          ' Aria immediately steps forward and confronts the men. <br><br><strong>Aria:</strong> <em>' +
            'No need, officer. Clean this mess up. We got more important things to attend to.</em><br><br>' +
            ' The guards cannot hide their surprise when they notice the Chancellor of Ikaanos as one of the combatants. <br>' +
            '<br><strong>Officer:</strong> <em>' +
            'Madam Chancellor! Of course. As you command. A crazy raider, I assume?</em><br><br><strong>' +
            'Aria:</strong> <em>' +
            "That's right. You've been a bit lax on patrolling this neighborhood. Filth like this is not allowed past Hamilton Square. I thought I made that clear.</em>" +
            '<br><br><strong>Officer:</strong> <em>' +
            "I'm very sorry, madam Chancellor. We'll review the patrol details.</em><br><br><strong>" +
            'Aria:</strong> <em>Alright. Get to work.</em><br><br>' +
            " The soldiers immediately start hauling the woman away and you're all free to leave without any repercussions.  ",
        );
      } else {
        text(' ');
        include('DiceRolls');
        text(' ');
        t.inf = true;
        text(' ');
        s.chance = 20;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        if (s.mcpower >= 40) {
          s.chance += 15;
        }
        text(' ');
        if (s.mcpower >= 100) {
          s.chance += 15;
        }
        text(' ');
        if (s.mcpower >= 500) {
          s.chance += 25;
        }
        text(' ');
        if (s.credit >= 1500) {
          s.chance += 15;
        }
        text(' ');
        if (s.credit >= 4000) {
          s.chance += 15;
        }
        text(' ');
        if (s.credit >= 10000) {
          s.chance += 25;
        }
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text(
            "This crazy raider just came out of nowhere and attacked us. I don’t know what she wanted. We're innocent. A matter of self-defense. I'm Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text(" by the way. I'm a prominent landholder in Redhaven.");
        });
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br> The guards review the situation and seem to believe your story. <br><br><strong>' +
              'Officer:</strong> <em>' +
              "Alright. I think I know who you are. Sorry, Sir, these rabble usually takes the North Crow's End and Ravenwoods route into Whitehaven, looking for easy spoils. We'll take care of it. You're free to go.</em>" +
              ' ',
          );
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " The guards look suspiciously at you, even if the woman's twisted death mask and odd clothing help with collaborating your story. <br>" +
              '<br><strong>Officer:</strong> ',
          );
          el('em', {}, () => {
            text(
              "I'm going to note your name and look into this matter more closely. We don’t have time or resources to make any arrests but you'll definitely hear from me again. I'm watching you, Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text('.');
          });
          html('<br><br> Your <strong>Influence (-1,000)</strong> has decreased! ');
          s.credit -= 1000;
          html("<br><br> You're free to go, even if the guards don't seem to fully believe your story. ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 23) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 30;
      text(' ');
      if (s.mcpower >= 40) {
        s.chance += 15;
      }
      text(' ');
      if (s.mcpower >= 100) {
        s.chance += 15;
      }
      text(' ');
      if (s.mcpower >= 250) {
        s.chance += 15;
      }
      text(' ');
      if (s.mcpower >= 500) {
        s.chance += 15;
      }
      text(' ');
      if (t.ariahere === true && s.quest_aria >= 30 && s.quest_aria <= 98) {
        s.chance += 25;
        s.action11 = true;
      }
      html(
        " You pull out the collection of letters and notes you've been able to gather and show her one of the vials you've impounded during your investigation. <br>" +
          '<br><strong>You:</strong> <em>' +
          "Alright, Mrs. Bouchard. I know exactly what you're up to. I've collected enough evidence to throw you in jail for the rest of your life. (Laughter) No, jail would be too kind for what you're planning. The republic doesn’t appreciate activities that seek to upend their grasp over the colony. You probably know how serious this is. <br>" +
          '<br> Confess, and I might show a small strain of mercy! </em> ',
      );
      if (s.action11 === true) {
        html('<br><br><strong>Aria:</strong> ');
        el('em', {}, () => {
          text('Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(' is right. I can have a legion of guards here in less than 30 seconds. Speak!');
        });
        text(' ');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        s.quest_book = 5;
        html(
          '<br><br>' +
            " Mrs. Bouchard sighs. After a long moment of silence, she smiles back at you; but you're able to perceive a faint notion of fear in her face. The woman's calmness is still very impressive, considering the towering amount of evidence you've presented against her. <br>" +
            '<br><strong>Mr. Bouchard:</strong> ',
        );
        el('em', {}, () => {
          text('Alright');
          if (s.action11 === true) {
            text(', Chancellor');
          }
          html(
            ". You got me. I can beg for mercy and try to denounce whatever it is you've found out about me but I won't do that. I'm just one of The Yellow Queen's many servants. They'll manage without me. Everything is already set in motion. You're too late. Men will soon cease to be the Masters of Raana. The Empress, and the power vested in her by the avatar of The Yellow Queen is going to make sure of that. <br>" +
              '<br>' +
              " BUT you can still be a part of everything! It's not too late for YOU. Showing obedience to The Yellow Queen could land your family a fine position, with power beyond your wildest imaginations.  ",
          );
        });
        text(' ');
      } else {
        text(' ');
        include('Fail');
        s.quest_book = 4;
        html(
          '<br><br>' +
            " The old woman smiles back at you without even a strain of fear in her face. She looks at the evidence like they're just a set of common books. <br>" +
            '<br><strong>Mr. Bouchard:</strong> ',
        );
        el('em', {}, () => {
          text('Alright');
          if (s.action11 === true) {
            text(', Chancellor');
          }
          html(
            ". You got me. I can beg for mercy and try to denounce whatever it is you've found out about me but I won't do that. I'm just one of The Yellow Queen's many servants. Everything is already set in motion. You're too late. You, Sir, and all other Men will soon cease to be the Masters of Raana. The Empress and the power vested in her by the avatar of The Yellow Queen is going to make sure of that (laughter). The only useful thing you'll keep is your throbbing cock, while slaving under the yoke of the empress' followers. <br>" +
              '<br>' +
              " Why not just let it happen? It's inevitable. If you act on this, you'll be an enemy of The Yellow Queen. If you let us be, I, and the queen, will reward you with treasures and powers beyond your wildest imagination. I'll not go anywhere. This bookstore is my sacred mission. ",
          );
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>What do you mean, Diana? You are in no position to make demands.</em><br>' +
          '<br><strong>Mrs. Bouchard:</strong> ',
      );
      el('em', {}, () => {
        html(
          "Maybe I am? (smile). Well, for starters, if you choose to join the ever-growing army of the Yellow Queen, I'll deliver more of those vials you've collected. I think you'll find them quite useful. I can give you one every 50 days, sent to your household with uttermost discretion.  <br>" +
            '<br>' +
            " Your girl may continue working here and I'll treat her like I treat my own daughters. Think about it.",
        );
        if (s.quest_book === 5) {
          text(
            "I'll also send you a monetary compensation each day, as an additional token of appreciation from a servant of The Yellow Queen. And of course, all this will be our little secret. No one will know you're also a servant of Ikaanos', no, Raana's future lords (smile). Why don’t you think about it.",
          );
        }
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "(Laughter) You're really desperate to keep going, aren’t you? Okay, I've listened. It's up to me what happens next.</em>" +
          '<br><br><strong>Mrs. Bouchard:</strong> <em>Oh, it certainly is. But don’t be a fool.</em> ',
      );
      if (s.action11 === true && s.quest_aria <= 98) {
        s.ariabook = true;
        html('<br><br>');
        if (s.npc.av11.likesadist >= 60) {
          html(' <strong>Aria:</strong><div class="green">(Corruption check passed!)</div>');
          el('em', {}, () => {
            text(' (Whisper) Do what you want with this… crone, ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              '. I don’t think she\'s even remotely capable of "enacting" her sacred task. (Laughter) Although it doesn’t sound that bad, if you want my honest opinion.',
            );
          });
          text(' ');
        } else {
          html(' <strong>Aria:</strong><div class="red">(Corruption check failed!)</div>');
          el('em', {}, () => {
            text(" (Whisper) I know it's your mission, ");
            show(s.pcFirstName, '$pcFirstName');
            text(
              ', but I won\'t tolerate this cultist crone to continue her "sacred" task. Even if I doubt she\'s even remotely capable of overturning the society of Ikaanos. You know what to do.',
            );
          });
          html(
            '<br><br><strong>' +
              "As long as Aria's Corruption is below 60, she'll decrease her Affection (-2/day) toward you (down to Uninterested) until you decide to turn in all the evidence to the authorities.  </strong>",
          );
        }
        text(' ');
      }
      html('<br><br><br>');
      el('center', {}, () => {
        el('div', { class: 'blink_me' }, () => {
          html('<strong>JOURNAL UPDATED!</strong>');
          s.missiontake = true;
        });
      });
      delete s.bookclue1;
      delete s.bookclue2;
      delete s.bookclue3;
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 24) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(
        " You decide to turn in the evidence against Diana Bouchard to one of the justice magistrate's helpers. <br>" +
          '<br> The woman reviews the evidence for almost an hour before saying: <br><br>',
      );
      el('em', {}, () => {
        text(
          "This is a solid case. Ikaanos is unfortunately plagued by cults and their unholy agendas – no wonder we've declared war against them. Your work will not go unnoticed, I promise you. Thanks, Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        text(". We'll act on this immediately.");
      });
      html(
        '<br><br><li><strong>Standing (Ikaanos):</strong> <div class="green">+1.</div></li><li><strong>' +
          'Location assignment (The Secret Garden) has been removed!</strong></li>',
      );
      for (t.book of values(s.npc)) {
        text(' ');
        if (t.book.dayblock === 3) {
          t.book.dayblock = 0;
        }
        text(' ');
      }
      s.faction.ikaanos.standing += 1;
      s.quest_book = 99;
      s.workbook = 1;
      html('<br><br>');
      t.credgain = 5000;
      include('MissionComp');
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.m2scaving === 25) {
    text(' ');
    if (s.quest_reds === 8) {
      text(' ');
      if (s.adpos === 0) {
        html(
          ' You ask one of the guards for an audience with the magistrate of South Redhaven.  <br><br><strong>' +
            'Guard:</strong> <em>' +
            "Ah. It's you again. Yeah, the magistrate's been talkin' about you. I'm happy you came, this problem is, ehm, a bit above our heads. Follow me.</em>" +
            '<br><br>' +
            ' The guard takes you to the office further down the hallway, where you catch the magistrate talking to another member of the militia. <br>' +
            '<br><strong>Magistrate:</strong> <em>' +
            '…and then head back and report immediately after your patrol, right? We don’t want that drunkard causing any more trouble.</em>' +
            '<br><br><strong>Militia man:</strong> <em>Yes, my Lord!</em><br><br>' +
            ' The soldier salutes and exits the room. Magistrate Earnshaw turns toward you with tired-looking eyes and says: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text('Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(". I'm happy you stopped by. I got something for you if you're interested?");
        });
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        html(
          " <strong>You:</strong> <em>Yeah. What was that? I'm ready if you need me.</em><br><br><strong>" +
            'Magistrate:</strong> <em>' +
            'Oh, nothing to worry about. Just the usual boatsman fishing for trouble. Nine out of ten calls we get here are about problems pouring in from the boardwalks. But we have that under control. I need you for something much more serious.</em>' +
            ' ',
        );
        if (t.ariahere === true && s.faction.ikaanos.state === 2) {
          html(
            '<br><br> The magistrate suddenly notices the presence of Aria Bianchi. <br><br><strong>' +
              "Magistrate:</strong> <em>Oh. The Chancellor! What a surprise. I'm honored by your presence.</em> ",
          );
          s.action11 = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.adpos === 2) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          if (s.action11 === true) {
            text("Don’t mind her. She's on a field expedition (smile).");
          }
          text(" Alright, let's hear it.");
        });
        text(' ');
        if (s.action11 === true) {
          text('Aria chuckles without commenting your words.');
        }
        html('<br><br><strong>Magistrate:</strong> ');
        el('em', {}, () => {
          if (s.action11 === true) {
            text('Alright (laughter). Understood. Okay.');
          }
          text(
            " These past two days, we've been terrorized by a huge wrool cat that's occupying a large cave in the tree-clad areas between South Redhaven and Raikan. The Raikan militia isn’t interested in dealing with this animal and I've discussed the matter with the captain at Hamilton Fort and they're occupied elsewhere, saying that it's our duty to put the beast down. As I've said before, we're quite limited on funds down here but I intend to show the captain that we're competent enough to deal with it. Can you help me with this problem?",
          );
        });
        text(' ');
      }
      text(' ');
      if (s.adpos === 2) {
        html(
          '<br><br><strong>You:</strong> <em>' +
            "I'll see what I can do. Give me the location and I'll check it out.</em><br><br>" +
            ' The Magistrate moves over to a large table and points out the location of his "problem" on a huge map over Ikaanos. <br>' +
            '<br><strong>Magistrate:</strong> <em>' +
            "I have to warn you, though. This is a wrool Alpha. It's a 600-pound beast that could easily shred a soldier to pieces. You have to amass a war party of mercenaries if you're even going to stand a chance against this monster. Report back here when you've dealt with it. There's a two-thousand-dollar reward waiting for you.</em>" +
            '<br><br>',
        );
      }
      text(' ');
      if (s.adpos === 3) {
        html(' <strong>You:</strong> <em>Got it! Thanks, Magistrate.</em><br><br><strong>Magistrate:</strong> ');
        el('em', {}, () => {
          text('(Smile) Good luck, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('.');
        });
        html('<br><br>');
        t.questname = 'Redhaven Adventures II';
        include('QuestStart');
        text(' ');
        s.quest_reds = 9;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.m2scaving === 26) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      s.stampoints -= 1;
      html(
        ' After a short walk down toward Bustler\'s creek, you\'re standing in front of three ancient pillars, known as "The Uwlak Tribal Stones". <br>' +
          '<br>',
      );
      if (s.aca >= 60) {
        html(
          '<div class="green">Academics check passed (60+)!</div>' +
            ' The Uwlak tribe was a gathering of first-wave hunters that occupied these forests when USS Seneca arrived in 2230. While the official history books state that the tribe erected these stones in the mid-22nd century, other investigations claim that the monument is several thousand years old, similar to the famous Tancred Stone standing on the western banks of Red River. <br>' +
            '<br> The writings found on the monuments are also of a very peculiar nature. ',
        );
        t.occ = true;
        text(' ');
      } else {
        html(
          '<div class="red">Failed Academics check (60)!</div>' +
            " You don’t know much about these stones other than what's mentioned in popular history books. ",
        );
      }
      html(
        '<br><br>' +
          ' There are also four sarcophaguses lying about twenty yards away from the uwlak pillars. These stone coffins are from a much later date but have been pillaged long ago and are now empty. ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      html(
        ' You spend two hours studying the uwlak monument. The pillars are truly unique and you make sure to copy the texts for later studies. <br>' +
          '<br> Your <strong>Occult (+1)</strong> skill has increased! ',
      );
      s.occult += 1;
      text(' ');
      s.missiontake = true;
      text(' ');
      s.uwlakstudy = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 27) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.wroolgrowl = true;
      html(
        " It's not hard to spot the beast you've been tasked to take down. The gargantuan creature, its size comparable to fully grown bull, is standing proud in the clearing next to a nearby natural cave. <br>" +
          '<br>',
      );
      if (t.genmerc !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>We can probably sneak up a little closer. We need the element of surprise.</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.stealth = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.masterstealth;
      text(' ');
      if (s.followers >= 2) {
        s.chance -= 10;
      }
      text(' ');
      if (s.followers >= 4) {
        s.chance -= 20;
      }
      text(' ');
      s.chance -= s.skillroll;
      html(' You move through a thick bush of undergrowth and close in on the enormous animal. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " Fortunately, the beast doesn’t notice that you're sneaking up on it. You'll get the first initiative if you choose to engage the creature. ",
        );
      } else {
        text(' ');
        include('Fail');
        html('<br><br> Unfortunately, the beast notices your presence and jumps at you with surprising speed! ');
        s.amb = true;
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>Fuck! Here it comes! I'll take the flank!</em> ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 28) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' It takes less than three minutes to get an audience with the magistrate of Redhaven when you proclaim your will to speak with him. <br>' +
          '<br><strong>You:</strong> <em>' +
          'All done. That wrool cat is now food for the lizards. Lizards of the smaller kind, I hope, otherwise you know who to talk to (smile).</em>' +
          '<br><br> The magistrate smiles and lets out a sigh of relief.<br><br>',
      );
      el('em', {}, () => {
        text('Thank you, Mr. ');
        show(s.pcLastName, '$pcLastName');
        html(
          ". We got enough problems here on the streets. We're unfortunate to also have to deal with a wild jungle right on our doorstep. Good thing we Redhavenites can work together. <br>" +
            "<br> Here's your reward. Check back again anytime. I might have more work for you, my friend (WIP). ",
        );
      });
      html('<br><br>');
      t.reward = 2000;
      t.credgain = 300;
      s.quest_reds = 11;
      include('MissionComp');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 29) {
    text(' ');
    if (s.ishirloot1 === undefined) {
      text(' ');
      s.ishirloot1 = 1;
      text(' ');
      s.ishirloot2 = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing at the entrance of one of Ishir valley's many natural caves. <br><br>" +
          " Swaths of dungah moss cling to the cave's walls and you can feel a cold, damp wind coming out from the dark opening in front of you.  ",
      );
      if (t.anselhere === true) {
        html('<br><br>');
        t.ran = random(1, 5);
        html('<strong>Ansel:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Did I tell you I've visited this place before? It's shit-scary. There's a strange… thing inside. ");
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "I used to live around here back when I was younger. Ishir is a pretty decent freebooter hangout when there's not a monsoon goin' on.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('I could tell you so many stories about this place, man.');
          }
          text(' ');
          if (t.ran === 4) {
            text('This place gives me the creeps.');
          }
          text(' ');
          if (t.ran === 5) {
            text(
              'An old friend of mine, went by the name "Arri", used to live here back in the days. That was many years ago.',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " You're standing in a narrow, naturally shaped cavern corridor that leads deeper into the underground. <br>" +
          '<br>',
      );
      if (s.daycount <= 200 && s.daycount >= 50) {
        text("There's a faint light coming from a hole in the cave's ceiling.");
      } else {
        text("The Moons provide a very faint light from a hole in the cave's ceiling.");
      }
      s.action11 = true;
      html('<br><br>');
      if (s.ishirloot1 === 1 && s.quest_reds >= 10) {
        html(
          " There's a maimed corpse, severely decomposed, lying next to a big rock. The corpse is covered in huge bitemarks.  <br>" +
            "<br> There's a satchel of relatively unscathed belongings lying next to the body. ",
        );
        t.looto = true;
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(" <em>I guess we found the cat's food storage.</em> ");
        }
        text(' ');
      }
      text(' ');
      if (s.ishirloot1 === 2) {
        html(
          ' <strong>x1 combat knife added to Inventory!<br> x24 gold ore added to Inventory!<br>' +
            ' x1 Sledgehammer added to Inventory! </strong> ',
        );
        s.goldore += 24;
        text(' ');
        s.ownknife += 1;
        text(' ');
        s.ownsledge += 1;
        text(' ');
        s.take = true;
        text(' ');
        s.ishirloot1 = 3;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.action11 === true) {
        text(
          " After carefully navigating through the long, underground tunnel, you enter a naturally lit chamber that's obviously been worked by human hands long ago. Two pillars, cut from the bedrock, frame a primitive altar that doesn’t seem to be in use today.  ",
        );
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
        s.action11 = false;
        text(' ');
      } else {
        text(" You're standing in a naturally lit chamber with a primitive altar. ");
      }
      html('<br><br>');
      if (s.ishirloot2 === 1) {
        text(' You could spend some time searching through this room and study its architectural mysteries. ');
      }
      text(' ');
      if (s.ishirloot2 === 2) {
        text(' ');
        addhours(2);
        text(' ');
        s.daycount += 20;
        text(' ');
        s.missiontake = true;
        text(' The room is definitely man-made, probably constructed during the years right before ');
        action('The Severance', () => {
          s.history = 2;
          popup('History');
        });
        text(
          '. You spot several religious symbols relating to some form of Elder Cult worship – gleaming eyes, hieroglyphs similar to those found on the stargates and various paraphernalia that are common in elder sanctuaries.   ',
        );
        if (s.aca <= 59) {
        } else {
          html(
            '<br><br><div class="green">Academics check passed (60)!</div>' +
              ' You suddenly recall reading about this place somewhere, probably at The Academy. This must be one of the half-a-dozen temples built by the Modesto Tribe, a ',
          );
          action('first-wave', () => {
            s.history = 13;
            popup('History');
          });
          text(' faction that were later assimilated by the Ikaanians.');
        }
        text(' ');
        if (s.aca <= 99) {
          html('<br><br>Your <strong>Academics skill (+1)</strong> has increased! ');
          s.aca += 1;
        }
        text(' ');
        s.write = true;
        text(' ');
        s.ishirloot2 = 3;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 30) {
    text(' ');
    if (s.adpos === 0) {
      text(
        ' You make your way behind the McClung residence and knock on kitchen entrance door. There is no response. ',
      );
      if (t.dunhamhere === true) {
        html('<br><br><strong>Miss Dunham:</strong> ');
        el('em', {}, () => {
          text("This is so exciting. It'll be very interesting to see what she's found out about Joseph. ");
          if (s.broway >= 30) {
          }
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(
        ' You knock again, harder this time, and wait for another couple of minutes. Unfortunately, your loud knocks remain unanswered. ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(
          ' <em>' +
            "She's probably out on an errand. Maybe try again in a couple of hours? Or maybe we should try the front door, Commander?</em>" +
            ' ',
        );
      }
      html(
        '<br><br>' +
          " Suddenly, a young man appears at the stairs leading up to the patio, seemingly coming from The Gymnasium's barracks. He's dressed in simple clothes. ",
      );
      if (s.aca >= 50) {
        html(
          '<div class="green">Academics check passed!</div>' +
            ' - also carrying "Vanaar\'s thread" – the sign worn by novices of The Brotherhood of Ryzaan.',
        );
      }
      html(
        '<br><br><strong>Young man:</strong> <em>' +
          "Sorry, Sir. I don’t think anyone will open. You're one of Stacey's customers?</em> ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          'What the hell do you mean? Yes, I know Stacey McClung. You have any idea where she is?</em><br><br>' +
          '<strong>Young man:</strong> <em>' +
          '(Long pause) She was a troubled bird, Stacey, with a dangerous past. I guess… that past finally caught up with her.</em>' +
          '<br><br><strong>You:</strong> <em>Yes? Get to the point.</em><br><br><strong>Young man:</strong>' +
          ' <em>' +
          'A group of soldiers came, not even a day ago, led by a state magistrate. They took her. And ransacked her belongings. They loaded a cart with various items and returned not once but two times, filling the cart with more objects.</em>' +
          '<br><br> After a long pause, the man continues to speak in his slow, droning voice: <br><br><em>' +
          "I guess dabbling in the unknown has its price. But she was a lovely girl, Stacey, and I hope she'll be back soon. I knew… Or know, her well. I'm assigned as a caretaker here at The Gymnasium, making sure the girls are properly cared for. In some way, I also cared for Stacey, even if she was strong enough to take care of herself. Although I always told her that her profession was a dangerous path; a path that attracted evil powers – not only powers created by mankind, but also powers coming from eon-brooding forces that men should never dabble in.</em>" +
          ' ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>(Whispers) This guy's a nutcase. You sure we can trust him?</em> ");
      }
      s.quest_bro = 21;
      html('<br><br>');
      include('Journal');
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      addmins(6);
      text(' ');
      s.dayount += 1;
      html(
        ' <strong>You:</strong> <em>' +
          'Have you noticed anything strange lately? Odd… "men" skulking about? Strange visitors?</em><br><br>' +
          '<strong>Young man:</strong> <em>' +
          "(Laughter, Long pause) Sir, you are describing a common workday in the life of Stacey McClung. She did seem… more troubled than usual lately. I and Stacey had this tradition – once every two weeks, we'd climb the tower of her estate and sit on the rooftops, looking out over Ikaanos, counting stars, talking about distant worlds.  <br>" +
          '<br>' +
          ' Our last session, however, never happened. Which was a first. I’ve seen her moving about since then, visibly stressed, with a kind of dark unease settling in her expression. Not the usual exhaustion you get from long nights of work or an exciting expedition, either. This felt different. Heavier. Like she was carrying something she didn’t want to acknowledge. <br>' +
          '<br>' +
          ' (Theatrical gestures) She wasn’t herself. There was a tension in the way she spoke, the way she moved, always alert, always watching. At times she seemed almost afraid to be in her own house. I’ve never seen her like that before. Not Stacey. She’s usually so composed, so confident… the kind of person who fills a room without trying. But lately she looked less like the capable, independent woman I know and more like a frightened street urchin trying to stay out of sight. <br>' +
          '<br>' +
          ' I’m sorry I can’t offer anything more concrete. (Long pause) Stacey has always been careful about what she shares regarding her work. Almost deliberately so.</em>' +
          '<br><br>' +
          ' The man suddenly stops speaking and lifts his gaze toward the trees lining the shared garden behind the surrounding mansions. His eyes linger there, unfocused, as if he has drifted somewhere far beyond the conversation. ',
      );
      if (s.med >= 30) {
        html(
          '<br><br><div class="green">Successful Medicine skill check!</div>' +
            ' His dilated pupils and the faint, rhythmic sway of his posture all point toward denaar intoxication. The droning quality of his voice and the overuse of words are also consistent with prolonged exposure, suggesting his perception and memory of recent events may be chemically influenced.',
        );
      }
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text('Alright.');
        if (s.med >= 30) {
          text(' Ehm…');
        }
        text(' Thank you.');
      });
      html('<br><br><strong>Young man:</strong> ');
      el('em', {}, () => {
        text('(Bows deeply) No trouble at all. Happy to be of service. ');
        if (t.ariach === true) {
          text(
            "(Over-confident smile) OH! I didn’t notice. (Laughs) My mind must've been in other places. The Chancellor! An… honor to meet you.",
          );
        }
      });
      text(' ');
      if (t.ariach === true) {
        html('<br><br><strong>Aria:</strong> ');
        el('em', {}, () => {
          text('The pleasure is mine. Alright, ');
          show(s.pcLastName, '$pcLastName');
          text('. I think that was all?');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 31) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        " You're forced to spend nearly thirty minutes in the waiting area before you're finally summoned into the office of one of the magistrates. <br>" +
          '<br><strong>Magistrate:</strong>',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ariach === true) {
          text(
            " I'm so sorry to have kept you waiting, Chancellor. If the goons had told me it was you, I would've hurried (blushing face). So. How can I help you?  ",
          );
        } else {
          text(' Yes, how can I help you');
          if (s.mcpower >= 50) {
            text(', Mr. ');
            show(s.pcLastName, '$pcLastName');
          }
          text('? ');
        }
        text('  ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        ' <strong>You:</strong> <em>' +
          "I have a few questions regarding a certain Stacey McClung. My understanding is that she was taken into custody by the authorities several days ago. I'd like to know the charges against her, as well as her current place of residence... if that's still the appropriate term.</em>" +
          '<br><br><strong>Magistrate:</strong>',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ariach === true) {
          text(
            " Oh. Of course, my Lord, and Chancellor. Let me get her papers. The name is familiar. I believe her record recently passed through my office. Hold on. And you won't have to wait long this time, honorable Chancellor. Again, I'm terribly sorry.  ",
          );
          t.info = true;
          text(' ');
        } else {
          text(' ');
          if (s.mcpower >= 50) {
            text('Hmm… Well, I guess I could be of service, ');
            show(s.mctitle, '$mctitle');
            text(". I'll go get her papers. Wait here, I'll be right back (smile). ");
            t.info = true;
          } else {
            text(
              "Miss Stacey McClung? Hmm. That name is familiar. I handled her case just the other day. I can't give out any information I'm afraid, that would be against the rules. All I can say is that she's been sentenced for asset violations. The cost involves… herself, and she's been transferred to the Slave Gallery in Crystal Hills. That's the official information, and unfortunately the only information I can give.",
            );
          }
          text(' ');
        }
        text('  ');
      });
      text(' ');
      if (t.info === true) {
        html(
          '<br><br> The magistrate returns after a couple of minutes, holding a thin paper folder. <br><br>' +
            '<strong>Magistrate:</strong> <em>' +
            'Alright, let\'s have a look... Yes, Stacey McClung. According to the records, she was charged with asset violations. It appears her estate accrued what is classified as "additional debt" – far beyond her ability to repay. Claim number 33BC. Total liability: two million dollars.</em>' +
            '<br><br><em>' +
            "A considerable sum, I must say. Why, that's enough to fund a decade of revelry at The Orient.</em>" +
            '<br><br> She lets out a dry chuckle as she scans the file. <br><br><strong>Magistrate:</strong> <em>' +
            'As a result, her assets have been seized and transferred to her creditors. Miss McClung herself was declared collateral under the terms of the claim and has since been listed for sale through the Slave Gallery in Crystal Hills.</em>' +
            '<br><br> The magistrate taps a finger against the document before sliding it across the desk. <br>' +
            '<br><em>Everything we have on the matter is contained in these records.</em> ',
        );
        if (t.ariach === true) {
          html(
            "<br><br> Aria: <em>That's outrageous, Magistrate. Who filed this claim? And when was it filed?</em>" +
              '<br><br>' +
              " The color drains slightly from the Magistrate's face as she glances back at the documents. <br><br>" +
              "<strong>Magistrate:</strong> <em>I... I couldn't tell you. Not with any certainty.</em><br><br>" +
              ' She nervously adjusts a stack of papers on her desk before continuing: <br><br><em>' +
              'To be honest, the entire matter strikes me as unusual. Not illegal, mind you, at least not on paper, but unusual. If someone manipulated the process, they covered their tracks exceptionally well.</em>' +
              '<br><br>' +
              " The magistrate's eyes linger on the debt certificate and you notice a slight tremor running through her hands before she says: <br>" +
              '<br><em>' +
              "The claim itself is immaculate. Every signature is in place. Every authorization has been approved. Every seal is authentic. We haven't done anything wrong, here, Chancellor. Yet... it almost looks too perfect. As if the document was drafted yesterday and somehow inserted into records that should have been years old.</em>" +
              '<br><br> She lowers her voice and continues: <br><br><em>' +
              'That alone is strange. Debt files this large are usually worn from years of disputes and legal challenges. This one appeared fully formed and uncontested.</em>' +
              '<br><br>' +
              ' The magistrate quickly straightens in her chair, as though regretting having said even that much. <br>' +
              '<br><strong>Magistrate:</strong> <em>' +
              'But none of this falls under my jurisdiction. I merely review the paperwork and sign the enactment orders. The claim was approved long before it reached my desk. I had no involvement in the investigation or the seizure proceedings.</em>' +
              '<br><br> She shakes her head: <br><br><em>' +
              "Miss McClung is now under the care of another department. If you intend to help her, I would advise you not to waste time questioning me. She could be sold at any moment. For all I know, she's still awaiting auction at The Gallery... or she's already been purchased and shipped off to the estate of some Slave Lord in a distant barony.</em>" +
              '<br><br> Her expression turns grim: <br><br><em>' +
              'Once that happens, finding her becomes considerably more difficult.</em> ',
          );
        }
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text("Alright. Thank you. That's probably all I need to know. ");
          if (t.ariach === true) {
            text('(Glance at Aria) I don’t think we should spend any more time here, Chancellor.');
          }
        });
        text(' ');
      }
      html('<br><br>');
      s.quest_bro = 22;
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 32) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " As you step into your domain and shut the doors behind you, the tension Stacey has been carrying finally breaks. She lets out a long, shaky sigh – equal parts relief and despair. She's close to tears, but manages to hold herself together, looking up at you with only the faintest semblance of composure. <br>" +
          "<br><strong>Stacey:</strong> <em>Those fucking bastards. I can't… I can't believe it.</em><br><br>" +
          '<strong>You:</strong> <em>You know who did this?</em><br><br>' +
          ' Stacey walks up to the old oak tree and leans toward it, obviously exhausted. <br><br> Stacey: <em>' +
          "I don't think it takes a genius to figure out who's behind this absolute fucking mess. Sorry about my language, but I'm furious right now.</em>" +
          '<br><br> Stacey pauses again in a desperate attempt to control her emotions. <br><br><strong>' +
          'Stacey:</strong> <em>' +
          'Things started getting strange shortly after I began digging into the Atlow expedition and the people who sponsored that "so-called" failed adventure. One day, a really creepy man showed up at my office claiming he had artifacts for sale. He never threatened me directly, but the message was clear enough. He knew what I was investigating, and he wanted me to stop.</em>' +
          '<br><br><em>' +
          "After that, I kept feeling like I was being watched. On my way to Hamilton Square, I'd catch glimpses of people lingering where they shouldn't be. Shadows at street corners. Cloaked figures standing in alleys. Maybe some of it was paranoia, but not all of it.</em>" +
          '<br><br><em>' +
          "Then one morning, just before dawn, five Skyguard officers kicked in my front door. They were led by this old magistrate who couldn't stop laughing the entire time. They didn't give me a chance to explain anything. Didn't even let me get properly dressed. They dragged me out of my own home, threw me into a cart, and hauled me off to a cell in Hamilton Jail.</em>" +
          '<br><br><em>' +
          'Less than twelve hours later, I was standing naked and terrified at that disgusting slave market in Crystal Heights, being inspected like a piece of livestock by complete strangers.</em>' +
          "<br><br> (Faint sob) Fuck… It's over. It's all fucking over.  <em> </em>",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.staceyspec1 = 1;
      text(' ');
      s.staceyspec2 = 1;
      text(' ');
      s.staceyspec3 = 1;
      html(
        ' You: <em>' +
          "Alright. But what happens now? I still think we should follow my brother's trail. Whatever he uncovered, it's connected to all of this.</em>" +
          "<br><br><em>This ISN'T over. Not by a long shot.</em><br><br>" +
          " Stacey pauses for a second before responding with a tone of resignation in her voice – a tone that is very unfamiliar with the Stacey you've come to know: <br>" +
          '<br>',
      );
      el('em', {}, () => {
        text("I don't know, ");
        show(s.pcFirstName, '$pcFirstName');
        text(". At this point, that's entirely up to you.");
      });
      html(
        '<br><br> She lowers her gaze for a moment. <br><br><strong>Stacey:</strong> <em>' +
          "I... don't think I want any part of this anymore. Your brother... Damn it. Whatever he was searching for, whatever he stumbled across, it earned us some very powerful enemies. Powerful enough to erase everything I've built with nothing more than a signature and an official seal.</em>" +
          '<br><br><em>' +
          "I can still help you, of course. Maybe I don't have much choice now. But if you're asking for my advice, I'd tell you to walk away from this while you still can.</em>" +
          '<br><br> After a brief pause, she shifts uncomfortably: <em>' +
          "And about this whole property situation... Is there any chance you could put an end to it? I'll pay you back. Not just financially, either. You'll have my loyalty – whatever path you decide to take from here.</em>",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          'You speak of these "powerful people" that "eradicated" your family\'s good name. You must\'ve investigated leads that touched on some pretty serious matters. I think it\'s best for you to stay as my slave. If not for paying me back, at least for keeping yourself safe. It would probably look suspicions if I released you. We can talk about setting you free once everything has settled.</em>' +
          '<br><br>' +
          ' Stacey nods, too tired to even run a case that could make you consider reinstating her freeborn status. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "I understand. I'll continue to be your slave. Maybe it's best that way. Anyway. I'm dead-tired. You got a room somewhere I can sleep? Or a bunk? And I really need to get out of these awful clothes. If you could even call them \"clothes\".</em>" +
          ' ',
      );
      s.npc.av45.status = 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Of course, you don’t even have to ask that, Stacey. I'll get the papers ready right away. You'll live under my household as a servant for as long as you want.</em>" +
          '<br><br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        text("Thank you. Again. You're the best, ");
        show(s.pcFirstName, '$pcFirstName');
        text(
          '. Just let me know if you need my help. In any way possible. Soo… I\'m dead-tired. You got a room somewhere I can sleep? Or a bunk? And I really need to get out of these awful clothes. If you could even call them "clothes".',
        );
      });
      html(
        "<br><br> Stacey's <strong>Affection (+5)</strong>, <strong>Respect (+2)</strong> and <strong>" +
          'Happiness (+5)</strong> have increased! ',
      );
      s.npc.av45.masterlove += 5;
      text(' ');
      s.npc.av45.respect += 2;
      text(' ');
      s.npc.av45.happiness += 5;
      text(' ');
      s.npc.av45.status = 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1 || s.adpos === 2) {
      html('<br><br>');
      include('Journal');
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "And Stacey, you don't have to worry anymore. We've got this under control. You're safe here. These walls, my people, my legacy – they'll protect you. Nobody is taking you from me.</em>" +
          '<br><br>' +
          " A faint smile appears on her face, the first genuine one you've seen since rescuing her from the slave gallery. <br>" +
          '<br><strong>Stacey:</strong> <em>' +
          "Thank you. And I do want to see this through. I want to make it to the other side of this storm and find out what's waiting for us there.</em>" +
          '<br><br> She takes a deep breath and straightens her posture slightly before continuing: <br><br>',
      );
      el('em', {}, () => {
        text('I promise you, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". I will never, ever give up. I'm just... a little shaken right now. Give me a couple of days, and I'll be back in the saddle.",
        );
      });
      html(
        "<br><br> Stacey's <strong>WILLPOWER (+3)</strong> and <strong>Affection (+1)</strong>" +
          ' toward you have increased! ',
      );
      s.npc.av45.masterlove += 1;
      text(' ');
      s.npc.av45.willpower += 3;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 33) {
    text(' ');
    t.ran = random(1, 4);
    text(' ');
    t.ranloc = either(
      'Hamilton Square',
      'Redhaven',
      "Dunner's Crust",
      'Ishir Valley',
      'Upper Westside',
      "Imogen's Barrow",
      'Darkmere',
      "Preacher's Pond",
      'Rutte',
      'Ashbury',
      "Feeder's Canyon",
      'Lake City',
      'Elden Downs',
      'Carrowdore',
      'Espen',
      'Wiltonshire',
      'Barony of Eledir',
      'Barony of Bellemme',
      'Hora',
      'Damper Hollows',
    );
    text(' You take Stacey over to your office where she presents her findings regarding ');
    show(s.quest_staceyname, '$quest_staceyname');
    text('. ');
    if (s.npc.av45.wear === 'naked') {
      html('<br><br>');
      if (s.npc.av45.likesadist <= 39) {
        text(" The girl looks a bit uneasy, probably because she's currently not wearing any clothes. ");
        t.nude = 1;
        text(' ');
      } else {
        text(
          " You're having trouble concentrating as the young woman is standing completely naked in front of you – a predicament she also seems to enjoy. ",
        );
      }
      text(' ');
    }
    html('<br><br><strong>Stacey:</strong> ');
    el('em', {}, () => {
      text('  ');
      if (s.quest_stacey2 === 0) {
        text(' ');
        t.ran22 = random(1, 8);
        text(' ');
        if (t.nude === 1) {
          text('(Blushing) ');
        }
        text(' ');
        if (t.ran22 === 1) {
          text('Alright, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            '. I have it. This unique artifact, which was favored among its last owners, has been buried for at least one hundred years. Will be really exciting to finally "dig it up" (smile).',
          );
        }
        text(' ');
        if (t.ran22 === 2) {
          text(
            'I was just about to hand this over to you. Look, I\'ve searched far and wide, in several different libraries. Someone wanted this "sacred" piece to remain hidden. I don’t know why but we\'ll probably be able to find out once we can lay our hands on it.',
          );
        }
        text(' ');
        if (t.ran22 === 3) {
          text(
            'This one took some time to track down. We should be careful. I don’t think its last… or current owners want it found. I got the last lead over at Town Hall and… I dunno, it felt as if I was being watched. Probably just my usual paranoia. ',
          );
        }
        text(' ');
        if (t.ran22 === 4) {
          text(
            'I finally found it. In an old book detailing the wars between Hakusan and a lost tribe during The Dark Ages. We should be careful. Some things I found point to a… curse involving this object. If you believe in that sort of stuff. Probably nothing to worry about.',
          );
        }
        text(' ');
        if (t.ran22 === 5) {
          text(' ');
          if (s.faction.his.standing >= 10) {
            text(
              "Okay. I think we have everything we need to start the expedition. I've spent most of my days up at The Historical Society. They're really helpful, providing me with books that are not part of the public library. I found some really interesting clues in one of those texts.",
            );
          } else {
            text(
              'Alright. I think I know where to start. I uncovered some really interesting information up at the Historical Society. Unfortunately, we\'re not "good enough" to access their private libraries but this girl knows how to scramble a few eggs, if you know what I mean.',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran22 === 6) {
          text(' Okay. I think we have everything we need to start. ');
          if (s.faction.his.standing >= 10) {
            text(
              "Mr. Barlow up at The Historical Society has been really helpful. And not in a creepy way for once. They like us… Or you, at least, so they've been really helpful.",
            );
          } else {
            text("I've uncovered some really interesting books related to the last owner of this specific relic and ");
            if (s.weatherroll <= 4) {
              text('her');
            } else {
              text('his');
            }
            text(' doings right before it was officially lost.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran22 === 7) {
          text(
            "After much investigations, I think we're mature enough to get this horse going. I uncovered some clues from an old colleague of mine that point to some interesting locations regarding this relic. We have everything set up for a really, really grand adventure.",
          );
        }
        text(' ');
        if (t.ran22 === 8) {
          text(
            "Alright. I've found what we need. At least I hope so. I put together some clues from The Historical Society and the public archives at Town Hall. It's very, very interesting. This relic has obviously had a pretty bumpy ride for the past century. ",
          );
        }
        text(' ');
      }
      text('  ');
      if (s.quest_stacey2 === 1) {
        text(' ');
        if (t.ran === 1) {
          text(
            "Well… You probably know how this artifact has been used. My guess is a depraved cult, whose name is lost in time. It's worth considerably more than the material used to craft it so the thing would probably bring us a hefty sum if we find the right buyer.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'So… This… interesting piece was apparently used by an old cult in extremely advanced sexual rituals. I think they were connected to Yidhra worship but I haven’t been able to fully understand its importance. Highly valuable, however. At least if we find the right buyer.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'This… Ehm, piece of "equipment" used to make women shake from fear – at least the women involved in whatever cult that produced it. Yes. ',
          );
          show(s.quest_staceyname, '$quest_staceyname');
          text(
            ' was apparently the most sacred paraphernalia, for the use of a better word, of a sex cult that got dissolved by the second republic about 30 years ago.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'This… thing was once a cherished object up at The Mastersphere. We\'re talking over a century ago; used in wild orgies by a group whose name seems to have faded into obscurity. The size is… Wow. Unimaginable… So I guess it was more of a decorative piece than actually something that was "used", if you know what I mean. ',
          );
          if (s.npc.av45.likesadist <= 39) {
            text('(blushing)');
          }
        }
        text(' ');
      }
      text('  ');
      if (s.quest_stacey2 === 2) {
        text(' ');
        include('RanMale');
        text(' ');
        if (t.ran === 1) {
          text('Alright, ');
          show(s.npc.av45.callname, '$npc.av45.callname');
          text(". This weapon I've been searching for was obviously used by a fabled hero of Ikaanos called ");
          show(t.name, '_name');
          text(' ');
          show(t.surname, '_surname');
          text('. He lived in what is now ');
          show(t.ranloc, '_ranloc');
          text(
            ', about a century ago, acting just like any other warlord during that dark age. What sets him apart from all the other neighboring warlords is this artifact, which has kept him from vanishing into obscurity. ',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text('Alright. This weapon was used in a famous battle in ');
          show(t.ranloc, '_ranloc');
          text(', wielded by a warlord named ');
          show(t.name, '_name');
          text(' ');
          show(t.surname, '_surname');
          text(
            ". Just like most weapons of that time, yeah, we're talking at least two centuries ago, this one was also surrounded by an air of mystery; curses, Godly powers… You name it. Enough obscurity to bring us a hefty sum of cash or at least some proper acknowledgement.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('So… I finally manage to crack it. This weapon was used by a Spheremaster, Mr. ');
          show(t.surname, '_surname');
          text(
            ", who lived up at The Mastersphere about 50 years ago. It has an air of legendry around it, and could bring us a rather big sum of cash. Although I'd personally say it belongs in a museum. Down ON the surface of Raana.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "Alright. Here it goes. This sacred weapon was used by a long-dead cult that lived in Ikaanos some 150 years ago. Apparently for… ritual sacrifices. So it's bound to carry some souls to its steel, if you know what I mean. These types of weapons, which are surprisingly common, always have a buyer (wink).",
          );
        }
        text(' ');
      }
      text('  ');
      if (s.quest_stacey2 === 3) {
        text(' ');
        if (t.ran === 1) {
          text(
            "Okay. I've uncovered some strange legends related to this object. According to an old book, it's apparently imbued with dark forces tapped from the deep wells of Raana's interior. I dunno if you believe in all that but we should tread carefully if you decide to follow the last leads I found. If not for fear of \"dark forces\", at least take the possibility of dangerous cults into consideration.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Alright. Finally. This one took some time. I've been all over Ikaanos searching for clues. We're dealing with a powerful artifact here, a legendary item that's been on many occultists' radars for at least half a century. Imagine the money it could bring us. (Short pause) Although I'd say it belongs in a museum and not in the hands of some ill-witted ritualist. ",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "(Sigh) You couldn't imagine what I've gone through to uncover the secrets of this relic. It was apparently the centerpiece of a large and well-known sect, at least well-known for people dabbling in the occult, and is said to contain powers harvested from the interior of Raana; something about a \"well\" that's now sealed in the Whitehaven area.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "Wow. Hunting for this relic has been a… thrilling experience. I've searched through libraries, travelled across Ikaanos and talked to at least a dozen people. (Whisper) And lately, I think I've been followed. Yeah. I have a bad feeling about this. But that's part of the chase, right? The thrill (smile)! ",
          );
          if (s.npc.av45.likesadist <= 49) {
            text("It's like a denaar rush.");
          } else {
            text("It's like that feeling of getting hammered by a large cock until you forget who you are.");
          }
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
      if (s.quest_staceyloc === 20) {
        html(
          "Anyway, it's not far away. The location should be somewhere in Hamilton Square. In the more desolated parts of that district. <br>" +
            "<br>Gear up. I'm ready anytime.",
        );
      }
      text(' ');
      if (s.quest_staceyloc === 25) {
        html(
          "Anyway, we won't be going on any long adventure to uncover it. The relic is close. Down in South Redhaven. <br>" +
            "<br> Gear up. I'm ready when you are.",
        );
      }
      text(' ');
      if (s.quest_staceyloc === 29) {
        text(
          "Soo… About its location. I've tracked it to somewhere down in Ishir Valley. It won't be a long journey. I'd still advice you to bring a good weapon. You never know, right?",
        );
      }
      text(' ');
      if (s.quest_staceyloc === 30) {
        html(
          "Anyway, I've tracked it down to the Academy streets of Whitehaven. Got a few addresses we can look at. I'll know where it is once we see it.<br>" +
            '<br>',
        );
        if (s.daycount >= 200) {
          text("Let's go! Or do you wanna wait until tomorrow?");
        }
      }
      text(' ');
      if (s.quest_staceyloc === 40) {
        text(
          "I've tracked the item to a place in Crow's End, north from here. Should just be a short trek through the safer parts of Ikaanos. I cannot guarantee our safety once we get to the location, however, so bring a good rifle. Just in case.",
        );
      }
      text(' ');
      if (s.quest_staceyloc === 45) {
        html(
          "Anyway. It's said to still be inside the walls of Ikaanos. Up at Procoms, to be more exact. On the other side of the city. <br>" +
            "<br>I'm ready anytime, Sir.",
        );
      }
      text(' ');
      if (s.quest_staceyloc === 58) {
        text(
          'And the relic is supposedly pretty close – in The Wetlands of Marston Swamps. In this case, close doesn’t mean safe, so bring a good revolver. We might need it.',
        );
      }
      text(' ');
      if (s.quest_staceyloc === 65) {
        html(
          "It's pretty close – somewhere in Marston Avenue. Alright, I'm ready whenever you are. <br><br>" +
            "Oh, and you'd better bring a good rifle.",
        );
      }
      text(' ');
      if (s.quest_staceyloc === 80) {
        html(
          "Anyway, the relic is hidden somewhere in Raikan – the Hakusan district of Ikaanos. That place is a labyrinth of old houses and temples so it might take a while to track down its exact location. But I'll know once we get there.<br>" +
            "<br> I'm ready when you are.",
        );
      }
      text(' ');
      if (s.quest_staceyloc === 100) {
        html(
          "In order to get to the location of where the relic is supposedly hidden, we need to leave the city and head for Imogen's Barrow. We should reach it in a few hours so it's not like it's far away or anything. <br>" +
            '<br>Always good to bring a good revolver, though. And don’t forget extra ammo this time.',
        );
      }
      text(' ');
      if (s.quest_staceyloc === 105) {
        text("The relic is supposed to be somewhere in the forests east of Preacher's Pond. ");
        if (s.npc.av45.likesadist <= 39) {
          text("It's not related to that rapist warlord living there, but probably still somewhere on his estates.");
        }
        html(
          ' I have an old map so we can probably track it down fairly easy. <br><br>' +
            'Gear up, Sir, and don’t forget to bring your gun. ',
        );
      }
      text(' ');
      if (s.quest_staceyloc === 110) {
        html(
          "We're going to Darkmere Hollows, that's where the last lead points to. We should be able to deduce its location fairly easy unless we run into trouble. <br>" +
            "<br>I'm ready. Just say when!",
        );
      }
      text(' ');
      if (s.quest_staceyloc === 111) {
        text(
          'Anyway, the last lead will take us out on a long expedition. We need to travel to the Corazon Jungles – preferably by boat. ',
        );
        show(s.quest_staceyname, '$quest_staceyname');
        html(
          " is supposedly hidden in an old bunker or cave about an hour's trek from an abandoned prison site that's close to the shores where we make land.<br>" +
            "<br>So… Gearing up right away? I'd advice you to bring some extra stims.",
        );
      }
      text(' ');
      if (s.quest_staceyloc === 120) {
        text(
          "Unfortunately, the relic is in a very remote location called Bela's Marsh. It's about a day's trek away, in the northern parts of The Red River Basin. We're talking about a big expedition here so bring some extra guards if you can spare them. ",
        );
      }
      text(' ');
      if (s.quest_staceyloc === 135) {
        html(
          "Anyway, the relic is supposedly somewhere in Silfren Woods – a huge forest area that's part of the great Celior jungles. We can be away for days so make sure to bring a lot of supplies. And a few extra riflemen wouldn't hurt. No idea what we might encounter out there.<br>" +
            "<br> I'm ready when you are. But we should plan this well. No need to rush.",
        );
      }
      text(' ');
    });
    s.quest_stacey = 200;
    html('<br><br><br>');
    include('Journal');
    text(' ');
  }
  text('  ');
  if (s.m2scaving === 34) {
    text(' ');
    t.color = either('yellow', 'brown', 'pink', 'black', 'dark', 'red', 'blue', 'violet', 'maroon', 'gray', 'green');
    text(' ');
    t.girlpro = either(
      'whore',
      'goldwalker',
      'mistress',
      'maid',
      'floor crawler',
      'mercenary',
      'nurse',
      'nanny',
      'blow-job expert',
      'slaver',
      'merchant',
    );
    text(' ');
    t.malepro = either(
      'mercenary',
      'male goldwalker',
      'slaver',
      'butler',
      'servant',
      'janitor',
      'guard',
      'warrior',
      'accountant',
      'librarian',
      'researcher',
    );
    text(' ');
    t.fampro = either(
      'slave trainers',
      'warriors',
      'mercenaries',
      'whore-house owners',
      'cultists',
      'researchers',
      'florists',
      'luxury prostitutes',
      'academists',
      'politicians',
      'courtiers',
    );
    text(' ');
    t.liveplace = either(
      'Ikaanos',
      'Ikaanos',
      'North Ikaanos',
      'The Northern Baronies',
      'Lake City',
      'Westside Heights',
      'Myrdalen',
      'Redhaven',
      'Whitehaven',
      'Emerald City',
      'Kingsport',
    );
    text(' ');
    t.raikname = either(
      'Tanaka',
      'Sato',
      'Nakamura',
      'Kimura',
      'Ishii',
      'Fukuda',
      'Fujii',
      'Okamoto',
      'Fulito',
      'Eiwara',
      'Cumishi',
    );
    text(' ');
    t.oddhouse = either(
      'crematorium',
      'pumping station',
      'mansion',
      'sod house',
      'temple',
      'control station',
      'guard house',
      'oratory',
      'museum',
      'travelling agency',
      'pleasure house',
      'mansion',
    );
    text(' ');
    t.offhouse = either(
      "hunter's cottage",
      'pumping station',
      'cottage',
      'sod house',
      'temple',
      'guard tower',
      'bunker',
      "raider's den",
      'cave',
      'research station',
      'radio control station',
    );
    text(' ');
    t.offsite = either(
      'small pond',
      'flower-filled clearing',
      'beautiful pond',
      'large cliff',
      'large haal tree',
      'babbling brook',
      'beautiful meadow',
      'lush grove of trees',
      'strange-looking rock',
      'wrool cat skeleton',
      'charuck skeleton',
    );
    text(' ');
    t.cavename = either(
      'Burlow',
      'The Kidnapper',
      'Old Johnson',
      'Vetlanda',
      'Charcoal-Dave',
      'Misery',
      'Unsacred Hearts',
      'Pulmoor',
      'Kalamar',
      'Deepthrow',
      'Lost Cities',
      'Waterdeep',
      'Swords',
      'Sherwood',
      'Herne',
      'Baltimore',
      'Lost Friends',
    );
    text(' ');
    t.decor = either(
      'paintings',
      'masks',
      'graffiti',
      'children drawings',
      'esoteric symbols',
      'Aesir symbols',
      'religious symbols',
      'gang symbols',
      'wall-hangings',
      'amateur art',
      'obscene art',
    );
    text(' ');
    t.room = either(
      'dorm room',
      'hallway',
      'kitchen',
      'sleeping room',
      'foyer',
      'library',
      'primitive bedroom',
      'corridor',
      'passageway',
      'storage room',
      'training room',
    );
    text(' ');
    t.reli = either(
      'The Aesir faith',
      'Jesus Christ',
      'The Two Moons',
      'The Two Moons',
      'The Red Tide',
      'The Elder',
      'The Elder',
      'spiritual worship',
      'Allah',
      'an unknown cult',
      'The Moon Church',
    );
    text(' ');
    t.thing = either(
      'a broken table',
      'an old armchair',
      'an old box',
      'a whipping cane',
      'an old butt-plug',
      'a broken rifle',
      'a large painting',
      'a broken nanite lamp',
      'a used ammo mag',
      'a pile of used cartridges',
      'an old book',
      'a strange-looking chest',
      'an old cupboard',
      'a pile of books',
    );
    text(' ');
    t.smell = either(
      'diesel',
      'old fish',
      'rotting flesh',
      'incense',
      'leather',
      'an unusual oily substance',
      'something burnt',
      'diesel',
      'chemical substances',
      'perfumes',
      'grease',
    );
    text(' ');
    t.enemy = either(
      'a group of leather-clad warriors',
      'a group of cloaked men',
      'a group of armed men',
      'a group of odd-looking men, dressed in strange armor',
      'a large group of bearded men',
      'a group of sturdy men',
      'a group of cloaked men with scarred faces',
      'a group of pale-looking men',
      'a group of armed men',
      'a group of heavily-armed men',
      'a group of oddly-dressed men',
      'a group of strangely-dressed men',
    );
    text(' ');
    t.cavething = either(
      'a pile of bones',
      'a large chasm',
      'a set of alien-looking cave paintings',
      'an old fireplace',
      "an old prospector's camp",
      'a huge pile of charuck bones',
      'a set of rusty melee weapons',
      'a natural well',
      'a caved-in passageway',
      'a pile of human bones',
      'a set of amateurish cave-paintings',
    );
    text(' ');
    t.script = either(
      'a set of letters',
      'an old book',
      'several old books',
      'a notebook',
      'a letter',
      'a scroll',
      'an old script',
      'a book',
      'two books',
      'a set of notes',
    );
    text(' ');
    t.age = either('ten', '15', '25', '30', 'eight', 'twelve', 'five', '15', '15', '20');
    text(' ');
    t.direction = either('east', 'west', 'south', 'north');
    text(' ');
    t.number = either('two', 'three', 'five', 'six', 'seven', 'eight', 'three', 'five');
    text(' ');
    t.containers = either('chests', 'vases', 'amphoras', 'sarcophaguses');
    text(' ');
    t.container = either('chest', 'vase', 'amphora', 'sarcophagus');
    text(' ');
    t.wear = s.npc.av45.wear;
    text(' ');
    if (
      t.wear === 'naked' ||
      t.wear === 'harness' ||
      t.wear === 'harness2' ||
      t.wear === 'undies' ||
      t.wear === 'string' ||
      t.wear === 'lace'
    ) {
      t.staceynude = true;
    }
    text(' ');
    if (s.npc.av45.armorwear !== 'none') {
      delete t.staceynude;
    }
    text('  ');
    if (s.adpos === 0) {
      text(' ');
      t.ran = random(1, 3);
      text(' ');
      t.ran2 = random(1, 4);
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      if (s.stampoints >= 5) {
        s.stampoints -= 1;
      }
      text('  ');
      if (s.quest_staceyloc === 99999) {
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
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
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
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 20) {
        text(' ');
        if (t.ran === 1) {
          text(
            "You adventure into the less-frequented areas between Hamilton Square and Crow's End, where tall skyscrapers, too derelict to house any respectable companies, stand like monoliths from a bygone era.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'Stacey leads you into a narrow passageway between two skyscrapers in the central parts of Hamilton Square. This alley seems deserted, despite the rather busy streets just a stone-throw away.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "You and Stacey track down a derelict house standing in a narrow alley lodged between Redhaven and Hamilton Square. It's of a Pre-Severance nature, all boarded up and empty.",
          );
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text("Alright, Sir. This should be it. Go inside that door. I'll keep a lookout.");
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Hmm. This should be it. Not what I expected. Let's move inside once the streets outside are clear.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text('That was easy. (Laughter) Imagine. ');
            show(s.quest_staceyname, '$quest_staceyname');
            text(" has been under our noses all this time. Alright, let's move before a Skyguard patrol catches us. ");
            t.sky = true;
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Alright, ');
            show(s.pcFirstName, '$pcFirstName');
            text(". We've arrived. It should be past that door according to the last rumors I heard. IF dear Mr. ");
            include('RanMale');
            text(' ');
            show(t.surname, '_surname');
            text(' was right.');
          }
          text(' ');
        });
        text(' ');
        if (s.quest_aria >= 40 && t.ariahere === true && t.sky === true) {
          html(
            '<br><br><strong>Aria:</strong> <em>' +
              "Stacey… You don’t have to worry about the Skyguard. I'm with you. Although the excitement of skulking around in my own city is pretty cool (laughter).</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 25) {
        text(' ');
        if (t.ran === 1) {
          text(
            "You make it into the semi-abandoned parts of South Redhaven docks, walking past long rows of storage facilities built by large haalwood docks. It's eerily quiet here, despite the bustling boardwalks just a hundred yards to the east.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'You enter the Muslim-oriented parts of South Redhaven, just north of Red River Hill, and make your way into a large patchwork of derelict houses and abandoned storage facilities. ',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'After walking the famous boardwalks for a couple of minutes, Stacey heads into an abandoned alleyway that leads out to an old courtyard filled with barrels and various debris.',
          );
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            if (t.ran === 2) {
              text(
                'Most Muslims abandoned South Redhaven a couple of decades ago. The few remaining families down here are known to harbor secrets and strange valuables. Ah. Here it is. Through this door and then down a hatch of some sort. At least according to Mr. ',
              );
              include('RanMale');
              text(' ');
              show(t.surname, '_surname');
              text('. The one who gave me this lead.  ');
            } else {
              text(
                "You smell that? Fish. I've never much cared for it. A veggie stew or some poultry would make a date with me much easier (smile). Anyway. We're here. This wooden door. After you, Mr. ",
              );
              show(s.pcLastName, '$pcLastName');
              text('.');
            }
          }
          text(' ');
          if (t.ran2 === 2) {
            text("We're here. ");
            if (t.ran === 3) {
              text(
                "Behind these barrels. There should be a door somewhere. Ah. Look! It's hidden behind that curtain. Let's go.",
              );
            } else {
              text('Just need to find… Ah. There it is. See that hidden door behind those barrels? After you.');
            }
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Okay. We're here. According to my source, there should be a passageway somewhere that leads into a hidden chamber… Look, there, behind that curtain. Let's move!",
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Alright, ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              ". We've reached our destination. Through that door over there and then past a large corridor. You want me to go first (smile)?",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 29) {
        text(' ');
        if (t.ran === 1) {
          html(
            'Ishir valley is like a natural museum – filled with wonders created by men but also by the awesome powers of Raana itself. After a tedious, 30-minute walk through a densely forested area bordering the southern parts of Marston Swamps, your adventure party stops next to a large, man-made hill. <br>' +
              "<br> According to Stacey's last lead, given to her by a scavenger named ",
          );
          include('RanMale');
          text(' ');
          show(t.name, '_name');
          text(' ');
          show(t.surname, '_surname');
          text(", there should be an entrance on the mound's north side.");
        }
        text(' ');
        if (t.ran === 2) {
          html(
            "You follow Stacey up north, past a large network of natural caves, and enter a small valley that runs like a culvert between Raikan and Redhaven. Here and there, small concrete blocks and other signs of long-gone human populations are sticking out through the valley's thick undergrowth. <br>" +
              '<br>' +
              'After walking for another 15 minutes, Stacey suddenly stops at the entrance of a large bunker-like tunnel.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'After following a large creek for about 30 minutes, through dense thickets of trees and jagged stone-filled valleys, you stumble upon a strange-looking entrance that leads into a small, forest-covered hill. ',
          );
          s.action11 = true;
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text('This should be it. Are you excited, ');
            if (s.npc.av45.status === 10) {
              text('husband');
            } else {
              show(s.pcFirstName, '$pcFirstName');
            }
            text('? You can do the honors (smile). Go first, that is. ');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('(Panting and sweating) Alright. This is it. ');
            include('RanMale');
            text(' Mr. ');
            show(t.surname, '_surname');
            text(' wasn’t lying after all. This is one of the original leads.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "(Panting) That was one hell of a climb. Anyway. We're here. Let's head inside and see what marvels await us. ",
            );
            if (t.ran === 1) {
              text('Just need to find an opening.');
            }
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Alright. This is it. Are you ready? Let's head inside.");
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 30) {
        text(' ');
        if (t.ran === 1) {
          if (s.dayblock >= 190 && s.dayblock <= 210) {
            text('As the day turns to evening');
          } else {
            text('With a distant church bell sounding in the background');
          }
          text(' Stacey leads to through a labyrinth or old cobble-stoned alleyways until she reaches a ');
          show(t.color, '_color');
          text(' door inside an open courtyard.');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "After checking a hand-drawn map two or three times, Stacey finally leads you to one of the houses in the East Whitehaven area – home to many professors and wealthy students. The Academy's impressive building throws its shadow over you ",
          );
          if (s.dayblock <= 180) {
            text('while the sound of a distant church bell adds to the tense atmosphere.');
          } else {
            text('creating an atmosphere like that of a gothic novel – aided by the eerie shrieks of a nearby crow. ');
          }
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "After reaching the Whitehaven Plaza, Stacey continues past the historical society, entering the cobble-stoned and garden-rich streets of North Whitehaven. Here, she needs another 15 minutes of searching before you're finally standing in front of a derelict building.",
          );
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text('Alright, ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              '. This should be it. You have a nanite lamp on you? I lost all my gear when they confiscated my house. ',
            );
            if (s.npc.av45.days <= 25) {
              text('(Long sigh) Sorry. Still a fresh wound. Wasn’t meant to bring it up.');
            } else {
              text("But that's all history now.");
            }
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Here it is. You want me to go first, ');
            if (s.npc.av45.status === 10) {
              text('husband?');
            } else {
              text('or should my knight in shiny armor take the first blow? (smiling)');
            }
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Alright. This is the place. The last known location of ');
            show(s.quest_staceyname, '$quest_staceyname');
            text('. Make that nanite lamp ready. According to ');
            include('RanMale');
            text(' ');
            show(t.name, '_name');
            text(' ');
            show(t.surname, '_surname');
            text(", the one who gave us this lead, place's been deserted for over two decades. ");
          }
          text(' ');
          if (t.ran2 === 4) {
            html(
              "Oh, Whitehaven. What wonders do you have in store for us? This place… It's like an archeological site. Centuries of lost cults, eccentric collectors and wealthy professors who've decided to rather hide their artifacts than give it to a museum. <br>" +
                '<br> Anyway. Here it is. The last known location of ',
            );
            show(s.quest_staceyname, '$quest_staceyname');
            text(". I'll go first.");
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 40) {
        text(' ');
        if (t.ran === 1) {
          text(
            "You walk past Stacey's old home on your way through Crow's End. The girl stops for a minute and observes the building in silence. Her body language makes it clear that she doesn’t want to discuss it, a wish that is respected by the rest of her party. ",
          );
          if (t.budhere === true) {
            html('<br><br>Except for one member.<br><br><strong>Bud:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran2 === 1) {
                text('That was one Rad home, yo.');
              }
              if (t.ran2 === 2) {
                text('Damn, Stacey. I understand the loss, sis. Smoking place.');
              }
              text(' ');
              if (t.ran2 === 3) {
                text("What a smokin' place you had, Stacey. Damn unlucky.");
              }
              text(' ');
              if (t.ran2 === 4) {
                text("Oh, girl. I do understand why you're sad. I would've jumped if I lost this smoking place.");
              }
              text('  ');
            });
            html('<br><br>Stacey just sighs and shakes her head before continuing.');
          }
          html(
            '<br><br>' +
              "After another ten minutes of searching through the northern parts of Crow's End, you're finally standing in front of a ",
          );
          show(t.color, '_color');
          text(' colored house. It seems abandoned, with a thick grove of trees growing on the backside. ');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "You make your way towards the west and enter the famous avenues of Crow's End – dotted with long lines of mansions and towering townhouses. Stacey suddenly bolts into one of its many alleyways and continues through an overgrown park before stopping next to what looks like a deserted ",
          );
          show(t.oddhouse, '_oddhouse');
          text('.');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "Stacey moves away from the main streets of Crow's End and enters the apartment-dense neighborhoods that crest the lush Raven Woods. Here, she enters a large, overgrown park before stopping at a what looks to be a deserted ",
          );
          show(t.oddhouse, '_oddhouse');
          text('.');
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text(' ');
            if (t.ran === 1) {
              text("Alright. This has been deserted for a decade. There's a door on the other side. Let's go!");
            } else {
              text("We've made it. Here it is. I know about the family who used to live here. The ");
              include('RanMale');
              text(' ');
              show(t.surname, '_surname');
              text(" House. Let's move inside. There's a door over there. You see it?");
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 2) {
            if (t.ran === 1) {
              text("Let's enter from the back. ");
              if (t.budhere === true) {
                text('Stop laughing, Bud!');
              }
              text(' There should be a door somewhere that leads down to the basement.');
            } else {
              text(
                "We made it. I know this location from when I used to live here. Creepy place. Through that alley and then into a door. If I remember correctly. Let's go!",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text("We're here, Mr. ");
            show(s.pcLastName, '$pcLastName');
            text(". I'll go first. We have to hurry. ");
            if (t.ran === 3) {
              text('This ');
              show(t.oddhouse, '_oddhouse');
              text(' still has some activity so be careful. ');
            }
          }
          text(' ');
          if (t.ran2 === 4) {
            if (t.ran === 1) {
              text(
                'This house has so many rumors tied to it. We have to be careful. The neighbors to the east are really nosy. ',
              );
            } else {
              text(
                "Alright. Through here and then down a hatch – if the lead is right. I hope it's not a trap or anything. Although, that would make things a bit more exciting (smile). ",
              );
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 45) {
        text(' ');
        if (s.state === 0) {
          t.ran = 2;
          t.ran2 = 3;
        }
        text(' ');
        if (t.ran === 1) {
          text(
            'With the Great Mosque of Ikaanos towering above your heads, you make it into a desolated, sand-covered street that connects the modern Procoms with a half-forgotten world of old Pre-Severance houses, most of which have been abandoned for at least a century. ',
          );
        }
        text(' ');
        if (t.ran === 2) {
          html(
            "The eerie calmness of Procoms completely engulfs you as you make your way past the district's famous water reservoirs and into the crumbling housing areas. Except for occasional prayer calls coming from the minarets of the nearby mosque, Procoms is home to sleepy neighborhoods populated by tired factory workers. <br>" +
              '<br>' +
              'After another minute of walking, your party makes it into a narrow alleyway, following the map given to Stacey by a certain Mr. ',
          );
          include('RanMale');
          text(' ');
          show(t.surname, '_surname');
          html(', <em>the last</em> clue needed to unearth the whereabouts of ');
          show(s.quest_staceyname, '$quest_staceyname');
          text('.');
        }
        text(' ');
        if (t.ran === 3) {
          html(
            "Following Stacey's map, your adventure party makes a detour to the north, carefully walking between the oozing water reservoirs that make up a large part of the Procoms district. <br>" +
              '<br>' +
              'After a good, 15-minute stretch, you finally arrive at an overgrown park, dotted with strange-looking buildings.',
          );
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            if (t.ran === 1) {
              text(
                "This is The Dowager District. Used to be run by a prominent widow in the early 22nd century. And there's her old and for some strange reason very famous ",
              );
              show(t.oddhouse, '_oddhouse');
              text(". It's where we're heading. I'll go first.");
            } else {
              text("We've made it. It's that strange-looking ");
              show(t.oddhouse, '_oddhouse');
              text(
                ". There's a door somewhere. Hidden behind a large pile of debris. I'll go and clear it. Make that nanite lamp ready, ",
              );
              show(s.pcLastName, '$pcLastName');
              text('.');
            }
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Alright. You see that ');
            show(t.oddhouse, '_oddhouse');
            text("? That's our target. Make yourself ready. I'll try to find an entrance.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("We made it. And there's the door standing in our way. You see it? The ");
            show(t.color, '_color');
            text(' one? Make that nanite lamp of yours ready.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Okay. This is it. That passage over there. The ');
            show(t.color, '_color');
            text(" one. It's our goal according to the information I was given.");
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 58) {
        text(' ');
        if (t.ran === 1) {
          text(
            'After following one of the many creeks that burrows itself through the water-infested lands of Marston Swamps, your party ends up next to a derelict building, supposedly an old ',
          );
          show(t.oddhouse, '_oddhouse');
          text(' according to the leads provided by Stacey.');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "It takes a good 30-minute walk before your party ends up in a thicket of trees that were pointed out by Stacey's contact ",
          );
          include('RanGirl');
          text(' ');
          show(t.name, '_name');
          text(', a ');
          show(t.girlpro, '_girlpro');
          text(' belonging to a ');
          include('RanMale');
          text('Mr. ');
          show(t.surname, '_surname');
          text('. Hidden inside the grove is a Pre-Severance ');
          show(t.oddhouse, '_oddhouse');
          text(', the last known location of ');
          show(s.quest_staceyname, '$quest_staceyname');
          text('.');
        }
        text(' ');
        if (t.ran === 3) {
          text('You make several detours before finally ending up at a moss-covered, pre-Severance ');
          show(t.oddhouse, '_oddhouse');
          text(', the last known location of ');
          show(s.quest_staceyname, '$quest_staceyname');
          text('. This is the place pointed out by ');
          include('RanMale');
          text(' ');
          show(t.name, '_name');
          text(' ');
          show(t.surname, '_surname');
          text(', a famous ');
          show(t.malepro, '_malepro');
          text(", who's also an old friend of Stacey McClung.");
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text(' ');
            if (t.ran === 3) {
              include('RanMale');
              text(' Here. Mr. ');
              show(t.surname, '_surname');
              text(
                " was right. I knew I could trust him. Let's move inside. I just need to adjust my holster here, hold on. One second.",
              );
            } else {
              text("Thank the Moons. We're here. Finally. Alright, let's move, guys!");
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 2) {
            if (t.ran === 3) {
              text('Nice. Yeah, I gotta say, ');
              show(t.name, '_name');
              text(
                " is a very trustworthy source. This is probably the sixth time he's successfully led me to a… location of interest. I wonder what went on in here before The Severance. ",
              );
            } else {
              html(
                "(Panting) You know that Marston Swamps was once a pretty crowded area? Lots of wooden houses and colonial, semi-permanent tents everywhere. They've all been eaten by the dungah-moss by now, though, leaving nothing except this quagmire intact. <br>" +
                  "<br>Anyway. Here we are. Let's move inside! ",
              );
              if (t.staceynude === true) {
                text(
                  "Hope it's not too cold. I'm freezing to death. Let me wear some proper clothes next time, please.",
                );
              }
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Finally. This should be it. I'll go first. ");
            if (t.staceynude === true) {
              text('I wish I had some proper clothes on, though. Fucking freezing to death.');
            }
          }
          text(' ');
          if (t.ran2 === 4) {
            if (t.staceynude === true) {
              text(
                "(Shivering voice) I'm so fucking cold… Okay, here it is. Let's move inside. I need to get back ASAP and take a warm bath.",
              );
            } else {
              text("Alright. Let's move! I just need to prepare my gear. Got that nanite lamp ready?");
            }
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 65) {
        text(' ');
        if (t.ran === 1) {
          html(
            "Following Stacey's map, you decide to head north, through the large patchwork of lakes separating Marston Avenue from Redhaven and Westside Heights.  <br>" +
              '<br>' +
              ' After following a narrow path for 15 minutes, you enter a crumbled and deserted neighborhood consisting of old brick houses. There, in an abandoned alley, Stacey points to a Pre-Severance ',
          );
          show(t.oddhouse, '_oddhouse');
          text(', which is supposedly the last known location of ');
          show(s.quest_staceyname, '$quest_staceyname');
          text('. ');
        }
        text(' ');
        if (t.ran === 2) {
          text('Following a hand-drawn map made by ');
          include('RanGirl');
          text(' ');
          show(t.name, '_name');
          text(
            ", one of Stacey's old street urchin contacts, your party ends up at an abandoned house in one of the narrow streets in central Marston Avenue. The towering skyscrapers that were once the HQs of successful companies cast their shadow over this neighborhood, adding an eerie atmosphere of doom to the scenery.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          html(
            "After passing Marston Avenue's once-famous karate school, and following the endless palisades of The Brotherhood of Ryzan's lush citrus orchards, you end up at Marston Downs, a semi-deserted neighborhood inhabited by poor factory workers and temporary squatters. <br>" +
              '<br>Stacey points to one of these houses, a wooden building, painted ',
          );
          show(t.color, '_color');
          text(', standing among the other structures like a lost Pre-Severance monolith.');
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text(' ');
            if (t.ran === 2) {
              text(
                "This is the place. My girls are always right. Better than the entire library of the historical society. Alright. Let's move inside.",
              );
              t.walt = true;
            } else {
              text("This is it. Finally. I never thought we'd find it. Let's move!");
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 2) {
            if (t.ran === 2) {
              text('(Mumbling voice) Thank you, ');
              show(t.name, '_name');
              html(
                ". You're the best.<br><br>" +
                  "Alright, gang. Let's move inside! We have to make it quick. I have a bad feeling about this place.",
              );
              t.walt = true;
            } else {
              text('Alright. Wanna go first, ');
              show(s.pcFirstName, '$pcFirstName');
              text('? I got your back covered.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Are you guys ready? Let's move!");
            t.motte = true;
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              "That's the place right there. The color looks a bit misplaced. At least it was easy to find (chuckle).",
            );
            t.motte = true;
          }
          text(' ');
        });
        text(' ');
        if (t.walt === true && t.budhere === true) {
          html(
            '<br><br><strong>Bud:</strong> <em>' +
              "Good knowin' hoes can be helpful sometimes. In other ways than what they're born for. (Grinning and holding up a high-five hand) Right, my brother?</em>" +
              ' ',
          );
        }
        text(' ');
        if (t.motte === true && t.anselhere === true) {
          html('<br><br><strong>Ansel:</strong> ');
          el('em', {}, () => {
            text(' Oh. I have anecdote about this place.  ');
            if (t.ran === 1) {
              text(
                "There's an old whorehouse not far from here, where one could find unbelievably bad trash. Man, creatures you couldn't believe existed. At least it was cheap. There's nowhere else you'd get a $2 blowjob.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'See that house over there? I stayed there for two years back when I was younger. Worst time of my life. Second worst time at least. Before that Mae story.',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('See that abandoned ');
              show(t.oddhouse, '_oddhouse');
              text('? Next to the orchard? I screwed a girl named ');
              include('RanGirl');
              text(' ');
              show(t.name, '_name');
              text(' there once. She was a really nice fuck (grin).');
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'Maybe I told you this already but that house over there was once a storage facility belonging to that dude down on Stokke Hills. You know, my pal Belial? He let me sleep in there from time to time. It was all those strange ammunition fumes that made me lose my hair. Fucking asshole. Well, at least I look like a real man now.',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 80) {
        text(' ');
        if (t.ran === 1) {
          text(
            'With the sound of clattering wind chimes in the background, your party moves north, to the outskirts of Burakumin village, where Stacey points out an old, abandoned ',
          );
          show(t.oddhouse, '_oddhouse');
          html(".<br><br> It's a surprisingly large building, painted in ");
          show(t.color, '_color');
          text('.');
        }
        text(' ');
        if (t.ran === 2) {
          html(
            'After entering through the gates guarded by the keen-eyed militia of Raikan, your party heads north, past Toshi Gardens, into a quaint little neighborhood that is very well kept, but also eerily quiet. <br>' +
              '<br>' +
              ' Two minutes later, Stacey enters a narrow alleyway that ends in a set of stone stairs, leading down to some kind of metal door.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "After trotting the streets of Raikan for well over 20 minutes, walking in what feels like a zigzag pattern, you eventually end up at one of the district's many large mausoleums. This one belongs to the family of ",
          );
          show(t.raikname, '_raikname');
          text(', who were once great ');
          show(t.fampro, '_fampro');
          text(', renowned for their services across the city of Ikaanos.');
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            if (t.ran === 3) {
              text(
                "(Makes sacred sign) Okay. All these talks about a curse. We now know why. Alright, let's enter before the militia spots us. This building is supposedly MUCH larger than what one might expect. ",
              );
            } else {
              text('This used to belong to the family of ');
              show(t.raikname, '_raikname');
              text('. They were famous ');
              show(t.fampro, '_fampro');
              text(', especially here in Raikan.');
            }
            text(" Okay, I'll do the honors. Let's go.");
          }
          text(' ');
          if (t.ran2 === 2) {
            if (t.ran === 3) {
              text('Hmmm… So… These "');
              show(t.fampro, '_fampro');
              text('"... I wonder what else they have hidden away. I bet ');
              show(s.quest_staceyname, '$quest_staceyname');
              text(" is not the only artifact this family possess. Or possessed… Okay. Let's go!");
            } else {
              text("Alright. Let's move, before we get in trouble. After you!");
            }
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Alright. Go! After you! Hurry.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text("(Whisper) Alright, guys. Let's move! We have to make this quick.");
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 100) {
        text(' ');
        if (t.ran === 1) {
          html(
            "You're forced to spend at least 30 minutes walking through the dense undergrowth of Imogen's Barrow, past the old barrow who's given this district its name, and along an irregular pattern of smaller man-made hills.<br>" +
              '<br>Suddenly, Stacey stops and turns toward you, her face covered in sweat.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "It only takes a brisk, 15-minute walk off the beaten tracks of Imogen's Barrow before you end up outside an abandoned ",
          );
          show(t.offhouse, '_offhouse');
          text(". This is supposed to be the last known location of the relic you're looking for.");
        }
        text(' ');
        if (t.ran === 3) {
          t.lakka = true;
          html(
            'Your adventure party heads north and continue into the vast, abandoned estates belonging to the old Lakka Maar hotel, which covers almost an entire square mile of terrain, filled with old concrete walls, dilapidated houses and culverts leading down into unknown depths. The majestic hotel itself; the Lakka Maar main building, is hovering like a miniature city skyline in the horizon. <br>' +
              '<br> Your destination isn’t the crumbling, 50-story tall buildings that were once <em>the</em>' +
              " place to stay for city-tired upper-class families; the last lead provided by Stacey's contact is a ",
          );
          show(t.oddhouse, '_oddhouse');
          text(" belonging to the hotel's garden area, which you're now standing in. ");
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            if (t.ran === 3) {
              text(
                "And here it is. Be careful. These gardens are home to some really aggressive chanoga wasps. Let's move quietly. There's the entrace! Let's go.",
              );
            } else {
              text(
                "(Panting) It's here. That mound over there. You see it? Past the trees? That's the bunker pointed out by my contact. Let's find an opening.",
              );
            }
          }
          text(' ');
          if (t.ran2 === 2) {
            text(' ');
            if (t.lakka === true) {
              text(
                "My great-great grandfather loved staying at this hotel. Maybe I already told you that. Anyway, there's the entrance. Let's hope we won't be jumped by any ghosts.",
              );
            } else {
              text(" I see the entrance. Let's move! ");
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text("We're finally here (panting). Let's try and find a way inside. ");
            if (t.lakka === true) {
              text("This hotel holds all types of secrets. I've probably been here a dozen times.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              "I wonder what went on in here back in the old days. Anyway. Let's move inside. We better hurry. I thought I heard a chanoga wasp. ",
            );
            t.chan = true;
          }
          text(' ');
        });
        text(' ');
        if (t.chan === true && t.lovhere === true) {
          html(
            '<br><br><strong>Lovisa:</strong> <em>' +
              'Ew… Moons. I hate those. Mr. Robert had a really big and old wasp locked inside an old aviary. I dunno why. Probably for "studying purposes".</em>' +
              ' ',
          );
        }
        text(' ');
        if (t.chan !== true && t.anselhere === true && t.lakka === true) {
          t.ranbud = random(1, 4);
          html('<br><br><strong>Ansel:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ranbud === 1) {
              text(
                "Oh, I've crashed here probably a hundred times in my life. There's this really nice suite up at the top floor. 50-50 chance you won't get stung by a chanoga or beaten up by the Lakka Maar gang. Still definitely worth it.",
              );
            }
            text(' ');
            if (t.ranbud === 2) {
              text('Man, I love this place. Used to crash here back in my "bad days".');
            }
            text(' ');
            if (t.ranbud === 3) {
              text('Better watch it – the Lakka Maar gang is a violent bunch of assholes.');
            }
            text(' ');
            if (t.ranbud === 4) {
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 105) {
        text(' ');
        if (t.ran === 1) {
          html(
            "You can almost sense the watchful eyes of Lord Preacher's gladiatrix guard as you move through the water-sick meadows surrounding his estate. <br>" +
              '<br>' +
              " You're able to reach the other side unscathed, however, except for having all your boots soaked by the brownish river-water. <br>" +
              '<br> After moving into the quagmire to the east, you eventually end up outside an abandoned ',
          );
          show(t.offhouse, '_offhouse');
          text(', the supposed last known location of ');
          show(s.quest_staceyname, '$quest_staceyname');
          text('. The ');
          show(t.color, '_color');
          html(" building <em>looks</em> deserted, but there's no guarantee its innards will be safe from danger. ");
        }
        text(' ');
        if (t.ran === 2) {
          html(
            "After passing the towering building of Lord Preacher, the eccentric warlord who's currently governing these unfertile lands, you make it into the thick forests between Darkmere Hollows and Chrysler Woods. <br>" +
              '<br> After a 30-minute walk, a ',
          );
          show(t.offhouse, '_offhouse');
          text(
            " suddenly appears between the trees. You've made it. This is the last known location of the relic you're looking for.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          html(
            "You avoid walking into the premises of Lord Preacher, instead moving in an arch that lands your party just east of the warlord's estates. This is the location of the fabled Pit of Andvakaar, a patchwork of tunnels, caves and buildings that create a labyrinth consisting of over ten miles of burrowing tunnels.  <br>" +
              '<br>' +
              ' Your goal is one of the many entrances leading into this obscure facility, which has recently been occupied on and off by local tribesmen.   ',
          );
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            if (t.ran === 3) {
              html(
                'Andvakaar is said to have been the first leader of the swamp tribes that dwell here, dating back to the First Wave. Almost 300 years ago.<br>' +
                  '<br>' +
                  ' This… "Pit" is partially created by those tribes, even if most of it consists of two dried-up underground rivers.',
              );
            } else {
              text(
                "There's a bad atmosphere here. I always feel so strange when I'm close to the Preacher's Palace. Moons know I'm not a superstitious girl but if there's \"occult forces\" in the world, this is one of those places. ",
              );
            }
            text("Anyway. Here's our goal. The entrance over there. Let's go!");
          }
          text(' ');
          if (t.ran2 === 2) {
            text('We made it! This is it. The second door over there. You see it?');
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Alright. Let's move. We don’t have much time. I know The Preacher patrols these areas. Being a girl and getting caught by his militia..? Don’t think that'd be good.",
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            text("We made it. I'll ready my equipment. You fire up that nanite lamp of yours, ");
            show(s.pcFirstName, '$pcFirstName');
            text('.');
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 110) {
        text(' ');
        if (t.ran === 1) {
          html(
            "You make it into Darkmere Hollows, a large canyon about 20 minutes away from the port. This wild area is a known hideout location for Highwaymen and other misfits that can't or don't want to live inside the slums of Ikaanos. <br>" +
              '<br>' +
              " After making your way down a narrow path, you're finally standing outside a natural cave. Stacey points to the opening and says: ",
          );
          s.action11 = true;
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          html(
            "You walk past Darkmere Hollows, a large canyon rumored to house several gangs of misfits and feral raiders who're too wild to live inside the slums of Ikaanos. <br>" +
              '<br> Fortunately, your goal is a natural cave unrelated to the Hollows – lying next to a ',
          );
          show(t.offsite, '_offsite');
          text(' about 30 minutes away from Darkmere port. ');
          s.action11 = true;
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'While the deep forests of Darkmere contain very few man-made buildings, your goal is one of the few existing structures in this area. After walking for 20 minutes, through dense undergrowth in the shade of old haal-trees, you reach an abandoned ',
          );
          show(t.offhouse, '_offhouse');
          text(', even if an old campfire nearby suggests someone has recently been here. ');
          if (t.lorenhere === true) {
            html(
              '<br><br> Loren squats over at the fire and eyes through some debris left by its last users. <br><br>' +
                '<strong>Loren:</strong> ',
            );
            el('em', {}, () => {
              text(' ');
              if (t.ran2 === 1) {
                text(
                  "Look. Broken crossbow bolts. I think this was a hunter's fire. About a week ago judging from the leaves on top of the charcoals.",
                );
              }
              text(' ');
              if (t.ran2 === 2) {
                text(
                  "Hmm… Signs of small game being flayed. Look. This is just a hunter's fire. Hopefully nothing to worry about.",
                );
              }
              text(' ');
              if (t.ran2 === 3) {
                text('This fire is still warm. Probably extinguished three or four hours ago. Better be careful.');
              }
              text(' ');
              if (t.ran2 === 4) {
                text(
                  "A lot of rain has fallen over this camp since it was last lit. We're talking about weeks. It's deserted.",
                );
              }
              text(' ');
            });
            t.lore = true;
            text(' ');
          }
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            if (t.lore === true) {
              text('Alright. Good to know, Loren. ');
            }
            text(' ');
            if (t.ran <= 2) {
              text("Look. The darkness is almost beckoning us. Let's go! Lamps ready!");
            } else {
              text("Here's the place. The map was a bit off but I guess we got lucky. Gear up!");
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 2) {
            if (t.ran <= 2) {
              text('Here it goes. Ready to explore some caves? ');
              if (t.staceynude === true) {
                text('I wish I had some clothes on. Looks cold in there.');
              }
            } else {
              text("This is the place, guys. Let's move!");
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            if (t.ran <= 2) {
              text("I've always loved caves. Let's go!");
            } else {
              text(
                "Very unexpected. This building must've been erected here for a special reason. It's Darkmere we're talking about, right.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 4) {
            if (t.lore === true) {
              text('Alright. Good to know, Loren. ');
            }
            text("Everyone ready? Let's move.");
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 111) {
        text(' ');
        if (t.ran === 1) {
          html(
            'After adjusting to the unusually damp atmosphere here in the native-jungles of Raana, your adventure party makes it across the Corazon river and into the marshy wetlands to the west. <br>' +
              '<br> After walking for another 30 minutes or so, you finally end up at the fabled ',
          );
          show(t.raikname, '_raikname');
          text(' cave, the supposed last known location of ');
          show(s.quest_staceyname, '$quest_staceyname');
          text('. ');
          s.action11 = true;
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text("Following Stacey's map, provided by her hunter contact, ");
          include('RanGirl');
          text(' ');
          show(t.name, '_name');
          text(' ');
          show(t.lastname, '_lastname');
          html(
            ", your party heads north, past the huge prison facility and further into the rocky jungles known as the Lexington Wastelands. It's a tremendously taxing hike, which leaves all of you exhausted <strong>" +
              '(Stamina points: -5)</strong>.  <br><br> You reach your destination after 30 minutes – the fabled ',
          );
          include('RanMale');
          text(' ');
          show(t.surname, '_surname');
          text(' cave. The cave lies next to a ');
          show(t.offsite, '_offsite');
          text('.  ');
          s.action11 = true;
          text(' ');
          s.cs1_stamina -= 5;
          text(' ');
          s.cs2_stamina -= 5;
          text(' ');
          s.cs3_stamina -= 5;
          text(' ');
          s.cs4_stamina -= 5;
          text(' ');
          s.stampoints -= 5;
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          html(
            'There are few places in the Red River Basin that are as taxing as the humid Corazon Jungles, which you press through with great effort <strong>' +
              '(Stamina points: -5)</strong> before entering the Lexington Wastelands. <br><br>' +
              ' Another 30-minute walk awaits before you enter an abandoned village, where Stacey points out a half-crumbled ',
          );
          show(t.offhouse, '_offhouse');
          text('. ');
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text("That's the place. Just need to catch my breath. Ready anytime.");
          }
          text(' ');
          if (t.ran2 === 2) {
            text("(Panting) Wow. That was a good workout session. Anyway. We're here. Are you ready?");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Alright, let's head inside. Not good to linger in these woods for too long.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Finally… Alright. Let's move inside. This is our goal.");
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 120) {
        text(' ');
        if (t.ran === 1) {
          html(
            "Bela's Marsh is home to many natural caves, most of them dotting the sides of the river-cut canyons about an hour's walk north of the old prison camp. <br>" +
              '<br> One of these caves, lying next to a ',
          );
          show(t.offsite, '_offsite');
          text(', is your goal. ');
          s.action11 = true;
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "You have to trek carefully through a thick patch of woods – the only route leading to your destination according to Stacey's map, provided by ",
          );
          include('RanGirl');
          text(' ');
          show(t.name, '_name');
          text(' ');
          show(t.lastname, '_lastname');
          text(', the ');
          show(t.girlpro, '_girlpro');
          text(' that gave you the last clue needed to reveal ');
          show(s.quest_staceyname, '$quest_staceyname');
          html(
            "'s location. <br><br>" +
              " There's no civilization in these parts, and there probably never was. After 30 minutes, you finally reach your goal, the cave of ",
          );
          show(t.cavename, '_cavename');
          text(', which lies in a clearing, next to a ');
          show(t.offsite, '_offsite');
          text('.  ');
          s.action11 = true;
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text('You start your search for the last known location of ');
          show(s.quest_staceyname, '$quest_staceyname');
          text(', called The Cave of ');
          show(t.cavename, '_cavename');
          html(
            ' according to what Stacey was able to find out in an old book at the Academy Library. <br><br>' +
              " You're able to reach your goal after a 45-minute long trek that takes you through godforsaken crevasses, through dense vegetation and across streaming brooks.  ",
          );
          s.action11 = true;
          text(' ');
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text("Yes! We're here. Let's go.");
          }
          text(' ');
          if (t.ran2 === 2) {
            if (t.ran === 3) {
              text("I knew that book was right. Alright. Let's go!");
            } else {
              text("Are you ready? Let's head inside.");
            }
          }
          text(' ');
          if (t.ran2 === 3) {
            text("That's the place right there. Alright… Ready?");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Phew. Finally. Okay, let's gear up and head inside.");
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.quest_staceyloc === 135) {
        text(' ');
        if (t.ran === 1) {
          html(
            'Silfren Woods immediately engulfs you with its eerie atmosphere – the towering haal trees, the native alien flora and the vibrating sounds coming from a million insects. While the invasive species from Earth provide an occasional remembrance of the Ikaanian wildlife, like a chirping bird or a lonely pine tree, this area still act as a showcase of how things were before The Severance.  <br>' +
              '<br> Your goal, the fabled cave of ',
          );
          show(t.cavename, '_cavename');
          text(', lies in a desolate area about a 30 minute walk north of the large Silfren Mine.  ');
          s.action11 = true;
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "After following a small brook for 30 minutes or so, you finally enter a large clearing next to a cliff; the supposed location of the relic you're looking for. There's an opening at the cliff's bottom – which must be the cave of ",
          );
          show(t.cavename, '_cavename');
          text(" – if Stacey's contacts were right.");
          s.action11 = true;
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'Following an old map Stacey "borrowed" from The Academy, you travel north, far past the Silfren Mine, and enter an area known as Buddlow\'s Crevasse – a large canyon that once housed a large village. There, in close proximity to the remnants of that village, lies ',
          );
          show(t.offsite, '_offsite');
          text(' – the goal of your quest and the supposed last known location of ');
          show(s.quest_staceyname, '$quest_staceyname');
          text('. ');
          t.budd = true;
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text("Looks like the clues were right. We're here. Everyone's ready?");
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Hmm… Yes. This is it! Let's move!");
          }
          text(' ');
          if (t.ran2 === 3) {
            text('This is what I call an adventure. Alright, ready to head inside?');
          }
          text(' ');
          if (t.ran2 === 4) {
            text("This is the place. I just need to set up my gear and then I'm ready. ");
          }
          text(' ');
        });
        text(' ');
        if (t.budd === true && t.budhere === true) {
          html('<br><br><strong>Bud:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran2 === 1) {
              text('The Budman has arrived in Buddlow! Woho!');
            }
            text(' ');
            if (t.ran2 === 2) {
              text("Buddlow? This is my place? Dunno, pretty far away from Furry's.");
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Haha, cool name. The Budmesiter of Buddlow.');
            }
            text(' ');
            if (t.ran2 === 4) {
              text('Yo, bro. Good thing you brought the Budman to Buddlow (geeky laughter). I got this one!');
            }
            text(' ');
          });
          text(' ');
          if (t.anselhere === true) {
            html('<br><br><strong>Ansel:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran2 === 1) {
                text('Maybe we should leave the Budman in Buddlow too.');
              }
              text(' ');
              if (t.ran2 === 2) {
                text("(Laughter) Let's leave you here. You need a white month, Bud-buddy.");
              }
              text(' ');
              if (t.ran2 === 3) {
                text('(Mumbling) More like the Geekmeister of Buddlow.');
              }
              text(' ');
              if (t.ran2 === 4) {
                text('Yeah, you go first. Take the bullets like a real man.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.adpos === 0 && t.kansashere === true) {
        html(
          "<br><br> Kansas' <strong>Happiness (+3)</strong> and <strong>Affection (+2)</strong>" +
            ' toward you have increased! ',
        );
        s.npc.av48.happiness += 3;
        text(' ');
        s.npc.av48.masterlove += 2;
        text(' ');
      }
      text('  ');
      t.delmech = 1;
      text(' ');
      include('DelMech');
      text('  ');
      s.adpos2 = random(1, 5);
      text('  ');
      s.adpos4 = random(1, 8);
      text('  ');
      if (
        s.adpos4 <= 3 &&
        s.quest_staceyloc <= 99 &&
        s.quest_staceyloc !== 29 &&
        s.quest_staceyloc !== 65 &&
        s.quest_staceyloc !== 58
      ) {
        text(' ');
        s.adpos4 = 3;
        text(' ');
      }
      text('  ');
      if (s.quest_staceyloc <= 80 && s.tech >= 70 && s.ownhandcomp2 >= 1 && s.weatherroll <= 4) {
        s.adpos2 -= 1;
      }
      text(' ');
      if (s.adpos2 === 0) {
        text(' ');
        s.staceykey1 = random(1, 9);
        text(' ');
        s.staceykey2 = random(1, 9);
        text(' ');
        s.staceykey3 = random(1, 9);
        text(' ');
        s.staceykey4 = random(1, 9);
        text(' ');
      }
      text('  ');
      s.adpos3 = random(1, 5);
      text(' ');
    }
    text('   ');
    if (s.adpos === 1) {
      text(' ');
      t.ran = random(1, 4);
      text(' ');
      t.ran2 = random(1, 8);
      text(' ');
      if (s.adpos2 !== 0) {
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
        if (s.stampoints >= 5) {
          s.stampoints -= 1;
        }
        text(' ');
      }
      text('  ');
      if (s.adpos2 === 0) {
        text('  ');
        if (s.quest_staceyloc === 29 || s.quest_staceyloc === 58) {
          text(' ');
          if (t.ran === 1) {
            html(
              "Considering you're in the middle of a wild area, it comes as a rather big surprise when you stumble upon a locked high-tech gate just after making your way inside the tunnel.  <br>" +
                '<br> There seems to be no way around it.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('Stacey gasps in surprise as the way in front of you is suddenly blocked by a high-tech gate. ');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'You only make it ten yards in before your passage is blocked by a high-tech gate. This wild area is obviously hiding more secrets than what you first expected.',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'After leaving the teeming forest behind you, your party heads into a narrow corridor that burrows itself deep into the underground. Unfortunately, the corridor suddenly ends when a large gate appears in front of you. There seems to be no way around it.',
            );
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran2 === 1) {
              text("Wooh… A gate. Out here? We've struck the motherload.");
            }
            text(' ');
            if (t.ran2 === 2) {
              text(
                "Wow. This must be an old Skyguard bunker or something. Interesting. Can you hack it? I'm not much for computers.",
              );
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Damn. I hate these doors. You think you can hack it?');
            }
            text(' ');
            if (t.ran2 === 4) {
              text('A gate. Out here? Wow. Didn’t expect that. ');
              if (s.npc.av45.int >= 95) {
                html(
                  '<div class="green">INTELLIGENCE check passed (Stacey)!</div>' +
                    " Wait! I think I have the code. It's hidden in this cipher that was part of the map. Try ",
                );
                show(s.staceykey1, '$staceykey1');
                text(' - ');
                show(s.staceykey2, '$staceykey2');
                text(' - ');
                show(s.staceykey3, '$staceykey3');
                text(' - ');
                show(s.staceykey4, '$staceykey4');
                text('. Might be the right combination. ');
              } else {
                text('You know how to hack it?');
              }
            }
            text(' ');
            if (t.ran2 === 5) {
              text("What a surprise. I have no ways to hack this. I'm a traditionalist. Computers are not my thing. ");
            }
            text(' ');
            if (t.ran2 === 6) {
              text('Oh, Moons. A gate, out here? ');
              if (s.npc.av45.int >= 95) {
                html(
                  '<div class="green">INTELLIGENCE check passed (Stacey)!</div>' +
                    " Wait a minute. I think I have the code. There's a four-digit number that I couldn't deduce while searching for clues. Try ",
                );
                show(s.staceykey1, '$staceykey1');
                text(' - ');
                show(s.staceykey2, '$staceykey2');
                text(' - ');
                show(s.staceykey3, '$staceykey3');
                text(' - ');
                show(s.staceykey4, '$staceykey4');
                text('. ');
              } else {
                text("You know how to hack it? I'm at a loss.");
              }
            }
            text(' ');
            if (t.ran2 === 7) {
              text(
                'Damn! A gate? Didn’t expect that. We have to pass it somehow. Can you use that computer thing of yours?',
              );
            }
            text(' ');
            if (t.ran2 === 8) {
              text("I didn’t expect this. You know how to use that computer you're carrying around?");
            }
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('After walking through a narrow corridor, decorated with strange-looking ');
            show(t.decor, '_decor');
            text(", you suddenly end up in front of a metal gate. It's locked and there's no way around it.");
          }
          text(' ');
          if (t.ran === 2) {
            text('You enter a large hallway, decked with ');
            show(t.decor, '_decor');
            text(
              ', and continue through a narrow corridor that leads out into a small room with a shining, durasteel gate. The gate is locked and there seems to be no way around it.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('After passing through a small room decorated with ');
            show(t.decor, '_decor');
            text(
              ", your party enters a hallway that abruptly ends at a locked durasteel gate. It's of the high-tech Pre-Severance sort and there's no way around it.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text('After making your way through a ');
            show(t.room, '_room');
            text(', decorated with ');
            show(t.decor, '_decor');
            text(
              ', the way forward is suddenly blocked by a large, durasteel gate. There seems to be no way around it.',
            );
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran2 === 1) {
              text(
                'Hmm. The book I read about this location did mention a locked door. Didn’t know it was of this majestic kind, however. ',
              );
              if (s.npc.av45.int >= 90) {
                html(
                  '<div class="green">INTELLIGENCE check passed (Stacey)!</div>' +
                    ' Wait! I think I have the code. I went through some notes related to this place. Try ',
                );
                show(s.staceykey1, '$staceykey1');
                text(' - ');
                show(s.staceykey2, '$staceykey2');
                text(' - ');
                show(s.staceykey3, '$staceykey3');
                text(' - ');
                show(s.staceykey4, '$staceykey4');
                text('. ');
              } else {
                text('You know how to hack it?');
              }
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Ah. The gate. These notes I have mention it. ');
              if (s.npc.av45.int >= 85) {
                html('<div class="green">INTELLIGENCE check passed (Stacey)!</div> I have the code. Try ');
                show(s.staceykey1, '$staceykey1');
                text(' - ');
                show(s.staceykey2, '$staceykey2');
                text(' - ');
                show(s.staceykey3, '$staceykey3');
                text(' - ');
                show(s.staceykey4, '$staceykey4');
                text('. Might be the right combination. ');
              } else {
                text('Couldn’t find a code, though. Can you get through? With that computer of yours?');
              }
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Majestic. But also (laughter) a bad obstacle. Can you get through, ');
              show(s.pcFirstName, '$pcFirstName');
              text('?');
            }
            text(' ');
            if (t.ran2 === 4) {
              text('Hmm… The notes never mentioned a gate. You have a way to get through, ');
              if (s.npc.av45.status === 10) {
                text('husband');
              } else {
                text('Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('?');
              }
            }
            text(' ');
            if (t.ran2 === 5) {
              text(
                "Ah. The gate. I forgot to tell you. The notes actually mentioned it. Damn. I hope there's a way through.",
              );
            }
            text(' ');
            if (t.ran2 === 6) {
              text(
                'Hmm… The notes mentioned a door but not a damn military-grade gate. Is there any way you can make it through? ',
              );
            }
            text(' ');
            if (t.ran2 === 7) {
              html(
                'Oops. This isn’t good. Well, it <em>might</em>' +
                  " be good if there's a way to get through. What about that computer of yours?",
              );
            }
            text(' ');
            if (t.ran2 === 8) {
              text('Ah…. Fuck… ');
              if (s.npc.av45.int >= 100) {
                html(
                  '<div class="green">INTELLIGENCE check passed (Stacey)!</div>' +
                    " (Long pause) Hey, you see the scribblings on the wall? They're… numbers. Try ",
                );
                show(s.staceykey1, '$staceykey1');
                text(' - ');
                show(s.staceykey2, '$staceykey2');
                text(' - ');
                show(s.staceykey3, '$staceykey3');
                text(' - ');
                show(s.staceykey4, '$staceykey4');
                text('. Might be the right combination! ');
              } else {
                text('Can you get through? I know you have the equipment for it.');
              }
            }
            text(' ');
          });
          text(' ');
        }
        text('  ');
      }
      text('  ');
      if (s.adpos2 === 1) {
        text('  ');
        t.ran = random(1, 6);
        text('  ');
        if (s.enterdoor === true) {
          text(' ');
          t.rand = random(1, 4);
          html(' <strong>Stacey:</strong>');
          el('em', {}, () => {
            text(' ');
            if (t.rand === 1) {
              text('You’re a star, ');
              show(s.pcFirstName, '$pcFirstName');
              text(". Good work. Let's move. This way.");
            }
            text(' ');
            if (t.rand === 2) {
              text("I'm glad we're a team, ");
              show(s.pcFirstName, '$pcFirstName');
              text(
                ". I usually have to abandon the mission when there's a door like that blocking my way. Okay, let's go. Follow me.",
              );
            }
            text(' ');
            if (t.rand === 3) {
              text("Good job! Let's move on. This way.");
            }
            text(' ');
            if (t.rand === 4) {
              text("(Smile) You're really useful ");
              show(s.pcFirstName, '$pcFirstName');
              text(". I never understood how to hack those doors. Anyway. Let's move. I think it's this way.");
            }
            text(' ');
          });
          html('<br><br>');
          delete s.enterdoor;
        }
        text(' ');
        if (s.action11 === true) {
          text('  ');
          if (t.ran === 1) {
            text('After passing a room with ');
            show(t.cavething, '_cavething');
            text(
              ', you make your way through a large, natural passageway that leads out into a chamber filled with various items and other odd religious-looking paraphernalia. ',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('You make your way through a large, scary-looking cave room with ');
            show(t.cavething, '_cavething');
            text(
              ' and continue down a steep decent that leads further into the underground. After a tedious 5-minute walk, you enter a large chamber filled with small alcoves along the sides. It looks like an old temple.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('After walking through a labyrinth of small tunnels, your party enters a room dominated by ');
            show(t.cavething, '_cavething');
            text('. From here, you turn ');
            show(t.direction, '_direction');
            text(' and walk past a long corridor that ends in a natural chamber filled with stalagmites. ');
          }
          text(' ');
          if (t.ran === 4) {
            text('You head ');
            show(t.direction, '_direction');
            text(
              ", following Stacey's map, and make it out into a cavern filled with stalagmites and stalactites. There's ",
            );
            show(t.cavething, '_cavething');
            text(' in the center of the room, next to a strange-looking ');
            show(t.container, '_container');
            html('. <br><br>A faint shimmer of ');
            if (s.daycount <= 210) {
              text('daylight');
            } else {
              text('moonlight');
            }
            text(' flows down from a hole in the ceiling above you.');
          }
          text(' ');
          if (t.ran === 5) {
            text('You pass a large room with ');
            show(t.cavething, '_cavething');
            text(' before turning ');
            show(t.direction, '_direction');
            text(
              ", heading into a much more crammed part of the cave. Here, Stacey follows her hand-drawn map through a labyrinth of tunnels, before you enter a rectangular chamber that seems to have been formed by human hands. It's of a rather austere nature, except for ",
            );
            show(t.number, '_number');
            text(' ');
            show(t.containers, '_containers');
            text(' standing along the sides of the room.');
          }
          text(' ');
          if (t.ran === 6) {
            text(
              "You enter a large, natural labyrinth of tunnels, following Stacey's map closely, hoping you won't get lost in the endless underground of Raana.",
            );
            addmins(18);
            s.daycount += 3;
            html(
              '<br><br>' +
                "After what feels like forever, you eventually end up in a large room that seems to have been dug out by human hands. It's dominated by ",
            );
            show(t.cavething, '_cavething');
            text(', with ');
            show(t.number, '_number');
            text(' ');
            show(t.containers, '_containers');
            text(' standing in the furthest end of the chamber.');
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran2 === 1) {
              text("The artifact should be here somewhere. Let's search for it.");
            }
            text(' ');
            if (t.ran2 === 2) {
              text(
                "Alright. This is the chamber we're looking for. Another contact of mine mentioned it should be here somewhere. ",
              );
            }
            text(' ');
            if (t.ran2 === 3) {
              text("Alright. Let's see if we can find it. The treasure should be here somewhere.");
            }
            text(' ');
            if (t.ran2 === 4) {
              text(
                "That was easy. The artifact should be around here somewhere. Damn, it's cold... The only bad thing about caves.",
              );
            }
            text(' ');
            if (t.ran2 === 5) {
              if (t.ran !== 5) {
                text("Alright. We're here. The artifact should be in that ");
                show(t.container, '_container');
                text(' over there. You see it? We better investigate the room properly, however.');
              } else {
                text(
                  "We made it. This is the place. Let's take a look around. … Wait, what was that noise? Probably nothing.",
                );
              }
            }
            text(' ');
            if (t.ran2 === 6) {
              text("This is so exciting. We're here. The decade-old holding place of ");
              show(s.quest_staceyname, '$quest_staceyname');
              text('. It should be around here somewhere.');
            }
            text(' ');
            if (t.ran2 === 7) {
              text("We made it. Alright, let's have a look around.");
            }
            text(' ');
            if (t.ran2 === 8) {
              text("Alright, the relic should be around here somewhere. Let's have a look around. ");
              show(s.pcLastName, '$pcLastName');
              text(', check that ');
              show(t.container, '_container');
              text(' over there, will you?');
            }
            text(' ');
          });
          text(' ');
          if (t.torihere === true && s.npc.av42.willpower >= 10) {
            html('<br><br><strong>Tori:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text(
                  "I used to hide in caves like these when I lived up at Prometheus. There's something about them that's so peaceful.",
                );
              }
              text(' ');
              if (t.ran === 2) {
                text(
                  'Look at those beautiful rocks over there. Are they… diamonds? Hmm, no, seems to be mountain crystals.',
                );
              }
              text(' ');
              if (t.ran === 3) {
                text("It's so beautiful in here…");
              }
              text(' ');
              if (t.ran >= 4) {
                text("You can almost hear the voice of Raana in here, can't you? So… peaceful.");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        } else {
          text('  ');
          if (s.weatherroll <= 4) {
            text(' ');
            s.dooropen1 = true;
            text(' ');
          } else if (s.weatherroll <= 6) {
            text(' ');
            s.dooropen2 = true;
            text(' ');
          } else if (s.weatherroll <= 7) {
            text(' ');
            s.metalstair = true;
            text(' ');
          } else {
            text(' ');
            s.softstair = true;
            text(' ');
          }
          text(' ');
          if (t.ran === 1) {
            text('You tread carefully through a ');
            show(t.room, '_room');
            text(', decorated with strange-looking ');
            show(t.decor, '_decor');
            html(
              ', before descending down through a large elevator shaft with the help of a rope. <br><br>' +
                'After reaching a sub-terranean room, engulfed by a smell of ',
            );
            show(t.smell, '_smell');
            text(', Stacey looks at her map again and says:');
          }
          text(' ');
          if (t.ran === 2) {
            text('After entering the building, Stacey turns ');
            show(t.direction, '_direction');
            text(' into a larger chamber decorated with ');
            show(t.decor, '_decor');
            text(". There's a smell of ");
            show(t.smell, '_smell');
            text(' in here and you notice how ');
            show(t.number, '_number');
            text(' ');
            show(t.containers, '_containers');
            text(' are aligned in a pattern along the sides of the room. ');
          }
          text(' ');
          if (t.ran === 3) {
            text('You immediately turn ');
            show(t.direction, '_direction');
            text(' and head through an old ');
            show(t.room, '_room');
            text(' decorated with ');
            show(t.decor, '_decor');
            text(
              '. You can almost touch the strange atmosphere around you and Stacey remains quiet until you reach another room containing ',
            );
            show(t.number, '_number');
            text(' ');
            show(t.containers, '_containers');
            text('. It looks like a storage room of some sort.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Your party immediately heads ');
            show(t.direction, '_direction');
            text(', into a ');
            show(t.room, '_room');
            text(' that smells of ');
            show(t.smell, '_smell');
            text(
              '. From there, you continue through another passageway that ends in a rectangular room decorated with ',
            );
            show(t.decor, '_decor');
            text('. There are ');
            show(t.number, '_number');
            text(' ');
            show(t.containers, '_containers');
            text(' in here, each carrying a strange religious symbol in it.');
          }
          text(' ');
          if (t.ran === 5) {
            text(
              'After walking through a tunnel that spirals downwards, you eventually enter an antechamber covered in ',
            );
            show(t.decor, '_decor');
            text('. From there, Stacey heads into a ');
            show(t.room, '_room');
            text(' drenched in a smell of ');
            show(t.smell, '_smell');
            text(', with ');
            show(t.number, '_number');
            text(' ');
            show(t.containers, '_containers');
            text(' pushed up against the ');
            show(t.direction, '_direction');
            text(' side of the room. ');
          }
          text(' ');
          if (t.ran === 6) {
            text('You make your way ');
            show(t.direction, '_direction');
            text(', through an old ');
            show(t.room, '_room');
            text(' covered in ');
            show(t.decor, '_decor');
            text(
              ". From there, Stacey orders you down a steep shaft that exits into an underground culvert. There's no other way out from here, but you're able to observe ",
            );
            show(t.number, '_number');
            text(' interesting ');
            show(t.containers, '_containers');
            text(" in the farthest end of the room you're standing in.");
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran2 === 1) {
              if (t.ran === 4) {
                text("Hmm… You smell that? It's in the entire building.");
              }
              text(' Alright. This is the place. The artifact should be around here somewhere.');
            }
            text(' ');
            if (t.ran2 === 2) {
              if (t.ran === 4) {
                text('What a strange smell…');
              }
              text(" Alright, we're here. Look around. Quickly. I wanna get out of here ASAP.");
            }
            text(' ');
            if (t.ran2 === 3) {
              text('We made it! Okay, it should be around here somewhere.');
            }
            text(' ');
            if (t.ran2 === 4) {
              text(
                'According to my contact, this is where the current, or former, owner stored the relic. Look around. It must be here!',
              );
            }
            text(' ');
            if (t.ran2 === 5) {
              text("Take a quick look around. It's supposed to be here somewhere.");
            }
            text(' ');
            if (t.ran2 === 6) {
              text("Okay. According to this, we've reached our goal. This is the room. Look around.");
            }
            text(' ');
            if (t.ran2 === 7) {
              text("We're here. Take a look around… I can almost smell ");
              show(s.quest_staceyname, '$quest_staceyname');
              text('! (Laughter). This is so exciting. ');
            }
            text(' ');
            if (t.ran2 === 8) {
              text("We're very close now. Take a good look around. It's here somewhere.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.adpos2 === 2) {
        text('  ');
        t.ran = random(1, 6);
        text(' ');
        t.ran2 = random(1, 6);
        text(' ');
        t.ran3 = random(1, 8);
        text(' ');
        include('DiceRolls');
        text(' ');
        s.chance = s.masterdex;
        text(' ');
        s.chance += s.npc.av45.dex;
        text(' ');
        s.chance /= 2;
        text(' ');
        s.chance -= s.skillroll;
        text('  ');
        if (s.enterdoor === true) {
          text(' ');
          t.rand = random(1, 6);
          html(' <strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.rand === 1) {
              text("Alright, we're through. Let's move.");
            }
            text(' ');
            if (t.rand === 2) {
              text(
                "(Laughter) Even if I had the code and everything, I wouldn't know how to enter it. Good thing I have you, ",
              );
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            }
            text(' ');
            if (t.rand === 3) {
              text("Great. Let's hope it doesn’t lock us in now. Better hurry. I don’t trust high-tech doors.");
            }
            text(' ');
            if (t.rand === 4) {
              text("A locked door is at least a sign we won't run into any raiders. Right? ");
            }
            text(' ');
            if (t.rand === 5) {
              text("Nice… Let's move forward.");
            }
            text(' ');
            if (t.rand === 6) {
              text('There we go. Easy as writing a first-term assay.');
            }
            text(' ');
          });
          html('<br><br>');
          delete s.enterdoor;
        }
        text(' ');
        if (s.action11 === true) {
          text('  ');
          t.cavein = true;
          text(' ');
          if (t.ran === 1) {
            text('You turn ');
            show(t.direction, '_direction');
            text(
              ' after heading into the cave and continue down a narrow tunnel. Then, after walking into a large, empty room, except for ',
            );
            show(t.cavething, '_cavething');
            text(", you're suddenly bombarded by a swarm of loose rocks coming from the ceiling! ");
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "After making your way past a large rock that blocks parts of the corridor leading forward, you're suddenly overwhelmed by a swarm of smaller rocks that pound down on your from the cave's ceiling!",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('After making your way past ');
            show(t.cavething, '_cavething');
            text(' in a strange room that smells of ');
            show(t.smell, '_smell');
            text(', you descend down through a narrow tunnel that suddenly collapses!');
            t.cavedone = true;
            s.crash = true;
            text(' ');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "You enter the cave and head down a burrowing tunnel that seems to have been formed by an ancient, underground river. Unfortunately, you're only able to walk a couple of yards before a large rock plummet down from the darkness above! ",
            );
          }
          text(' ');
          if (t.ran === 5) {
            html(
              'After walking through a narrow corridor, the eerie quietness around you is suddenly interrupted by a loud <strong>' +
                '"twang!"</strong> coming from a booby-trapped crossbow! ',
            );
            s.crossbowshot = true;
            text(' ');
          }
          text(' ');
          if (t.ran === 6) {
            text('After heading ');
            show(t.direction, '_direction');
            text(', through a small room containing ');
            show(t.cavething, '_cavething');
            html(
              ', the pitch-black silence is suddenly interrupted by a loud <strong>"BANG"</strong>' +
                ' coming from a booby-trapped rifle in an invisible alcove! ',
            );
            s.rifleshot = true;
            text(' ');
          }
          html('<br><br>');
          if (s.chance >= 1) {
            html(
              '<div class="green">Successful DEXTERITY check!</div><br><br>' +
                "Fortunately, you're able to dodge the oncoming threat and avoid getting injured.",
            );
          } else {
            html('<div class="red">Failed DEXTERITY check!</div> Your ');
            el('strong', {}, () => {
              text('Health (-');
              show(t.ran3, '_ran3');
              text(')');
            });
            text(" and Stacey's ");
            el('strong', {}, () => {
              text('Health (-');
              show(t.ran2, '_ran2');
              text(')');
            });
            text(' have decreased! ');
            s.masterhealth -= t.ran3;
            s.npc.av45.health -= t.ran2;
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.chance >= 1) {
              text(' ');
              if (t.ran3 === 1) {
                text('Damn! That was close. Are you alright? ');
                if (t.ran >= 5) {
                  text('These traps are a good sign, though.');
                }
                text(" Let's be more careful.");
              }
              text(' ');
              if (t.ran3 === 2) {
                text('Frakk! I felt that. Just an inch away from my head. ');
                if (t.ran >= 5) {
                  text('Damn traps. I hate them.');
                }
                text(' Have to be more careful.');
              }
              text(' ');
              if (t.ran3 === 3) {
                text(
                  "Shit! That was a close call. Are you alright, Sir? (Long pause) Let's be more careful from now on.",
                );
              }
              text(' ');
              if (t.ran3 === 4) {
                text('Woha! Close one. Damn. We have to be careful. ');
                if (t.ran >= 5) {
                  text('Could be more traps up ahead.');
                }
                text(' ');
              }
              text(' ');
              if (t.ran3 === 5) {
                text('Moons! I could feel something gracing my head. Close call. ');
                if (t.ran >= 5) {
                  text('We have to be careful. Could be more traps up ahead.');
                }
                text(' ');
              }
              text(' ');
              if (t.ran3 === 6) {
                text("Moons that was close! Everyone alright? (Long pause) Let's move forward. Carefully.");
              }
              text(' ');
              if (t.ran3 === 7) {
                text('Damn that was close! You alright? (Long pause). Tread really carefully now. ');
                if (t.ran >= 5) {
                  text('That might not be the only trap.');
                }
                text(' ');
              }
              text(' ');
              if (t.ran3 === 8) {
                text('Jesus and The Moons! That was a close one. You alright? Better be more careful. ');
                if (t.ran >= 5) {
                  text('Could be more traps up ahead.');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran3 === 1) {
                text("Ouch! I'm bleeding! ");
                if (t.ran >= 5) {
                  text('That projectile almost hit me right in the face.');
                }
                text(" Eh. I'll be fine. Let's continue.");
              }
              text(' ');
              if (t.ran3 === 2) {
                text(
                  "Damn! That hurt. Guess we were lucky though. Could've been much worse. You care to go first instead, Sir? (smile)",
                );
              }
              text(' ');
              if (t.ran3 === 3) {
                text(
                  "Awww! My arm! Damn, and it was my good arm. Everyone's okay? Let's be really careful while moving forward now.",
                );
              }
              text(' ');
              if (t.ran3 === 4) {
                text(
                  "Crap! My leg. Damn… Well… Could've been worse, I guess. We have to be really careful. Understood? ",
                );
                if (t.ran >= 5) {
                  text('Probably more traps up ahead.');
                }
                text(' ');
              }
              text(' ');
              if (t.ran3 === 5) {
                text('What the hell? ');
                if (t.ran >= 5) {
                  text('I hate traps. Especially when they hurt. ');
                } else {
                  text("This cave's obviously very unstable.");
                }
                text(" Let's be really careful now, okay? ");
              }
              text(' ');
              if (t.ran3 === 6) {
                text(
                  "Ouch! I was an inch away from getting my brains blown out. Okay. Let's move forward, but be really damn careful.",
                );
              }
              text(' ');
              if (t.ran3 === 7) {
                text("OOouh! Damn, my hand. It's bleeding. I think I broke my finger. ");
                if (t.ran >= 5) {
                  text("Sniping a relic hunter's hand like that is just fucking mean.");
                }
                text(" Okay. Let's move forward… Carefully. ");
              }
              text(' ');
              if (t.ran3 === 8) {
                text("Ouch! My foot. I've sprained my ankle");
                if (t.ran >= 5) {
                  text(' dodging that projectile. Just my luck');
                }
                text(". You alright? Let's be more careful moving forward now, okay? ");
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br>');
          if (t.ran2 === 1) {
            text(
              'After a minute of catching your breaths, your party continues forward, entering a very strange room after turning ',
            );
            show(t.direction, '_direction');
            text(' past a ');
            show(t.cavething, '_cavething');
            text('. This new room is decorated with ');
            show(t.decor, '_decor');
            text(" – adding to the cave's eeriness. There are ");
            show(t.number, '_number');
            text(' ');
            show(t.containers, '_containers');
            text(" standing along one of the walls. There's also a heavy smell of ");
            show(t.smell, '_smell');
            text(' lingering in here.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('After gathering yourselves and heading further into a long corridor, you enter a large room to the ');
            show(t.direction, '_direction');
            text(' dominated by ');
            show(t.cavething, '_cavething');
            html(
              '. <br><br>' +
                'Stacey heads into a narrow passageway from here, which leads into a sealed-off antechamber; empty, except for a large ',
            );
            show(t.container, '_container');
            text(' and some debris scattered across the floor.');
          }
          text(' ');
          if (t.ran2 === 3) {
            html(
              "With the sound of danger still echoing inside your heads, you continue forward into a large cave room that catches your interest for a couple of minutes. It's filled with pictures and inscribed texts, detailing a long-gone Great House's past achievements – a common practice during the Dark Ages; building dedicated shrines like these, which also suggests this cave is a burial ground for the members of that shrouded House. <br>" +
                '<br>After reading the texts, you deduce that this particular chamber belongs to ',
            );
            include('RanMale');
            text(' House ');
            show(t.surname, '_surname');
            text(', famous ');
            show(t.fampro, '_fampro');
            text(' that used to live and work in ');
            show(t.liveplace, '_liveplace');
            text('. ');
            if (s.aca <= 49) {
              html('<br><br>Studying these texts has improved your <strong>Academics skill (+1)</strong>!');
              s.aca += 1;
            }
            html('<br><br>You continue ');
            show(t.direction, '_direction');
            text(
              ' after making a quick investigation of the burial chamber, and enter into a large corridor that ends in a room dominated by ',
            );
            show(t.cavething, '_cavething');
            text('. ');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('After catching your breaths, you move forward, past a large room centered around ');
            show(t.cavething, '_cavething');
            text(
              '. That room leads into a strangely-adorned antechamber filled with occult markings and other obscure texts that you spend a minute investigating. ',
            );
            if (s.occult <= 29 && s.weatherroll <= 4) {
              html('<br><br> Studying the texts has increased your <strong>Occult (+1)</strong> skill! ');
              s.occult += 1;
              text(' ');
            }
            html(
              '<br><br>' +
                ' After moving her fingers across the markings and mumbling something unintelligible, Stacey suddenly discovers a secret door that opens with a light push against a hidden button. <br>' +
                '<br>The new room is even smaller than the antechamber, adorned with ',
            );
            show(t.decor, '_decor');
            text(', containing ');
            show(t.number, '_number');
            text(' ');
            show(t.containers, '_containers');
            text(' perfectly placed against the wall opposite of from where you entered. ');
            if (t.ariahere === true) {
              html('<br><br>');
              if (t.ran3 === 1) {
                text("If there's going to be more traps, this is probably where.");
              }
              text(' ');
              if (t.ran3 === 2) {
                text('Wow! Fantastic.');
              }
              text(' ');
              if (t.ran3 === 3) {
                text('This is really exciting.');
              }
              text(' ');
              if (t.ran3 === 4) {
                if (s.quest_aria >= 25) {
                  text('Wow. Why did I become a Chancellor? Relic hunting is much more exciting.');
                } else {
                  text('Wow. This is really high-tech, in a low-tech way.');
                }
              }
              text(' ');
              if (t.ran3 >= 5) {
                text('Wow… The wonders of history.');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('After catching your breaths, the relic hunting party continues ');
            show(t.direction, '_direction');
            text(", through a large natural hallway that's empty except for ");
            show(t.cavething, '_cavething');
            html(
              '.<br><br>' +
                'From there, Stacey leads you further up north, where the corridor ends in a large room filled with strange scriptures and debris scattered across the floor.',
            );
          }
          text(' ');
          if (t.ran2 === 6) {
            text('After making sure no one is in serious need of attention, your party continues ');
            show(t.direction, '_direction');
            text(', where a large corridor takes you into a peculiar room that smells of ');
            show(t.smell, '_smell');
            text('. The room contains ');
            show(t.cavething, '_cavething');
            text(' and ');
            show(t.number, '_number');
            text(' ');
            show(t.containers, '_containers');
            text(" that catch Stacey's attention.");
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text("This is the place suggested by one of our last leads. Let's see if we can find it.");
            }
            text(' ');
            if (t.ran3 === 2) {
              text("This should be the place. Alright. Exciting! Let's hope we don’t run into anymore dangers.");
            }
            text(' ');
            if (t.ran3 === 3) {
              text("Are you excited? Because this is the place. Let's search.");
            }
            text(' ');
            if (t.ran3 === 4) {
              text(
                "Alright, we've made it. This is the only place in this cave that I think could hold the relic. Let's search, thoroughly, and pray to all the gods we don't run into anymore dangers.",
              );
            }
            text(' ');
            if (t.ran3 === 5) {
              text('Alright. This is it. Help me search. The relic should be around here somewhere.');
            }
            text(' ');
            if (t.ran3 === 6) {
              text(
                "We made it. At least I hope we did. Let's search through this room. The artifact should be around here somewhere.",
              );
            }
            text(' ');
            if (t.ran3 === 7) {
              text('Hmm. It should be here according to Mr. ');
              include('RanMale');
              text(' ');
              show(t.surname, '_surname');
              text(". He's one of my leads up at The Historical Society. Never been wrong before. Help me search.");
            }
            text(' ');
            if (t.ran3 === 8) {
              text('Alright, help me search. This should be the place. And do watch out for traps!');
            }
            text(' ');
          });
          text(' ');
        } else {
          text('  ');
          if (t.ran === 1) {
            text('After making your way past a ');
            show(t.room, '_room');
            text(" that's empty except for ");
            show(t.thing, '_thing');
            html(
              ", you enter a larger room where you're greeted by a loud <strong>twang!</strong>" +
                ' coming from a booby-trapped crossbow! ',
            );
            s.crossbowshot = true;
            text(' ');
          }
          text(' ');
          if (t.ran === 2) {
            html(
              "After entering a small lobby, deteriorated and dilapidated, and moving into a narrow concrete corridor, you're only able to venture a couple of yards before a loud <strong>" +
                'bang!</strong> echoes out from a booby-trapped rifle! ',
            );
            s.rifleshot = true;
            text(' ');
          }
          text(' ');
          if (t.ran === 3) {
            text('After walking down through a set of stairs, you enter a very dilapidated room which smells of ');
            show(t.smell, '_smell');
            text(
              " coming from a nearby orifice in the walls. Unfortunately, this room is able to hold the weight of your feet for a couple of seconds before collapsing into the foundation – a fall that's almost two yards long!",
            );
            s.crash = true;
          }
          text(' ');
          if (t.ran === 4) {
            text('After heading ');
            show(t.direction, '_direction');
            text(' into a ');
            show(t.room, '_room');
            text(', Stacey stops for a second to investigate ');
            show(t.thing, '_thing');
            text(
              " that's lying on the ground in front of her. She's only able to eye the thing for a couple of seconds before the floor collapses underneath her – taking you with it down into a pitch-black hole! ",
            );
            s.crash = true;
            text(' ');
            t.hole = true;
          }
          text(' ');
          if (t.ran === 5) {
            text('After heading ');
            show(t.direction, '_direction');
            text(' into a ');
            show(t.room, '_room');
            text(
              ', which leads further into another passageway, Stacey trips over an invisible wire that sets of a small explosion from a booby-trapped device! ',
            );
            s.explo3 = true;
            text(' ');
          }
          text(' ');
          if (t.ran === 6) {
            text('After walking past a ');
            show(t.room, '_room');
            text(" that's empty except for ");
            show(t.thing, '_thing');
            text(
              ", your party heads down a descending tunnel that's able to hold your weight for only a couple of seconds before it collapses! ",
            );
            s.crash = true;
            text(' ');
          }
          html('<br><br>');
          if (s.chance >= 1) {
            html('<div class="green">Successful DEXTERITY check! </div> Fortunately, you avoid getting injured.');
          } else {
            html('<div class="red">Failed DEXTERITY check!</div> Your ');
            el('strong', {}, () => {
              text('Health (-');
              show(t.ran3, '_ran3');
              text(')');
            });
            text(" and Stacey's ");
            el('strong', {}, () => {
              text('Health (-');
              show(t.ran2, '_ran2');
              text(')');
            });
            text(' have decreased! ');
            s.masterhealth -= t.ran3;
            s.npc.av45.health -= t.ran2;
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.chance >= 1) {
              text(' ');
              if (t.ran3 === 1) {
                text('Damn. That was close. ');
                if (t.ran === 5) {
                  text('Those traps are meant to maim and not kill. Bastards. ');
                }
                text(' ');
              }
              text(' ');
              if (t.ran3 === 2) {
                text('Hoog! Close one. ');
                if (t.ran === 5) {
                  text(
                    'I hate those traps. Leave you barely alive and feet-less, a slow and painful death for a lonely relic hunter.',
                  );
                }
                text(' ');
              }
              text(' ');
              if (t.ran3 === 3) {
                text('Woha! I don’t like this place. Almost got ourselves killed.');
              }
              text(' ');
              if (t.ran3 === 4) {
                text('Shit! Close call there, ');
                if (s.npc.av45.status === 10) {
                  text('husband');
                } else {
                  show(s.npc.av45.callname, '$npc.av45.callname');
                }
                text('.');
              }
              text(' ');
              if (t.ran3 === 5) {
                text('Shit! I really don’t like this place.');
              }
              text(' ');
              if (t.ran3 === 6) {
                text('Wow. Close one.');
              }
              text(' ');
              if (t.ran3 === 7) {
                text('Moons. This place is more dangerous than I thought.');
              }
              text(' ');
              if (t.ran3 === 8) {
                text('Wow! The thrill is just building up (chuckle).');
              }
              text(' ');
              if (t.hole === true) {
                text('Can you help me up, ');
                show(s.pcFirstName, '$pcFirstName');
                text('?');
              }
              text(" Okay, let's move forward! Be careful. ");
            } else {
              text(' ');
              if (t.ran3 === 1) {
                text('Ouch! That hurt.');
              }
              text(' ');
              if (t.ran3 === 2) {
                text('Frakk! My arm. (Long pause) You all good?');
              }
              text(' ');
              if (t.ran3 === 3) {
                text('Ouff! That hurt. That. Really. Hurt. Argh… You guys alright?');
              }
              text(' ');
              if (t.ran3 === 4) {
                text("OUCH! Damn, my ankle. (Long pause) Everyone's good?");
              }
              text(' ');
              if (t.ran3 === 5) {
                text("Damn! How could I miss that? Ouch… Everyone's okay?");
              }
              text(' ');
              if (t.ran3 === 6) {
                text('Uff! That really hurt. Are you alright, ');
                show(s.pcFirstName, '$pcFirstName');
                text('? You look injured.');
              }
              text(' ');
              if (t.ran3 === 7) {
                text("Woha! Close call there. Could've killed us. All good?");
              }
              text(' ');
              if (t.ran3 === 8) {
                text('Ouff! Fuck, that hurt. One inch away from getting killed. (Long pause) All good?');
              }
              text(' ');
              if (t.hole === true) {
                text('I probably need some help getting up from here. (Long pause)');
              }
              text(" Okay. Let's move forward. Carefully. ");
            }
            text(' ');
          });
          t.thing = either(
            'a broken table',
            'an old armchair',
            'an old box',
            'a whipping cane',
            'a set of old butt-plugs',
            'a broken rifle',
            'a large painting',
            'a broken nanite lamp',
            'a used ammo mag',
            'a pile of used cartridges',
            'a bag of marbles',
          );
          t.room = either(
            'set of stairs',
            'hallway',
            'kitchen',
            'sleeping chamber',
            'foyer',
            'library',
            'antechamber',
            'bondage room',
            'passageway',
            'storage room',
            'room',
          );
          html('<br><br>');
          if (t.ran2 === 1) {
            text(
              "After catching your breath, you follow Stacey's advice and continue forward with uttermost care – through a ",
            );
            show(t.room, '_room');
            text(' decorated with ');
            show(t.decor, '_decor');
            text(' leading out into a strange-looking antechamber with walls covered in metal plates. There are ');
            show(t.number, '_number');
            text(' ');
            show(t.containers, '_containers');
            text(" standing in here, as well as an old bookshelf that's empty except for ");
            show(t.thing, '_thing');
            text('.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('After checking your gear, the party eventually heads ');
            show(t.direction, '_direction');
            text(', where you enter a large ');
            show(t.room, '_room');
            text(' decorated with ');
            show(t.decor, '_decor');
            text(". There's a strange odor in here, which is really hard to place, like a mixture of ");
            show(t.smell, '_smell');
            html(' and an earthy smell. <br><br> Stacey continues forward into a smaller room filled with ');
            show(t.containers, '_containers');
            text(". There's also a bookshelf in here, empty, except for ");
            show(t.thing, '_thing');
            text('.  ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('You move through the dust and smoke left by your unfortunate debacle and head ');
            show(t.direction, '_direction');
            text(', where you uncover a large room, almost as big as a church hall, filled with decorated ');
            show(t.containers, '_containers');
            text(' of a pre-Severance kind. There are at least ');
            show(t.number, '_number');
            html(
              ' dozen of them. <br><br>' +
                'Stacey turns around with a smile on her face, her voice echoing out in the huge void around you:',
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              'After retracting your steps, the party heads into a (hopefully) safer part of the building, through a large ',
            );
            show(t.room, '_room');
            text(' and into a gallery decorated with ');
            show(t.decor, '_decor');
            html('.  <br><br> Stacey stops for a second, investigating ');
            show(t.thing, '_thing');
            text(
              ", before continuing forward. After descending down another set of stairs, you enter a strange hallway covered in wooden plates – looking like sturdy chipboards. There's no way out of this room except from where you came. ",
            );
          }
          text(' ');
          if (t.ran2 === 5) {
            text('Stacey moves forward in a much more orderly fashion, through a ');
            show(t.room, '_room');
            text(' situated ');
            show(t.direction, '_direction');
            text(' from where you first entered the building and them further into a large gallery filled with ');
            show(t.containers, '_containers');
            text('.');
          }
          text(' ');
          if (t.ran2 === 6) {
            text('You only have to walk for another 20 seconds before Stacey stops in a ');
            show(t.room, '_room');
            text(' with ');
            show(t.number, '_number');
            text(' alcoves, each alcove containing its own ');
            show(t.container, '_container');
            html(
              '.<br><br>' +
                'After looking around for a minute, carefully examining her notes, the girl turns toward you and says:',
            );
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran3 === 1) {
              text('I think we made it. The relic should be around here somewhere.');
            }
            text(' ');
            if (t.ran3 === 2) {
              text("Alright, let's start searching. It should be around here somewhere.");
            }
            text(' ');
            if (t.ran3 === 3) {
              text('(Smile) I can almost smell ');
              show(s.quest_staceyname, '$quest_staceyname');
              text(". It's here. Somewhere. Let's start looking.");
            }
            text(' ');
            if (t.ran3 === 4) {
              text("We're here. According to a deceased relic hunter, ");
              include('RanGirl');
              text(' ');
              show(t.name, '_name');
              text(' ');
              show(t.lastname, '_lastname');
              text(', Moons rest her soul, this is where ');
              show(s.quest_staceyname, '$quest_staceyname');
              text(" should be. At least that's the last lead and the reason we're here. Let's start searching.");
            }
            text(' ');
            if (t.ran3 === 5) {
              text(
                "Not the place you'd expect. Or maybe it is? Let's start searching. I think it's around here somewhere. The relic. ",
              );
            }
            text(' ');
            if (t.ran3 === 6) {
              text("I'm sure it's here somewhere. Let's start looking.");
            }
            text(' ');
            if (t.ran3 === 7) {
              text("We made it. Let's start looking. ");
            }
            text(' ');
            if (t.ran3 === 8) {
              text(
                "I hope that was all of it – hopefully no more traps or unstable floors. Anyway, this is where the relic is supposed to be. Let's start looking.",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text('  ');
      }
      text('   ');
      if (s.adpos2 === 3) {
        text('  ');
        s.staceymonster = random(1, 4);
        text('  ');
        if (s.wopos <= 90 && s.wopos !== 29 && s.wopos !== 58) {
          s.staceymonster = either(3, 4);
        }
        text('  ');
        if (s.wopos <= 90 && s.wopos !== 29 && s.wopos !== 58 && s.staceymonster === 4 && s.quest_stacey2 !== 3) {
          s.staceymonster = 3;
        }
        text(' ');
        if (s.staceymonster === 1) {
          t.monster = 'a wrool cat';
          text(' ');
          t.typ = 'has';
          text(' ');
          t.typ2 = 1;
          text(' ');
          s.staceyabom = true;
          text(' ');
          t.wrool = true;
          text(' ');
        }
        text(' ');
        if (s.staceymonster === 2) {
          t.monster = 'a terrible monstrosity';
          t.typ = 'has';
          t.typ2 = 1;
          text('  ');
          s.staceyabom = true;
          text(' ');
        }
        text(' ');
        if (s.staceymonster === 3) {
          t.monster = 'a group of crazed denaar addicts';
          t.typ = 'have';
          text(' ');
        }
        text(' ');
        if (s.staceymonster === 4) {
          if (s.quest_stacey2 === 3) {
            t.monster = 'an unspeakable abomination';
            t.abomi = true;
            t.typ = 'has';
            t.typ2 = 1;
            text(' ');
            s.staceyabom = true;
          } else {
            t.monster = 'a group of frenzied tribalists';
            t.typ = 'have';
            text(' ');
          }
        }
        text('  ');
        if (s.enterdoor === true) {
          text(' ');
          t.rand = random(1, 4);
          html(' <strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.rand === 1) {
              text("Great. You got these doors under control. Let's move… You feel that strange smell?");
            }
            text(' ');
            if (t.rand === 2) {
              text("Alright, let's move forward!");
            }
            text(' ');
            if (t.rand === 3) {
              text(
                "Great! Let's move. Hmm… you see these claw marks on the inside of the door? What does that mean. Better be careful.",
              );
            }
            text(' ');
            if (t.rand === 4) {
              text('Excellent! I got my own techie with me. I never understood those doors.');
            }
            text(' ');
          });
          html('<br><br>');
          t.door = true;
          delete s.enterdoor;
        }
        text(' ');
        t.rand = random(1, 6);
        text(' ');
        t.ro = random(1, 5);
        text('  ');
        if (s.action11 === true) {
          text(' ');
          if (t.rand === 1) {
            text('After entering the cave, you turn ');
            show(t.direction, '_direction');
            text(', into a small, natural chamber with ');
            show(t.cavething, '_cavething');
            html(", before heading downwards through a narrow tunnel. <br><br> Suddenly, you're jumped by ");
            show(t.monster, '_monster');
            text(', who ');
            show(t.typ, '_typ');
            text(' been hiding in a nearby alcove! ');
          }
          text(' ');
          if (t.rand === 2) {
            text('After making your way ');
            show(t.direction, '_direction');
            html(
              ', your party stumbles upon a large, natural chamber dominated by a beautiful waterfall. Unfortunately, the babbling sound created by the water hides the danger that lurks up ahead. <br>' +
                "<br> After continuing through another corridor, you're suddenly and unexpectedly jumped by ",
            );
            show(t.monster, '_monster');
            text('!  ');
            s.amb = true;
            text(' ');
          }
          text(' ');
          if (t.rand === 3) {
            text('After getting your bearings and heading ');
            show(t.direction, '_direction');
            text(", you're immediately jumped by ");
            show(t.monster, '_monster');
            text(', who ');
            show(t.typ, '_typ');
            text(' been lurking in the shadows in a nearby cave room!');
          }
          text(' ');
          if (t.rand === 4) {
            html(
              'You spend at least ten minutes moving through a maze of various tunnels that Stacey seems to have trouble navigating. Her rather simple map does very little to help. <br>' +
                '<br> Unfortunately, after turning ',
            );
            show(t.direction, '_direction');
            text(' into a large antechamber, your disoriented party is suddenly jumped by ');
            show(t.monster, '_monster');
            text('! ');
          }
          text(' ');
          if (t.rand === 5) {
            text('After moving through a large corridor and passing ');
            show(t.cavething, '_cavething');
            text(' that you spend some time investigating, your party is suddenly attacked by a ');
            show(t.monster, '_monster');
            text(', who ');
            show(t.typ, '_typ');
            text(' been lurking in the shadows! ');
          }
          text(' ');
          if (t.rand === 6) {
            text('You descend into the underground through a large, natural tunnel that twists to the ');
            show(t.direction, '_direction');
            text(
              ". It feels like you've been walking for miles before finally entering a chamber with old cave paintings and a set of ",
            );
            show(t.containers, '_containers');
            html(
              ' standing in a circle in the middle of the room. <br><br>' +
                ' Unfortunately, you only get ten seconds to investigate the place before ',
            );
            show(t.monster, '_monster');
            text(' come');
            if (t.typ2 === 1) {
              text('s');
            }
            text(' out of the shadows and attack');
            if (t.typ2 === 1) {
              text('s');
            }
            text(' you! ');
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ro === 1) {
              text('Damn! Hold the line! Where did that come from?!');
            }
            text(' ');
            if (t.ro === 2) {
              text("What the hell's that? Defend yourselves!");
            }
            text(' ');
            if (t.ro === 3) {
              text('Noo!');
            }
            text(' ');
            if (t.ro === 4) {
              text("Fuck! Guys, don't run away in panic! We have to fight ");
              if (t.typ2 === 1) {
                text('it');
              } else {
                text('them');
              }
              text('!');
            }
            text(' ');
            if (t.ro === 5) {
              text('Ouch!!! Form a circle!');
            }
            text(' ');
          });
          text(' ');
        } else {
          text('  ');
          if (s.weatherroll <= 4) {
            text(' ');
            s.dooropen1 = true;
            text(' ');
          } else if (s.weatherroll <= 6) {
            text(' ');
            s.dooropen2 = true;
            text(' ');
          } else if (s.weatherroll <= 7) {
            text(' ');
            s.metalstair = true;
            text(' ');
          } else {
            text(' ');
            s.softstair = true;
            text(' ');
          }
          text(' ');
          if (t.rand === 1) {
            text(
              'After descending down a narrow corridor into the underground, built by professional masons long ago, you enter a large room, almost as large as a cathedral, filled with strange murals and ',
            );
            show(t.containers, '_containers');
            text(' standing in circles. There are at least ');
            show(t.number, '_number');
            html(
              ' dozens of them, all covered with a thick layer of stone dust. <br><br> Suddenly, and unexpectedly, ',
            );
            show(t.monster, '_monster');
            text(' emerge');
            if (t.typ2 === 1) {
              text('s');
            }
            text(' from the shadows! ');
            if (t.typ2 === 1) {
              text('It');
            } else {
              text('They');
            }
            text(' seem to have no other thought in mind than to rip you all to shreds! ');
          }
          text(' ');
          if (t.rand === 2) {
            text('After moving through a ');
            show(t.room, '_room');
            text(', empty except for ');
            show(t.thing, '_thing');
            html(
              ', you enter a larger chamber filled with strange objects – like an old furniture and artifact collector has dumped all his belongings in here. <br>' +
                '<br> You and Stacey spend roughly ten minutes going through the objects before ',
            );
            show(t.monster, '_monster');
            text(' suddenly jumps out from behind a pillar and attack');
            if (t.typ2 === 1) {
              text('s');
            }
            text(' you! ');
            s.crash = true;
            text(' ');
          }
          text(' ');
          if (t.rand === 3) {
            text('After walking past a ');
            show(t.room, '_room');
            text(', you enter a larger chamber that smells strange, like of ');
            show(t.smell, '_smell');
            html(
              ', and a nearby pile of odd debris is probably the source of the odor currently festering in here. <br>' +
                '<br>' +
                " The chamber is filled with other stuff as well, that Stacey thinks might hold the relic, but you're only able to scavenge through the area for a minute or two before ",
            );
            show(t.monster, '_monster');
            text(' jumps out from the dark and attacks you! ');
          }
          text(' ');
          if (t.rand === 4) {
            html(
              ' <strong>Stacey:</strong> <em>Follow me. This way.</em><br><br>' +
                " You press yourself closely up against Stacey's back when you follow the girl through a crammed corridor that leads out into a smaller room that looks like an old assembly room, with metal parts and other debris scattered across the floor. <br>" +
                "<br> You're only able to catch your breath before ",
            );
            show(t.monster, '_monster');
            text(' emerge');
            if (t.typ2 === 1) {
              text('s');
            }
            text(' from an adjacent room and attacks you!  ');
          }
          text(' ');
          if (t.rand === 5) {
            html(
              " You enter the building and try to get your bearings. It's unusually dusty in here for some reason. <br>" +
                "<br><strong>Stacey:</strong> <em>I think it's this way.</em><br><br> You follow Stacey into a ",
            );
            show(t.room, '_room');
            text(" that's empty except for ");
            show(t.thing, '_thing');
            text(', and move on through a narrow corridor that turns ');
            show(t.direction, '_direction');
            text('. The corridor smells of ');
            show(t.smell, '_smell');
            html(
              ', and you understand where that smell comes from as you enter a larger room filled with various equipment. <br>' +
                '<br>' +
                "The room's walls are covered in metal plates and a lonely nanite lamp casts its eerie light over the objects in front of you. <br>" +
                '<br> Stacey is only able to utter a couple of words before ',
            );
            show(t.monster, '_monster');
            text(' jump');
            if (t.typ2 === 1) {
              text('s');
            }
            text(' out from behind a large container and attack');
            if (t.typ2 === 1) {
              text('s');
            }
            text(' you! ');
          }
          text(' ');
          if (t.rand === 6) {
            text('After entering the building, you immediately turn ');
            show(t.direction, '_direction');
            text(
              ', through a narrow passageway that leads out into a medium-sized room filled with debris. Stacey points toward a group or ',
            );
            show(t.containers, '_containers');
            html(
              ' leaning up against one of the walls in here. They look very misplaced. <br><br>' +
                ' Suddenly, out of nowhere, ',
            );
            show(t.monster, '_monster');
            text(' jump');
            if (t.typ2 === 1) {
              text('s');
            }
            text(' out and attack');
            if (t.typ2 === 1) {
              text('s');
            }
            text(' you! ');
            s.crash = true;
            text(' ');
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ro === 1) {
              text('Oh mother! Frakk!');
            }
            text(' ');
            if (t.ro === 2) {
              text('Fuck! Okay, don’t panic! Form a circle!');
            }
            text(' ');
            if (t.ro === 3) {
              text('What the…!');
            }
            text(' ');
            if (t.ro === 4) {
              text('What the f…!');
            }
            text(' ');
            if (t.ro === 5) {
              text('Where did ');
              if (t.typ2 === 1) {
                text('that');
              } else {
                text('they');
              }
              text(' come from?! Hold the line!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text('   ');
      if (s.adpos2 === 4) {
        text('  ');
        s.staceymonster = random(10, 20);
        text(' ');
        t.rand = random(1, 6);
        text(' ');
        t.ro = random(1, 5);
        text('  ');
        if (s.enterdoor === true) {
          text(' ');
          t.rand = random(1, 4);
          text(' ');
          if (t.rand === 1) {
            text("You're the man, ");
            show(s.pcFirstName, '$pcFirstName');
            text('. I hate these doors.');
          }
          text(' ');
          if (t.rand === 2) {
            text(
              "Oh. Those things were buttons? I would've grown old and died here while trying to understand that tech thing. Alright. Let's move forward!",
            );
          }
          text(' ');
          if (t.rand === 3) {
            text("Good job! Let's move!");
          }
          text(' ');
          if (t.rand === 4) {
            text("Nice. We're in. Okay, let's head this way.");
          }
          html('<br><br>');
          delete s.enterdoor;
        }
        text('  ');
        if (s.action11 === true) {
          text(' ');
          if (t.rand === 1) {
            text('After turning ');
            show(t.direction, '_direction');
            html(
              " through a large passageway, you descend into a vast abyss that exposes you to such greatness that you're almost having trouble taking it all in, limited by the narrow scope of the human brain.<br>" +
                '<br>' +
                ' Cathedral-like cavern passages stretch out in all directions, leading to unknown depths that would take a lifetime to explore. ',
            );
            if (s.wopos <= 99) {
              text(
                'Knowing that hollows of this size exist under the city of Ikaanos makes all of you shudder – thoughts racing on what monstrosities and forces that might dwell down here.',
              );
            }
            html(
              '<br><br>' +
                "After what feels like forever, Stacey heads into a smaller corridor decorated with strange murals. There's a smell of ",
            );
            show(t.smell, '_smell');
            html(
              ' further up ahead, driven by winds that suggest this cavern has other entry points.  <br><br>' +
                ' After entering a large chamber, dominated by ',
            );
            show(t.number, '_number');
            text(' of ');
            show(t.containers, '_containers');
            text(', ');
            show(t.enemy, '_enemy');
            text(' suddenly emerge from an adjacent passage!  ');
          }
          text('  ');
          if (t.rand === 2) {
            text(
              "The cave you enter is pretty small, with narrow passageways that almost seem to have ben dug by human hands long ago, like an old raider's den or a mine. ",
            );
            if (s.quest_stacey2 === 3) {
              text(
                'There are also strange murals decorating the walls, looking very alike the writings found while searching for your brother.',
              );
            }
            html('<br><br> After making your way down a set of primitive stairs, you enter a large room filled with ');
            show(t.containers, '_containers');
            text(' and other bizarre equipment. In the middle of the room, you spot ');
            show(t.enemy, '_enemy');
            text(
              ", standing eerily quiet in complete darkness. They turn toward you with confident smiles, almost like they've been expecting visitors. ",
            );
          }
          text(' ');
          if (t.rand === 3) {
            text('After entering the cave, you turn ');
            show(t.direction, '_direction');
            text(', which leads to a small cavern dominated by ');
            if (s.quest_stacey2 === 3) {
              text('strange, alien-like murals');
            } else {
              show(t.cavething, '_cavething');
            }
            html(
              '. From there, you continue down a primitive set of stairs that exits into a rectangular room that seems to have been formed by human hands. <br>' +
                '<br> Unfortunately, you only get to investigate the room for ten seconds before ',
            );
            show(t.enemy, '_enemy');
            text(' launch out from an adjacent alcove! ');
          }
          text(' ');
          if (t.rand === 4) {
            html(
              "The complexity of the cave is more than what Stacey's primitive map suggests, forcing you to make several detours before you're able to grasp its layout.<br>" +
                '<br>' +
                " There's a strange smell in here, like from a burnt torch or a campfire, suggesting that there's some form of activity further up ahead. <br>" +
                '<br> Your fears are justified when ',
            );
            show(t.enemy, '_enemy');
            text(
              ' suddenly appears behind you. They seem to have been lying in ambush, waiting for the newly arrived party of intruders. ',
            );
          }
          text(' ');
          if (t.rand === 5) {
            html(
              "You spend roughly ten minutes trying to find your way out of an irregular maze of passageways that were not mentioned in Stacey' map.  <br>" +
                '<br>' +
                ' With one last combined effort, your party eventually reaches a large chamber that seems to have been dug out by human hands centuries ago. The room is dominated by ',
            );
            show(t.number, '_number');
            text(' ');
            show(t.containers, '_containers');
            text(', each decorated ');
            if (s.quest_stacey2 === 3) {
              text('with a set of strange occult symbols');
            } else {
              text('by bizarre murals');
              if (s.quest_stacey2 === 1) {
                text(' with insignias of a well-known sex-cult');
              } else {
                text(' with either tribal or some occult meaning');
              }
            }
            html(". <br><br> Unfortunately, you're not even able to catch your breath before ");
            show(t.enemy, '_enemy');
            text(' emerge from a nearby corridor. One of them is carrying the markings of ');
            if (s.quest_stacey2 === 1) {
              text('The Rod of Adem – a vicious sex-cult');
            } else if (s.quest_stacey2 === 2) {
              text('The Red Tide – a warmongering cult from Hakusan');
            } else if (s.quest_stacey2 === 3) {
              text('The Dagosa Cult – a feared occult gathering of worshippers');
            } else {
              text('a northern tribal group');
            }
            text('. ');
          }
          text(' ');
          if (t.rand === 6) {
            text("Following Stacey's map, your party heads ");
            show(t.direction, '_direction');
            html(
              ', into a vast underground cavern filled with stalagmites and stalactites. An eerie humming sound is coming from further below, judged to be an underground river or the pressure of a trapped thermal spring. <br>' +
                '<br>' +
                ' After descending down a spiraling passageway, either dug by human hands or created by the immense force of water in bygone eras, you enter a large chamber that is <em>' +
                'definitely</em> of human creation. <br><br>' +
                " You're only able to gaze through the room for ten seconds before ",
            );
            show(t.enemy, '_enemy');
            text(' appears from a side-passage! ');
            if (s.masterint >= 60) {
              html('<div class="green">Passed INTELLIGENCE check!</div> On the men\'s clothes, you spot the signs of ');
              if (s.quest_stacey2 === 1) {
                text("The Blue Star – a notorious sex cult that's currently festering in Lake City.");
              } else if (s.quest_stacey2 === 2) {
                text(
                  'the vicious "Group of Hope" – a lizard-worshipping cult that seeks to destroy the current republic of Ikaanos. ',
                );
              } else if (s.quest_stacey2 === 3) {
                text("Hermes Mysteris – an occult gathering of eccentrics that've been outlawed ages ago.");
              } else {
                text(
                  'a subsidiary group to House Teresto known as "The Seeker\'s Wing" – the only organized group of relic hunters in Ikaanos. This is obviously one of their hideouts',
                );
              }
            } else {
              html(
                '<div class="red">Failed INTELLIGENCE check!</div>' +
                  " They carry strange markings that you're unable to make any sense of",
              );
            }
            text('.  ');
          }
          html('<br><br><strong>Guardian:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ro === 1) {
              text(
                'Well, well… What are you doing down here? Never mind, trespassers are not welcome. Men! Take them! ',
              );
            }
            text(' ');
            if (t.ro === 2) {
              text("Ah (broad smile). Trespassers? You're not supposed to be down here. Take them! ");
              if (s.quest_stacey2 === 3) {
                text('For Adem!');
              }
              text(' ');
            }
            text(' ');
            if (t.ro === 3) {
              text(
                "(Laughter) What's this? An adventure party? A very unfortunate adventure party. We have more important tasks then to entertain guests. Take them!",
              );
            }
            text(' ');
            if (t.ro === 4) {
              text('Men! Take them, leave no one alive!');
            }
            text(' ');
            if (t.ro === 5) {
              text('What do we have here? (Confident smile). ');
              if (s.quest_stacey2 === 3) {
                text('The Powers of Adem have sent us a test!');
              }
              text(' Trespassers. Take them!');
            }
            text(' ');
          });
          html('<br><br>');
          if (t.ro === 1) {
            text(
              "Stacey gasps in shock, having trouble deciding whether she should negotiate with the group or try to escape. She's not able to decide on a choice, however, when the men throw themselves over you!",
            );
          }
          text(' ');
          if (t.ro === 2) {
            text(
              'Stacey makes a small attempt at negotiating with the men – an attempt that is quickly thwarted when the group throw themselves over you with unusual viciousness.',
            );
          }
          text(' ');
          if (t.ro === 3) {
            text(
              'Stacey quickly understands that you have no option of escaping this fight. She pulls out her weapon and shouts: ',
            );
          }
          text(' ');
          if (t.ro === 4) {
            text(
              "Stacey's half-hearted attempt at negotiating with the men in front of you is quickly thwarted when the group throws themselves over you!",
            );
          }
          text(' ');
          if (t.ro === 5) {
            text(
              "Stacey tries to plead with the men but is only able to utter a few syllables before she's muffled by the loud bangs of their rifles!",
            );
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ro === 1) {
              text('Oh… Fuck…');
            }
            text(' ');
            if (t.ro === 2) {
              text("We're only expl… Oh, fuck!");
            }
            text(' ');
            if (t.ro === 3) {
              text('Form a circle! We have to take them out!');
            }
            text(' ');
            if (t.ro === 4) {
              text('Please, we just… Fuck!');
            }
            text(' ');
            if (t.ro === 5) {
              text('Damn, take cover!');
            }
            text(' ');
          });
          text(' ');
        } else {
          text('  ');
          if (t.rand === 1) {
            text('You enter the building and quickly head ');
            show(t.direction, '_direction');
            text(', through a ');
            show(t.room, '_room');
            text(' and further into a large temple-like hall dominated by a circle of bizarre ');
            show(t.containers, '_containers');
            html('.  <br><br> Stacey starts investigating the ');
            show(t.containers, '_containers');
            text(' but is only able to study them for a minute before ');
            show(t.enemy, '_enemy');
            text(
              " emerge from an adjacent room. They must've been waiting in silence, since you failed to notice them upon entering this location. ",
            );
          }
          text(' ');
          if (t.rand === 2) {
            text(
              "The building is more or less completely empty, at least in the first couple of rooms that you're able to explore. After heading ",
            );
            show(t.direction, '_direction');
            text(', your party enters a large hallway with a stone shrine at the farthest end, flanked by ');
            show(t.number, '_number');
            text(' bizarre ');
            show(t.containers, '_containers');
            html(". <br><br> It takes less than 15 seconds before you notice that you're not alone as ");
            show(t.enemy, '_enemy');
            text(' suddenly jump out from behind a large pillar.  ');
          }
          text(' ');
          if (t.rand === 3) {
            text(
              'After entering the building, you descend down a narrow set of stairs that reach at least two floors below ground. The stairs exit out into a large chamber decorated with ',
            );
            show(t.decor, '_decor');
            text(' – oddly placed on the walls and on a set of ');
            show(t.containers, '_containers');
            text(' that dominate the ');
            show(t.direction, '_direction');
            html(' part of the room. <br><br> Suddenly, ');
            show(t.enemy, '_enemy');
            text(' emerge from an adjacent hallway, brandishing their pulled weapons with confidence.    ');
          }
          text(' ');
          if (t.rand === 4) {
            text(
              'You only get to explore the building for a couple of minutes, focusing on an interesting room decorated with ',
            );
            show(t.decor, '_decor');
            text(', before ');
            show(t.enemy, '_enemy');
            text(' jumps out behind you, obviously waiting for the right opportunity to confront the trespassers.');
          }
          text(' ');
          if (t.rand === 5) {
            text('You follow closely behind Stacey as she makes her way through an old corridor and out into a ');
            show(t.room, '_room');
            text(' filled with ');
            show(t.decor, '_decor');
            text('. She signals that this is the place where the relic should be and starts going through a set of ');
            show(t.containers, '_containers');
            html(". <br><br> Unfortunately, you're only able to help her for a minute before ");
            show(t.enemy, '_enemy');
            text(' rush in through an adjacent door!  ');
            s.crash = true;
            text(' ');
          }
          text(' ');
          if (t.rand === 6) {
            text('You enter a truly remarkable building, decorated with ');
            show(t.decor, '_decor');
            text(
              " and sporting a thick smell of oriental incense. There are countless of interesting items in here but you're only able to scour through a handful of them before ",
            );
            show(t.enemy, '_enemy');
            text(' suddenly rush out from an adjacent hallway, blocking your exit. ');
            s.adpos3 = 3;
          }
          html('<br><br><strong>Guardian:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ro === 1) {
              text('Looks like you took a wrong turn, guys. This is our house. Men! Drive them out!');
            }
            text(' ');
            if (t.ro === 2) {
              text("Intruders! You're not welcome here, raider scum. Kill them!");
            }
            text(' ');
            if (t.ro === 3) {
              text("You're not supposed to be here. Explain yourselves!");
            }
            text(' ');
            if (t.ro === 4) {
              text('And who the fuck are you? Men, take them out!');
            }
            text(' ');
            if (t.ro === 5) {
              text('(Laughter) Another group of intruders. What are you after? Never mind. Men! Drive them out!');
            }
            text(' ');
          });
          html('<br><br>');
          if (t.ro === 1) {
            text(
              "Stacey tries to plead with the men by holding her arms out in a surrendering gesture but quickly realizes that there's only one way out of this mess.",
            );
          }
          text(' ');
          if (t.ro === 2) {
            text("Stacey backs away, understanding that there's no way out of this hostile encounter.");
          }
          text(' ');
          if (t.ro === 3) {
            text(
              "Stacey makes a half-hearted attempt at reasoning with the men but quickly understands that there's no other way out of this mess than to defend yourself. ",
            );
          }
          text(' ');
          if (t.ro === 4) {
            text(
              "Stacey tries to plead with the men before pulling her weapon – quickly understanding that there's only one way out of this mess.",
            );
          }
          text(' ');
          if (t.ro === 5) {
            text(
              "Stacey makes an attempt at explaining herself but is cut short by the men's eagerness to take you out!",
            );
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ro === 1) {
              text('We were only looking for shel… Ooow Fuck!');
            }
            text(' ');
            if (t.ro === 2) {
              text('Alright guys, backs against each other! Take them out!');
            }
            text(' ');
            if (t.ro === 3) {
              text('We are looking for… Eh… Fuck! Take them out guys!');
            }
            text(' ');
            if (t.ro === 4) {
              text('We just made a wro… Shit! We can take them guys!');
            }
            text(' ');
            if (t.ro === 5) {
              text('Nothing, I… We… just… Aww, fuck!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.adpos2 === 5) {
        text('  ');
        if (s.enterdoor === true) {
          text(' ');
          t.rand = random(1, 4);
          html(' <strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.rand === 1) {
              text(
                "Phew. Glad that door was still working. Digging ourselves through a durasteel door would've taken forever. Alright, follow me.",
              );
            }
            text(' ');
            if (t.rand === 2) {
              text("(Holds ears) Damn that door was loud. Some lubrication wouldn't hurt, whomever's living in here. ");
              t.lub = true;
            }
            text(' ');
            if (t.rand === 3) {
              text("Alright. We're through. Follow me.");
            }
            text(' ');
            if (t.rand === 4) {
              text("Okay, I think it's this way. Follow me.");
            }
            text(' ');
          });
          html('<br><br>');
          if (t.budhere === true && t.lub === true) {
            html(' <strong>Bud:</strong> ');
            el('em', {}, () => {
              text(' ');
              t.ro = random(1, 4);
              text(' ');
              if (t.ro === 1) {
                text("Yeah, it's better to keep everyone and everything lubed (laughter).");
              }
              text(' ');
              if (t.ro === 2) {
                text('(Laughter) Yeah, gotta keep everything lubed, yo.');
              }
              text(' ');
              if (t.ro === 3) {
                show(s.pcFirstName, '$pcFirstName');
                text(', my bro, he has a lot of lube back home (laughter). ');
              }
              text(' ');
              if (t.ro === 4) {
                text('Yo, sis, I have like ten jokes in store for when a girl says that.');
              }
              text(' ');
            });
            html("<br><br><strong>Stacey:</strong> <em>You're really funny, Bud.</em><br><br>");
          }
          text(' ');
          delete s.enterdoor;
          text(' ');
        }
        text(' ');
        t.ran = random(1, 6);
        text(' ');
        t.rand = random(1, 6);
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
        if (s.action7 === 1) {
          text('  ');
          if (t.ran === 1) {
            html(
              "You search through the area with better confidence, now that you've defeated the guardians of this location.  <br>" +
                "<br> Unfortunately, there's no sign of ",
            );
            show(s.quest_staceyname, '$quest_staceyname');
            text(' anywhere ');
          }
          text(' ');
          if (t.ran === 2) {
            html(
              'You give the area a thorough search, hoping that the guardians have the relic close by. <br><br>' +
                " Unfortunately, there's no sign of it anywhere. Stacey says with resignation in her voice: ",
            );
          }
          text(' ');
          if (t.ran === 3) {
            html(
              'You spend close to 30 minutes searching through the area, hoping that the guardians, or whatever they were, have placed the relic somewhere close. <br>' +
                '<br> Even if you thoroughly investigate another room filled with ',
            );
            show(t.containers, '_containers');
            text(' and try to interpret some odd ');
            show(t.decor, '_decor');
            text(' hanging on the walls, there are no signs of ');
            show(s.quest_staceyname, '$quest_staceyname');
            text(" anywhere. It's not here. ");
          }
          text(' ');
          if (t.ran === 4) {
            html(
              'You, and especially Stacey, spend over 30 minutes going through the entire area, focusing on the location you reached right before getting ambushed. <br>' +
                '<br>' +
                "Your hopes are fading for each minute, until it's completely crushed when you conclude that the relic is nowhere to be found.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            html(
              'With hasty thoroughness, you, and especially Stacey, search through the location, focusing on the room you entered right before getting ambushed by the guardians, or whatever they were. <br>' +
                '<br> Unfortunately, you fail to find what you were looking for and conclude that ',
            );
            show(s.quest_staceyname, '$quest_staceyname');
            text(' is not here. ');
          }
          text(' ');
          if (t.ran === 6) {
            text(
              " You help Stacey going through the entire location one more time, hoping that you'll quickly uncover the whereabouts of ",
            );
            show(s.quest_staceyname, '$quest_staceyname');
            html(
              '. It must be around here somewhere. <br><br>' +
                ' Unfortunately, after about thirty minutes of searching, you conclude that the relic is nowhere to be found. ',
            );
          }
          html('<br><br><strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.rand === 1) {
              text(
                "Aww… Fuck. I suspected this. The relic is not here. They store it someplace else. Maybe there are some clues on those dead bodies, or elsewhere in this place. Let's investigate and see if we can find something.",
              );
            }
            text(' ');
            if (t.rand === 2) {
              if (s.followers >= 2) {
                text('Guys');
              } else {
                show(s.pcFirstName, '$pcFirstName');
              }
              text(
                "… I don’t think it's here. They must've stored it someplace else. Let's go through the bodies and see if we can find any clues.",
              );
            }
            text(' ');
            if (t.rand === 3) {
              text("Damn. I'm sorry, ");
              show(s.pcFirstName, '$pcFirstName');
              text(
                ". They probably didn’t keep it here. My leads were not… updated enough. Let's search through those bodies and see if we can find any clues.",
              );
            }
            text(' ');
            if (t.rand === 4) {
              text(
                "I hate to say this but… These guardians have probably placed the relic at another location. Let's search through those bodies and see if we can find any clues.",
              );
            }
            text(' ');
            if (t.rand === 5) {
              text(
                "Damn! All this for nothing. T… There must be some form of clues around here that can help us. Let's search through the bodies.",
              );
            }
            text(' ');
            if (t.rand === 6) {
              text(
                "Fuck. Don’t lose your hopes just yet. There have to be more clues around here that could shed some light over where the artifact is. Let's search through those bodies. I'll make another sweep in that room over there.",
              );
            }
            text(' ');
          });
          text(' ');
        } else {
          text('  ');
          if (s.action11 === true) {
            text('  ');
            if (t.ran === 1) {
              html(
                'The cave is rather small – consisting of narrow passageways in a conformed pattern that are easily navigated. <br>' +
                  '<br> Except for ',
              );
              show(t.cavething, '_cavething');
              text(
                " that Stacey studies for a couple of minutes, there are very few items of interest in here. It looks like you've either entered the wrong cave or that another relic hunter managed to snatch the item before you arrived. ",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "You're surprised, and disappointed, over the cave's size as you enter the area. It consists of two large rooms and a narrow passageway leading into a third room filled with ",
              );
              show(t.containers, '_containers');
              text(". There's also a strong smell of ");
              show(t.smell, '_smell');
              html(
                ' in here. <br><br>' +
                  " After going through the cave three times, you conclude that there's no sign anywhere of ",
              );
              show(s.quest_staceyname, '$quest_staceyname');
              text('. ');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'You\'re immediately disappointed upon entering the cave. "Cave" is probably the wrong word for it – this looks more like a small raider\'s den, only featuring ',
              );
              show(t.cavething, '_cavething');
              html(
                '. <br><br>' +
                  ' Stacey quickly concludes that the relic is not here. You either got the wrong information or have been broadsided by another relic hunter who managed to steal the artifact before you arrived. ',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'You enter a large hallway that seems to have been worked by human hands. Stacey quickly leads your party ',
              );
              show(t.direction, '_direction');
              text(', into a narrow corridor that takes you to another big room filled with ');
              show(t.containers, '_containers');
              text(' and ');
              show(t.cavething, '_cavething');
              html('.  <br><br> After going through both rooms thoroughly, you eventually conclude that ');
              show(s.quest_staceyname, '$quest_staceyname');
              text(" is nowhere to be found. It's not here. ");
            }
            text(' ');
            if (t.ran === 5) {
              text('You enter a large passageway that burrows to the ');
              show(t.direction, '_direction');
              text(", leading into a large dome-shaped room. There's a set of ");
              show(t.containers, '_containers');
              html(
                ' in here, shoved up against one of the walls, and a large hole in the middle that plummets down into an endless abyss. <br>' +
                  '<br> Unfortunately, ',
              );
              show(s.quest_staceyname, '$quest_staceyname');
              text(' is nowhere to be found and you eventually conclude that the relic is not here. ');
            }
            text(' ');
            if (t.ran === 6) {
              text('You make your way into a large cavern with ');
              show(t.number, '_number');
              html(
                ' descending passageways that slowly plummets into unknown depths. Stacey spends at least 30 minutes investigating these corridors without finding anything of importance. <br>' +
                  '<br>' +
                  ' The only place of interest is a small chamber that seems to have been worked by human hands. It contains ',
              );
              show(t.cavething, '_cavething');
              text(', with ');
              show(t.decor, '_decor');
              html(" hanging, somewhat misplaced on the room's walls. <br><br> Eventually, you conclude that ");
              show(s.quest_staceyname, '$quest_staceyname');
              text(" is nowhere to be found. It's probably not even in this cave anymore.  ");
            }
            html('<br><br><strong>Stacey:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.rand === 1) {
                text("Aww, shit. Okay, Let's look around and see if we can find any clues to its whereabouts.");
              }
              text(' ');
              if (t.rand === 2) {
                text(
                  "Okay. Let's not give up just yet. Help me look through this place one more time. Maybe there are some clues around here that can lead us in the right way.",
                );
              }
              text(' ');
              if (t.rand === 3) {
                text(
                  "Damn. I think the information I have is wrong. Let's look around and see if we can find any updated clues.",
                );
              }
              text(' ');
              if (t.rand === 4) {
                text(
                  'Don’t give up just yet. Help me search through this cave one more time. Maybe we can find clues somewhere that sheds a light on where it is.',
                );
              }
              text(' ');
              if (t.rand === 5) {
                text("Keep your spirits up. It's not lost yet. Let's search this place for clues. Help me!");
              }
              text(' ');
              if (t.rand === 6) {
                text(
                  'Damn. Okay… I have to go through my information again. Also help me search this cave one more time. Maybe we can find more clues somewhere.',
                );
              }
              text(' ');
            });
            text(' ');
          } else {
            text('  ');
            if (s.weatherroll <= 4) {
              text(' ');
              s.dooropen1 = true;
              text(' ');
            } else if (s.weatherroll <= 6) {
              text(' ');
              s.dooropen2 = true;
              text(' ');
            } else if (s.weatherroll <= 7) {
              text(' ');
              s.metalstair = true;
              text(' ');
            } else {
              text(' ');
              s.softstair = true;
              text(' ');
            }
            text(' ');
            if (t.ran === 1) {
              text('After entering the building, you quickly turn ');
              show(t.direction, '_direction');
              html(
                ', following closely behind Stacey. She concludes the first two rooms are of no interest before entering a large chamber that looks like an old congregational hall. <br>' +
                  "<br> The room's walls are covered in strange-looking ",
              );
              show(t.decor, '_decor');
              text(', with ');
              show(t.number, '_number');
              text(' ');
              show(t.containers, '_containers');
              text(' flanking a large shrine that you suspect is devoted to ');
              show(t.reli, '_reli');
              html('. <br><br> After spending 30 minutes going through the congregational hall, you conclude that ');
              show(s.quest_staceyname, '$quest_staceyname');
              text(" is nowhere to be found. It's probably not even here in the building anymore.  ");
            }
            text(' ');
            if (t.ran === 2) {
              text('After entering through the main door, Stacey enters a ');
              show(t.room, '_room');
              text(' filled with ');
              show(t.decor, '_decor');
              html(
                '. The room leads out into a larger hallway that ends in an antechamber with a blocked passageway. <br>' +
                  '<br>' +
                  ' After investigating the area thoroughly, you conclude that the "blocked passageway" is a fake room and that the relic is nowhere to be found. You probably have the wrong information. ',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('You immediately head ');
              show(t.direction, '_direction');
              html(
                ', through a hallway with two large adjacent rooms. <br><br>' +
                  ' The hallway ends in a third room, smaller than the rest but filled with ',
              );
              show(t.containers, '_containers');
              text(' of various sizes. Stacey immediately starts searching through the ');
              show(t.containers, '_containers');
              html(
                ', urging you to help her. <br><br>' +
                  " Unfortunately, the relic is nowhere to be found and you eventually conclude that it's probably not around here at all. ",
              );
            }
            text(' ');
            if (t.ran === 4) {
              html(
                "You're immediately engulfed by an eerie emptiness as you enter the building, or whatever you should call it, and make your way through the first hallway into a set of larger rooms. <br>" +
                  '<br> Stacey mutters while investigating ',
              );
              show(t.thing, '_thing');
              text(' lying on the floor in one of the rooms, before continuing into a ');
              show(t.room, '_room');
              text(' decorated with ');
              show(t.decor, '_decor');
              html(
                '.  <br><br>' +
                  ' After thoroughly searching through this last room, you eventually conclude that the relic is nowhere to be found. ',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text('After walking through an eerie hallway decorated with ');
              show(t.decor, '_decor');
              text(', you enter a large room with no other exits, dominated by a large number of ');
              show(t.containers, '_containers');
              text(". There's a faint smell of ");
              show(t.smell, '_smell');
              text(' coming from one of the ');
              show(t.containers, '_containers');
              html(
                ' and Stacey quickly tries to deduce their contents. <br><br>' +
                  ' After a brisk, 30-minute search, you eventually conclude that ',
              );
              show(s.quest_staceyname, '$quest_staceyname');
              text(' is not in this building. The information you have been given is either outdated or false. ');
            }
            text(' ');
            if (t.ran === 6) {
              text('You immediately enter a strange hallway, decorated with strange-looking ');
              show(t.decor, '_decor');
              text(' that somehow details the life and work of a congregation of worshippers belonging to ');
              show(t.reli, '_reli');
              html('. <br><br>');
              if (t.reli === 'an unknown cult' && s.quest_stacey2 === 1) {
                text(
                  'The odd decorations continue into a larger hall, filled with benches and strange contraptions. You quickly realize that this is a sacred room of worship for a devious sex cult and you are astonished over the detailed paintings decorating the walls.',
                );
                if (s.bondskill <= 119) {
                  html('<br><br>Your <strong>Bondage skill (+1)</strong> has increased!');
                  s.bondskill += 1;
                }
              } else {
                text(
                  'The hallway exits into a larger congregational hall filled with religious paraphernalia, statues and other items of worship.',
                );
              }
              html(
                '<br><br>' +
                  ' After a quick search through this last room, you conclude that the relic is not in this building, and probably never was. ',
              );
            }
            html('<br><br><strong>Stacey:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.rand === 1) {
                text(
                  "Aww… Fuck. It's a dud. We have to look through everything again. Maybe there are some clues lying around.",
                );
              }
              text(' ');
              if (t.rand === 2) {
                text("Hmm… Let's look through this room again and see if we can find any clues.");
              }
              text(' ');
              if (t.rand === 3) {
                if (s.followers >= 2) {
                  text('Guys');
                } else {
                  show(s.pcFirstName, '$pcFirstName');
                }
                text(', help me look through this room again. There must be more clues lying around somewhere.');
              }
              text(' ');
              if (t.rand === 4) {
                text(
                  "Keep your hopes up. Let's search for other clues. There's gotta be something somewhere that can shed a light on where it is. Damn.",
                );
              }
              text(' ');
              if (t.rand === 5) {
                text(
                  "Hmm… We've been given the wrong information. Let's look through everything one more time. Maybe we can find some clues.",
                );
              }
              text(' ');
              if (t.rand === 6) {
                text('Help me look through this room again. Maybe we can find some clues.');
              }
              text(' ');
            });
            text(' ');
            if (t.budhere === true) {
              html('<br><br><strong>Bud:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (t.rand === 1) {
                  text('This really sucks, Stacey. It sucks more than a Redhaven whore.');
                }
                text(' ');
                if (t.rand === 2) {
                  text('Bro… This is un-rad. Damn.');
                }
                text(' ');
                if (t.rand === 3) {
                  text('Bro… Shit… Not fun.');
                }
                text(' ');
                if (t.rand === 4) {
                  text(
                    "Alright, yo. I'll search through this, ehm, bathroom or whatever it is. Gotta take a leak anyway.",
                  );
                }
                text(' ');
                if (t.rand === 5) {
                  text(
                    "Alright you guys do that. I'm taking a shitter in the first room we passed. Bro's gotta empty his bowl's.",
                  );
                }
                text(' ');
                if (t.rand === 6) {
                  text('Fuck. Un-rad. Stupid fuckers who used to live here.');
                }
                text(' ');
              });
              text(' ');
            } else if (t.lovhere === true) {
              html('<br><br><strong>Lovisa:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (t.rand === 1) {
                  text("Let me help, Stacey. I've always been good at finding things.");
                }
                text(' ');
                if (t.rand === 2) {
                  text(
                    "I'll help. I always used to find the treasure when Mr. Robert arranged scavenger hunts at his mansion.",
                  );
                }
                text(' ');
                if (t.rand === 3) {
                  text('This place creeps me out. Better hurry guys.');
                }
                text(' ');
                if (t.rand === 4) {
                  text("I'll follow you, Mr. ");
                  show(s.pcLastName, '$pcLastName');
                  text('.');
                }
                text(' ');
                if (t.rand === 5) {
                  text("I'll be right behind you, Mr. ");
                  show(s.pcLastName, '$pcLastName');
                  text('. If you need help.');
                }
                text(' ');
                if (t.rand === 6) {
                  text("I'll help. Just tell me what to do.");
                }
                text(' ');
              });
              text(' ');
            } else if (t.nichere === true) {
              html('<br><br><strong>Nicole:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (t.rand === 1) {
                  text(
                    "Okay, what about that parapet up there? We never searched through it. I'll head up right away.",
                  );
                }
                text(' ');
                if (t.rand === 2) {
                  text("Hmm. I'll look through that first room again.");
                }
                text(' ');
                if (t.rand === 3) {
                  text("Okay, I'll check that other room.");
                }
                text(' ');
                if (t.rand === 4) {
                  text('I kinda suspected this when we entered.');
                }
                text(' ');
                if (t.rand === 5) {
                  text('Alright, after you Stacey.');
                }
                text(' ');
                if (t.rand === 6) {
                  text("Sure, I'll help you, Stacey. ");
                  show(s.pcFirstName, '$pcFirstName');
                  text(', why don’t you look in that other room again?');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text('  ');
        if (s.adpos3 >= 3 && s.adpos3 <= 5) {
          html(
            '<br><br>' +
              " Despite the absence of the item you're looking for, there are a couple of other interesting items in here that could be of value. ",
          );
        }
        text(' ');
      }
      text('  ');
      if (s.adpos2 === 6) {
        text(' ');
        if (s.justcombat === 4) {
          html(' You spend a couple of minutes gathering yourself after the vicious fight. <br><br>');
          if (s.staceymonster === 4 && s.quest_stacey2 !== 3) {
            html(
              'Broken spearheads and dead tribalists lie scattered across the floor. It almost looks like the aftermath of a medieval skirmish. <br>' +
                '<br>',
            );
          }
          text(' ');
          t.ro = random(1, 7);
          html(' <strong>Stacey:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ro === 1) {
              text(
                "That was probably not related to what we're searching for. Damn. Dangers come in many forms. Alright, let's investigate this room. It should be here somewhere.",
              );
            }
            text(' ');
            if (t.ro === 2) {
              text(
                "Damn. Okay, everyone's alright? Let's search through this place and see if we can find the relic somewhere. I hope there's not any more of them. ",
              );
            }
            text(' ');
            if (t.ro === 3) {
              text('You okay? ');
              if (s.staceyabom === true && s.action11 !== true) {
                text('What the hell was that thing doing in here?');
              }
              text(" Let's look through this room and see if we can find it.");
            }
            text(' ');
            if (t.ro === 4) {
              if (s.staceyabom === true && s.action11 !== true) {
                text('Shit. Was what that thing doing in here?');
              } else {
                text('The scum of Ikaanos. Anyway…');
              }
              text(" Let's give this place a thorough investigation so we can get out of here. ");
            }
            text(' ');
            if (t.ro === 5) {
              if (s.staceyabom === true && s.action11 !== true) {
                text('What the hell was that thing? Hopefully not related to the relic.');
              } else {
                text('Oww. That was crazy.');
              }
              text(" Everyone's okay? Now let's give this place a thorough search. Go! ");
            }
            text(' ');
            if (t.ro === 6) {
              if (s.staceyabom === true && s.action11 !== true) {
                text('Shit. I didn’t expect that. What the hell was that thing doing in here?');
              } else {
                text('Close one.');
              }
              text(
                ' Okay, if nobody is in need of stims, I suggest we start searching. The item should be here somewhere.',
              );
            }
            text(' ');
            if (t.ro === 7) {
              if (s.staceyabom === true && s.action11 !== true) {
                text('What was that thing doing here? I got a really bad feeling about this.');
              } else {
                text('Phew. Good thing we could handle it.');
              }
              text(
                " Everyone's alright? We have to start searching through this place. Fast. There could be more of them.",
              );
            }
            text(' ');
          });
          text('  ');
          delete s.staceyabom;
          text(' ');
          s.return = s.rempass;
          text('  ');
        }
        text(' ');
        if (s.justcombat === 5) {
          text(' ');
          t.ro = random(1, 5);
          html(
            " You're able to restore your bearings after about a minute, which also leaves enough time for the smoke to clear. <br>" +
              '<br><strong>Stacey:</strong>  ',
          );
          el('em', {}, () => {
            text(' ');
            if (s.action11 === true) {
              text(' ');
              if (t.ro === 1) {
                text(
                  "Shit. Let's hope there's not any more of them. Alright, let's find our relic and get the hell out of this Moon-forsaken cave.",
                );
              }
              text(' ');
              if (t.ro === 2) {
                text(
                  "Okay. I hope that was the last of them. Let's hurry and search through this cave before anyone else shows up.",
                );
              }
              text(' ');
              if (t.ro === 3) {
                text("Everyone's okay? Let's hurry and find that bloody artifact. ");
              }
              text(' ');
              if (t.ro === 4) {
                text(
                  "Shit. I didn’t expect that. Or maybe I did. Anyway, let's find that damn artifact and get the hell out of here. There could be more of them – in this cave or outside.",
                );
              }
              text(' ');
              if (t.ro === 5) {
                text("Okay… Phew… Let's hope no other threats are lurking in these caves. Hurry! We have to find it!");
              }
              text(' ');
            } else {
              text(' ');
              if (t.ro === 1) {
                text(
                  "Finally… Damn. That was a close call. Well, maybe not, but still. Okay, let's find that relic and get the hell out of here.",
                );
              }
              text(' ');
              if (t.ro === 2) {
                text("We don’t have time to linger in here. Let's find that relic and get out. Go!");
              }
              text(' ');
              if (t.ro === 3) {
                text('You okay? Anyway, we have to hurry. Find that artifact!');
              }
              text(' ');
              if (t.ro === 4) {
                text("Damn. Okay, let's find that relic and get out of here. There might be more of them coming.");
              }
              text(' ');
              if (t.ro === 5) {
                text(
                  "Okay, we don’t have time. Let's hurry and find that relic. There could be more of them. Either here or on the outside. Let's go!",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text('  ');
          s.action7 = random(1, 4);
          text(' ');
          s.return = s.rempass;
          text('  ');
        }
        html('<br><br>');
      }
      text(' ');
    }
    text('   ');
    if (s.adpos === 2 && s.adpos3 !== 6) {
      text(' ');
      t.where = either(
        'behind a plaque',
        'behind a concealed brick',
        'in a hidden vase',
        'behind a pile of rocks',
        'in a hidden hole in the wall',
        'inside a hidden sack',
        'in an old satchel',
        'in a container',
        'underneath a stone in the floor',
        'inside a large animal skull',
        'inside a worn leather cuirass',
      );
      text(' ');
      t.ran = random(1, 6);
      text(' ');
      if (t.ran <= 2) {
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
      } else if (t.ran <= 4) {
        text(' ');
        addmins(18);
        text(' ');
        s.daycount += 3;
        text(' ');
      } else {
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
      }
      text(' ');
      if (s.action11 === true) {
        text(' ');
        if (t.ran === 1) {
          text(
            "With the help of your nanite lamp, you're able to quickly search through the room. You uncover the relic's location ",
          );
          show(t.where, '_where');
          text('!');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'It only takes a couple of minutes before your combined efforts manage to uncover the artifacts whereabouts!',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text("It takes some time before you're able to uncover the artifact's location ");
          show(t.where, '_where');
          text('.');
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "After a very long search, with water dripping above your heads, you're finally able to uncover the artifact ",
          );
          show(t.where, '_where');
          text('!');
        }
        text(' ');
        if (t.ran === 5) {
          text("After much effort, you're finally able to find the artifact ");
          show(t.where, '_where');
          text(' in an adjacent room. Stacey looks very happy when you call on her and reveal your discovery. ');
        }
        text(' ');
        if (t.ran === 6) {
          text("You search through the entire cave before you're finally able to uncover the artifact ");
          show(t.where, '_where');
          text('. ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran === 1) {
          text('You only have to search the room for a couple of minutes before you find the relic ');
          show(t.where, '_where');
          text('.');
        }
        text(' ');
        if (t.ran === 2) {
          text("You're in luck! The relic is hidden ");
          show(t.where, '_where');
          text(
            ' and it only took a couple of minutes for you to uncover it. Stacey shrieks in happiness when you show her the item.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('You let Stacey investigate the main room while you head into a smaller compartment decorated with ');
          show(t.decor, '_decor');
          text('. There, you only need to spend ten minutes before uncovering the artifact ');
          show(t.where, '_where');
          html('! <br><br>Stacey becomes delighted when you head back and show her your discovery. ');
        }
        text(' ');
        if (t.ran === 4) {
          text("It takes a good 15 minutes before you're able to finally uncover the artifact ");
          show(t.where, '_where');
          text('. Stacey becomes delighted when you show her the precious item.');
        }
        text(' ');
        if (t.ran === 5) {
          text('You spend over 30 minutes looking all over for the relic, which is finally found ');
          show(t.where, '_where');
          text('.');
        }
        text(' ');
        if (t.ran === 6) {
          text("You're about to give up before Stacey uncovers the artifact ");
          show(t.where, '_where');
          text(
            " in an adjacent room. Her genuine, angelic shriek of happiness is something you'll remember for a very long time.",
          );
        }
        text(' ');
      }
      html('<br><br><strong>Stacey:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Woho! Fantastic! Alright, grab it and lets go.');
        }
        text(' ');
        if (t.ran === 2) {
          text("There it is! Wow. I'm so happy I'm almost crying. Alright, take the relic and lets go!");
        }
        text(' ');
        if (t.ran === 3) {
          text("Fantastic!  Alright, you can do the honors. Take it. I'll make another sweep over there. ");
        }
        text(' ');
        if (t.ran === 4) {
          text("That's it. The ");
          show(s.quest_staceyname, '$quest_staceyname');
          text('! We found it!');
        }
        text(' ');
        if (t.ran === 5) {
          text('There of all places. Wow. Anyway, congratulations. We did it! Now we just have to get out of here.');
        }
        text(' ');
        if (t.ran === 6) {
          text("We found it! Finally, I'm so happy right now… Alright, take it and let's leave.");
        }
        text(' ');
      });
      text(' ');
      if (t.ran >= 5) {
        html('<br><br> Your <strong>Stamina points (-1)</strong> have decreased! ');
        s.stampoints -= 1;
        text(' ');
      }
      text(' ');
      if (s.adpos3 >= 3 && s.adpos3 <= 5) {
        html('<br><br> There are also some other interesting items in here that could be of value. ');
      }
      text(' ');
      delete s.justcombat;
      text(' ');
    }
    text('  ');
    if (s.adpos === 3 && s.adpos3 !== 6) {
      text(' ');
      el('strong', {}, () => {
        text(' ');
        show(s.quest_staceyname, '$quest_staceyname');
        text(' added to Inventory! ');
      });
      html(
        '<br><br>' +
          " You're now able to process this relic after returning home (Stacey McClung &gt; Interact &gt; Process Relic). <br>" +
          "<br> Stacey's <strong>Fame (+1)</strong> has increased! ",
      );
      s.npc.av45.warfame += 1;
      html('<br><br><br>');
      include('Journal');
      text(' ');
      s.quest_stacey = 201;
      text(' ');
    }
    text('  ');
    if (s.adpos === 4 && s.adpos3 !== 6) {
      text('  ');
      s.quest_staceyloc = either(20, 25, 29, 30, 40, 45, 58, 65, 80, 100, 105, 110, 111, 120, 135);
      text('  ');
      if (s.quest_staceyloc === 111 && (s.quest_aria >= 99 || s.quest_aria <= 10 || s.quest_aria === undefined)) {
        s.quest_staceyloc = 110;
      }
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      s.stampoints -= 1;
      text('  ');
      t.ran = random(1, 6);
      text(' ');
      t.rand = random(1, 6);
      text('  ');
      if (s.action7 === 1) {
        text(' ');
        if (t.ran === 1) {
          text(
            "You're in luck! After searching through a satchel belonging to one of your assailants, you uncover a detailed map filled with inscriptions and side notes.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'After looking through a hidden satchel belonging to what you believe was one of your assailants, you discover an old scroll with notes, lists and other interesting information.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('After searching through a set of odd-looking alcoves, you uncover ');
          show(t.script, '_script');
          text(' detailing various locations and other interesting information related to this place.');
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "You're in luck. After searching through the corpse of what you believe was the guardians' leader, you uncover ",
          );
          show(t.script, '_script');
          text(' filled with various details, lists and a hand-drawn map.');
        }
        text(' ');
        if (t.ran === 5) {
          text('You only have to search for 15 minutes before uncovering ');
          show(t.script, '_script');
          text(' containing a large amount of interesting information, including what looks to be a map.');
        }
        text(' ');
        if (t.ran === 6) {
          text("After going through all the corpses belonging to your assailants, you're able to uncover ");
          show(t.script, '_script');
          text(' that Stacey finds very interesting upon reviewing them.');
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Let me see that (Long pause). Ah, I think I got it! Alright, let's get out of here.");
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'Hmm. Open it. (Long pause). Ah… Yes. This lists some other hideouts. We\'ve been wrong all the time. This was just one of their "safe rooms". Okay. Let\'s go!',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Ah. So that's where they hid their equipment. Okay. This is good. Look here. The map. I think it points to… Yes. I have it! Let's go! We have to hurry.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "Let me see. Oh. This is a better map. Much more updated. I believe we've been in one of their safehouses and not where they keep their precious items. ",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "Give that to me. Thanks. (Long pause) I think I got it. We've been fooled. This is just a safehouse. ",
            );
            if (s.action11 === true) {
              text('Or "safe cave".');
            }
            text(' Their real location is somewhere else. ');
          }
          text(' ');
          if (t.ran === 6) {
            text(
              "Ah. Yes. We've been wrong all along. The information I was given while investigating everything back home was at least ",
            );
            show(t.age, '_age');
            text(" years old. We're updated now. Let's go!");
          }
          text(' ');
        });
        text(' ');
      } else {
        text(' ');
        if (s.action11 === true) {
          text(' ');
          if (t.ran === 1) {
            text('You praise the gods when you stumble upon a very interesting ');
            show(t.container, '_container');
            text(' that contains ');
            show(t.script, '_script');
            text('. Stacey moves over to you and eyes through what you just found.');
          }
          text(' ');
          if (t.ran === 2) {
            text('After investigating a small hole in one of the cave walls, you uncover ');
            show(t.script, '_script');
            text(' inside an old satchel, its moisty texture suggesting it has been lying here for at least ');
            show(t.age, '_age');
            html(" years.<br><br>After summoning Stacey, the girl takes a quick look at what you've just found.");
          }
          text(' ');
          if (t.ran === 3) {
            text("You exit the cavern you're currently occupying and head ");
            show(t.direction, '_direction');
            text(", into another room that you didn’t see at first. There's ");
            show(t.cavething, '_cavething');
            text(' in the middle of the room and inside a hidden ');
            show(t.container, '_container');
            html(
              ', you manage to uncover something interesting – script! <br><br>' +
                'After revealing your unexpected discovery to Stacey, the girl takes a quick look and says with a smile on her face:',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "You're in luck. After moving a pair of old rocks, you uncover a hidden hole in the cave's floor where you find a satchel containing ",
            );
            show(t.script, '_script');
            text('. Stacey throws herself over its contents right away and says, after a couple of minutes:');
          }
          text(' ');
          if (t.ran === 5) {
            text('After about 15 minutes, Stacey manages to uncover a hidden ');
            show(t.container, '_container');
            text(' in an adjacent cave room. There, inside, she discovers ');
            show(t.script, '_script');
            text(', which she eyes through before exclaiming:');
          }
          text(' ');
          if (t.ran === 6) {
            text(
              "While investigating a nearby chamber, you hear a shriek of happiness from Stacey, who's managed to uncover ",
            );
            show(t.script, '_script');
            text(" from a hidden hole in the cave's wall.");
          }
          text(' ');
        } else {
          text('  ');
          if (t.ran === 1) {
            text(
              'You decide to move into an adjacent alcove, large enough to hold a bed or a working desk, where you quickly discover a hidden safe in one of the walls. The safe is open and contains ',
            );
            show(t.script, '_script');
            text(
              " that catch Stacey's interest right away. She eyes through the content for a couple of minutes before saying:",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "You head back to the first room you entered and make a thorough search. And you're in luck – there, you discover a hidden hole in the wall, behind a loose wooden board. Inside lies a satchel containing ",
            );
            show(t.script, '_script');
            html(
              '. <br><br>' +
                ' After revealing your findings to Stacey, the girl eyes them through thoroughly and exclaims with a broad smile on her face:',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "You're in luck! After a couple of minutes, Stacey discovers a hidden vault, thankfully without any locks, containing ",
            );
            show(t.script, '_script');
            text(' among a set of other things. She eyes through her discovery before saying:');
          }
          text(' ');
          if (t.ran === 4) {
            text("After a couple of minutes, you're able to pull out ");
            show(t.script, '_script');
            text(
              ' from underneath two loose floorboards. Stacey quickly examines your findings and says with a smile on her face:',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text('The Gods are obviously with you this day. After investigating a set of ');
            show(t.containers, '_containers');
            text(' in a nearby alcove, Stacey uncovers ');
            show(t.script, '_script');
            text(' that she investigates thoroughly before saying:');
          }
          text(' ');
          if (t.ran === 6) {
            text('You decide to head into an adjacent room where you quickly discover ');
            show(t.script, '_script');
            html(
              ' that Stacey throws herself over immediately.<br><br>' +
                'She eyes through the content, humming and mumbling incoherent words, before finally breaking out in a broad smile: ',
            );
          }
          text(' ');
        }
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.rand === 1) {
            text(
              'This is it! Look at this map. It\'s much more up to date than the one I was given and it mentions certain "items of interest". Okay, let\'s go!',
            );
          }
          text(' ');
          if (t.rand === 2) {
            text(
              "I found it. No, we found it! Look here. I knew it. That's where my first clues over at The Academy pointed to. Okay. Let's get out of here.",
            );
          }
          text(' ');
          if (t.rand === 3) {
            text(
              '(Laughter) This is very interesting. We got a new clue to investigate. This text here even mentions it. So… ',
            );
            show(s.quest_staceyname, '$quest_staceyname');
            text(" is hopefully there. It's up to you if you want to return home first or if we head out right away.");
          }
          text(' ');
          if (t.rand === 4) {
            text(
              "Alright. These texts here are certainly of an interesting nature. We have a new clue. Okay, let's go.",
            );
          }
          text(' ');
          if (t.rand === 5) {
            text(
              "Yes! Finally. I think I know where it is. Interesting! If you feel we're geared up for another adventure, I'm ready.",
            );
          }
          text(' ');
          if (t.rand === 6) {
            text("Great! I think I know where. Let's get out of here.");
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br><strong>Clues point to (location):</strong>  ');
      if (s.quest_staceyloc === 20) {
        text('Hamilton Square.');
      }
      text(' ');
      if (s.quest_staceyloc === 25) {
        text('South Redhaven.');
      }
      text(' ');
      if (s.quest_staceyloc === 29) {
        text('Ishir Valley.');
      }
      text(' ');
      if (s.quest_staceyloc === 30) {
        text('Whitehaven.');
      }
      text(' ');
      if (s.quest_staceyloc === 40) {
        text("Crow's End.");
      }
      text(' ');
      if (s.quest_staceyloc === 45) {
        text('Procoms.');
      }
      text(' ');
      if (s.quest_staceyloc === 58) {
        text('The Wetlands.');
      }
      text(' ');
      if (s.quest_staceyloc === 65) {
        text('Marston Avenue.');
      }
      text(' ');
      if (s.quest_staceyloc === 80) {
        text('Streets of Raikan.');
      }
      text(' ');
      if (s.quest_staceyloc === 100) {
        text("Imogen's Barrow.");
      }
      text(' ');
      if (s.quest_staceyloc === 105) {
        text("Preacher's Pond.");
      }
      text(' ');
      if (s.quest_staceyloc === 110) {
        text('Darkmere.');
      }
      text(' ');
      if (s.quest_staceyloc === 111) {
        text('Corazon Jungles.');
      }
      text(' ');
      if (s.quest_staceyloc === 120) {
        text("Bela's Marsh.");
      }
      text(' ');
      if (s.quest_staceyloc === 135) {
        text('Silfren Woods.');
      }
      text(' ');
      if (s.adpos3 >= 3 && s.adpos3 <= 5) {
        html('<br><br> You still have some valuable loot at this location that you can take. ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos3 === 6) {
      text(' ');
      t.ran = random(1, 40);
      text(' ');
      t.ran2 = random(-1, 4);
      text(' ');
      t.ran3 = random(-1, 4);
      text(' ');
      t.ran4 = random(-2, 3);
      text(' ');
      t.ran5 = random(-10, 3);
      text(' ');
      t.ran6 = random(-1, 4);
      text(' ');
      t.ran7 = random(-1, 4);
      text(' ');
      t.ran8 = random(-9, 1);
      text(' ');
      t.ran9 = random(-6, 1);
      text(' ');
      t.ran10 = random(-1, 4);
      text(' ');
      el('strong', {}, () => {
        text(' ');
        if (t.ran >= 1) {
          text('x_ran units of Merchandise added to Inventory!');
          s.swag += t.ran;
          html('<br>');
        }
        text(' ');
        if (t.ran2 >= 1) {
          text('x_ran2 units of Gold added to Inventory!');
          s.gold += t.ran2;
          html('<br>');
        }
        text(' ');
        if (t.ran3 >= 1) {
          text('x_ran3 Artifacts (common) added to Inventory!');
          s.ownartifact += t.ran3;
          html('<br>');
        }
        text(' ');
        if (t.ran4 >= 1) {
          text('x_ran4 Artifacts (uncommon) added to Inventory!');
          s.ownartifact2 += t.ran4;
          html('<br>');
        }
        text(' ');
        if (t.ran5 >= 1) {
          text('x_ran5 Artifacts (unique) added to Inventory!');
          s.ownartifact3 += t.ran5;
          html('<br>');
        }
        text(' ');
        if (t.ran6 >= 1) {
          text('x_ran6 Rifles added to Inventory!');
          s.ownrifle += t.ran6;
          html('<br>');
        }
        text(' ');
        if (t.ran7 >= 1) {
          text('x_ran7 units of Silver added to Inventory!');
          s.silver += t.ran7;
          html('<br>');
        }
        text(' ');
        if (t.ran8 >= 1) {
          text('x1 Embryl stone added to Inventory!');
          s.embryl += t.ran8;
          html('<br>');
        }
        text(' ');
        if (t.ran9 >= 1) {
          text('x1 Diamond added to Inventory!');
          s.diamond += t.ran9;
          html('<br>');
        }
        text(' ');
        if (t.ran10 >= 1) {
          text('x_ran10 Golden necklaces added to Inventory!');
          s.ownnecklace3 += t.ran10;
          html('<br>');
        }
        text(' ');
      });
      text(' ');
      s.take = 1;
      text(' ');
      s.adpos3 = 99;
      text(' ');
      t.blockdef = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5 && t.blockdef === undefined) {
      text(' ');
      t.defeated = true;
      text(' ');
      if (s.justcombat === 4) {
        html(
          ' Thankfully, your unorganized enemy fails to pursue you as you retreat away, bruised and bloodied, from the vicious fight.  <br>' +
            '<br>' +
            " Unfortunately, that same enemy has managed to either remove or destroy the relic that was your quest's objective. ",
        );
        show(s.quest_staceyname, '$quest_staceyname');
        text(' is now lost forever.  ');
        s.return = s.rempass;
        text('  ');
      }
      text(' ');
      if (s.justcombat === 5) {
        text(
          ' Somehow, you and what remains of your party manage to retreat in an orderly fashion and escape the horrors of ',
        );
        if (s.action11 === true) {
          text('the cave.');
        } else {
          text(' what you encountered inside that derelict building.');
        }
        html(
          '<br><br>' +
            ' Unfortunately, the guardians manage to secure their belongings and run away with the relic you were searching for. ',
        );
        show(s.quest_staceyname, '$quest_staceyname');
        text(' is lost forever. ');
        s.return = s.rempass;
        text('  ');
      }
      html('<br><br><center> <div class="red blink_me">MISSION FAILED!</div> </center>');
      s.missiontake = true;
      s.adpos3 = 0;
      s.quest_stacey = 0;
      delete s.quest_staceyname;
      delete s.quest_staceyloc;
    }
    text(' ');
    if (s.adpos === 6) {
      text(' Wake up after fight from guardians. Area deserted artifact has fled. ');
      s.quest_stacey = 0;
      text(' ');
      delete s.quest_staceyname;
      text(' ');
      delete s.quest_staceyloc;
      text(' ');
    }
    text(' ');
    if (s.adpos === 10) {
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
              if (
                s.string1 === s.staceykey1 &&
                s.string2 === s.staceykey2 &&
                s.string3 === s.staceykey3 &&
                s.string4 === s.staceykey4
              ) {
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
  }
  text('   ');
  if (s.m2scaving === 35) {
    if (s.artpower === undefined) {
      text(' ');
      t.r = random(1, 4);
      text(' ');
      s.artpower = random(1, 4);
      text(' ');
      if (t.r <= 2 && s.artpower === 4) {
        s.artpower = 3;
      }
      text(' ');
    }
    if (s.artpower === 1) {
      t.cashy = 10000;
      text(' ');
      t.infgain = 500;
      text(' ');
    }
    if (s.artpower === 2) {
      t.cashy = 20000;
      t.infgain = 1500;
      text(' ');
    }
    if (s.artpower === 3) {
      t.cashy = 30000;
      t.infgain = 3500;
      text(' ');
    }
    if (s.artpower === 4) {
      t.cashy = 50000;
      t.infgain = 6000;
      text(' ');
    }
    el('center', {}, () => {
      el('div', { class: 'bigtex uppernocut' }, () => {
        text(' "');
        show(s.quest_staceyname, '$quest_staceyname');
        text('" ');
      });
    });
    html('<br>');
    if (s.artpower === 1) {
      text(' ');
      if (s.quest_stacey2 === 0) {
        text(
          "While this relic is legendary, it's not of a nature that would in any way make you famous or obscenely rich.",
        );
      }
      text(' ');
      if (s.quest_stacey2 === 1) {
        text(
          "While this obscene artifact is of a lesser value compared to other legendary sex-cult affiliated relics, it's still many times more important than your average Redhaven Market trinket. ",
        );
      }
      text(' ');
      if (s.quest_stacey2 === 2) {
        text(
          "While this relic is one of many legendary weapons found in Ikaanos, its value shouldn't be underestimated.",
        );
      }
      text(' ');
      if (s.quest_stacey2 === 3) {
        text(
          "This occult artifact isn't of a unique legendary nature but would still bring in a noticeable amount of cash if you'd decide to sell it.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.artpower === 2) {
      text(' ');
      if (s.quest_stacey2 === 0) {
        text(
          'This relic is of a unique kind and could bring in a sizeable amount of cash if sold – as long as Stacey can find the right buyer.',
        );
      }
      text(' ');
      if (s.quest_stacey2 === 1) {
        text('This obscene relic has a very high value and would be easy to sell to a sex-oriented cult.');
      }
      text(' ');
      if (s.quest_stacey2 === 2) {
        text("This legendary weapon would bring in some serious cash if Stacey's able to find the right buyer.");
      }
      text(' ');
      if (s.quest_stacey2 === 3) {
        text(
          'This legendary artifact is mentioned in several occult texts and would probably be of interest for many obscure cults and arcane research groups at The Academy.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.artpower === 3) {
      text(' ');
      if (s.quest_stacey2 === 0) {
        text(
          'The value of this relic shouldn’t be underestimated. It is of a very unique kind and would be one of the centerpieces in a museum.',
        );
      }
      text(' ');
      if (s.quest_stacey2 === 1) {
        text(
          'This obscene relic is highly sought-after by many sex cults in Ikaanos. Finding a buyer would be extremely easy.',
        );
      }
      text(' ');
      if (s.quest_stacey2 === 2) {
        text(
          'This legendary weapon is mentioned in many texts and would probably start a bidding war between warlords and other collectors.',
        );
      }
      text(' ');
      if (s.quest_stacey2 === 3) {
        text(
          'This legendary artifact is mentioned in many occult texts and would probably bring in a sizeable amount cash if Stacey finds the right buyer.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.artpower === 4) {
      text(' ');
      if (s.quest_stacey2 === 0) {
        text(
          "You have a unique legendary artifact in your possession that would be the centerpiece of any museum. It's value is close to priceless and great fame would follow anyone who possesses it.",
        );
      }
      text(' ');
      if (s.quest_stacey2 === 1) {
        text('This unique item is one of the cornerstones in the legends of sex-worshipping cults throughout Ikaanos.');
      }
      text(' ');
      if (s.quest_stacey2 === 2) {
        text(
          'This weapon is one of the most fabled items in existence and could potentially bring in a sum that would support a normal family for an entire lifetime.',
        );
      }
      text(' ');
      if (s.quest_stacey2 === 3) {
        text(
          'This item is a priceless occult artifact mentioned in countless obscure texts throughout the many libraries of Ikaanos.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.doart === undefined) {
      html('<br><br><strong>EFFECTS</strong><br><strong>Level:</strong> ');
      show(s.artpower, '$artpower');
      html('/4.<br><strong>Sell:</strong> +$');
      print(setup.formatNumber(t.cashy));
      html('.<br><strong>Donate:</strong> +');
      show(s.artpower, '$artpower');
      html(' Standing (historical society), +12 Affection (Stacey).<br><strong>Keep:</strong> ');
      if (s.artpower === 1) {
        text(' +');
        print(setup.formatNumber(t.infgain));
        text(' Influence. ');
      }
      text(' ');
      if (s.artpower === 2) {
        text(' +');
        print(setup.formatNumber(t.infgain));
        text(' Influence. ');
      }
      text(' ');
      if (s.artpower === 3) {
        text(' ');
        if (s.quest_stacey2 === 0) {
          text('+');
          print(setup.formatNumber(t.infgain));
          text(' Influence.');
        }
        text(' ');
        if (s.quest_stacey2 === 1) {
          text('+1 Household Corruption/day.');
        }
        text(' ');
        if (s.quest_stacey2 === 2) {
          text('Combat training bonus (+1).');
        }
        text(' ');
        if (s.quest_stacey2 === 3) {
          text('Occult skill (+1).');
        }
        text(' ');
      }
      text(' ');
      if (s.artpower === 4) {
        text(' ');
        if (s.quest_stacey2 === 0) {
          text('+');
          print(setup.formatNumber(t.infgain));
          text(' Influence.');
        }
        text(' ');
        if (s.quest_stacey2 === 1) {
          text('+1 Household Corruption/day.');
        }
        text(' ');
        if (s.quest_stacey2 === 2) {
          text('Combat training bonus (+1).');
        }
        text(' ');
        if (s.quest_stacey2 === 3) {
          text('Occult skill (+2).');
        }
        text(' ');
      }
      html('<br><br><br>');
      el('div', { class: 'row ulvendor' }, () => {
        link('Sell', 'M2Scaving', () => {
          s.doart = 1;
        });
        text(' ');
        link('Donate', 'M2Scaving', () => {
          s.doart = 2;
        });
        text(' ');
        link('Keep', 'M2Scaving', () => {
          s.doart = 3;
        });
      });
    }
    text('  ');
    if (s.doart >= 1) {
      html('<br><br>');
    }
    text('  ');
    if (s.doart === 1) {
      text(' ');
      t.ra = random(1, 4);
      text(' ');
      include('RanMale');
      t.occy = either(
        'seasoned Emkid',
        'prominent professor',
        'artifact collector',
        'whore-house owner',
        'warlord',
        'Academy Council member',
        'slave trainer',
        'famous Poker Player',
        'Bondage Fanatic',
        'Academy Professor',
        'Esteemed Scholar',
        'Broker',
        'Money-lender',
        'Despised Money-lender',
        'famous Usurer',
        'Con-artist',
        'Arena champion',
        'Property Magnate',
        'Industrial Magnate',
        'Lake City Magnate',
      );
      el('center', {}, () => {
        el('div', { class: 'blink_me tex17px' }, () => {
          el('strong', {}, () => {
            show(s.quest_staceyname, '$quest_staceyname');
            text(' has been sold!');
          });
        });
        html('<br><strong>Buyer:</strong> ');
        show(t.name, '_name');
        text(' ');
        show(t.surname, '_surname');
        text(' (');
        show(t.occy, '_occy');
        text('). ');
        s.cash += t.cashy;
        text(' ');
        if (s.artpower >= 4 && s.quest_stacey2 === 3) {
          html('<br><br><strong>Control (Ikaanos):</strong>');
          el('div', { class: 'red' }, () => {
            text('-');
            show(t.ra, '_ra');
            text('.');
          });
          s.faction.ikaanos.control -= t.ra;
        }
        text(' ');
        if (s.artpower >= 4 && s.quest_stacey2 === 1) {
          html('<br><br><strong>Corruption (Ikaanos):</strong>');
          el('div', { class: 'green' }, () => {
            text('+');
            show(t.ra, '_ra');
            text('.');
          });
          s.faction.ikaanos.corruption += t.ra;
        }
      });
    }
    text('  ');
    if (s.doart === 2) {
      el('center', {}, () => {
        el('div', { class: 'blink_me tex17px' }, () => {
          el('strong', {}, () => {
            show(s.quest_staceyname, '$quest_staceyname');
            text(' has been donated to The Historical Society!');
          });
        });
        if (s.faction.his.standing <= 69) {
          html('<br><br><strong>Standing (Historical Society):</strong>');
          el('div', { class: 'green' }, () => {
            text('+');
            show(s.artpower, '$artpower');
            text('.');
          });
          s.faction.his.standing += s.artpower;
        }
      });
      t.ran = random(1, 8);
      html('<br><strong>Stacey:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Good call, ');
          show(s.pcFirstName, '$pcFirstName');
          text(". That's where it belongs. ");
          if (s.npc.av45.likesadist >= 60) {
            text("Now let's celebrate this with a good fuck, shall we (wink)?");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text('You did the right choice. Thank you.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Excellent. Now this item can be marveled upon by all prominent scholars of Ikaanos.');
        }
        text(' ');
        if (t.ran === 4) {
          text('Excellent. Thank you. It really belongs in a museum. ');
          if (s.npc.av45.likesadist >= 60) {
            text('Alright, want to celebrate? I mean… "celebrate", you and I, naked somewhere (wink)?');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 5) {
          text("Perfect. I'll have it delivered to the Historical Society tomorrow.");
        }
        text(' ');
        if (t.ran === 6) {
          text("That's where it belongs. Thank you.");
        }
        text(' ');
        if (t.ran === 7) {
          text('Good. Now everyone in Ikaanos can enjoy what we found.');
        }
        text(' ');
        if (t.ran === 8) {
          text("Excellent. I'll have someone come get it right away. ");
          if (s.npc.av45.likesadist >= 60) {
            text('And I want to "get" laid. Let\'s celebrate this in ');
            if (s.npc.av45.status === 10) {
              text('our');
            } else {
              text('your');
            }
            text(' bedroom shall we');
            if (s.npc.av45.status === 10) {
              text(', husband');
            }
            text('? (wink)');
          }
          text(' ');
        }
        text(' ');
      });
      html("<br><br> Stacey's <strong>Affection (+12)</strong> toward you has increased! ");
      s.npc.av45.masterlove += 12;
      text(' ');
      s.masterlove += 12;
      text(' ');
      if (s.npc.av45.likesadist >= 60 && (t.ran === 1 || t.ran === 4 || t.ran === 8)) {
        s.npc.av45.specialsex = true;
        html(
          '<br><br><b><em>Special bonus activated!<br><br>' +
            ' Stacey is considerably easier to persuade into having sex for the rest of the day!</em></b>',
        );
      }
      text(' ');
    }
    text('  ');
    if (s.doart === 3) {
      html('<br>');
      el('center', {}, () => {
        html('<div class="blink_me tex17px"> <strong>Relic added to collection!</strong> </div><br><br> Your ');
        el('strong', {}, () => {
          text('Influence (+');
          print(setup.formatNumber(t.infgain));
          text(')');
        });
        text(' has increased! ');
        if (s.artnumber === undefined) {
          s.artnumber = 0;
        }
        text(' ');
        s.artnumber += 1;
        text(' ');
        t.name1 = s.quest_staceyname + ' (level: ' + s.artpower + ').';
        text(' ');
        s.articol.push(t.name1);
        text(' ');
        if (s.artcorrupt === undefined) {
          text(' ');
          s.artcorrupt = 0;
          text(' ');
          s.artcombat = 0;
          text(' ');
        }
        text(' ');
        if (s.occult <= 84) {
          text(' ');
          if (s.quest_stacey2 === 3 && s.artpower === 3) {
            s.occult += 1;
            t.oc = 1;
          }
          text(' ');
          if (s.quest_stacey2 === 3 && s.artpower === 4) {
            s.occult += 2;
            t.oc = 2;
          }
          text(' ');
          if (t.oc >= 1) {
            html('<br> Your ');
            el('strong', {}, () => {
              text('Occult skill (+');
              show(t.oc, '_oc');
              text(')');
            });
            text(' has increased! ');
          }
          text(' ');
        }
        text(' ');
        if (s.quest_stacey2 === 1 && s.artpower >= 3) {
          html('<br><strong>Household Corruption</strong> effect added (+1)! ');
          s.artcorrupt += 1;
          text(' ');
        }
        text(' ');
        if (s.quest_stacey2 === 2 && s.artpower >= 3) {
          html('<br><strong>Household Training bonus</strong> effect added (+1)! ');
          s.artcombat += 1;
          text(' ');
        }
      });
      s.credit += t.infgain;
    }
    text(' ');
    if (s.doart >= 1) {
      text(' ');
      delete s.quest_staceyname;
      text(' ');
      delete s.quest_stacey;
      text(' ');
      delete s.quest_stacey2;
      text(' ');
      delete s.quest_staceyloc;
      text(' ');
      delete s.artpower;
      text(' ');
      s.complete = true;
      text(' ');
      delete s.doart;
      text(' ');
    }
    text(' ');
    delete s.doart;
    text(' ');
  }
  text('   ');
  if (s.m2scaving === 36) {
    text(' ');
    if (s.action11 === true) {
      t.pname = 'cave';
    } else {
      t.pname = 'building';
    }
    text(' ');
    t.pro = either(
      'slave trainer',
      'warrior',
      'mercenary',
      'florist',
      'xeno-biologist',
      'amateur researcher',
      'card player',
      'factory worker',
      'academist',
      'adventurer',
      'courier',
    );
    text(' ');
    include('RanMale');
    text(' ');
    t.rand = random(1, 8);
    text('  ');
    if (s.adpos4 === 1) {
      text(' ');
      s.rempass = s.return;
      text(' ');
      t.rancomb = random(10, 15);
      text('  ');
      if (s.quest_stacey !== 201 && (t.rancomb === 12 || t.rancomb === 14 || t.rancomb === 15)) {
        t.rancomb = 11;
      }
      text('  ');
      if (s.quest_stacey2 !== 3 && t.rancomb === 15) {
        t.rancomb = 10;
      }
      text(" Just when you're about to exit the area, ");
      if (t.rancomb === 10) {
        html(
          'a group of strangely-dressed men, armed with exotic melee weapons, emerge from the woods and surround you. <br>' +
            '<br><strong>Cult Leader:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.rand === 1) {
            text("You've been trespassing. Unfortunately, doing so comes with a price. Your lives!");
          }
          text(' ');
          if (t.rand === 2) {
            text(
              "There you are. Took forever before you came back out. Throw down your arms and we'll kill you as quickly as we possibly can. Minimal pain. ",
            );
            if (t.budhere === true) {
              text("(Points at Bud) Save that loser, we'll interrogate him. (Laughter) He's the unlucky one. ");
            }
          }
          text(' ');
          if (t.rand === 3) {
            text('There they are! Leave no one alive!');
          }
          text(' ');
          if (t.rand === 4) {
            html(
              "Oh, the search party. We've been expecting you. Stacey, is it? You've been asking one too many questions. <br>" +
                '<br>Kill them!',
            );
          }
          text(' ');
          if (t.rand === 5) {
            text(
              'Well, well, if it isn’t little Stacey and her degenerate mercenary. This will be quick. … Kill them!',
            );
          }
          text(' ');
          if (t.rand === 6) {
            text(" (Laughter) Stacey McClung. That thing you're carrying is not for mortal hands. Kill them all! ");
          }
          text(' ');
          if (t.rand === 7) {
            text('Leave no one alive!');
          }
          text(' ');
          if (t.rand === 8) {
            text('(Laughter) There you are. Finally! Men! Kill them all!');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.rancomb === 11) {
        text(
          'a group of rifle-armed bandits emerge from a nearby cave, eying you with suspicion. You spot at least four men, all dressed in heavy leather armor, with scarred faces that seem to have experienced many battles. ',
        );
        t.pay = either(500, 750, 200, 250, 300);
        html('<br><br><strong>Leader:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.rand === 1) {
            text(
              "Stop! You've been trespassing. This is our turf. Pay us – either with your life or a fine decided by us. ",
            );
          }
          text(' ');
          if (t.rand === 2) {
            text('What the hell are you doing here? This is our territory. Pay us, or prepare to be enslaved.');
          }
          text(' ');
          if (t.rand === 3) {
            text(
              'STOP! (Points rifles at you). I don’t want any city-dwellers messing around in my territory. Pay us, or prepare to get killed.',
            );
          }
          text(' ');
          if (t.rand === 4) {
            text(
              "(Laughter) What are you people doing here? Hmm… You seem to be carryin' around pretty fancy equipment. There's a toll movin' through this woods. You better pay us or face the consequences.",
            );
          }
          text(' ');
          if (t.rand === 5) {
            text(
              'Well, well, if it isn’t a little group of busy-birds. I love when people like you pass through my turf. You better pay the toll, or face the consequences.',
            );
          }
          text(' ');
          if (t.rand >= 6) {
            text(
              "Well, look who we got here. A little adventure party it seems. There's a toll for city-asses like you. Better pay. Or face the consequences. ",
            );
            if (s.weatherroll <= 5) {
              text(
                '(Eyes Stacey) If we get an hour with that cute girl over there, we might cut the toll in half. What do you say boys? (Laughter)',
              );
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br><strong>Required toll:</strong> $');
        show(t.pay, '_pay');
        text('. ');
      }
      text(' ');
      if (t.rancomb === 12) {
        text(' ');
        t.okgo = true;
        text(' ');
        t.off = either(12000, 14000, 25000, 45000, 40000, 20000);
        text(' ');
        t.sex = random(0, 1);
        text(' ');
        if (t.sex === 0) {
          include('RanGirl');
        } else {
          include('RanMale');
        }
        text(' ');
        t.pro = either(
          'a professor at The Academy',
          'a researcher at The Academy',
          'a member of The Historical Society',
          'an occultist from Whitehaven',
          'a lecturer at Coombe University in Lake City',
        );
        text(' ');
        if (t.sex === 0) {
          text('a middle-aged woman');
        } else {
          text('an old man');
        }
        text(' emerges from the trees, looking wearily at Stacey. ');
        if (t.sex === 0) {
          text("She's");
        } else {
          text("He's");
        }
        html(' dressed in adventure attire, obviously used to a life on foot. <br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text('What are you…? Ehm, ');
          show(s.pcFirstName, '$pcFirstName');
          text(', this is ');
          show(t.name, '_name');
          text(' ');
          show(t.surname, '_surname');
          text(', ');
          show(t.pro, '_pro');
          text('. We spoke not long ago. … Tell me, why are you… here?');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.rand === 1) {
            text(
              "Stacey. I cannot explain everything. Sorry. This goes beyond you. I need that artifact. I can't tell you why but I'm willing to pay you good money for it.",
            );
          }
          text(' ');
          if (t.rand === 2) {
            text(
              "Oh, Stacey. I never meant for things to go this far. I need that artifact, okay? I can't explain why. But I'm willing to pay good money for it. ",
            );
          }
          text(' ');
          if (t.rand === 3) {
            text(
              "Look. I meant to tell you but… I have a client who's willing to pay good money for that artifact. No questions asked. And I could probably never answer any questions even if you had some. What do you say? It's a hefty sum he's offering.",
            );
          }
          text(' ');
          if (t.rand === 4) {
            text(
              "I can't explain, sorry. I've bought from you before and I need to buy from you again. I know you like… I know you need money. I REALLY need this relic. What do you say?",
            );
          }
          text(' ');
          if (t.rand === 5) {
            text(
              "(Panting) I'll keep it short, okay. I need that artifact. I can't say why but my clie… I'm willing to pay good money for it. Please consider my offer. You have other adventures in store and you'll need the funds.",
            );
          }
          text(' ');
          if (t.rand === 6) {
            text(
              "(Panting) I'm here… in a very delicate matter. I need that artifact. My life depends on it. Please, if you could give it to me, I'll be in debt to you forever. Of course I'll pay good money. I don’t have time to explain.",
            );
          }
          text(' ');
          if (t.rand >= 7) {
            text(
              "(Smile) I actually never thought you'd succeed in finding it. I'll keep it short. I have a client who's looking for that artifact. He's willing to pay good money. But I need it now. I've been tracking your steps, even if I had trouble tagging along in the end. ",
            );
            if (s.wopos >= 110) {
              text('These woods are more terrifying than I remembered.');
            }
            text(' What do you say? ');
          }
          text(' ');
        });
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text("I think it belongs in a museum, but it's up to Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(' here.');
        });
        html('<br><br> You can choose to accept ');
        show(t.name, '_name');
        html("'s offer. Doing so will terminate your current mission. <br><br>");
        el('strong', {}, () => {
          text('Offer (');
          show(s.quest_staceyname, '$quest_staceyname');
          text('):');
        });
        text(' $');
        print(setup.formatNumber(t.off));
        text(' ');
      }
      text(' ');
      if (t.rancomb === 13) {
        text("a group of armed brigands suddenly appear out of nowhere, like they've been preparing an ambush! ");
        s.rifleshot = true;
        html('<br><br>');
        s.amb = true;
        html('<strong>Leader:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.rand === 1) {
            text('Only leave the women alive! Kill the rest! ');
          }
          text(' ');
          if (t.rand === 2) {
            text('Leave no one alive except the woman!');
          }
          text(' ');
          if (t.rand === 3) {
            text("(Looks at Stacey) That girl's mine. Kill the rest!");
          }
          text(' ');
          if (t.rand === 4) {
            text('Kill them all!');
          }
          text(' ');
          if (t.rand === 5) {
            if (t.lovhere === true) {
              text('(Eyes Lovisa with a familiar look in his face) Let that blond girl live, kill the rest!');
            } else {
              text('Kill everyone except that woman!');
            }
          }
          text(' ');
          if (t.rand >= 6) {
            text('Charge!');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.rancomb === 14) {
        html(
          'a man, clad in heavy armor, carrying a high-tech rifle, suddenly appears out of nowhere. <br><br>' +
            '<strong>Hostile Relic Hunter:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.rand === 1) {
            text("Hand it over. Now. I promise I'll spare your lives. I'm a professional.");
          }
          text(' ');
          if (t.rand === 2) {
            text('Nice. You did all the work. Now hand it over.');
          }
          text(' ');
          if (t.rand === 3) {
            text(
              "Okay, guys, I guess I'll be taking that thing you're carrying. Let's make this easy for the both of us, okay?",
            );
          }
          text(' ');
          if (t.rand === 4) {
            text(
              "Stacey McClung… Thank you for doing all the hard work. Now hand me that relic. We can both go home unscathed tonight if you're smart.",
            );
          }
          text(' ');
          if (t.rand === 5) {
            text("Well, well, if it isn't my favorite crew. I'll be taking that artifact now, okay?");
          }
          text(' ');
          if (t.rand >= 6) {
            text("Alright, hand it over and I won't kill you. ");
          }
          text(' ');
        });
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.rand === 1) {
            text('Damn… ');
            show(t.name, '_name');
            text("? You wanna do this again? You're a leech!");
          }
          text(' ');
          if (t.rand === 2) {
            text('What the hell are you doing here? Fuck.');
          }
          text(' ');
          if (t.rand === 3) {
            text('You scoundrel. I knew we were being followed. Sorry, ');
            show(s.pcFirstName, '$pcFirstName');
            text('. (Looks at you with apologetic eyes).');
          }
          text(' ');
          if (t.rand === 4) {
            show(t.name, '_name');
            text("? So that's why you wanted to buy me a coffee. You snake! Mr. ");
            show(s.pcFirstName, '$pcFirstName');
            text(', this is ');
            show(t.name, '_name');
            text(' ');
            show(t.surname, '_surname');
            text(', another famous relic hunter. ');
          }
          text(' ');
          if (t.rand === 5) {
            text("What? You asshole! You can't do that!");
          }
          text(' ');
          if (t.rand >= 6) {
            text("You can't be serious? Fuck… Just my luck. Another relic hunter.");
          }
          text(' ');
        });
        html('<br><br><strong>Note!</strong> Handing over ');
        show(s.quest_staceyname, '$quest_staceyname');
        text(' will immediately terminate this mission. ');
      }
      text(' ');
      if (t.rancomb === 15) {
        html(
          'a strangely-dressed man with unusually pale skin jumps out from nowhere and eyes you with a confident gaze. <br>' +
            '<br>',
        );
        if (s.occult >= 50) {
          html(
            '<div class="green">Occultism check passed!</div>' +
              " Judging from the man's mutated skin, you suspect that your enemy possesses powers beyond what a normal human can summon. ",
          );
        } else {
          html('<div class="red">Occultism check failed!</div> (No information available). ');
        }
        html('<br><br><strong>Strange man:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.rand === 1) {
            text("I'll be taking that (smile). You've done your part.");
          }
          text(' ');
          if (t.rand === 2) {
            text(
              "Soo… My little adventure party is finally out. I'll be taking that artifact, please. You have no idea about its powers. Better to leave it with someone who really understand the forces contained within its shell.",
            );
          }
          text(' ');
          if (t.rand === 3) {
            text(
              'Good job, Miss McClung. Now hand that thing over and you can all return to Redhaven with your hearts still beating inside your simple earthly vessels.',
            );
          }
          text(' ');
          if (t.rand === 4) {
            text("Stacey McClung… Thank you. I'll be taking over from now. Give it to me and we'll spare your lives.");
          }
          text(' ');
          if (t.rand === 5) {
            text(
              "(Laughter) You've done really good. Now hand over that artifact. It'll be the best thing you've ever done in your miserable, unimportant lives.",
            );
          }
          text(' ');
          if (t.rand >= 6) {
            text('(Long pause) Hello Stacey. And ');
            show(s.mctitle, '$mctitle');
            text(
              ". I'll be taking that relic off your hands. It's not for mortal men. You want to do this the easy or the hard way? ",
            );
          }
          text(' ');
        });
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.rand === 1) {
            text('WHAT? Who the fuck are you?');
          }
          text(' ');
          if (t.rand === 2) {
            text('Who the fuck are you? Get out of our way.');
          }
          text(' ');
          if (t.rand === 3) {
            text('Mr. ');
            show(t.surname, '_surname');
            text('? What are you doing here?');
          }
          text(' ');
          if (t.rand === 4) {
            text('You? Mr. ');
            show(t.surname, '_surname');
            text('? Have you been following us? This belongs in a museum. Get out of our way.');
          }
          text(' ');
          if (t.rand === 5) {
            text('What? Who the hell are you? Get lost!');
          }
          text(' ');
          if (t.rand >= 6) {
            text("You can't be serious? Who are you?");
          }
          text(' ');
        });
        html('<br><br><strong>Strange man:</strong> ');
        el('em', {}, () => {
          text('No more questions. Do as I say. ');
          if (s.weatherroll <= 4) {
            text('Don’t be foolish');
          } else {
            text('Your future depends on it.');
          }
          text('.');
        });
        html('<br><br><strong>Note!</strong> Handing over ');
        show(s.quest_staceyname, '$quest_staceyname');
        text(' will immediately terminate this mission. ');
      }
      text(' ');
    }
    text('  ');
    if (s.adpos4 === 2) {
      text(' ');
      s.rempass = s.return;
      text(' ');
      t.rancomb = random(16, 20);
      text(" Just when you're about to exit the area, ");
      if (t.rancomb === 16) {
        text(
          "a huge wrool cat, who's obviously calling this area his territory, jumps out from the undergrowth and attacks you!",
        );
      }
      text(' ');
      if (t.rancomb === 17) {
        text('a swarm of fear-inducing, 3-feet wide chanoga wasps emerge from the undergrowth and attack you!');
      }
      text(' ');
      if (t.rancomb === 18) {
        text("a group of wrool cats, who's been hiding around the ");
        show(t.pname, '_pname');
        text(' waiting to grab an easy meal, suddenly bolts out from the undergrowth and attack you!');
      }
      text(' ');
      if (t.rancomb === 19) {
        text(
          'a terrible monster, looking like something from a cosmic-horror compendium, launches out from behind a thick grove of trees and attacks you!',
        );
      }
      text(' ');
      if (t.rancomb === 20) {
        text(
          "a gang of deranged tribalists, who's obviously been waiting you out, emerge from where they were hiding and attacks you!",
        );
      }
      html('<br><br><strong>Stacey:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.rand === 1) {
          text('Watch out!');
        }
        text(' ');
        if (t.rand === 2) {
          text('At your right! Watch out!');
        }
        text(' ');
        if (t.rand === 3) {
          text('Noo! To arms!');
        }
        text(' ');
        if (t.rand === 4) {
          text('Damn! Hold the line!');
        }
        text(' ');
        if (t.rand === 5) {
          text('What the hell??');
        }
        text(' ');
        if (t.rand === 6) {
          text('Fuck! Ready yourselves!');
        }
        text(' ');
        if (t.rand === 7) {
          text('Watch out!');
        }
        text(' ');
        if (t.rand === 8) {
          text('Nooo! Grab your weapons!');
        }
        text(' ');
      });
      text(' ');
      s.amb = true;
      text(' ');
    }
    text(' ');
    if (s.adpos4 === 3) {
      text('  ');
      if (s.event === 0) {
        text(' ');
        if (s.action11 === true) {
          text(' ');
          if (t.rand === 1) {
            text(
              "When making your way back through the cave, you're able to observe a shining diamond sticking out from a slab of crystalized charcoal.",
            );
          }
          text(' ');
          if (t.rand === 2) {
            text(
              'You stop for a second before exiting the cave, only to discover a well-hidden and very old WEGA cannister stuck inside a hole in the wall.',
            );
          }
          text(' ');
          if (t.rand === 3) {
            text(
              "After stopping to adjust your shoelaces, you're able to discover a collection of energy cells hidden underneath a layer of debris and dust. Unfortunately, all but one energy cell are used up.",
            );
          }
          text(' ');
          if (t.rand === 4) {
            text(
              'While making your way out from the cave, you spot a number of smaller items that could bring some extra cash if sold at a market back home.',
            );
          }
          text(' ');
          if (t.rand === 5) {
            text(
              'Fuck! As you make your way out from the cave, a large stone suddenly plummets down from the ceiling above and hits you right in the head! ',
            );
            s.crash = true;
            html('<br><br>');
            t.ro = random(2, 8);
            if (s.armorwear === 'wega' || s.armorwear === 'hulc') {
              text(' Fortunately, your armor is strong enough to protect your from receiving any damage. ');
            } else {
              text(' Your ');
              el('strong', {}, () => {
                text('Health (-');
                show(t.ro, '_ro');
                text(')');
              });
              text(' has decreased! ');
              s.masterhealth -= t.ro;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.rand === 6) {
            text(
              'While making your way out of the cave, your party takes a wrong turn and have to spend another 30 valuable minutes finding your way out! ',
            );
            addmins(30);
            s.daycount += 5;
            html('<br><br> Your <strong>Stamina points (-5)</strong> have decreased! ');
            s.stampoints -= 5;
            text(' ');
            s.cs1_tempstamina -= 5;
            text(' ');
            s.cs2_tempstamina -= 5;
            text(' ');
            s.cs3_tempstamina -= 5;
            text(' ');
            s.cs4_tempstamina -= 5;
            text(' ');
          }
          text(' ');
          if (t.rand >= 7) {
            text(
              " Unfortunately, your party takes a wrong turn and gets lost in a labyrinth of unexplored tunnels. You're forced to spend two hours before finding your way out again. ",
            );
            addhours(2);
            s.daycount += 20;
            html('<br><br> Your <strong>Stamina points (-7)</strong> have decreased! ');
            s.stampoints -= 7;
            text(' ');
            s.cs1_tempstamina -= 7;
            text(' ');
            s.cs2_tempstamina -= 7;
            text(' ');
            s.cs3_tempstamina -= 7;
            text(' ');
            s.cs4_tempstamina -= 7;
            text(' ');
            if (t.genmerc !== undefined) {
              t.ro = random(1, 6);
              html('<br><br>');
              el('strong', {}, () => {
                show(t.genmerc, '_genmerc');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ro === 1) {
                  text('Damn, I thought we would have to starve to death down there.');
                }
                text(' ');
                if (t.ro === 2) {
                  text('Finally! That was scarier than anything else we found in that cave.');
                }
                text(' ');
                if (t.ro === 3) {
                  text("Crap, that was scary. I've never enjoyed the free air of Raana more than I'm doing now.");
                }
                text(' ');
                if (t.ro === 4) {
                  text('Moons! Finally.');
                }
                text(' ');
                if (t.ro === 5) {
                  text('Oh, Gods. I thought we were lost forever.');
                }
                text(' ');
                if (t.ro === 6) {
                  text('Damn. Never do that again, crew!');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.rand === 1) {
            text(
              "After making your way out of the building, you're able to find some additional loot that could be sold at the market back home.",
            );
          }
          text(' ');
          if (t.rand === 2) {
            text(
              'After exiting the building, Stacey points out a large bag of goods that you obviously missed when first entering. ',
            );
            t.ro = random(1, 6);
            html('<br><br><strong>Stacey:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ro === 1) {
                text('Check that out. Could be interesting.');
              }
              text(' ');
              if (t.ro === 2) {
                text("What's that?");
              }
              text(' ');
              if (t.ro === 3) {
                text('Was that bag there when we first came here? Strange. Be careful if you want to investigate it.');
              }
              text(' ');
              if (t.ro === 4) {
                text("Look. What's that?");
              }
              text(' ');
              if (t.ro === 5) {
                text('Did you leave that bag there, ');
                show(s.pcFirstName, '$pcFirstName');
                text('? I never saw you carrying it.');
              }
              text(' ');
              if (t.ro === 6) {
                text("Hmm… Must've been dropped here recently.");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (t.rand === 5) {
            text('Upon exiting the premises, you stumble into an old acquaintance of yours, ');
            show(t.name, '_name');
            text(' ');
            show(t.surname, '_surname');
            text(', a locally well-known ');
            show(t.pro, '_pro');
            html('. <br><br>');
            el('strong', {}, () => {
              show(t.name, '_name');
              text(':');
            });
            el('em', {}, () => {
              text(' ');
              t.ro = random(1, 6);
              text(' ');
              if (t.ro === 1) {
                show(s.pcFirstName, '$pcFirstName');
                text('! Happy to see you, bro. Long time ago.');
              }
              text(' ');
              if (t.ro === 2) {
                text("What's that you carrying? (Laughter) Anyway, happy to see you, man. What's up?");
              }
              text(' ');
              if (t.ro === 3) {
                text(
                  "Hey, brother! What's up? Just got back from a long tour in Lake City. Long time ago. What are you doing here in these neighborhoods? Looks like you're dressed for trouble.",
                );
              }
              text(' ');
              if (t.ro === 4) {
                text('Well, well, if it isn’t ');
                show(s.mctitle, '$mctitle');
                text('. I didn’t know you were still alive. ');
                if (s.arenascore >= 60) {
                  text("Heard you've been busy at The Arena?");
                }
                text(" Anyway, how's things with you? What are you doing here?");
              }
              text(' ');
              if (t.ro === 5) {
                text('Hey! ');
                show(s.pcFirstName, '$pcFirstName');
                text(". It's been a few years. How are things with you? ");
                if (s.quest_dengi >= 99) {
                  text(
                    "I just got back from Lake City. Damn, those Dengis made travelling hard. Good thing they're gone now.",
                  );
                } else {
                  text(
                    "I just got back from Hakusan. There's some trouble at the borders up there. Dengi raids and other things. Better head for Ikaanos before all hell break loose. ",
                  );
                }
              }
              text(' ');
              if (t.ro === 6) {
                text('Ah, my dear friend ');
                show(s.pcFirstName, '$pcFirstName');
                text('! How are things with you?');
              }
              text(' ');
            });
            html('<br><br> After talking about everything from your brother to the current state of affairs, ');
            show(t.name, '_name');
            html(
              ' eventually heads the other way, leaving you and your party alone. <br><br> Your <strong>' +
                'Influence (+2)</strong> has increased! ',
            );
            s.credit += 2;
            text(' ');
            addmins(12);
            text(' ');
            s.daycount += 2;
            text(' ');
          }
          text(' ');
          if (t.rand === 3) {
            text(
              "After exiting the building, you're able to see a really nice set of tools leaning next to the wall inside a crumbling shed.",
            );
          }
          text(' ');
          if (t.rand === 4) {
            text(
              "Upon exiting the building, you're able to observe a large pile of scrap metal that could be used for crafting. Hauling the stuff away would take some time, however.",
            );
          }
          text(' ');
          if (t.rand === 6) {
            html(
              'Fuck! Upon exiting the building, you accidentally bump your head into a large metal beam that you didn’t see. <br>' +
                '<br>',
            );
            t.ro = random(2, 8);
            if (s.armorwear === 'wega' || s.armorwear === 'hulc') {
              text(' Fortunately, your armor is strong enough to protect your from receiving any damage. ');
            } else {
              text(' Your ');
              el('strong', {}, () => {
                text('Health (-');
                show(t.ro, '_ro');
                text(')');
              });
              text(' has decreased! ');
              s.masterhealth -= t.ro;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.rand >= 7) {
            html(
              "Just as you're about to exit the building, Stacey bumps into a sharp metal object that opens a small cut over her hand. <br>" +
                "<br> Stacey's <strong>Health (-3)</strong> has decreased! ",
            );
            s.npc.av45.health -= 3;
            t.ro = random(1, 6);
            html('<br><br><strong>Stacey:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ro === 1) {
                text("Ouch! I'm always such an unlucky girl.");
              }
              text(' ');
              if (t.ro === 2) {
                text('Damn! I should start wearing my gloves.');
              }
              text(' ');
              if (t.ro === 3) {
                text("Ow! Crap… Eh, could've been worse.");
              }
              text(' ');
              if (t.ro === 4) {
                text('Ouch! Damn, why am I always so unlucky? ');
              }
              text(' ');
              if (t.ro === 5) {
                text(
                  'Crap! (Laughter) We should report this building to the infrastructure department. If we even have one.',
                );
              }
              text(' ');
              if (t.ro === 6) {
                text('Oow, fuck!');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.action11 === true) {
        text(' ');
        if (s.event === 1) {
          html(' <strong>Diamond added to Inventory!</strong> ');
          s.diamond += 1;
          text(' ');
          if (s.weatherroll <= 4) {
            html(
              '<br><br> Unfortunately, you manage to hurt yourself <strong>(Health -2)</strong>' +
                ' while extracting the diamond! ',
            );
            s.masterhealth -= 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.event === 2) {
          html(' <strong>x1 WEGA cannister added to Inventory!</strong> ');
          s.awega += 1;
          text(' ');
          if (t.aydenhere === true) {
            html("<br><br><strong>Ayden:</strong> <em>Lucky guy. Must've been hidden in here for centuries.</em> ");
          }
          text(' ');
        }
        text(' ');
        if (s.event === 3) {
          html(' <strong>x1 Energy cell added to Inventory!</strong> ');
          s.aenergy += 1;
          text(' ');
        }
        text(' ');
        if (s.event === 4) {
          text(' ');
          t.ro = random(4, 19);
          html(' <strong>x_ro units of Merchandise added to Inventory!</strong> ');
          s.swag += t.ro;
          text(' ');
        }
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
      }
      text('  ');
      if (s.action11 !== true) {
        text(' ');
        if (s.event === 1) {
          text(' ');
          t.ro = random(4, 19);
          html(' <strong>x_ro units of Merchandise added to Inventory!</strong> ');
          s.swag += t.ro;
          text(' ');
        }
        text(' ');
        if (s.event === 2) {
          text(' ');
          t.ro = random(4, 19);
          text(' ');
          t.ro2 = random(4, 19);
          text(' ');
          s.missiontake = true;
          html(
            ' <strong>x_ro units of Merchandise added to Inventory!</strong><br><strong>' +
              'x_ro2 Food rations added to Inventory!</strong><br>',
          );
          s.swag += t.ro;
          s.foodstuff += t.ro2;
        }
        text(' ');
        if (s.event === 3) {
          html(' <strong>Sledgehammer added to Inventory!</strong> ');
          s.ownsledge += 1;
          text(' ');
          if (t.peshere === true) {
            html("<br><br><strong>Jack Peasant:</strong> <em>That's a might nice tool you found there.</em> ");
          }
          text('   ');
        }
        text(' ');
        if (s.event === 4) {
          html(' <strong>x12 units of Scrap Metal added to Inventory!</strong> ');
          s.scrap += 12;
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
          if (t.ariahere === true && s.quest_aria >= 25 && s.npc.av11.willpower >= 15 && s.quest_aria <= 98) {
            html('<br><br><strong>Aria:</strong> ');
            el('em', {}, () => {
              text(
                '(Laughter) We practically own the Mastersphere and you still care about scrap? I have a new name for you, "Scrapper ',
              );
              show(s.pcFirstName, '$pcFirstName');
              text('".');
            });
            text(' ');
          }
          text('   ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text('  ');
  if (s.m2scaving === 37) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " Samuel grabs the helmet from the merchant's hands before you're even able to pay him. <br><br>" +
          '<strong>Samuel:</strong> <em>' +
          "This helmet belonged to one of my comrades. Look! The red insignia here on the side. This is from a Spartan. Fuck… I don’t know if it's a good or a bad sign.</em>" +
          '  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " You decide to confront the merchant, who's already grown cautious due to Samuel's obvious distress. <br>" +
          '<br><strong>You:</strong> <em>' +
          'Where did you get this helmet from? Did you "find" it? If not, who gave it to you?</em><br><br>' +
          '<strong>Merchant:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.mcpower >= 50) {
          el('div', { class: 'green' }, () => {
            text('Sufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/50)!');
          });
          html(
            " Eh. Look, I don’t want any trouble, Sir. I… I… I bought it off a slaver's cart. His name's Thomas Decker, okay? I have nothing to do with it where ever it came from. Mr. Decker usually wheels his goods through Celior Forest after loading's caravan with tribalists. I thin' he was up at Elder's Head <div class=\"green\">" +
              '(Clue collected!)</div> when he returned last time. <br><br>' +
              "He's here, at The Oasis, if you wanna speak to him. Please don’t mention I said anythin'. That guy's a real brute.  ",
          );
          s.spaceclue1 = 1;
          text(' ');
        } else {
          el('div', { class: 'red' }, () => {
            text('Insufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/50)!');
          });
          text(
            " (Angry stare) What? You got a problem? I'm an honest tradesman. I didn’t steal anything. I got that piece in a fully rectitude way from Mr. Decker. He's one of the big slavers that usually hauls his goods through here. I believe he's down at The Oasis right now. (Confident smile) Why don’t you go and harass him instead? That would be a scene.  ",
          );
        }
        text(' ');
      });
      html('<br><br><strong>Space Marine:</strong> ');
      el('em', {}, () => {
        if (s.mcpower >= 50) {
          text("Ah. Just the kind of trouble I'm good at dealing with. Whoever stole this is going to pay.");
        } else {
          text('Yeah. I think it would.');
        }
      });
      html('<br><br><strong>Merchant:</strong> ');
      el('em', {}, () => {
        if (s.mcpower <= 49) {
          text('(Laughter) ');
        }
        text('Well, good luck guys.');
      });
      text(' ');
      if (t.ariahere === true && s.quest_aria >= 25 && s.quest_aria <= 98) {
        html(
          '<br><br>' +
            ' The Merchant suddenly notices the presence of The High Chancellor and quickly falls to his knees. <br>' +
            '<br><strong>Merchant:</strong> <em>' +
            "Chancellor Bianchi. I didn’t notice you. I'm terribly sorry. I really hope the information I've given will aid you in your search.</em>" +
            "<br><br><strong>Aria:</strong> <em>Well, we'll see about that.</em> ",
        );
      }
      html('<br><br>');
      s.quest_space = 2;
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 38) {
    text(' ');
    include('DiceRolls');
    text(' ');
    if (s.adpos === 0) {
      html(
        " After discreetly asking the innkeeper about Mr. Decker, he points to a table in the middle of the great hall where you're able to find a man who's just finished a hearty vegetable stew. He's put his utensils back in perfect order and sports a well-trimmed chin and haircut that are unusual to find on dwellers this far from Ikaanos. <br>" +
          '<br>' +
          " A young woman, adorned with tribalist tattoos, is standing right behind him. She's eyeing his empty food bowl with a hungry gaze. <br>" +
          '<br><strong>Mr. Decker:</strong> <em>' +
          'Yes? What do you want? I was just about to leave so make it quick.</em><br><br><strong>' +
          'Samuel:</strong> <em>' +
          "We have some questions and you won't be getting up from that chair until we've got the answers we want.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.charm = true;
      text(' ');
      s.action1 = true;
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= random(10, 49);
      html(
        ' <strong>You:</strong> <em>' +
          "Ehm. Hello, good Sir. Yes, I see you're about to enjoy tonight's entertainment so I'll get right to the point. <br>" +
          '<br>' +
          " I wanted to ask you about this helmet. It belonged to a friend of mine and I want to know where you found it. I'm told you sold off a shipment of goods to a group of traders here in Hamah Bay. </em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' The man seems to be in good spirits and responds in a friendly tone after wiping his mouth with a cloth napkin. He fixes is eyes on you, completely ignoring Samuel. <br>' +
            '<br><strong>Mr. Decker:</strong> <em>' +
            "Oh, that thing. (Laughter) It was far from the only red-labeled armor piece I acquired. You want more of it? Oh. Yes. That friend thing. Well, I emptied the storage room of a raid… a mercenary group's holdout. They're supposed to be licensed slavers so I don't think they're ambushing Space Marines for a living (chuckle). No, there's a lot more gold in hunting down rebel tribalists like this one. (slaps the ass of the tattooed tribal girl). <br>" +
            '<br>' +
            "Anyway, if you have a map, I can give you their coordinates. It's up at Meddler's Pond. It's a good waterhole they use for their horses. The coordinates are bit vague but you'll hopefully be able to find it if you're a good tracker.</em>" +
            '<br><br><strong>You:</strong> <em>Thank you for your cooperation.</em> ',
        );
        s.quest_space = 3;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br> The man laughs while moving his eyes confidently between you and Samuel. <br><br><strong>' +
            'Mr. Decker:</strong> <em>' +
            "You better put a leach on that dog of yours. Looks like he's about to start a fight he won't win. And no, I can't help you with that. I'm not dabbling in petty loot like that. I only trade in valuable goods (chuckles and slaps the ass of the tattooed tribal girl)<br>" +
            '<br>Now get lost before I summon my own dogs.</em> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.action2 = true;
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= random(10, 69);
      text(' ');
      if (s.mcpower >= 40) {
        s.chance += 10;
      }
      text(' ');
      if (s.mcpower >= 500) {
        s.chance += 50;
      }
      text(' ');
      if (t.ariahere === true && s.quest_aria >= 25 && s.quest_aria <= 98 && s.npc.av11.willpower >= 15) {
        s.chance += 500;
        t.chan = true;
      }
      html(' You tower over Mr. Decker and exclaim using your most dominant gaze: <br><br><strong>You:</strong> ');
      el('em', {}, () => {
        if (s.action1 === true) {
          text('Alright. I tried doing this the nice way.');
        } else {
          text(
            "My friend here is correct. We have a couple of questions and you're going to answer them if you want this evening to remain pleasant.",
          );
        }
        text(' Where the fuck did you get this helmet? I want to know where, how and from whom. Got it?');
      });
      text(' ');
      if (t.chan === true) {
        html('<br><br> Aria suddently steps forward, revealing her presence. ');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' The man gulps, obviously taken off guard. He makes a quick evaluation of the situation and understands that the alternative to not answering your questions would probably end in a painful resolution. <br>' +
            '<br><strong>Mr. Decker:</strong> ',
        );
        el('em', {}, () => {
          if (t.chan === true) {
            text('O… Eh… High Chancellor. I didn’t recognize you at first.');
          } else {
            text(
              'Eh… Well, alright, I am friends with the innkeeper and I don’t want his furnishings to be smeared with more city-folks blood.',
            );
          }
          text(
            " Alright. I got this helmet from a group of mercenaries known as The Rowdy Five. They were selling off some of their goods. The guys take these off prisoners and other bandits they've hunted down. I've done business with them several times. They have a small camp up north – they usually stay at Meddler's Pond. A good waterhole for horses. I can mark it on your map (nervous smile).",
          );
        });
        html('<br><br><strong>You:</strong> <em>Thank you for your cooperation, Sir. (confident smile)</em> ');
        s.quest_space = 3;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br> The man laughs and responds with a confident voice: <br><br><strong>Mr. Decker:</strong>' +
            ' <em>' +
            "You better get the hell out of here before my dogs smear your blood all over Mr. Saard's floor. I like the innkeeper so I'd rather not. But you're fucking asking for it.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        " You nod at Samuel, signaling that he's free to interrogate Mr. Decker. <br><br>" +
          " The towering Space Marine immediately grabs Mr. Decker's neck and says: <br><br><strong>" +
          'Samuel:</strong> ',
      );
      el('em', {}, () => {
        if (s.action1 === true || s.action2 === true) {
          text("Alright, listen you little maggot. We're done doing it the nice way.");
        } else {
          text("You'll get one chance to answer my question, got it?");
        }
        text(' Where the fuck did you find this helmet?');
      });
      html(
        '<br><br> Mr. Decker utters a feminine yelp as his <em>tough</em> façade crumbles away. <br><br>' +
          '<strong>Mr. Decker:</strong> <em>' +
          "OUCH! Man, take it easy! Alright, alright! I got it from a group of raiders known as The Rowdy Five. They… eh… sell stuff from their captives. I've done business with them on a few occasions. This came from one of their male slaves that they're slowly grinding down until they're sent off to the mines. That's all I know. I swear. I'll give you their location. I have the coordinates. Now get your hands off me.</em>" +
          '<br><br> Samuel loosens his grip and smiles back at Mr. Decker. <br><br><strong>Samuel:</strong>' +
          ' <em>Now that wasn’t so hard? Good boy.</em><br><br>' +
          ' The Space Marine looks at you with a confident smile and says:<br><br><em>' +
          "Alright. Let's go. We got what we came for.</em><br><br> Samuel's <strong>WILLPOWER (+2)</strong>" +
          ' and <strong>Respect (+2)</strong> toward you have increased! ',
      );
      s.npc.av25.willpower += 2;
      s.npc.av25.respect += 2;
      text(' ');
      s.quest_space = 3;
      text(' ');
    }
    text(' ');
    if (s.quest_space === 3) {
      html('<br><br>');
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 39) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You set out on an adventure that'll probably take an entire day to complete – if the map coordinates are right. <br>" +
          '<br>' +
          " An enormous wetland opens up north of Bela's Marsh, with serpentine rivers that've formed an endless pattern of deep gorges with sharp cliffs, inaccessible to everyone except for the most wilderness-prone hunters. <br>" +
          '<br><strong>Space Marine:</strong> <em>' +
          "I've travelled through here before. There should be a small path further up north that leads to the Prometheus coast.</em>" +
          '  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' After walking for well over two hours, first crossing the Kanji River over a steep and dangerously primitive suspension bridge, you continue through lush groves of native Raanic trees that are sporadically broken up by invasive Earth flora, before finally entering a forest-covered flatland with a narrow road leading to the north. <br>' +
          "<br> You're also able to observe the beautiful Kanji River Lake to the east. <br><br>" +
          ' You can either continue on the road or make a detour along the Kanji River. The detour is slower but you would probably not bump into any suspicious travelers or raider scouts.  <br>' +
          '<br><strong>Samuel:</strong> <em>' +
          "It's up to you. This is the road I was talking about. It should lead us to Elder's Head.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      text(
        ' You decide to stay on the road and continue for another hour or two, trotting on the same track as the original First Wavers created several centuries ago. ',
      );
      if (s.aca >= 60) {
        html(
          '<div class="green">Successful Academy check!</div>' +
            " You've read that this was once the home of the powerful Kanji Tribe – a group of over 1,000 forest-dwellers who were mercilessly enslaved by armed raiders a couple of decades into The Dark Ages, right after The Severance. ",
        );
      } else {
        html(
          '<div class="red">Failed Academy check!</div>' +
            " You've read somewhere that this was the original home of the now-extinct Kanji Tribe. You have no idea what happened to them, however.",
        );
      }
      html(
        '<br><br>' +
          ' The old Kenji Road takes you through the forest flatlands before ascending a densely wooded hill covered in gigantic Haal trees. <br>' +
          '<br><strong>Samuel:</strong> <em>' +
          "These parts are usually infested by raiders. We've been lucky so far.</em> ",
      );
      if (t.budhere === true) {
        html(
          '<br><br><strong>Bud:</strong> <em>' +
            'Lucky? Nah, we are too powerful. They run away peeing their pants when they see our crew.</em> ',
        );
      } else if (t.anselhere === true) {
        html(
          ' <strong>Ansel:</strong> <em>' +
            "I don’t think they'd attack us. Would be more than they could chew on.</em> ",
        );
      } else if (t.ariahere === true) {
        html(' <strong>Aria:</strong> <em>I don’t think they have the guts to attack us.</em> ');
      } else if (t.blackiehere === true) {
        html(" <strong>Black Guard:</strong> <em>Well, if they'd attack us, I got a nice present for them.</em> ");
      } else if (t.lorenhere === true) {
        html(' <strong>Loren:</strong> <em>We should be really careful. Move quietly, guys.</em> ');
      } else {
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(
        ' You decide to pick the detour along the Kanji River, following the riverside carefully. There are no signs of civilization here – no camps, no cut trees and no debris from old traveler parties. ',
      );
      if (s.adpos2 === 0) {
        html(
          '<br><br>' +
            ' You do however notice an abundance of wild tobacco plants grooving close to the water. Spending a couple of extra hours and forage those plants could yield a pretty good amount of tobacco that you could sell at the markets back home. ',
        );
      } else {
        s.take = 1;
        html('<br><br>');
        s.tobacco += 159;
        html(
          '<strong>159 units of Tobacco added to Inventory!</strong><br><br><strong>Samuel:</strong> <em>' +
            "We should celebrate this with a smoke (laughter). At least when they're dry enough.</em> ",
        );
        if (t.budhere === true) {
          html('<br><br><strong>Bud:</strong> <em>Yeah, dude. A bro-smoke!</em> ');
        }
        text(' ');
        delete s.spaceloot1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' You continue for another two merciless hours, spending most of that time trying to find a smaller path that supposedly leads to the waterhole mentioned by Mr. Decker. <br>' +
          '<br>',
      );
      if (s.spaceclue1 === 1) {
        html(
          '<div class="green">Clue activated!</div>' +
            ' Due to a lead found in Hamah Bay, you avoid taking any noticeable Stamina losses. ',
        );
      } else {
        html(
          'The trek is unusually painful, causing an extra <strong>Stamina Points (-4)</strong>' +
            ' drop for you and your Followers. ',
        );
        s.stampoints -= 4;
        text(' ');
        for (t.st of values(s.npc)) {
          text(' ');
          if (t.st.tempstamina >= 10 && t.st.dayblock === 999) {
            t.st.tempstamina -= 4;
          }
          text(' ');
        }
        text(' ');
      }
      html(
        '<br><br>' +
          ' After making your way over a steep ridge, you suddenly see a small camp next to a waterhole about 100 yards further down the north side of the hill.  <br>' +
          '<br>' +
          ' A primitive prisoner wagon dominates the scene and there are at least four men outside the cage, patrolling the nearby grounds. <br>' +
          '<br> After taking cover behind an old tree log, Samuel moves over to you, obviously excited.   <br>' +
          '<br><strong>Samuel:</strong> <em>' +
          "(Whisper) Look! Those men in the wagon. Wow. I… I can't believe my eyes. One of them is Captain Sharpe. Fuck! We gotta take these guys out and free him. Gods. He's alive!</em>" +
          '  ',
      );
    }
    text(' ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
    s.noshow = true;
    text(' ');
    include('WeatherTimeEffect');
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 40) {
    text(' ');
    if (s.adpos2 === 0) {
      text(' ');
      if (s.adpos === 0) {
        html(
          ' Samuel quickly runs over to the caged wagon and greets one of the prisoners, a muscular man of obvious Ikaanian decent, with a military salute. <br>' +
            '<br><strong>Samuel:</strong> <em>Captain Sharpe! Are you injured?</em><br><br><strong>' +
            'Cpt. Sharpe:</strong> <em>' +
            "Lieutenant? Are the Gods playing games with me? (Laughter) It's really you!</em> ",
        );
        s.spaceloot2 = 1;
        text(' ');
      }
      text(' ');
      if (s.adpos === 1) {
        html(
          ' You spend a minute securing the camp as the two men continue their conversation. <br><br>' +
            " You're able to observe a second man sitting inside the cart. <br><br>" +
            ' There are also several interesting items lying around in the camp. ',
        );
      }
      text(' ');
      if (s.adpos === 2) {
        html(
          ' Samuel has already opened the cage when you approach it, allowing the two men to step outside. <br>' +
            '<br><strong>Samuel:</strong> ',
        );
        el('em', {}, () => {
          text('Captain, allow me to introduce Commander ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". He's the reason we're here. He agreed to help. Without his resources, we'd never be able to find you.",
          );
        });
        html(
          '<br><br><strong>Cpt. Sharpe:</strong> <em>' +
            "Commander. I'm grateful. They were about to haul us off to Lake City. You came just in time.</em>" +
            '<br><br> Captain Sharpe gestures toward the other man who shared the cage with him: <br><br><em>' +
            "This is Jiro of The Wind. He was captured about a week after they took me. He's a friend and has my protection. From what I understand, Jiro wishes to travel north, back to Hakusan and his family. Correct?</em>" +
            '<br><br><strong>Jiro:</strong> <em>' +
            'My deepest gratitude, Commander (bows). Reece is correct, I must begin my journey immediately. I will however carry your name and crest it with uttermost respect amongst my kin. Thank you, again.</em>' +
            '<br><br><strong>Samuel:</strong> <em>Captain. Where are the others?</em><br><br><strong>' +
            'Cpt. Sharpe:</strong> <em>' +
            "(Long pause) You know that only eight of us made it out after our commander captured us for high treason. About a day after that, we all got separated, you headed your way and I traveled together with Lt. Monroe and Lt. Fury, but we lost each other when the raiders attacked and captured me. We had no guns. Nothing. I have no idea where they are right now, Lieutenant. Or if they're alive. Sorry. They probably got away from the raiders as I overheard them talking about tracking Lt. Monroe and Fury down.</em>" +
            '<br><br><strong>Samuel:</strong> ',
        );
        el('em', {}, () => {
          text(
            "(Long pause) I understand, Captain. At least there's a possibility other Spartans are alive. Anyway. We should be heading back. Maybe they made it to Ikaanos? I'll do some research once we're home. Oh. And I believe Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text(' here is open to let you work for him.');
        });
        html(
          '<br><br><strong>Cpt. Sharpe:</strong> <em>' +
            "That sounds good. I am no longer assigned to the Marine Corps so I'd be happy to lend him my services – if that would ever be enough to repay him. Let us discuss this in more detail when we're back in Ikaanos.</em>" +
            ' ',
        );
        s.quest_space = 5;
        text(' ');
        include('Fury');
        html(
          '<br><br><div class="blink_me"><strong>New Roaming NPC Location added (Redhaven)!</strong></div><br>' +
            "<strong>Samuel's Roaming Location changed (Redhaven)!</strong><br><br><br>",
        );
        include('MissionComp');
        text(' ');
      }
      text(' ');
    } else {
      html(
        ' <strong> x2 Rifles added to Inventory!<br> x4 Slave Collars added to Inventory!<br>' +
          ' x4 units of Gold added to Inventory!<br> x1 Automatic Rifle added to Inventory!<br>' +
          ' x7 Ropes added to Inventory!<br> $763 added to Inventory! </strong> ',
      );
      s.take = true;
      text(' ');
      s.ownrope += 7;
      text(' ');
      s.ownrifle += 2;
      text(' ');
      s.owncollar += 4;
      text(' ');
      s.gold += 4;
      text(' ');
      s.ownautorifle += 1;
      text(' ');
      s.cash += 763;
      text(' ');
      s.adpos2 = 0;
      text(' ');
      delete s.spaceloot2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 41) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " Due to your immense influence at The Republic court, you're able to reinstate The Spartan Company and clear them from the crime of high-treason. <br>" +
          '<br><strong>Magistrate:</strong> ',
      );
      el('em', {}, () => {
        text('Of course, ');
        show(s.mctitle, '$mctitle');
        text('. There must\'ve been an "error" somewhere. I can arrange the paperwork right away.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        '<br><br><center> <strong>SPARTAN COMPANY</strong> <br>' +
          'has been reinstated (Colonial Act 54c). </center><br><br>',
      );
      s.credit -= 25000;
      include('MissionComp');
      text(' ');
      s.write = true;
      text(' ');
      s.quest_space = 7;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 42) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' <strong>You:</strong> <em>' +
          'Mr. Roo, one of the Headkillers mentioned something about a missing sister and a mission gone wrong in Celior. You have any information about that?</em>' +
          '<br><br>' +
          " Abbot Roo's smile fades away, replaced by a serious face that tells you there are more things to this story than what he's told you so far. <br>" +
          '<br><strong>Abbot Roo:</strong> <em>' +
          'No. They… never worked for me. Whatever those Freebooters told you isn’t true. You trust a gang of bandits over a Redhaven magnate?</em>' +
          '  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> <em>You know where she is?</em><br><br><strong>Abbot Roo:</strong> ');
      el('em', {}, () => {
        text('(Long pause) Maybe. But that doesn’t concern you, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. ');
        if (s.mcpower >= 150) {
          text(
            'I know you\'re THE warlord of Redhaven but the rest of us still need to be able to "do our business" without you interfering. Okay? ',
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
      text(' ');
      include('DiceRolls');
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 40;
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
      if (s.credit >= 5000) {
        s.chance += 10;
      }
      text(' ');
      if (s.credit >= 15000) {
        s.chance += 10;
      }
      text(' ');
      if (s.state === 0) {
        s.chance += 65;
      }
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("I'd never distrust you, Mr, Roo, but I need to know what's going on in my own neighborhood. ");
        if (s.disp_hk >= 1) {
          text('Those freebooters could target my household or my associates next time.');
        }
        text(
          ' I implore you to tell me the truth – I have a feeling I\'ve only scratched the surface of your so called "dispute" with these men.',
        );
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html("<br><br> Your authority is too strong for Abbot Roo, who says after a moment's silence: <br><br>");
        el('em', {}, () => {
          html(
            'Alright. Yes, they used to work for me, doing mission runs and hauling goods on the Red River. Their lack of discipline and sloppiness eventually made me cut all ties with them.  <br>' +
              '<br>' +
              ' (Long pause) They also had a girl in their gang. That\'s probably the "sister" they\'re talking about. <br>' +
              '<br>' +
              ' Ikaanos would be a better place without those hoodlums. Taking them out is the only sane action in this matter. ',
          );
          if (s.disp_hk === undefined) {
            text("And I'm glad you did. One less problem to worry about.");
          }
          text(' ');
        });
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          "<br><br> Abbot Roo's says with noticeable irritation in his voice: <br><br><em>" +
            "There's no dispute other than what those men have done trying to bring my business down. I think we're finished here.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>Alright. Tell me more about this girl.</em><br><br><strong>' +
          'Abbot:</strong> <em>' +
          "Well, for starters, she's not anyone's sister. They probably told you that just so you'd feel sorry for them. (Long pause) That girl was in need of protection so… I gave it to her. That's all I can say.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>Where is she now?</em><br><br><strong>Abbot:</strong> <em>' +
          "She's… hiding upstairs. In my apartment. If it matters, you can go talk to her, she'll confirm what I just said. But don’t get any ideas. She's mine. Got it? I can escort you to her chambers right away.</em>" +
          '<br><br><strong>You:</strong> <em>Alright. Maybe I will talk to her.</em><br><br>',
      );
      s.quest_head = 2;
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 43) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.lock = true;
      html(
        " Abbot Roo follows you upstairs to his private apartment. It's a surprisingly large floor with three bedrooms, two living rooms and a fully equipped bathroom. <br>" +
          '<br><strong>Abbot:</strong> <em>' +
          "She's over here, let me unlock the door. I… ehm, keep her in a bolted room during the day time for her own safety's sake.</em>" +
          '<br><br>' +
          ' You find a young woman sitting in an armchair inside the room. She seems to have been spending her time reading an old magazine but quickly gets up on her feet as you enter the crammed chamber. <br>' +
          "<br> Before you're able to present yourself, the doorbell rings from the ground floor. <br><br>" +
          '<strong>Abbot:</strong> ',
      );
      el('em', {}, () => {
        text('Damn. Alright, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(', you got ten minutes. Make it quick.');
      });
      html(
        '<br><br>' +
          ' Abbot Roo hurries down to greet the newly arrived customers, leaving you alone with the girl. She looks confused and tired. <br>' +
          '<br><strong>Girl:</strong> <em>Wh… What do you want?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Hello… Miss?</em><br><br><strong>Girl:</strong> <em>' +
          "(Long pause) Oh… I'm Evelyn. Evelyn Whitlock.</em><br><br><strong>You:</strong> ",
      );
      el('em', {}, () => {
        text("I talked to your brother. I don’t know his name but he's looking for you. ");
        if (s.disp_hk === undefined) {
          text('Or, ehm, was.');
        }
        text(" Part of the Headkiller's Crew?");
      });
      html('<br><br><strong>Evelyn:</strong> <em>Oh. Yeah, what about him?</em> ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Your brother told me Abbot Roo sold you to a slave agent but it seems you're still around.</em><br>" +
          '<br>' +
          ' The girl takes a deep breath and walks over to one of the windows. Her face fills up with a mix of distraught and agony when she looks out over the busy streets below.  <br>' +
          "<br><strong>Evelyn:</strong> <em>Yeah. I'm still here.</em><br><br><strong>You:</strong> <em>" +
          "Please, you have to fill me in on whatever plots you're involved in. I'm totally confused here.</em>" +
          '<br><br>' +
          " The girl utters a long sigh before she starts talking. And it's hard to make her stop, it's like she's been holding something inside her for a very long time. <br>" +
          '<br><strong>Evelyn:</strong> <em>' +
          "Things never seem to work out for me. (Long pause) I… I made a deal with Mr. Roo. He picked me up when the others were out on a merch expedition, saying he could take care of me. I saw an opportunity to get out from the misery of being a low-life freebooter. I never enjoyed it and my brother had recently decided to marry me off to one of the other crew members, that bald guy with a beard. He's a real sadist and becoming his bed slave would be like living in the ninth grade of Moon hell. I just couldn’t accept that. And who would do such a thing to his own sister? <br>" +
          '<br>' +
          " But Abbot lied. After signing a document, he told me I'd be his maid, fed and cared for, with my own room and everything. But… I soon understood he had other things in store for me. Now I'm caught between either becoming a mistress to a sadistic freebooter or a… sex slave to a smelly, old Redhaven merchant (faint sobbing). </em>" +
          ' ',
      );
      if (s.disp_hk === undefined) {
        html(
          '<br><br><strong>You:</strong> <em>' +
            "You don’t have to worry about that anymore. At least not the sadistic freebooter. They've been… driven away. Permanently.</em>" +
            '<br><br><strong>Evelyn:</strong> <em>' +
            'Really? I don’t think I want to know what happened to them. Nor do I care.</em> ',
        );
      }
      text(' ');
      s.action11 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        " <strong>You:</strong> <em>You're a member of the Headkiller's Crew?</em><br><br><strong>" +
          'Evelyn:</strong> ',
      );
      el('em', {}, () => {
        text(
          'Eh, yeah, or I was. I never did anything… bad, I was a gritter girl; making food, buying supplies and keeping things tidy. That kind of stuff. My brother taught me how to fire a pistol but I rarely got to use those skills, thank the Moons.',
        );
        if (s.action11 === true) {
          html('<br><br>I thought I was their equal, up until he decided I\'d become a "wife" to one of his pals.');
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          'Maybe I could convince Abbot Roo to sign you over to me? I can offer you much more than both your brother and Mr. Roo combined. </em>' +
          '<br><br>',
      );
      if (s.masterbeauty >= 60) {
        html(
          '<div class="green">Successful BEAUTY check!</div>' +
            '  Evelyn looks up at you, her weary face suddenly filled with hope. <br><br><strong>Evelyn:</strong>' +
            ' <em>' +
            "You'd do that? You'd do that for me? I need to get out of here and you… you actually look like a nice, trustworthy guy <strong>" +
            "(Superficial Trait effect)</strong>. I'd be in your debt forever.</em> ",
        );
      } else {
        el('div', { class: 'red' }, () => {
          text('Failed BEAUTY check (');
          show(s.masterbeauty, '$masterbeauty');
          text('/60)!');
        });
        html(
          '<br><br><strong>Evelyn:</strong> <em>' +
            "I dunno. It's out of my control. I'm just a toy in the hands of powerful men. Why are the Moons doing this to me… (Long silence)</em>" +
            '<br><br>' +
            " The girl stops talking and you don’t think you'll be able to get any more information out from her. ",
        );
      }
      html(
        '<br><br><strong>You:</strong> <em>' +
          "I'll see if I can arrange something. You won't be disappointed.</em><br><br>",
      );
      s.quest_head = 3;
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 44) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      html(
        ' <strong>You:</strong> <em>' +
          "I've spoken to Evelyn Whitlock. (Long pause) Abbot… I think you've created a problem that'll cause you more trouble than pleasure, if you know what I mean. Let me take care of her for a reasonable price. You can get what you want down in Watery Eyes. <br>" +
          '<br>' +
          ' (Laughter) I can give you enough monetary compensation to fill each one of your bedrooms with a unique girl. What do you say?</em>' +
          '<br><br>',
      );
      if (s.manipulate >= 60) {
        html(
          '<div class="green">Successful Manipulation check! </div><br><br><strong>Abbot:</strong> <em>' +
            'Ah. So I guess the little snatch has told you about our secret deal. Good knowing she can\'t be trusted. You wanna buy her? Well, to tell you the truth, it has been more trouble than it\'s worth. I don’t know how to handle women of her caliber, to be honest; I like em all "broken in" before I put them to work. <br>' +
            '<br>' +
            " Tell you what, I accept, as one Redhavenite to another. Give me $4,000 and she's yours. I'll even include her clothes in the purchase (snickering).  </em>" +
            ' ',
        );
        s.quest_head = 4;
        text('  ');
      } else {
        html(
          '<div class="red">Failed Manipulation check! </div><br><br><strong>Abbot:</strong> <em>' +
            '(Laughter) I knew that little snatch couldn’t keep a secret. I\'ll make her pay for it. Oh, but you want to rob me of that pleasure by purchasing her? Heh, I rarely find girls that are so pretty. Age is just about right as well, and she does seem to be more intelligent than your ordinary street-girl. But I don’t have the time nor the skills to deal with young women of her caliber, even if I\'d certainly enjoy "breaking" her in. <br>' +
            '<br>' +
            " Tell you what. I'm gonna be really generous here. She's yours for $10,000. It's not negotiable. I'll do it \"the hard way\" unless I get what I want for her. She certainly deserves it. </em>" +
            ' ',
        );
        s.quest_head = 5;
        text(' ');
      }
      html("<br><br><strong>You:</strong> <em>Alright. I'll let you know my decision.</em><br><br>");
      include('Journal');
      text(' ');
      include('Evelyn');
      html(
        '<br><div class="blink_me"><strong>New Roaming NPC location added (Redhaven)!</strong></div><br>' +
          '<strong>NOTE!</strong>' +
          ' Evelyn has a small risk of receiving HEALTH, STAMINA, Wear and WILLPOWER penalties from Abbot Roo each day until you pick her up! <br>',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 45) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      html(
        " You enter the Headkiller's HQ accompanied by Evelyn. The girl looks almost terrified, despite the fact that this has been her home for the past couple of months. <br>" +
          '<br> The Sledger, whose real name is Alvin, greets you with a wry smile. <br><br><strong>' +
          'Alvin:</strong> <em>Evvy! Where the hell have you been? Why did you let that pig take you?</em><br>' +
          '<br><strong>Evelyn:</strong> <em>' +
          "(Long Pause) I…. I'm sorry Alvin but… I decided to try my luck elsewhere. I will no longer be a part of your gang. </em>" +
          '<br><br><strong>Alvin:</strong> <em>What the fuck do you mean?</em><br><br>' +
          ' Alvin turns toward you and says: <br><br><em>' +
          "Have you manipulated my sister or what the hell's going on?</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "She's with me now. Or… I own her. Yeah, she's my property. It's probably for the best, considering her brother wanted to turn her into a bed slave to one of his \"bros\".</em>" +
          ' ',
      );
      if (s.npc.av47.masterlove >= 30) {
        html(
          '<br><br><strong>Evelyn:</strong> <em>' +
            "H… He's right, Alvin. What you did to me… I can never forgive you. It's best you all leave Westside and never look back.</em>" +
            ' ',
        );
      }
      html('<br><br>');
      if (s.mcpower >= 75) {
        html(
          '<div class="green">Successful POWER VALUE check!</div><br><br>' +
            " Alvin looks at you with furious eyes but understands that it's not a good idea to make enemies with The Great House of ",
        );
        show(s.pcLastName, '$pcLastName');
        html(
          '.  <br><br><strong>Alvin:</strong> <em>' +
            "Fuck you, bitch. Fuck you all. … Guys, let's leave. This fucking city isn’t worth it.</em> ",
        );
        s.quest_head = 99;
        text(' ');
      } else {
        el('div', { class: 'red' }, () => {
          text('Unsuccessful POWER VALUE check (');
          show(s.mcpower, '$mcpower');
          text('/75)!');
        });
        html(
          '<br><br><strong>Alvin:</strong> <em>' +
            "Now you listen, asshole. I'm gonna have my sister back. And you're gonna pay, Evelyn. You're gonna have to answer for everything once we've dealt with this asshole. Fucking cunt!<br>" +
            '<br> Kill them! </em> ',
        );
        s.quest_head = 7;
        text(' ');
        s.npc.av47.happiness = 9;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 46) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " Just when you're about to exit your household, a man in his late 30s greets you at the gates. His face is familiar – it's one of the Fälth brothers who you're doing business with down in Watery Eyes. <br>" +
          '<br><strong>Roger:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.weatherroll <= 2) {
          text(' Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(". I'm happy I caught you. Awful storm, isn’t it? ");
        } else if (s.weatherroll <= 3) {
          text(' Ah, Mr ');
          show(s.pcLastName, '$pcLastName');
          text('. Just the man I wanted to see. ');
        } else if (s.weatherroll <= 5) {
          text(' Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('! One moment if I can have your time? ');
        } else if (s.weatherroll <= 7) {
          text(' Hey, ');
          show(s.pcFirstName, '$pcFirstName');
          text(". How's things with you? ");
        } else {
          text(' Oh, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            '? Not wise to travel in this heatwave. Trust me, I barely made it up here alive myself. Good thing I had a horse. Not good for the horse, though (laughter). ',
          );
        }
        html(
          '<br><br>' +
            " Anyway, I'm sorry to inform you that my older brother, Lennart, has decided our business venture isn’t viable. He'll need some additional investments from you if we are to keep this boat going.  <br>" +
            '<br>' +
            " We're looking at another $1,200. If your funds are too low at the moment, we can always pause the stream of revenue until you're back in the saddle.  ",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "That wasn’t what we agreed upon but alright, I'll give Lennart what he wants.</em><br><br><strong>" +
          'Roger:</strong> <em>' +
          "A pleasure doing business with you, Sir. I'll let him know that you're still part of the team.</em>" +
          '<br><br><strong>$1,200 removed from Inventory!</strong><br><br><center>' +
          '<div class="blink_me tex16px"><strong>BUSINESS DEAL SIGNED!</strong></div></center>',
      );
      s.missiontake = true;
      s.falthday = 100;
      s.cash -= 1200;
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " <strong>You:</strong> <em>Are you trying to extort me? Screw this. We're done.</em><br><br><strong>" +
          'Roger:</strong> <em>' +
          "(Chuckle) Alright. I'll tell Lennart you're no longer part of our crew. Bad choice, Sir. You'll regret it.</em>" +
          '<br><br><center><div class="blink_me tex16px"><strong>BUSINESS DEAL CANCELLED!</strong></div>' +
          '</center>',
      );
      s.wateryen3 = 1;
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 47) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You take Armand into your office and close the door behind him.  <br><br><strong>You:</strong> <em>' +
          "So, Mr. Blackford, what's going on? You seem rather stressed?</em><br><br><strong>Armand:</strong>" +
          ' <em>' +
          'Thank you for seeing me on such a short notice, Sir. (Long pause) Yes, my boss, well, my old boss has reached out to me regarding a very delicate matter.  <br>' +
          '<br>' +
          " There's been an \"incident\" at the Bank of Ikaanos and I thought I'd bring it to your attention. The Bank Manager, Mr. Fisher, asked me to speak with you. He knows you're a man that can handle things discreetly. This is definitely not something we'd want ending up in The White Herald.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Go on. Maybe I can help.</em><br><br><strong>Armand:</strong> <em>' +
          "Yeah, I think you can. There's been a heist. Our vault got breached less than 24 hours ago by an unknown group of people using high-tech, fusion-powered burrower equipment they must've stolen from The Mastersphere. It's like something from an old Earth spy novel. <br>" +
          '<br>' +
          ' The Bank Manager wants to outsource this – it cannot be brought to the attention of the press or the Skyguard. And especially not to the owners of the things that were stolen. </em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>What was stolen, exactly?</em><br><br><strong>Armand:</strong> <em>' +
          "Cash, mostly, and gold, but also a priceless artifact known as The Raxior Stone. It's an amber-like rock containing a petrified entity, measuring maybe 2 by 1 feet. The entity is unclassified and a highly valuable geologic relic. It was traded from a New Eden merchant about 30 years ago, purchased by the late Professor Thomas Raxior. You'd be generously rewarded if you succeed in bringing the relic back to The Bank of Ikaanos.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        " <strong>You:</strong> <em>Alright, I'll see what I can do.</em><br><br><strong>Armand:</strong>" +
          ' <em>' +
          "I knew I could count on you. I'll let Mr. Fisher know immediately. You have full access to the vault and the tunnel they used to access it. Head over to The Bank in Crystal Heights and see if you can find any clues. Then use those clues and your contacts to track them down. <br>" +
          '<br>' +
          " You won't be interacting personally with Mr. Fisher or any other high-ranking member of the bank. This must be done very discreetly. A teller, Mr. Wilcox, will be your contact. He's been briefed about the situation. <br>" +
          '<br>' +
          " It's best if you and I are NOT seen together as well – just act as a normal bank customer and a normal bounty hunter – completely unaware to any issues related to the bank. Good luck, Sir!   <br>" +
          '<br> </em> ',
      );
      t.questname = 'A Delicate Matter';
      text(' ');
      include('QuestStart');
      text(' ');
      s.quest_armand = 7;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "Sorry, Mr. Blackford, this is not my cup of tea, running after robbers. You'll have to find someone else.</em>" +
          '<br><br><strong>Armand:</strong> <em>' +
          "(Long pause) I see. Well, I'll tell Mr. Fisher you're not interested. That's very unfortunate – I actually believed you'd be the man for this job. Anyway, I should get back to my chores. Have a good day. (nod)</em>" +
          "<br><br> Armand's <strong>Affection (-4)</strong> and <strong>Respect (-2)</strong>" +
          ' toward you have decreased! ',
      );
      s.npc.av21.masterlove -= 4;
      text(' ');
      s.npc.av21.respect -= 2;
      text(' ');
      s.quest_armand = 99;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 48) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After asking discreetly for Mr. Wilcox, the bank teller who's been informed about your arrival, you're immediately led down to the BOI's cellar. <br>" +
          '<br><strong>Mr. Wilcox:</strong> ',
      );
      el('em', {}, () => {
        text("I've been informed by Mr. Blackford about you, ");
        show(s.mctitle, '$mctitle');
        html(
          ". I'm happy we found someone who could help us out. I can't stress enough how important it is to bring everything back. The bank's reputation is at stake.  <br>" +
            '<br> Alright, Mr. ',
        );
        show(s.pcLastName, '$pcLastName');
        html(
          ", we're here. The Bank of Ikaanos has three vaults, two containing the republic's gold reserves.  <br>" +
            '<br>' +
            " The robbers targeted the third vault, where we keep valuables and gold belonging to our civilian customers. It's in here. <br>" +
            '<br>' +
            " Please leave all bags and other containers with me. Mr. Blackford's trust weighs heavily but you'll have to comply with our general rules while you're down here. Good luck.  ",
        );
      });
      html(
        '<br><br>' +
          " The man leaves you alone and you're free to start searching for clues that could shed a light on who performed the heist. You can come back at any time if you need to head back home and rest. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 !== 1) {
        html(
          " You're standing inside one of BOI's great vaults. These vaults were built centuries ago, at the dawn of The First Republic in 2280, and had been considered impenetrable up until this day. <br>" +
            '<br>' +
            ' The room has been left more or less untouched since the heist. The most noticeable disturbance is a ',
        );
        if (s.measure === 1) {
          text('1 meter x 1 meter');
        } else {
          text('3 ft x 3 ft');
        }
        html(
          ' big hole that exits into one of the antechambers to the west. <br><br>' +
            " The robbers also left a huge energy cell unit that's still glowing red.  ",
        );
      }
      text(' ');
      if (s.adpos2 === 1) {
        html(
          ' You start searching the vault for any clues that could provide information regarding the robbers. <br>' +
            '<br>',
        );
        include('DiceRolls');
        text(' ');
        s.chance = s.masterint;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 40;
        text(' ');
        if (s.mctraitbrain >= 100) {
          s.chance += 10;
        }
        text(' ');
        t.int = true;
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              ' You find a very interesting clue that could potentially shed a light on who performed the heist. ',
          );
          s.quest_armand += 1;
          html('<br><br>');
          el('strong', {}, () => {
            el('em', {}, () => {
              text(' ');
              if (s.quest_armand === 8) {
                text(
                  'The tunnel leads to a boarded-up clothing store about 50 yards east of The Bank of Ikaanos, owned by the late Tancred Masters. The house seems to have been the scene of a very destructive fight, with old bullet holes and explosions tearing through the inner walls.',
                );
                s.missiontake = true;
                text('  ');
              }
              text(' ');
              if (s.quest_armand === 9) {
                text(
                  'The fusion powered energy cell unit has a faint inscription. It looks like a set of initials reading B.M. ',
                );
                s.missiontake = true;
                text('  ');
              }
              text(' ');
              if (s.quest_armand === 10) {
                text(
                  'There are several odd coincidences regarding the targeted holding boxes and the names associated with those compartments. This could probably be investigated further at the Town Hall. ',
                );
              }
              text(' ');
            });
          });
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html('<br><br> You make a thorough search but fail to collect any clues. ');
        }
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
        s.stampoints -= 3;
        text(' ');
        if (s.quest_armand === 10) {
          html('<br><br>');
          include('Journal');
        }
        text(' ');
      }
      text(' ');
      if (s.quest_armand <= 9 && s.stampoints <= 4) {
        html(
          '<br><br><center> <div class="red"> STAMINA POINTS DEPLETED! </div> <br>' +
            "Try again after you've slept! </center>",
        );
      }
      if (s.quest_armand === 7) {
        t.cl = 0;
      }
      if (s.quest_armand === 8) {
        t.cl = 1;
      }
      if (s.quest_armand === 9) {
        t.cl = 2;
      }
      if (s.quest_armand === 10) {
        t.cl = 3;
      }
      el('div', { class: 'storybottom' }, () => {
        el('center', {}, () => {
          el('strong', {}, () => {
            text('CLUES COLLECTED: ');
            show(t.cl, '_cl');
            text('/3.');
          });
        });
      });
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 49) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      if (s.wopos === 6) {
        html(
          ' You spend around 30 minutes asking around for rumors involving a recent heist, a peculiar object and the Masters brothers. <br>' +
            '<br>' +
            " While you're able to hear some brief stories about The Masters' dark past as slave lords and brutal warriors, there's nothing that can help you with any recent events involving the brothers. ",
        );
      }
      text(' ');
      if (s.wopos === 51) {
        html(
          " You spend around 30 minutes talking to the shady clientele of Dockgrave, hoping you'll hear some rumors involving a recent heist, a peculiar object and the Masters brothers. <br>" +
            '<br>' +
            " Even if a group of old fishermen tell you about how Stephen Masters, while working at The Orient, used to fool weary anglers of their valuable catch, there's no <em>" +
            'recent</em> information of interest that could reveal their current location.   ',
        );
      }
      text(' ');
      if (s.wopos === 61) {
        html(
          " You spend almost 30 minutes talking to several groups of Aesir adventurers, who're able to tell you some very interesting information. One of them, Sven Holgersson, is a well-known tracker from Myrdalen. <br>" +
            '<br><strong>Sven:</strong> <em>' +
            'Bart Masters? Yeah, I know about him and his crew. They recently came into dispute with The Urban Titans and had to reallocate outside Ikaanos after living in the marshes south of Raikan for a couple of seasons. <br>' +
            '<br> One of them was spotted just a week ago down here in Watery Eyes. <br><br>' +
            " I know where they are holding out at the moment. In an abandoned outpost on the jagged cliffs south of Kahill Outpost. They've been there for at least a year, going out with their boats at night, doing only Odin knows what.  </em>" +
            '<br><br>',
        );
        s.quest_armand = 12;
        include('Journal');
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 50) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      if (s.stampoints >= 10) {
        s.stampoints -= 4;
      }
      html(
        ' You climb the steep cliffs surrounding Hamah Bay and are soon standing on a peak overlooking the beautiful Red River Basin. You spot several merchant boats in the horizon, going to and coming from the Prometheus Lake further up north. <br>' +
          '<br>' +
          ' The tracker gave you two possible routes to The Masters Holdout, either through a narrow gorge or over a forest-covered hill. Both ways take roughly the same time according to Mr. Holgersson. ',
      );
      if (t.genmerc !== undefined) {
        t.ran = random(1, 5);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Here's some water, ");
            show(s.pcFirstName, '$pcFirstName');
            text('.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Look at that view. This river is indeed the main artery of our "great" republic.');
          }
          text(' ');
          if (t.ran === 3) {
            text('Beautiful. I understand why some prefer living here.');
          }
          text(' ');
          if (t.ran === 4) {
            text('We should be careful. I know this place is supposed to be infected by fearless boars.');
          }
          text(' ');
          if (t.ran === 5) {
            text('I wonder where that big boat is going. Leaving Ikaanos has crossed my mind sometimes.');
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        "You decide to follow a small path leading into a gorge that has been more or less swallowed by dungah moss. The invasive plant flows like green water down along the gorge's walls, drinking hungrily from a creek at the bottom. <br>" +
          '<br>' +
          ' You notice small swaths of flowers here and there that are still fighting against their mossy adversary. Unfortunately they seem to be losing the battle over fertile soil, just as in many other areas around Ikaanos.     <br>' +
          '<br>',
      );
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        " The trek is pretty taxing on you and your Follower's <strong>Stamina points (-3)</strong>" +
          ', but otherwise uneventful. ',
      );
      if (s.stampoints >= 6) {
        s.stampoints -= 3;
      }
      text(' ');
      s.cs1_tempstamina -= 3;
      text(' ');
      s.cs2_tempstamina -= 3;
      text(' ');
      s.cs3_tempstamina -= 3;
      text(' ');
      s.cs4_tempstamina -= 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        " You decide to climb the hills and take the scenic route across Kahill's flower-rich meadows. <br>" +
          '<br>' +
          " The trek is a surprisingly refreshing experience; the views, the lush forests and the smell from blooming plants create a delightful atmosphere that counteracts the journey's physical exertion. ",
      );
      if (t.genmerc !== undefined) {
        t.ran = random(1, 5);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Ah. It feels good to be back here.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Hey, try the water from this spring. Tastes delightful.');
          }
          text(' ');
          if (t.ran === 3) {
            text('I could definitely live here.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Wow. Raana is a beautiful place after all.');
          }
          text(' ');
          if (t.ran === 5) {
            text('This feels like being inside a painting.');
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 1 || s.adpos === 2) {
      html(
        '<br><br>' +
          " After another 15 minutes of walking, tediously following Mr. Holgersson's map, you arrive at a large clearing that has been recently created by human hands. There's a jagged cliff in the middle, with a rusty steel building at its base – probably an old militia outpost. <br>" +
          '<br>' +
          ' The building is obviously in use; you observe several people, as well as smoke coming from a small chimney. <br>' +
          "<br> There's no way you can approach the camp without getting spotted by its inhabitants.  ",
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Alright, we have to do this carefully.</em> ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        " As you approach the camp, you notice at least two heavily armed marine soldiers in full gear, carrying T6-RECON plasma rifles. They spot you almost immediately but look unusually casual, almost professional, and don't appear to take a hostile stance when you enter their camp grounds. <br>" +
          '<br><strong>Space Marine:</strong> <em>Halt! Identify yourself.</em> ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(
          ' <em>' +
            '(Whisper) These guys are the real deal. Those rifles can tear a man apart with a single shot.</em> ',
        );
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        " <strong>You:</strong> <em>Soldier. I'm here for Bartholomew Masters. Is he around?</em><br><br>" +
          ' The Space Marine turns silent. It only takes five seconds before three other marines step out from the militia outpost and join their brothers. <br>' +
          '<br>' +
          ' You and your followers are still keeping a comfortable distance, should any hostilities suddenly break out. <br>' +
          '<br> One of the newly arrived men, a muscular guy with a shaved head, speaks out first: <br><br>' +
          '<strong>Lt. Masters:</strong> <em>' +
          "I'm Lt. Masters. Who're you? I have to inform you this is an IC outpost. You're not allowed to be here, scavenger. Leave the premises immediately.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' <strong>You:</strong> <em>' +
          "I don’t think so, \"Lieutenant\" Masters. I doubt you're actually with the marines, since there's a price on your head. I'm here for what you stole from The Bank of Ikaanos. Hand it over and I MIGHT spare your life.</em>" +
          '<br><br><strong>Lt. Masters:</strong> <em>' +
          "(Laughter) Oh, guys. Looks like we have a bounty hunter in our yard. (Long pause) I'm gonna give you one last chance to leave this place alive. You got three seconds! Run, pig!</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("(Laughter) You have no idea who you're dealing with. I'm ");
        show(s.pcFirstName, '$pcFirstName');
        text(' ');
        show(s.pcLastName, '$pcLastName');
        text(' of Redhaven');
        if (s.courtlevel >= 5) {
          text(' - High Senator of Ikaanos');
        }
        text(
          ". You've probably heard my name before. Now hand it over, the gold, the stone and everything else you pulled out of that vault or you'll be food for the wrool cats!",
        );
      });
      html('<br><br>');
      if (s.mcpower >= 1000) {
        el('center', {}, () => {
          el('div', { class: 'green tex18px' }, () => {
            text('Sufficient Power Value (');
            print(setup.formatNumber(s.mcpower));
            text('/1,000)!');
          });
        });
        html(
          '<br><br>' +
            " Your presence strikes the men like an orbital bombardment from USS Seneca and Lt. Masters' confident face melts away instantly when you declare your name. <br>" +
            '<br><strong>Lt. Masters:</strong> <em>' +
            '(Long pause) I see no need for bloodshed here. Alright. We only took it to make a statement. My House is still a power to be reckoned with – our adversaries should know that by now. <br>' +
            '<br>' +
            " It's too big to haul around anyway and neither of us would benefit from getting our troops slaughtered. Jacobsen! Get the merch. </em>" +
            "<br><br><strong>Space Marine:</strong> <em>But Lieutenant, the stone, we're su…</em><br><br><strong>" +
            "Lt. Masters:</strong> <em>Fuck Stephan. It's not worth it. Do as I say.</em><br><br><strong>" +
            'Space Marine:</strong> <em>Yes, Sir!</em><br><br><strong>The Raxior Stone added to Inventory!<br>' +
            ' 167 units of Gold added to Inventory!<br> $53,500 added to Inventory! </strong>',
        );
        s.take = true;
        s.quest_armand = 13;
        s.ownblackstone = 1;
        s.gold += 167;
        s.cash += 53500;
        html('<br><br>');
        include('Journal');
        text(' ');
      } else {
        el('center', {}, () => {
          el('div', { class: 'red tex18px' }, () => {
            text('Insufficient Power Value (');
            show(s.mcpower, '$mcpower');
            text('/1,000)!');
          });
        });
        html('<br><strong>Lt. Masters:</strong> ');
        el('em', {}, () => {
          text("(Laughter) You're messing with the wrong guys, Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(". We're no scrap metal raiders from Marston Avenue. … Kill them!");
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m2scaving === 51) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' After expressing that you have a "package" for Mr. Wilcox, the teller quickly emerges from an adjacent room and tells you to meet him down in the vault. <br>' +
          '<br><strong>Mr. Wilcox:</strong> ',
      );
      el('em', {}, () => {
        show(s.mctitle, '$mctitle');
        text(
          ". You caught the robbers? I can't express enough how much this means for the Bank of Ikaanos. You have our eternal gratitude. I assume you were able to find all that was stolen?",
        );
      });
      html(
        '<br><br><strong>Note!</strong> Lying to Mr. Wilcox <em>might</em>' + ' permanently damage your reputation.  ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "Of course. I'm a professional. Here's the stone, the gold and the relatively meager amount of cash that the robbers took.</em>" +
          '<br><br><strong>Mr. Wilcox:</strong> <em>' +
          "Wonderful! I'll tell Mr. Fisher about this right away. Consider him and The Bank of Ikaanos as your ally from now on. I hope it wasn’t too much trouble tracking it down. It saddens me that raiders can reach this far into the civilized parts of our great city. What have become of the world? Anyway, I should get this counted and sorted out. Here's a finders' fee, by the way. It'll be more than enough to cover your expenses. </em>" +
          '<br><br><strong>' +
          '167 units of Gold, $53,000 and The Raxior Stone have been removed from your Inventory!</strong><br>' +
          '<br><div class="blink_me"><strong>New Trait added:</strong> Bank of Ikaanos Benefactor.</div><br>' +
          '<br>',
      );
      s.cash -= 53500;
      s.gold -= 167;
      s.ownblackstone = 0;
      t.credgain = 5000;
      t.reward = 5000;
      include('MissionComp');
      text(' ');
      s.quest_armand = 16;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Ehm, yes. Here's the stone and the money. Unfortunately, I couldn’t find any gold. They must've spent them on whores and booze.</em>" +
          '<br><br><strong>Mr. Wilcox:</strong> ',
      );
      el('em', {}, () => {
        text(
          "(Suspicious voice) Ah. Too bad. Well, at least we got the stone back. It's priceless in many ways, especially to its owner. Thank you again, Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        text(
          ". I'll tell Mr. Fisher that most of what was stolen has been returned. Here's a small finders' fee, by the way. I hope it'll cover your expenses.",
        );
      });
      html('<br><br><strong>$53,500 and The Raxior Stone have been removed from your Inventory!</strong><br><br>');
      s.cash -= 53500;
      s.ownblackstone = 0;
      t.credgain = 1500;
      t.reward = 2000;
      include('MissionComp');
      text(' ');
      s.quest_armand = 15;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Ehm, yes. Here's the stone and the gold. Unfortunately, I couldn’t find any money. They must've spent them on whores and booze.</em>" +
          '<br><br><strong>Mr. Wilcox:</strong> ',
      );
      el('em', {}, () => {
        text(
          "(Suspicious voice) Ah. Too bad. Well, at least we got the stone back. It's priceless in many ways, especially to its owner. Thank you again, Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        text(
          ". I'll tell Mr. Fisher that most of what was stolen has been returned. Here's a small finders' fee, by the way. I hope it'll cover your expenses.",
        );
      });
      html(
        '<br><br><strong>' +
          '167 units of Gold and The Raxior Stone have been removed from your Inventory!</strong><br><br>',
      );
      s.gold -= 167;
      s.ownblackstone = 0;
      t.credgain = 1500;
      t.reward = 2000;
      include('MissionComp');
      text(' ');
      s.quest_armand = 15;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "Eh, sadly, the robbers must've hidden the valuables. I only managed to get the stone back. </em><br>" +
          '<br><strong>Mr. Wilcox:</strong> <em>' +
          "(Suspicious voice) That's very unfortunate. The stone is priceless, at least to its owner, so good you were able to recover it. We'll have to reimburse the loss for our customers, however, which will not go down well with Mr. Fisher. I'll let him know about this partial failure right away. Here's a small finders' fee, I hope it'll cover some of your expenses. (Long pause) And I do hope that the gold and cash are immediately returned if someone would ever find them.</em>" +
          '<br><br><strong>The Raxior Stone has been removed from your Inventory!</strong><br><br><strong>' +
          'Influence effect added (-3/day)!</strong><br><br>',
      );
      s.ownblackstone = 0;
      t.reward = 1000;
      include('MissionComp');
      text(' ');
      s.quest_armand = 14;
      text(' ');
    }
    text(' ');
  }
}
