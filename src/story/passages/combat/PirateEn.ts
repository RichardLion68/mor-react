// Migrated from Twine passage "PirateEn" (tags: nobr).
import { el, html, include, print, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'PirateEn', tags: ['nobr'] };

export default function p_PirateEn() {
  if (s.days <= 149) {
    text(' ');
    t.easy = true;
    text(' ');
  }
  text(" You're observing a ship of pirates. ");
  if (s.piratefight === 1) {
    html('<br><br>');
    t.price = 15000;
    t.gohamah = true;
    t.ran = random(1, 10);
    if (s.piratehaggle === undefined) {
      text(' The Captain of the ship is willing to let your vessel through for ');
      el('strong', {}, () => {
        text('$');
        print(setup.formatNumber(t.price));
      });
      html('. <br><br><strong>Pirate captain:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("So what's it gonna be?");
        }
        text(' ');
        if (t.ran === 2) {
          text("You're better off payin' than dyin'.");
        }
        text(' ');
        if (t.ran === 3) {
          text("Come on. We haven't got all day.");
        }
        text(' ');
        if (t.ran === 4) {
          if (s.courtxp >= 300) {
            text("Yer that senator from Ikaanos, right? Well, then payin' should be a problem.");
          } else {
            text("Don't be a fool. Better to enjoy Hamah without bullet holes in your stomach.");
          }
        }
        text(' ');
        if (t.ran === 5) {
          text("Don't try anything stupid.");
        }
        text(' ');
        if (t.ran === 6) {
          if (s.npc.av39.dayblock === 999) {
            text(
              "(Looks at Clea) Well, well, seems you got the famous Sharpshooter from Ikaanos onboard. I wouldn't mind trying her sea legs.",
            );
          } else {
            text("It's a small sum. Come on.");
          }
        }
        text(' ');
        if (t.ran === 7) {
          text('Pay up!');
        }
        text(' ');
        if (t.ran === 8) {
          text("I'll even give ye free passage out from Hamah. All included in the price.");
        }
        text(' ');
        if (t.ran === 9) {
          text("That's a generous sum. I'm really of the kind type.");
        }
        text(' ');
        if (t.ran === 10) {
          text("How's it gonna be?");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.piratehaggle === 1) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.mcpower >= 500) {
        s.chance += 15;
      }
      text(' ');
      if (s.mcpower >= 1000) {
        s.chance += 15;
      }
      text(' ');
      if (s.faction.bandit.standing >= 25) {
        s.chance += 15;
      }
      text(' ');
      s.chance -= 50;
      text(' ');
      t.mani = true;
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br> Through guile and negotiation, you manage to cut the passage fee by 50%. <br><br><strong>' +
            'Pirate captain:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Alright, I'm in a decent mood. You’ve got yourself a deal.");
          }
          text(' ');
          if (t.ran === 2) {
            text('Fair enough. Half it is.');
          }
          text(' ');
          if (t.ran === 3) {
            text('Hmph. You make a solid case. I’ll take fifty percent.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Not many talk like that to me and walk away. Half, then.');
          }
          text(' ');
          if (t.ran === 5) {
            text('ALRIGHT. I’ll settle for half.');
          }
          text(' ');
          if (t.ran === 6) {
            text("You're bold. I respect that. Alright, fifty percent.");
          }
          text(' ');
          if (t.ran === 7) {
            text('Fine. I’ll go with your offer.');
          }
          text(' ');
          if (t.ran === 8) {
            text('You’re not wrong. I can settle for half.');
          }
          text(' ');
          if (t.ran === 9) {
            text('We’ll take the deal. Fifty it is.');
          }
          text(' ');
          if (t.ran === 10) {
            text('Reasonable enough. I’ll accept half.');
          }
          text(' ');
        });
        text(' ');
        t.price = 7500;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.chance <= -40) {
          html(
            ' You manage to upset the pirate captain, who now demands <strong>$20,000</strong>' +
              ' for your safe passage to Hamah Bay. ',
          );
          t.price = 20000;
          text(' ');
        } else {
          html(
            ' The Pirate captain refuses to negotiate about the price. <br><br><strong>Pirate captain:</strong>' +
              " <em>It's fifteen k's our your naked butt in a slave house!</em> ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.piratefight === 2) {
    html('<br><br>');
    t.price = 5000;
    t.gokah = true;
    t.ran = random(1, 10);
    if (s.piratehaggle === undefined) {
      text(' The Captain of the ship is willing to let your vessel through for ');
      el('strong', {}, () => {
        text('$');
        print(setup.formatNumber(t.price));
      });
      html('. <br><br><strong>Pirate captain:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("That's the fair. Pay up.");
        }
        text(' ');
        if (t.ran === 2) {
          text('Better to pay than to die, right?');
        }
        text(' ');
        if (t.ran === 3) {
          text("Come on. We haven't got all day.");
        }
        text(' ');
        if (t.ran === 4) {
          if (s.courtxp >= 300) {
            text('Oh. A nice, shiny senator. You can probably pay without a blink.');
          } else {
            text("No foolishness. Enjoy the sweet shores of Kahill without blood runnin' from your guts.");
          }
        }
        text(' ');
        if (t.ran === 5) {
          text("Yeah. That's the price. Don't try anything stupid.");
        }
        text(' ');
        if (t.ran === 6) {
          if (s.npc.av11.dayblock === 999) {
            text(
              "(Looks at Aria) Well, well, seems you got that little rebel wrapped around your legs. I  guess you're man enough to pay.",
            );
          } else {
            text("It's a small sum. I'm doin' you a favor.");
          }
        }
        text(' ');
        if (t.ran === 7) {
          text("Pay up! It's not much. I'm generous today.");
        }
        text(' ');
        if (t.ran === 8) {
          text("I'll even give ye free passage out from Kahill. (Laughs) All included in the price.");
        }
        text(' ');
        if (t.ran === 9) {
          text("That's a generous sum. I'm really of the kind type.");
        }
        text(' ');
        if (t.ran === 10) {
          text("How's it gonna be, city boy?");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.piratehaggle === 1) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.mcpower >= 500) {
        s.chance += 15;
      }
      text(' ');
      if (s.mcpower >= 1000) {
        s.chance += 15;
      }
      text(' ');
      if (s.faction.bandit.standing >= 25) {
        s.chance += 15;
      }
      text(' ');
      s.chance -= 50;
      text(' ');
      t.mani = true;
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br> Through guile and negotiation, you manage to cut the passage fee by 50%. <br><br><strong>' +
            'Pirate captain:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Alright. You’ve got yourself a deal.');
          }
          text(' ');
          if (t.ran === 2) {
            text("My son just got married. I'm in a good mood.");
          }
          text(' ');
          if (t.ran === 3) {
            text('Alright, you make a solid case. I’ll take fifty percent.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Alright, alright. Two and a half it is.');
          }
          text(' ');
          if (t.ran === 5) {
            text('ALRIGHT. I’ll settle for half.');
          }
          text(' ');
          if (t.ran === 6) {
            text("You're a bold city boy, I give you that. Half it is.");
          }
          text(' ');
          if (t.ran === 7) {
            text('Fine. I’ll go with your offer.');
          }
          text(' ');
          if (t.ran === 8) {
            text("You caught me on a good day. And that's fucking rare. Half it is.");
          }
          text(' ');
          if (t.ran === 9) {
            text('We’ll take the deal. Fifty it is.');
          }
          text(' ');
          if (t.ran === 10) {
            text('Aye, I like you, city boy. (Laughs) Half it is.');
          }
          text(' ');
        });
        text(' ');
        t.price = 2500;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.chance <= -40) {
          html(
            ' You manage to upset the pirate captain, who now demands <strong>$10,000</strong>' +
              ' for your safe passage to Kahill Outpost. ',
          );
          t.price = 10000;
          html("<br><br><strong>Pirate captain:</strong> <em>Filthy hawker. The price's now ten thousand!</em> ");
        } else {
          html(
            ' The Pirate captain refuses to negotiate about the price. <br><br><strong>Pirate captain:</strong>' +
              " <em>I don't like hawkers. PAY UP or die.</em> ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.piratefight === 3) {
    html('<br><br>');
    t.price = 4000;
    t.gogritter = true;
    t.ran = random(1, 10);
    if (s.piratehaggle === undefined) {
      text(' The Captain of the ship is willing to let your vessel through for ');
      el('strong', {}, () => {
        text('$');
        print(setup.formatNumber(t.price));
      });
      html('. <br><br><strong>Pirate captain:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("So what's it gonna be? I'm the king of this here river.");
        }
        text(' ');
        if (t.ran === 2) {
          text("You're better off payin' than dyin'.");
        }
        text(' ');
        if (t.ran === 3) {
          text("Come on. We haven't got all day. Sultan's Cup's waitin'.");
        }
        text(' ');
        if (t.ran === 4) {
          text("You wanna enjoy Gritter's Cove? Gotta pay a ticket for that.");
        }
        text(' ');
        if (t.ran === 5) {
          text("Don't try anything stupid. We rule this river.");
        }
        text(' ');
        if (t.ran === 6) {
          text('I am the king of this river. Pay, or die, city-boy.');
        }
        text(' ');
        if (t.ran === 7) {
          text('Pay up!');
        }
        text(' ');
        if (t.ran === 8) {
          text("I'll even give ye free passage all the way up to Gritter's. All included in the price.");
        }
        text(' ');
        if (t.ran === 9) {
          text("That's a generous sum. I'm really of the kind type.");
        }
        text(' ');
        if (t.ran === 10) {
          text("How's it gonna be?");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.piratehaggle === 1) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.mcpower >= 500) {
        s.chance += 15;
      }
      text(' ');
      if (s.mcpower >= 1000) {
        s.chance += 15;
      }
      text(' ');
      if (s.faction.bandit.standing >= 25) {
        s.chance += 15;
      }
      text(' ');
      if (s.gritterpirate >= 1) {
        s.chance += s.gritterpirate;
      }
      text(' ');
      s.chance -= 50;
      text(' ');
      t.mani = true;
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Through guile and negotiation, you manage to cut the passage fee by 50%. ');
        if (s.gritterpirate >= 1) {
          html('<br><br> The Captain of your ship added a positive ');
          el('strong', {}, () => {
            text('modifier (+');
            show(s.gritterpirate, '$gritterpirate');
            text(')');
          });
          text(' to the haggle attempt. ');
        }
        html('<br><br><strong>Pirate captain:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Alright, I'm in a decent mood. You’ve got yourself a deal.");
          }
          text(' ');
          if (t.ran === 2) {
            text('Fair enough. Half it is.');
          }
          text(' ');
          if (t.ran === 3) {
            text('Hmph. You make a solid case. I’ll take fifty percent.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Not many talk like that to me and walk away. Half, then.');
          }
          text(' ');
          if (t.ran === 5) {
            text('ALRIGHT. I’ll settle for half.');
          }
          text(' ');
          if (t.ran === 6) {
            text("You're bold. I respect that. Alright, fifty percent.");
          }
          text(' ');
          if (t.ran === 7) {
            text('Fine. I’ll go with your offer.');
          }
          text(' ');
          if (t.ran === 8) {
            text('You’re not wrong. I can settle for half.');
          }
          text(' ');
          if (t.ran === 9) {
            text('We’ll take the deal. Fifty it is.');
          }
          text(' ');
          if (t.ran === 10) {
            text('Reasonable enough. I’ll accept half.');
          }
          text(' ');
        });
        text(' ');
        t.price = 2000;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.chance <= -40) {
          html(
            ' You manage to upset the pirate captain, who now demands <strong>$8,000</strong>' +
              ' for your safe passage to Hamah Bay. ',
          );
          t.price = 8000;
          text(' ');
        } else {
          html(
            ' The Pirate captain refuses to negotiate about the price. <br><br><strong>Pirate captain:</strong>' +
              " <em>You heard me. It's 4k or that boat yer travellin' up for sale.</em> ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  el('div', { class: 'storybottom' }, () => {
    el('center', {}, () => {
      if (s.weatherroll <= 1) {
        html(
          '<center> <div class="red">STORM EFFECT!</div> <br> <strong>' +
            'All fighters receive a -40 chance penalty!</strong> </center>',
        );
      }
      text(' ');
      if (s.weatherroll >= 2 && s.weatherroll <= 3) {
        html(
          '<center> <div class="red">BAD WEATHER EFFECT!</div> <br> <strong>' +
            'All fighters receive a -20 chance penalty!</strong> </center>',
        );
      }
    });
  });
  if (s.piratego === 1) {
    text(' ');
    s.enemy1_type = 15;
    text(' ');
    s.enemy1_pos = 1;
    text(' ');
    s.enemy1_state = 2;
    text(' ');
    s.enemy1_poswant = 2;
    text(' ');
    s.enemy1 = 'IVARDIN BRUTE';
    text(' ');
    s.enemy1_weapon = 'coil';
    text(' ');
    s.enemy1_health = 200;
    text(' ');
    s.enemy1_htype = 200;
    text(' ');
    s.enemy1_wpskill = 120;
    text(' ');
    s.enemy1_dex = 110;
    text(' ');
    s.enemy1_armor = 'combat';
    text(' ');
    s.enemy1_soak = 25;
    text(' ');
    s.enemy1_sex = 'him';
    text(' ');
    s.enemy1_strength = 100;
    text(' ');
    s.enemy1_level = 13;
    text(' ');
    s.enemy1_id = 13;
    text(' ');
    s.enemy2_type = 26;
    text(' ');
    s.enemy2_pos = 3;
    text(' ');
    s.enemy2_state = 2;
    text(' ');
    s.enemy2_poswant = 3;
    text(' ');
    s.enemy2 = 'IVARDIN PIRATE';
    text(' ');
    s.enemy2_weapon = 'fists';
    text(' ');
    s.enemy2_health = 200;
    text(' ');
    s.enemy2_htype = 200;
    text(' ');
    s.enemy2_wpskill = 180;
    text(' ');
    s.enemy2_dex = 160;
    text(' ');
    s.enemy2_armor = 'hleather';
    text(' ');
    s.enemy2_soak = 14;
    text(' ');
    s.enemy2_sex = 'him';
    text(' ');
    s.enemy2_strength = 200;
    text(' ');
    s.enemy2_level = 13;
    text(' ');
    s.enemy2_id = 14;
    text(' ');
    s.enemy3_type = 15;
    text(' ');
    s.enemy3_pos = 1;
    text(' ');
    s.enemy3_state = 2;
    text(' ');
    s.enemy3_poswant = 2;
    text(' ');
    s.enemy3 = 'IVARDIN PIRATE';
    text(' ');
    s.enemy3_weapon = 'automaticrifle';
    text(' ');
    s.enemy3_health = 150;
    text(' ');
    s.enemy3_htype = 150;
    text(' ');
    s.enemy3_wpskill = 115;
    text(' ');
    s.enemy3_dex = 60;
    text(' ');
    s.enemy3_armor = 'combat';
    text(' ');
    s.enemy3_soak = 26;
    text(' ');
    s.enemy3_sex = 'him';
    text(' ');
    s.enemy3_strength = 100;
    text(' ');
    s.enemy3_level = 11;
    text(' ');
    s.enemy3_id = 12;
    text(' ');
    s.enemy4_type = 24;
    text(' ');
    s.enemy4_pos = 1;
    text(' ');
    s.enemy4_state = 2;
    text(' ');
    s.enemy4_poswant = 2;
    text(' ');
    s.enemy4 = 'PIRATE';
    text(' ');
    s.enemy4_weapon = 'rifle50';
    text(' ');
    s.enemy4_health = 200;
    text(' ');
    s.enemy4_htype = 200;
    text(' ');
    s.enemy4_wpskill = 95;
    text(' ');
    s.enemy4_dex = 70;
    text(' ');
    s.enemy4_armor = 'combat';
    text(' ');
    s.enemy4_soak = 25;
    text(' ');
    s.enemy4_sex = 'him';
    text(' ');
    s.enemy4_level = 11;
    text(' ');
    s.enemy4_id = 11;
    text(' ');
    s.enemy5_type = 34;
    text(' ');
    s.enemy5_pos = 2;
    text(' ');
    s.enemy5_state = 2;
    text(' ');
    s.enemy5_poswant = 2;
    text(' ');
    s.enemy5 = 'PIRATE';
    text(' ');
    s.enemy5_weapon = 'automaticrifle';
    text(' ');
    s.enemy5_health = 175;
    text(' ');
    s.enemy5_htype = 175;
    text(' ');
    s.enemy5_wpskill = 95;
    text(' ');
    s.enemy5_dex = 110;
    text(' ');
    s.enemy5_armor = 'combat';
    text(' ');
    s.enemy5_soak = 25;
    text(' ');
    s.enemy5_sex = 'him';
    text(' ');
    s.enemy5_level = 11;
    text(' ');
    s.enemy5_id = 11;
    text(' ');
  }
  if (s.piratego === 2) {
    text(' ');
    s.enemy1_type = 15;
    text(' ');
    s.enemy1_pos = 1;
    text(' ');
    s.enemy1_state = 2;
    text(' ');
    s.enemy1_poswant = 2;
    text(' ');
    s.enemy1 = 'IVARDIN CHIEF';
    text(' ');
    s.enemy1_weapon = 'coil';
    text(' ');
    s.enemy1_health = 200;
    text(' ');
    s.enemy1_htype = 200;
    text(' ');
    s.enemy1_wpskill = 100;
    text(' ');
    s.enemy1_dex = 110;
    text(' ');
    s.enemy1_armor = 'combat';
    text(' ');
    s.enemy1_soak = 25;
    text(' ');
    s.enemy1_sex = 'him';
    text(' ');
    s.enemy1_strength = 100;
    text(' ');
    s.enemy1_level = 13;
    text(' ');
    s.enemy1_id = 13;
    text(' ');
    s.enemy2_type = 34;
    text(' ');
    s.enemy2_pos = 2;
    text(' ');
    s.enemy2_state = 2;
    text(' ');
    s.enemy2_poswant = 2;
    text(' ');
    s.enemy2 = 'BUSHWACKER';
    text(' ');
    s.enemy2_weapon = 'rifle50';
    text(' ');
    s.enemy2_health = 220;
    text(' ');
    s.enemy2_htype = 220;
    text(' ');
    s.enemy2_wpskill = 180;
    text(' ');
    s.enemy2_dex = 160;
    text(' ');
    s.enemy2_armor = 'hleather';
    text(' ');
    s.enemy2_soak = 14;
    text(' ');
    s.enemy2_sex = 'him';
    text(' ');
    s.enemy2_strength = 200;
    text(' ');
    s.enemy2_level = 13;
    text(' ');
    s.enemy2_id = 15;
    text(' ');
    s.enemy3_type = 33;
    text(' ');
    s.enemy3_pos = 3;
    text(' ');
    s.enemy3_state = 2;
    text(' ');
    s.enemy3_poswant = 3;
    text(' ');
    s.enemy3 = 'KAIZOKU';
    text(' ');
    s.enemy3_weapon = 'powerkatana';
    text(' ');
    s.enemy3_health = 150;
    text(' ');
    s.enemy3_htype = 150;
    text(' ');
    s.enemy3_wpskill = 135;
    text(' ');
    s.enemy3_dex = 110;
    text(' ');
    s.enemy3_armor = 'combat';
    text(' ');
    s.enemy3_soak = 26;
    text(' ');
    s.enemy3_sex = 'him';
    text(' ');
    s.enemy3_strength = 120;
    text(' ');
    s.enemy3_level = 14;
    text(' ');
    s.enemy3_id = 14;
    text(' ');
    s.enemy4_type = 24;
    text(' ');
    s.enemy4_pos = 1;
    text(' ');
    s.enemy4_state = 2;
    text(' ');
    s.enemy4_poswant = 2;
    text(' ');
    s.enemy4 = 'IVARDIN THUG';
    text(' ');
    s.enemy4_weapon = 'rifle50';
    text(' ');
    s.enemy4_health = 200;
    text(' ');
    s.enemy4_htype = 200;
    text(' ');
    s.enemy4_wpskill = 95;
    text(' ');
    s.enemy4_dex = 70;
    text(' ');
    s.enemy4_armor = 'combat';
    text(' ');
    s.enemy4_soak = 25;
    text(' ');
    s.enemy4_sex = 'him';
    text(' ');
    s.enemy4_level = 11;
    text(' ');
    s.enemy4_id = 11;
    text(' ');
    s.enemy5_type = 34;
    text(' ');
    s.enemy5_pos = 2;
    text(' ');
    s.enemy5_state = 2;
    text(' ');
    s.enemy5_poswant = 2;
    text(' ');
    s.enemy5 = 'IVARDIN PIRATE';
    text(' ');
    s.enemy5_weapon = 'automaticrifle';
    text(' ');
    s.enemy5_health = 175;
    text(' ');
    s.enemy5_htype = 175;
    text(' ');
    s.enemy5_wpskill = 95;
    text(' ');
    s.enemy5_dex = 110;
    text(' ');
    s.enemy5_armor = 'combat';
    text(' ');
    s.enemy5_soak = 25;
    text(' ');
    s.enemy5_sex = 'him';
    text(' ');
    s.enemy5_level = 11;
    text(' ');
    s.enemy5_id = 11;
    text(' ');
  }
  if (s.piratego === 3) {
    text(' ');
    s.enemy1_type = 12;
    text(' ');
    s.enemy1_pos = 1;
    text(' ');
    s.enemy1_state = 2;
    text(' ');
    s.enemy1_poswant = 2;
    text(' ');
    s.enemy1 = 'SEA GUARD';
    text(' ');
    s.enemy1_weapon = 'rifle';
    text(' ');
    s.enemy1_health = 150;
    text(' ');
    s.enemy1_htype = 150;
    text(' ');
    s.enemy1_wpskill = 100;
    text(' ');
    s.enemy1_dex = 110;
    text(' ');
    s.enemy1_armor = 'combat';
    text(' ');
    s.enemy1_soak = 25;
    text(' ');
    s.enemy1_sex = 'him';
    text(' ');
    s.enemy1_strength = 100;
    text(' ');
    s.enemy1_level = 13;
    text(' ');
    s.enemy1_id = 11;
    text(' ');
    s.enemy2_type = 12;
    text(' ');
    s.enemy2_pos = 2;
    text(' ');
    s.enemy2_state = 2;
    text(' ');
    s.enemy2_poswant = 2;
    text(' ');
    s.enemy2 = 'SEA GUARD';
    text(' ');
    s.enemy2_weapon = 'automaticrifle';
    text(' ');
    s.enemy2_health = 150;
    text(' ');
    s.enemy2_htype = 150;
    text(' ');
    s.enemy2_wpskill = 85;
    text(' ');
    s.enemy2_dex = 160;
    text(' ');
    s.enemy2_armor = 'hleather';
    text(' ');
    s.enemy2_soak = 14;
    text(' ');
    s.enemy2_sex = 'him';
    text(' ');
    s.enemy2_strength = 200;
    text(' ');
    s.enemy2_level = 13;
    text(' ');
    s.enemy2_id = 9;
    text(' ');
    s.enemy3_type = 15;
    text(' ');
    s.enemy3_pos = 1;
    text(' ');
    s.enemy3_state = 2;
    text(' ');
    s.enemy3_poswant = 2;
    text(' ');
    s.enemy3 = 'SEA WACKER';
    text(' ');
    s.enemy3_weapon = 'automaticrifle';
    text(' ');
    s.enemy3_health = 150;
    text(' ');
    s.enemy3_htype = 150;
    text(' ');
    s.enemy3_wpskill = 95;
    text(' ');
    s.enemy3_dex = 60;
    text(' ');
    s.enemy3_armor = 'combat';
    text(' ');
    s.enemy3_soak = 26;
    text(' ');
    s.enemy3_sex = 'him';
    text(' ');
    s.enemy3_strength = 100;
    text(' ');
    s.enemy3_level = 11;
    text(' ');
    s.enemy3_id = 11;
    text(' ');
    s.enemy4_type = 7;
    text(' ');
    s.enemy4_pos = 3;
    text(' ');
    s.enemy4_state = 2;
    text(' ');
    s.enemy4_poswant = 3;
    text(' ');
    s.enemy4 = 'IVARDIN THUG';
    text(' ');
    s.enemy4_weapon = 'sledge';
    text(' ');
    s.enemy4_health = 250;
    text(' ');
    s.enemy4_htype = 250;
    text(' ');
    s.enemy4_wpskill = 115;
    text(' ');
    s.enemy4_dex = 70;
    text(' ');
    s.enemy4_armor = 'combat';
    text(' ');
    s.enemy4_soak = 25;
    text(' ');
    s.enemy4_strength = 170;
    text(' ');
    s.enemy4_sex = 'him';
    text(' ');
    s.enemy4_level = 14;
    text(' ');
    s.enemy4_id = 12;
    text(' ');
    s.enemy5_type = 34;
    text(' ');
    s.enemy5_pos = 2;
    text(' ');
    s.enemy5_state = 2;
    text(' ');
    s.enemy5_poswant = 2;
    text(' ');
    s.enemy5 = 'PIRATE';
    text(' ');
    s.enemy5_weapon = 'automaticrifle';
    text(' ');
    s.enemy5_health = 125;
    text(' ');
    s.enemy5_htype = 125;
    text(' ');
    s.enemy5_wpskill = 85;
    text(' ');
    s.enemy5_dex = 90;
    text(' ');
    s.enemy5_armor = 'combat';
    text(' ');
    s.enemy5_soak = 25;
    text(' ');
    s.enemy5_sex = 'him';
    text(' ');
    s.enemy5_level = 11;
    text(' ');
    s.enemy5_id = 9;
    text(' ');
  }
  if (s.piratego === 4) {
    text(' ');
    s.enemy1_type = 24;
    text(' ');
    s.enemy1_pos = 1;
    text(' ');
    s.enemy1_state = 2;
    text(' ');
    s.enemy1_poswant = 2;
    text(' ');
    s.enemy1 = 'IVARDIN CAPT.';
    text(' ');
    s.enemy1_weapon = 'rifle50';
    text(' ');
    s.enemy1_health = 250;
    text(' ');
    s.enemy1_htype = 250;
    text(' ');
    s.enemy1_wpskill = 120;
    text(' ');
    s.enemy1_dex = 110;
    text(' ');
    s.enemy1_armor = 'duraplate';
    text(' ');
    s.enemy1_soak = 38;
    text(' ');
    s.enemy1_sex = 'him';
    text(' ');
    s.enemy1_strength = 100;
    text(' ');
    s.enemy1_level = 13;
    text(' ');
    s.enemy1_id = 13;
    text(' ');
    s.enemy2_type = 14;
    text(' ');
    s.enemy2_pos = 1;
    text(' ');
    s.enemy2_state = 2;
    text(' ');
    s.enemy2_poswant = 2;
    text(' ');
    s.enemy2 = 'MAST GUNNER';
    text(' ');
    s.enemy2_weapon = 'rifle50';
    text(' ');
    s.enemy2_health = 200;
    text(' ');
    s.enemy2_htype = 200;
    text(' ');
    s.enemy2_wpskill = 180;
    text(' ');
    s.enemy2_dex = 160;
    text(' ');
    s.enemy2_armor = 'hleather';
    text(' ');
    s.enemy2_soak = 14;
    text(' ');
    s.enemy2_sex = 'him';
    text(' ');
    s.enemy2_strength = 200;
    text(' ');
    s.enemy2_level = 13;
    text(' ');
    s.enemy2_id = 15;
    text(' ');
    s.enemy3_type = 44;
    text(' ');
    s.enemy3_pos = 3;
    text(' ');
    s.enemy3_state = 2;
    text(' ');
    s.enemy3_poswant = 3;
    text(' ');
    s.enemy3 = 'KAIZOKU';
    text(' ');
    s.enemy3_weapon = 'powerkatana';
    text(' ');
    s.enemy3_health = 150;
    text(' ');
    s.enemy3_htype = 150;
    text(' ');
    s.enemy3_wpskill = 135;
    text(' ');
    s.enemy3_dex = 110;
    text(' ');
    s.enemy3_armor = 'combat';
    text(' ');
    s.enemy3_soak = 26;
    text(' ');
    s.enemy3_sex = 'him';
    text(' ');
    s.enemy3_strength = 120;
    text(' ');
    s.enemy3_level = 11;
    text(' ');
    s.enemy3_id = 14;
    text(' ');
    s.enemy4_type = 24;
    text(' ');
    s.enemy4_pos = 1;
    text(' ');
    s.enemy4_state = 2;
    text(' ');
    s.enemy4_poswant = 2;
    text(' ');
    s.enemy4 = 'PIRATE ELITE';
    text(' ');
    s.enemy4_weapon = 'rifle50';
    text(' ');
    s.enemy4_health = 250;
    text(' ');
    s.enemy4_htype = 250;
    text(' ');
    s.enemy4_wpskill = 95;
    text(' ');
    s.enemy4_dex = 70;
    text(' ');
    s.enemy4_armor = 'combat';
    text(' ');
    s.enemy4_soak = 25;
    text(' ');
    s.enemy4_sex = 'him';
    text(' ');
    s.enemy4_level = 11;
    text(' ');
    s.enemy4_id = 11;
    text(' ');
    if (s.days >= 1000 && s.armorwear === 'hulc') {
      text(' ');
      s.enemy5_type = 55;
      text(' ');
      s.enemy5_pos = 2;
      text(' ');
      s.enemy5_state = 2;
      text(' ');
      s.enemy5_poswant = 2;
      text(' ');
      s.enemy5 = 'PIRATE GUN';
      text(' ');
      s.enemy5_weapon = 'machine40';
      text(' ');
      s.enemy5_health = 575;
      text(' ');
      s.enemy5_htype = 575;
      text(' ');
      s.enemy5_wpskill = 115;
      text(' ');
      s.enemy5_dex = 10;
      text(' ');
      s.enemy5_armor = 'duraplate';
      text(' ');
      s.enemy5_soak = 35;
      text(' ');
      s.enemy5_sex = 'him';
      text(' ');
      s.enemy5_level = 15;
      text(' ');
      s.enemy5_id = 13;
      text(' ');
    } else {
      text(' ');
      s.enemy5_type = 24;
      text(' ');
      s.enemy5_pos = 2;
      text(' ');
      s.enemy5_state = 2;
      text(' ');
      s.enemy5_poswant = 2;
      text(' ');
      s.enemy5 = 'IVARDIN ELITE';
      text(' ');
      s.enemy5_weapon = 'rifle50';
      text(' ');
      s.enemy5_health = 275;
      text(' ');
      s.enemy5_htype = 275;
      text(' ');
      s.enemy5_wpskill = 95;
      text(' ');
      s.enemy5_dex = 110;
      text(' ');
      s.enemy5_armor = 'duraplate';
      text(' ');
      s.enemy5_soak = 35;
      text(' ');
      s.enemy5_sex = 'him';
      text(' ');
      s.enemy5_level = 11;
      text(' ');
      s.enemy5_id = 11;
      text(' ');
    }
    text(' ');
  }
  if (s.piratego === 5) {
    text(' ');
    s.enemy1_type = 38;
    text(' ');
    s.enemy1_pos = 1;
    text(' ');
    s.enemy1_state = 2;
    text(' ');
    s.enemy1_poswant = 2;
    text(' ');
    s.enemy1 = 'SHIP LASSIE';
    text(' ');
    s.enemy1_weapon = 'rifle50';
    text(' ');
    s.enemy1_health = 120;
    text(' ');
    s.enemy1_htype = 120;
    text(' ');
    s.enemy1_wpskill = 100;
    text(' ');
    s.enemy1_dex = 110;
    text(' ');
    s.enemy1_armor = 'duraplate';
    text(' ');
    s.enemy1_soak = 35;
    text(' ');
    s.enemy1_sex = 'her';
    text(' ');
    s.enemy1_strength = 70;
    text(' ');
    s.enemy1_level = 13;
    text(' ');
    s.enemy1_id = 13;
    text(' ');
    s.enemy2_type = 31;
    text(' ');
    s.enemy2_pos = 1;
    text(' ');
    s.enemy2_state = 2;
    text(' ');
    s.enemy2_poswant = 2;
    text(' ');
    s.enemy2 = 'IVARDIN CAPT.';
    text(' ');
    s.enemy2_weapon = 'plasma';
    text(' ');
    s.enemy2_health = 300;
    text(' ');
    s.enemy2_htype = 300;
    text(' ');
    s.enemy2_wpskill = 180;
    text(' ');
    s.enemy2_dex = 100;
    text(' ');
    s.enemy2_armor = 'duraplate';
    text(' ');
    s.enemy2_soak = 36;
    text(' ');
    s.enemy2_sex = 'him';
    text(' ');
    s.enemy2_strength = 200;
    text(' ');
    s.enemy2_level = 13;
    text(' ');
    s.enemy2_id = 15;
    text(' ');
    s.enemy3_type = 24;
    text(' ');
    s.enemy3_pos = 1;
    text(' ');
    s.enemy3_state = 2;
    text(' ');
    s.enemy3_poswant = 2;
    text(' ');
    s.enemy3 = 'IVARDIN PIRATE';
    text(' ');
    s.enemy3_weapon = 'rifle50';
    text(' ');
    s.enemy3_health = 170;
    text(' ');
    s.enemy3_htype = 170;
    text(' ');
    s.enemy3_wpskill = 95;
    text(' ');
    s.enemy3_dex = 60;
    text(' ');
    s.enemy3_armor = 'combat';
    text(' ');
    s.enemy3_soak = 26;
    text(' ');
    s.enemy3_sex = 'him';
    text(' ');
    s.enemy3_strength = 100;
    text(' ');
    s.enemy3_level = 11;
    text(' ');
    s.enemy3_id = 11;
    text(' ');
    s.enemy4_type = 39;
    text(' ');
    s.enemy4_pos = 1;
    text(' ');
    s.enemy4_state = 2;
    text(' ');
    s.enemy4_poswant = 2;
    text(' ');
    s.enemy4 = 'SEA REAVER';
    text(' ');
    s.enemy4_weapon = 'coil';
    text(' ');
    s.enemy4_health = 200;
    text(' ');
    s.enemy4_htype = 200;
    text(' ');
    s.enemy4_wpskill = 95;
    text(' ');
    s.enemy4_dex = 70;
    text(' ');
    s.enemy4_armor = 'duraplate';
    text(' ');
    s.enemy4_soak = 36;
    text(' ');
    s.enemy4_sex = 'him';
    text(' ');
    s.enemy4_level = 15;
    text(' ');
    s.enemy4_id = 11;
    text(' ');
    s.enemy5_type = 45;
    text(' ');
    s.enemy5_pos = 3;
    text(' ');
    s.enemy5_state = 2;
    text(' ');
    s.enemy5_poswant = 3;
    text(' ');
    s.enemy5 = 'SEA RAIDER';
    text(' ');
    s.enemy5_weapon = 'gsword';
    text(' ');
    s.enemy5_health = 275;
    text(' ');
    s.enemy5_htype = 275;
    text(' ');
    s.enemy5_wpskill = 125;
    text(' ');
    s.enemy5_dex = 90;
    text(' ');
    s.enemy5_armor = 'duraplate';
    text(' ');
    s.enemy5_soak = 35;
    text(' ');
    s.enemy5_sex = 'him';
    text(' ');
    s.enemy5_level = 14;
    text(' ');
    s.enemy5_strength = 135;
    text(' ');
    s.enemy5_id = 14;
    text(' ');
  }
  if (t.easy !== true && s.faction.bandit.power >= 3000) {
    text(' ');
    s.enemy1_health += 50;
    text(' ');
    s.enemy2_health += 50;
    text(' ');
    s.enemy3_health += 50;
    text(' ');
    s.enemy4_health += 50;
    text(' ');
    s.enemy5_health += 50;
    text(' ');
    s.enemy1_htype += 50;
    text(' ');
    s.enemy2_htype += 50;
    text(' ');
    s.enemy3_htype += 50;
    text(' ');
    s.enemy4_htype += 50;
    text(' ');
    s.enemy5_htype += 50;
    text(' ');
  }
}
