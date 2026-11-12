// Migrated from Twine passage "TutText".
import { el, g, html, include, link, s, t, text } from '../../api';

export const meta = { name: 'TutText', tags: [] };

export default function p_TutText() {
  if (s.tut === 1) {
    html(
      '<div class="fade-in2s"> <strong><center>Tutorial part 1: Interaction screen</center></strong> <br>' +
        '<br> Alright, so let us go through <b>the basics</b>' +
        ' before you can head out and explore the world <em>Masters of Raana</em> has to offer. <br><br>' +
        ' This is a short tutorial that will take less than two minutes. <br><br>' +
        " Right now, you're viewing an <b>Interaction</b>" +
        " screen. This is the view you'll mostly see while talking to people, entering buildings, shopping at the market, out on adventures or other active stuff. </div>",
    );
  }
  text(' ');
  if (s.tut === 2) {
    text(' ');
    if (s.action1 !== true && s.action === 0) {
      html(
        ' The area below with all the buttons is the <b>Options bar</b> - a section of the <b>Interaction</b>' +
          ' screen that contains all possible choices for a specific scene.  <br><br>' +
          " Right now, you're at your new house. Notice how you're able to <b>Manage</b>" +
          " certain factors in the game that you wouldn't be able to reach from other parts than your home.  <br>" +
          '<br>' +
          ' The "Economy and Influence", "Manage house" and "Manage yard" buttons provide access to everything you need to start building your empire. The Economy menus give you an summary of investments, expenditures and vassals. The <strong>' +
          'Manage buttons</strong> offer an easy overview of house upgrades and yard modules.  <br><br>' +
          " Pressing the second-last button to your right opens up the Follower menu. You'll probably use this shortcut a lot, especially when out on expeditions. You can also access this menu from the adventure map outside your home. ",
      );
    }
    text(' ');
    if (s.action === 2) {
      html(
        ' There are also many other important shortcuts that you should explore. <br><br><strong>' +
          'The bathroom</strong>' +
          ', for instance, is essential for keeping yourself clean (unless you play on the Sandbox difficulty). It also offers a special place for sexual activities, interesting conversations and Attribute-changing events. <br>' +
          '<br>' +
          ' The crafting section contains all necessary controls for resource management and the creation of various items. The crafting system is covered in greater detail in the Masters of Raana Wiki. <br>' +
          '<br> The Library contains all your <strong>non-skill book</strong>' +
          ' texts and is a vital source of information during certain quests and other events. ',
      );
    }
    text(' ');
    if (s.action === 3) {
      html(
        " The training button is probably the shortcut you'll use the most. From here, you're able to read skill books, improve attributes and tune your combat prowess. <br>" +
          '<br>' +
          " Note that any assigned followers (from the NPC Menu) will automatically join your training sessions - unless they're bonded or unconscious.  ",
      );
    }
    el('div', { class: 'storybottom biglink center' }, () => {
      if (s.action === 0) {
        text(' ');
        link('CONTINUE TUTORIAL', 'TutHome', () => {
          s.action = 2;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 1) {
        text(' ');
        link('CONTINUE TUTORIAL', 'TutHome', () => {
          s.action = 2;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text(' ');
        link('CONTINUE TUTORIAL', 'TutHome', () => {
          s.action = 3;
        });
        text(' ');
      }
      text(' ');
      if (s.action === 3) {
        text(' ');
        link('CONTINUE TUTORIAL', 'TutHome', () => {
          s.tut = 3;
          s.blinkonce = 2;
          s.action = 0;
        });
        text(' ');
      }
    });
  }
  text(' ');
  if (s.tut === 1) {
    el('div', { class: 'storybottom biglink center' }, () => {
      link('CONTINUE TUTORIAL', 'TutHome', () => {
        s.action = 0;
        s.tut = 2;
      });
    });
  }
  text(' ');
  if (s.tut === 3) {
    html(
      ' The section in the lower right corner is your <b>Status screen</b>' +
        ". From here, you're always able to monitor your character's health, hygiene, tiredness, hunger, and sexual lust.<br>" +
        '<br> The icon at the top is a shortcut to your <b>Character sheet</b>' +
        '. The character sheet gives a detailed rundown of your skills, status, and equipment. Click it and familiarize yourself with equipping weapons, navigating through the various tabs, and viewing your <b>' +
        "Journal</b> - which we'll cover in our next session. <br><br><br><br><br><br>",
    );
    el('div', { class: 'storybottom biglink center' }, () => {
      link('CONTINUE TUTORIAL', 'TutHome', () => {
        s.tut = 4;
      });
    });
  }
  text(' ');
  if (s.tut === 4) {
    html(
      ' Alright, so now you know how to monitor your skills, view your general status and ready yourself for combat. <br>' +
        '<br>' +
        " You're able to equip and change weapons while fighting, but you'll need to outfit your armor <em>" +
        "before</em> entering a battle. Don't forget that, or you might end up seriously injured! <br><br>" +
        ' Okay, you probably noticed the <b>Journal</b>' +
        ' while browsing your character sheet. The journal is an essential source of information. New quests that pop up during gameplay will have their information and clues displayed here; so if you ever get lost, check your journal one more time for details you might have missed. <br>' +
        '<br><br>',
    );
    el('div', { class: 'storybottom biglink center' }, () => {
      link('CONTINUE TUTORIAL', 'TutHome', () => {
        s.tut = 5;
      });
    });
  }
  text(' ');
  if (s.tut === 5) {
    text(' ');
    delete g.blinkonce;
    html(
      " Great, now we've almost covered the <b>Interaction screen</b>" +
        '. Look at the three boxes in the bottom right corner. You use these to save your game, enter the options screen, and <strong>' +
        'always</strong>' +
        " find your way out from an instance. By clicking the right button, you'll leave the current scene and return to/or leave your home, depending on where you're currently holding out.<br>" +
        '<br> However, these boxes are <b>not clickable</b>' +
        " if you're deep inside a quest, inside a conversation, or involved in other situations where bailing out is not an option. You have to end the current situation or conversation through the <b>" +
        'Options bar</b> before unlocking this possibility. <br><br><br><br><br>',
    );
    el('div', { class: 'storybottom biglink center' }, () => {
      link('CONTINUE TUTORIAL', 'TutHome', () => {
        s.tut = 6;
      });
    });
  }
  text(' ');
  if (s.tut === 6) {
    html(
      " Now I've made all three boxes clickable and you're free to head out and explore the city. Return to your house at any time by just clicking on the right button again while outside - provided you're not involved in an interaction with someone or something. <strong>" +
        'Good luck!</strong><br><br> Oh, and make sure to check up on your old buddy Ansel!<br>',
    );
    if (s.quest_tut === undefined) {
      s.quest_tut = 0;
    }
    if (s.quest_tut === 0) {
      html('<br>');
      t.questname = 'Getting my bearings';
      include('QuestStart');
      text(' ');
      s.quest_tut = 1;
      text(' ');
    }
    text(' ');
    include('Chargain');
    text(' ');
  }
}
