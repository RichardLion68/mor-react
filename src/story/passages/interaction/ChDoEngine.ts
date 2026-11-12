// Migrated from Twine passage "ChDoEngine" (tags: nobr).
import { action, el, html, popup, s, show, t, text } from '../../api';

export const meta = { name: 'ChDoEngine', tags: ['nobr'] };

export default function p_ChDoEngine() {
  if (s.chdo === undefined) {
    s.chdo = 0;
  }
  if (s.chdo === 0) {
    text(" It's a strange feeling having Aria back at your household, the");
    if (s.willpower <= 14) {
      text('so-called');
    }
    text(' leader of humanity, walking around like any other servant in the halls of The Great House ');
    show(s.pcLastName, '$pcLastName');
    html('. <br><br>');
    if (t.npc.status === 10) {
      html(' <strong>Aria:</strong> ');
      el('em', {}, () => {
        text(' Oh, ');
        show(s.pcFirstName, '$pcFirstName');
        text(". There's something we have to discuss. ");
      });
      text('  ');
      if (t.npc.masterlove <= 79 && t.npc.willpower >= 15) {
        html(
          ' <em>' +
            " I know I agreed to marry you and it has been a... pleasant experience (long pause) but I hope you understand we can't keep being husband and wife now that I'm The Chancellor. I am the eternal Swallow. A lonely bird flying high above Ikaanos, watching over her people. <br>" +
            '<br>' +
            " This won't stop us from seeing each other, though. It doesn't change a thing other than some scribbles on a paper. </em>" +
            '<br><br><center> <div class="blink_me"><strong>ARIA HAS TERMINATED YOUR MARRIAGE!</strong></div>' +
            ' </center>',
        );
        t.npc.status = 5;
        s.wives -= 1;
      }
      text('  ');
      if (t.npc.masterlove >= 80) {
        html(
          ' <em>' +
            " Our marriage. I know there's been some rumors circulating that it was just a formal, non-valid thing but I want you to know that I'm still your wife, even if we won't see each other very often. I… Love you and people should know that. </em>" +
            '<br><br> Your <strong>Influence (+10,000)</strong> has increased! ',
        );
        s.credit += 10000;
        text(' ');
      }
      text('  ');
      if (t.npc.masterlove <= 79 && t.npc.willpower <= 14) {
        html(
          ' <em>' +
            "And… That is, us being married. I know I agreed to becoming your wife, Master, and that will continue. At least on a formal level. I owe it to you – being a loyal housewife that honors her husband. All those rumors circulating that our marriage wasn't valid are false. I thought you should know that.</em>" +
            '<br><br> Your <strong>Influence (+5,000)</strong> has increased! ',
        );
        s.credit += 5000;
        text(' ');
      }
      text(' ');
    } else {
      html(' <strong>Aria:</strong> ');
      el('em', {}, () => {
        text('Hello, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. I hope things are well. You have any plans for us today? Why did you summon me');
        if (s.willpower <= 14) {
          text(', Master');
        }
        text('?');
      });
      html(
        '<br><br>' +
          " Aria's gold-crested carriage and personal marine guards, placed just outside your gates, have not gone unnoticed among your neighbors. <br>" +
          '<br> Your <strong>Influence (+2,500)</strong> has increased! ',
      );
      s.credit += 2500;
      text(' ');
    }
    text(' ');
    s.chdo = 1;
    text(' ');
    t.stopch = true;
    text(' ');
  }
  text(' ');
  if (s.chdo === 2) {
    html(
      " You catch Aria outside in your yard, where she's just received a large wooden box from an ethanol-driven industrial cart. You're able to see the noisy vehicle as it leaves your household and heads back towards Westside Heights.  <br>" +
        '<br><strong>Aria:</strong> ',
    );
    el('em', {}, () => {
      if (s.willpower <= 14) {
        text('Master. It is nice to see you.');
      } else {
        text('Oh, ');
        show(s.pcFirstName, '$pcFirstName');
        text(". You're a bit early. I hoped to get this one up and ready before you'd notice anything.");
      }
      text(
        " I ordered this especially for you, as a token of my appreciation. I hope it'll blend well with all the other projects inside ",
      );
      if (s.npc.av11.masterlove >= 90) {
        text('our');
      } else {
        text('your');
      }
      text(' yard. ');
    });
    html(
      '<br><br><strong>Legendary statue added (Heroes of Ikaanos)!</strong><br><br>' +
        ' The "Heroes of Ikaanos" statue provides +15 Influence/day and adds a +5 training bonus to Melee combat sessions (Dojo).  ',
    );
    s.chdo = 3;
    text(' ');
    t.stopch = true;
    text(' ');
  }
  text(' ');
  if (s.chdo === 4) {
    html(' You find Aria in a makeshift office inside one of your guest rooms.  <br><br><strong>Aria:</strong>' + ' ');
    el('em', {}, () => {
      if (s.willpower >= 15) {
        text('Oh. Hello, ');
        show(s.pcFirstName, '$pcFirstName');
        text('. I really should get back to the palace. ');
      } else {
        text('Oh, Master! I was about to ask. Would it be alright if I head back to the palace later today?');
      }
      text(
        " There's a senate hearing this evening, regarding the Candor Church. It's an old pre-Severance cult if you haven’t heard about it. If I miss this hearing, the senate will take my absence as a sign to reinstate the church. I know I promised to stay through the night… It's up to you, though. Liberty for all, right?",
      );
    });
    html(
      '<br><br> Dismissing Aria before bedtime will <div class="red">decrease (-2)</div>' +
        ' Ikaanos\' Corruption. Keeping her overnight will instead <div class="green">increase (+2)</div>' +
        ' City Corruption. <br><br>' +
        ' The corruption increase event also initiates a new sub-faction that might cause trouble for The Church of The Two Moons. ',
    );
    s.chdo = 5;
    text(' ');
    t.stopch = true;
    text(' ');
  }
  text(' ');
  if (s.chdo === 6) {
    html(
      " Aria is currently in your kitchen drinking a hot cup of coffee. She's sitting at the dinner table going through some government documents. <br>" +
        '<br><strong>Aria:</strong> ',
    );
    el('em', {}, () => {
      if (s.willpower <= 14) {
        text('Master.');
      } else {
        text('Hey!');
      }
      html(
        " Alright, I've prepared an official Skyguard document for you. As long as you continue fighting for my cause <strong>" +
          "(Aria's Affection Amiable+)</strong>" +
          ", you're able to grab five combat tendstims per week from The Transit Department. Maybe ",
      );
      if (t.npc.masterlove <= 89) {
        text("you'll");
      } else {
        text("we'll");
      }
      text(' need them if anything wild happens in the future (wink).');
    });
    html(
      '<br><br><div class="blink_me"> <strong>New harvest location unlocked (Transit Department)!</strong>' + ' </div>',
    );
    s.cstims = 1;
    s.chdo = 7;
    t.stopch = true;
  }
  text(' ');
  if (s.chdo === 8) {
    html(
      ' You catch Aria in the tower room – a currently empty compartment in your mansion that was frequently used by you and your older brother for RPG-sessions, philosophical discussions and discrete parties when your parents were at home. <br>' +
        '<br> Aria is currently talking to a Skyguard commander through a radio unit. <br><br><strong>' +
        'Commander:</strong> <em>' +
        "(static) Two units have deployed at the Westside gate. I'm heading there now. Horse is saddled and ready. over.</em>" +
        '<br><br><strong>Aria:</strong> ',
    );
    el('em', {}, () => {
      html('Alright, Jefferson, keep me posted. Over and out. <br><br>');
      if (s.quest_dengi === 4) {
        html(
          " Sorry. My plate is really full with this ongoing dengi invasion. I thought we'd be able to live peacefully now that Mordecai's gone but no… The gods have other plans for Ikaanos. <br>" +
            "<br> Anyway… How's your day going? ",
        );
      } else {
        text(' Oh. Hello, ');
        show(s.pcFirstName, '$pcFirstName');
        text(". Sorry. Just some problems at the border. We've seen a gang of ");
        action('Dengi Marauders', () => {
          s.tutorial = 263;
          popup('QuestTexts');
        });
        html(
          " moving through Corazon. We need to keep our eyes on those evil bastards. They're usually not this far south.  <br>" +
            "<br> Anyway, nothing to worry about. How's your day so far? ",
        );
      }
      text(' ');
    });
    text(' ');
    s.chdo = 9;
    text(' ');
    t.stopch = true;
    text(' ');
  }
  text(' ');
  if (s.chdo === 10) {
    html(
      ' Just like yesterday, you find Aria walking back and forth up in your tower room. You overhear her sending another message on the radio unit. She looks unusually nervous.  <br>' +
        '<br><strong>Aria:</strong> <em>' +
        " Captain. You have to pull your reinforcements back. We can't get to them. They'll just use us as target practice. Over. </em>" +
        '<br><br><strong>Static radio voice:</strong> <em>' +
        'Affirmative. We lost another three soldiers leaving the Corazon gorge. I don’t have enough manpower to strike back. Over.</em>' +
        '<br><br><strong>Aria:</strong> ',
    );
    el('em', {}, () => {
      html('Understood. Retreat to Westside immediately. Over and out. <br><br>');
      if (s.quest_dengi === 4) {
        text(' Oh, ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          ". I have a problem. There's a dengi captain who's a major player in the ongoing invasion. We need to take him out ASAP. He's the brain behind the attacks on Feeder's Canyon. His death could save thousands of lives.  <br>" +
            '<br>' +
            " Hey, would you be interested in heading out there? With a powerful squad. To Corazon Gorge. That's where he's hiding out at the moment. You can take me with you if you want but it's not necessary. Those bastards are exceptionally tough, as we all know, so you'll need really heavy guns. ",
        );
      } else {
        text(' Oh, ');
        show(s.pcFirstName, '$pcFirstName');
        html(
          ". Damn. We got a real fucking problem. It's the dengis. They've looted two villages in Feeder's Canyon. They decapitated all the men and raped their women. Only a handful survived. And they're obviously too tough for the Skyguard militia, soaking bullets and cutting through their armor like it was paper. I can't call in the Space Marines. We need them at the palace to protect us if the Mordecai loyalists make a move.   <br>" +
            '<br>' +
            ' Hey, would you be interested in heading out there? With a powerful squad. Like the old times when we were rebels? You can take me with you if you want but it\'s not necessary. Those bastards are exceptionally tough, most males are over seven feet tall. Yeah, I call them "males" because they\'re not… really human. ',
        );
      }
      text(' ');
    });
    html(
      '<br><br><strong>New Enemy locations added (Corazon Gorge)!</strong><br><br>' +
        " As long as the Dengi Marauders persist in Corazon, there's a 10% risk of decreasing Ikaanos' Control by one point (down to a minimum of 20). <br>" +
        '<br><li><strong>Soldiers (Ikaanos):</strong> <div class="red">-34</div></li>',
    );
    s.missiontake = true;
    s.dengi1 = 1;
    s.dengi2 = 1;
    s.dengi3 = 1;
    s.faction.ikaanos.men -= 34;
    s.chdo = 11;
    t.stopch = true;
  }
  text(' ');
  if (s.chdo === 12) {
    html(
      " You find Aria inside your office, where she's looking at some maps over Ikaanos. <br><br><strong>" +
        'Aria:</strong> ',
    );
    el('em', {}, () => {
      if (s.willpower >= 15) {
        text('Hey!');
      } else {
        text('Oh, Master.');
      }
      html(
        ' I just received an urgent radio message! <br><br>' +
          " There has been a coup attempt while I was here. Just an hour ago. It failed miserably; some goons trying to take over the palace and the launch control room in the hangar bay. Another group, with the coup leader, a Mordecai Loyalist, has taken over the industrial complex in Procoms. He's controlling one of our APC tanks and at least one Bofors gun. They were there for repairs. <br>" +
          '<br>' +
          " I can't order an orbital strike against the factory. That would look bad. I need your help. You are experts in taking down those tanks. And I must come with you. It would look GOOD if I'm present when we destroy that tank. <br>" +
          "<br> Let's hurry! Gear up, commander! ",
      );
    });
    html(
      '<br><br><div class="blink_me"> <strong>New enemy location added (Procoms)!</strong> </div><br>' +
        '<strong>NOTE!</strong> You must have Aria as your Follower for the enemy location to appear.  ',
    );
    s.loyalist1 = 1;
    text(' ');
    s.loyalist2 = 1;
    text(' ');
    s.chdo = 13;
    text(' ');
    t.stopch = true;
    text(' ');
  }
  text(' ');
  if (t.stopch !== true) {
    text(' ');
    if (s.chdo >= 13 && s.loyalist1 >= 1) {
      html(
        ' Aria is currently waiting down in your hallway. <br><br><strong>Aria:</strong> <em>' +
          "We really need to go. Is our squad ready? Bring combat tendstims. If we don't have any, let's head by the transit department first.</em>" +
          ' ',
      );
      t.speariastop = true;
      text(' ');
    }
    text(' ');
    if (s.chdo >= 13 && s.loyalist1 === undefined && s.loyalist2 >= 1) {
      html(
        ' Aria is currently sitting at a bench underneath the old oak tree, tending to her stim satchel. <br>' +
          '<br><strong>Aria:</strong> ',
      );
      el('em', {}, () => {
        text('Oh, Lords. Thanks for helping me thwart that rebellion before it had time to fester. I owe you one, ');
        if (s.willpower >= 15) {
          show(s.pcFirstName, '$pcFirstName');
          text('.');
        } else {
          text('Master.');
        }
        html(
          " Unfortunately, I don’t think that'll be the last we see of them. I overheard some senators talking about Mordecai. A rumor's circulating that he's actually not dead and that people have seen him somewhere. We vented his corpse out into open space. You remember. But those rumors will continue to feed the rogue republic as long as people believe in them. <br>" +
            '<br> Anyway… (long pause) How about that movie night? ',
        );
      });
      text(' ');
      delete s.loyalist2;
      text(' ');
      t.speariastop = true;
      text(' ');
    }
    text('  ');
    if (t.speariastop !== true) {
      text(' ');
      if (t.npc.girldo <= 2) {
        text(' ');
        if (s.girlroll === 1) {
          text(
            'Aria is currently in your living room, discussing political topics with a group of other household residents.',
          );
        }
        text(' ');
        if (s.girlroll === 2) {
          text('Aria is currently relaxing inside the master bedroom.');
        }
        text(' ');
        if (s.girlroll >= 3) {
          text("You catch Aria outside in your yard, doing nothing that's overly-advanced.");
        }
        text(' ');
      }
      text(' ');
      if (t.npc.girldo >= 3) {
        text(' ');
        if (s.girlroll === 1) {
          text("You find Aria inside your office, where she's going through a palace ledger.");
        }
        text(' ');
        if (s.girlroll === 2) {
          text('Aria is currently inside your kitchen.');
        }
        text(' ');
        if (s.girlroll >= 3) {
          text('Aria is currently outside, looking out over Ikaanos from the walls that surround your house.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
