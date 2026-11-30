// Migrated from Twine passage "NewTrainTexts" (tags: nobr).
import { el, html, include, random, s, setup, show, t, text, values } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'NewTrainTexts', tags: ['nobr'] };

export default function p_NewTrainTexts() {
  t.training = true;
  t.genchance = 40;
  include('HealthCalc');
  text(' ');
  t.randy = random(1, 90);
  text(' ');
  t.randy2 = random(1, 90);
  text(' ');
  t.randy3 = random(1, 90);
  text(' ');
  t.randy4 = random(1, 90);
  text(' ');
  if (s.cs1_health <= 4 || s.cs1_tempstamina <= 0) {
    t.randy = 9999;
  }
  text(' ');
  if (s.cs2_health <= 4 || s.cs2_tempstamina <= 0) {
    t.randy2 = 9999;
  }
  text(' ');
  if (s.cs3_health <= 4 || s.cs3_tempstamina <= 0) {
    t.randy3 = 9999;
  }
  text(' ');
  if (s.cs4_health <= 4 || s.cs4_tempstamina <= 0) {
    t.randy4 = 9999;
  }
  text('  ');
  if (s.cs1_wear === 'riding') {
    t.randy -= 2;
  }
  text(' ');
  if (s.cs2_wear === 'riding') {
    t.randy2 -= 2;
  }
  text(' ');
  if (s.cs3_wear === 'riding') {
    t.randy3 -= 2;
  }
  text(' ');
  if (s.cs4_wear === 'riding') {
    t.randy4 -= 2;
  }
  text('  ');
  if (s.artcombat >= 1) {
    text(' ');
    t.artcombat = s.artcombat;
    text(' ');
    if (t.artcombat >= 15) {
      t.artcombat = 15;
    }
    text(' ');
    t.randy -= t.artcombat;
    text(' ');
    t.randy2 -= t.artcombat;
    text(' ');
    t.randy3 -= t.artcombat;
    text(' ');
    t.randy4 -= t.artcombat;
    text(' ');
  }
  text(' ');
  if (s.adpos2 !== 5) {
    text(' ');
    if (s.cs1_age >= 50) {
      t.randy += 10;
    }
    text(' ');
    if (s.cs2_age >= 50) {
      t.randy2 += 10;
    }
    text(' ');
    if (s.cs3_age >= 50) {
      t.randy3 += 10;
    }
    text(' ');
    if (s.cs4_age >= 50) {
      t.randy4 += 10;
    }
    text(' ');
    if (s.cs1_age >= 60) {
      t.randy += 10;
    }
    text(' ');
    if (s.cs2_age >= 60) {
      t.randy2 += 10;
    }
    text(' ');
    if (s.cs3_age >= 60) {
      t.randy3 += 10;
    }
    text(' ');
    if (s.cs4_age >= 60) {
      t.randy4 += 10;
    }
    text(' ');
    if (s.cs1_age >= 90) {
      t.randy += 30;
    }
    text(' ');
    if (s.cs2_age >= 90) {
      t.randy2 += 30;
    }
    text(' ');
    if (s.cs3_age >= 90) {
      t.randy3 += 30;
    }
    text(' ');
    if (s.cs4_age >= 90) {
      t.randy4 += 30;
    }
    text(' ');
  }
  text(' ');
  if (s.trainboost >= 1) {
    text(' ');
    t.trainbo = s.trainboost;
    text(' ');
    t.randy -= s.trainboost;
    text(' ');
    t.randy2 -= s.trainboost;
    text(' ');
    t.randy3 -= s.trainboost;
    text(' ');
    t.randy4 -= s.trainboost;
    text(' ');
  } else {
    text(' ');
    t.randy += 10;
    text(' ');
    t.randy2 += 10;
    text(' ');
    t.randy3 += 10;
    text(' ');
    t.randy4 += 10;
    text(' ');
  }
  text(' ');
  if (s.adpos2 === 4) {
    text(' ');
    if (s.melboost >= 1) {
      text(' ');
      t.melbo = s.melboost;
      text(' ');
      t.randy -= s.melboost;
      text(' ');
      t.randy2 -= s.melboost;
      text(' ');
      t.randy3 -= s.melboost;
      text(' ');
      t.randy4 -= s.melboost;
      text(' ');
    } else {
      text(' ');
      t.randy += 10;
      text(' ');
      t.randy2 += 10;
      text(' ');
      t.randy3 += 10;
      text(' ');
      t.randy4 += 10;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  include('DiceRolls');
  text(' ');
  s.chance = s.skillroll;
  text(' ');
  if (t.trainbo >= -10) {
    s.chance += t.trainbo;
  }
  text(' ');
  if (s.mctraitwolf >= 75 && s.followers <= 0) {
    s.chance += 20;
  }
  text(' ');
  if (s.mctraitwolf >= 75 && s.followers >= 1) {
    s.chance -= 20;
  }
  text(' ');
  if (s.mctraitdis >= 75) {
    s.chance += 30;
  }
  text(' ');
  if (s.mctraitsex >= 100 && s.mctraitsexp >= 1) {
    s.chance -= s.mctraitsexp;
  }
  text(' ');
  if (s.adpos2 >= 1) {
    text(' ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
    if (s.stampoints >= 8) {
      s.stampoints -= 7;
    }
    text(' ');
    if (s.stampoints >= 3 && s.stampoints <= 7) {
      s.stampoints -= 2;
    }
    text(' ');
    t.ranh = random(1, 2);
    text(' ');
    s.noshow = true;
    text(' ');
    include('WeatherTimeEffect');
    text(' ');
  }
  text('  ');
  if (s.adpos2 === 1) {
    text(' ');
    s.chance -= s.masterstrength;
    text(' ');
    t.desc = random(1, 3);
    text(' ');
    if (s.masterstrength <= 49) {
      s.chance += 15;
    }
    text(' ');
    if (s.masterstrength >= 80) {
      s.chance -= 8;
    }
    text(' ');
    if (s.masterstrength >= 90) {
      s.chance -= 8;
    }
    text(' ');
    if (s.masterstrength >= 100) {
      s.chance -= 12;
    }
    text(' ');
    if (s.masterstrength >= 110) {
      s.chance -= 20;
    }
    text(' ');
    if (s.masterstrength >= 130 && s.mctraitmountain <= 50) {
      s.chance -= 120;
    }
    text(' ');
    if (s.masterstrength >= 200 && s.mctraitmountain >= 51) {
      s.chance -= 120;
    }
    text(' ');
    if (s.masterstrength <= 199 && s.mctraitmountain >= 51) {
      s.chance += 70;
    }
    text(' ');
    if (s.cumbuild >= 16) {
      s.chance -= 6;
    }
    text(' ');
    if (s.cumbuild >= 26) {
      s.chance -= 6;
    }
    text(' ');
    if (s.masterhealth <= 40) {
      s.chance -= 5;
    }
    text(' ');
    if (s.goodstart === true) {
      s.chance += 2;
    }
    text(' ');
    if (s.masterwill >= 60) {
      s.chance += 5;
    }
    text(' ');
    if (s.masterwill >= 80) {
      s.chance += 5;
    }
    text(' ');
    if (s.adpos3 >= 1) {
      s.chance += 65;
    }
    text(' ');
    if (s.adpos4 >= 1) {
      s.chance += 15;
      if (s.masterhealth >= 7 && t.ranh === 1) {
        t.mchealthdown = true;
        s.masterhealth -= 5;
      }
    }
    text(' ');
    if (s.masterage >= 45) {
      s.chance -= 5;
    }
    text(' ');
    if (s.masterage >= 50) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 60) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 80) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 90) {
      s.chance -= 30;
    }
    text(' ');
    if (s.adpos3 >= 1) {
      html(
        ' You initiate a heavy workout session with the help of a local instructor. <br><br><strong>' +
          'Trainer:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.desc === 1) {
          text('ALRIGHT! I want 50 pushups. And I want it three times. ');
          if (s.followers >= 1) {
            text('Come on, pussies!');
          } else {
            text('Come on, pussy!');
          }
        }
        text(' ');
        if (t.desc === 2) {
          text("You think you're a beef? Ha. Think again. We got some work to do.");
        }
        text(' ');
        if (t.desc === 3) {
          text('Come on! Lift those stones! Higher. Above your head');
          if (s.followers >= 1) {
            text('s');
          }
          text('!');
        }
        text(' ');
      });
      text(' ');
    } else {
      text(' ');
      if (s.followers >= 1) {
        text(' ');
        if (t.desc === 1) {
          text('You decide to execute a heavy workout session, with you as instructor.');
        }
        text(' ');
        if (t.desc === 2) {
          text('You decide to initiate a training session with a focus on muscle building.');
        }
        text(' ');
        if (t.desc === 3) {
          text('You decide to perform a heavy training session together with your followers.');
        }
        text(' ');
      } else {
        text(' ');
        if (t.desc === 1) {
          text(
            'You decide to perform a heavy workout session - focusing on building muscles and strengthening your core.',
          );
        }
        text(' ');
        if (t.desc === 2) {
          text('You perform a tough workout session with a focus on building muscles and strengthening your abdomen. ');
        }
        text(' ');
        if (t.desc === 3) {
          text('You execute a strenious workout session - focused on lifting weights and doing pushups. ');
        }
        text(' ');
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br> And it pays off! Your <strong>STRENGTH (+1)</strong> has increased! ');
      s.masterstrength += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html("<br><br> Unfortunately, it's not enough to raise your STRENGTH this time. ");
    }
    html('<br><br>');
    if (s.cslot1 >= 1 && s.cs1_girlid >= 0) {
      text(' ');
      s.chance = 40;
      text(' ');
      s.chance -= t.randy;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs1_health >= 20) {
          s.cs1_health -= 5;
        }
        text(' ');
        if (s.cs1_tempstamina >= 10) {
          s.cs1_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs1_str <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs1_str >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_str >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_str >= 90 && s.cs1_body <= 3) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs1_str >= 90 && s.cs1_body <= 2) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs1_str >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs1_str >= 120) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs1_str >= 130 && s.cs1_body <= 8) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs1_str >= 200 && s.cs1_body === 9) {
        s.chance -= 150;
      }
      text(' ');
      if (s.cs1_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_brawler >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_body <= 2) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs1_body <= 4) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_body >= 7) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_body >= 8) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs1_body >= 9 && s.cs1_str <= 199) {
        s.chance += 70;
      }
      text(' ');
      if (s.cs1_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs1_name, '$cs1_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs1_str += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs1_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' STRENGTH! ');
      if (t.hup1 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text(' ');
    if (s.cslot2 >= 1 && s.cs2_girlid >= 0) {
      text(' ');
      s.chance = 40;
      text(' ');
      s.chance -= t.randy2;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs2_health >= 20) {
          s.cs2_health -= 5;
        }
        text(' ');
        if (s.cs2_tempstamina >= 10) {
          s.cs2_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs2_str <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs2_str >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_str >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_str >= 90 && s.cs2_body <= 3) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs2_str >= 90 && s.cs2_body <= 2) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs2_str >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs2_str >= 120) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs2_str >= 130 && s.cs2_body <= 8) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs2_str >= 200 && s.cs2_body === 9) {
        s.chance -= 150;
      }
      text(' ');
      if (s.cs2_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_brawler >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_body <= 2) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs2_body <= 4) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_body >= 7) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_body >= 8) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs2_body >= 9 && s.cs2_str <= 199) {
        s.chance += 70;
      }
      text(' ');
      if (s.cs2_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs2_name, '$cs2_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs2_str += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs2_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' STRENGTH! ');
      if (t.hup2 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text(' ');
    if (s.cslot3 >= 1 && s.cs3_girlid >= 0) {
      text(' ');
      s.chance = 40;
      text(' ');
      s.chance -= t.randy3;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs3_health >= 20) {
          s.cs3_health -= 5;
        }
        text(' ');
        if (s.cs3_tempstamina >= 10) {
          s.cs3_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs3_str <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs3_str >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_str >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_str >= 90 && s.cs3_body <= 3) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs3_str >= 90 && s.cs3_body <= 2) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs3_str >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs3_str >= 120) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs3_str >= 130 && s.cs3_body <= 8) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs3_str >= 200 && s.cs3_body === 9) {
        s.chance -= 150;
      }
      text(' ');
      if (s.cs3_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_brawler >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_body <= 2) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs3_body <= 4) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_body >= 7) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_body >= 8) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs3_body >= 9 && s.cs3_str <= 199) {
        s.chance += 70;
      }
      text(' ');
      if (s.cs3_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs3_name, '$cs3_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs3_str += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs3_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' STRENGTH! ');
      if (t.hup3 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text(' ');
    if (s.cslot4 >= 1 && s.cs4_girlid >= 0) {
      text(' ');
      s.chance = 40;
      text(' ');
      s.chance -= t.randy4;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs4_health >= 20) {
          s.cs4_health -= 5;
        }
        text(' ');
        if (s.cs4_tempstamina >= 10) {
          s.cs4_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs4_str <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs4_str >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_str >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_str >= 90 && s.cs4_body <= 3) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs4_str >= 90 && s.cs4_body <= 2) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs4_str >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs4_str >= 120) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs4_str >= 130) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs4_str >= 130 && s.cs4_body <= 8) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs4_str >= 200 && s.cs4_body === 9) {
        s.chance -= 150;
      }
      text(' ');
      if (s.cs4_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_brawler >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_body <= 2) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs4_body <= 4) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_body >= 7) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_body >= 8) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs4_body >= 9 && s.cs4_str <= 199) {
        s.chance += 70;
      }
      text(' ');
      if (s.cs4_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs4_name, '$cs4_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs4_str += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs4_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' STRENGTH! ');
      if (t.hup4 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text('  ');
  }
  text('  ');
  if (s.adpos2 === 2) {
    text(' ');
    s.chance -= s.masterstamina;
    text(' ');
    t.desc = random(1, 3);
    text(' ');
    if (s.masterstamina <= 49) {
      s.chance += 15;
    }
    text(' ');
    if (s.masterstamina >= 80) {
      s.chance -= 8;
    }
    text(' ');
    if (s.masterstamina >= 90) {
      s.chance -= 8;
    }
    text(' ');
    if (s.masterstamina >= 100) {
      s.chance -= 12;
    }
    text(' ');
    if (s.masterstamina >= 110) {
      s.chance -= 20;
    }
    text(' ');
    if (s.masterstamina >= 130 && s.mctraitmountain <= 50) {
      s.chance -= 120;
    }
    text(' ');
    if (s.masterstamina >= 150 && s.mctraitmountain >= 51) {
      s.chance -= 120;
    }
    text(' ');
    if (s.masterstamina <= 149 && s.mctraitmountain >= 51) {
      s.chance += 50;
    }
    text(' ');
    if (s.cumbuild >= 16) {
      s.chance -= 6;
    }
    text(' ');
    if (s.cumbuild >= 26) {
      s.chance -= 6;
    }
    text(' ');
    if (s.masterhealth <= 40) {
      s.chance -= 5;
    }
    text(' ');
    if (s.goodstart === true) {
      s.chance += 2;
    }
    text(' ');
    if (s.masterwill >= 60) {
      s.chance += 5;
    }
    text(' ');
    if (s.masterwill >= 80) {
      s.chance += 5;
    }
    text(' ');
    if (s.adpos3 >= 1) {
      s.chance += 65;
    }
    text(' ');
    if (s.adpos4 >= 1) {
      s.chance += 15;
      if (s.masterhealth >= 7 && t.ranh === 1) {
        t.mchealthdown = true;
        s.masterhealth -= 5;
      }
    }
    text(' ');
    if (s.masterage >= 45) {
      s.chance -= 5;
    }
    text(' ');
    if (s.masterage >= 50) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 60) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 80) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 90) {
      s.chance -= 40;
    }
    text(' ');
    if (s.adpos3 >= 1) {
      html(
        ' You initiate a heavy worksout session with the help of a local trainer, hoping to increase your stamina and fortitude. <br>' +
          '<br><strong>Trainer:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.desc === 1) {
          text('Alright. This is not going to be a fun couple of hours.');
        }
        text(' ');
        if (t.desc === 2) {
          text("Alright! Down on the ground. We'll start with 50 pushups!");
        }
        text(' ');
        if (t.desc === 3) {
          text('Are you ready? I promise you, this will be a religious experience.');
        }
        text(' ');
      });
      text(' ');
    } else {
      text(' ');
      if (s.followers >= 1) {
        text(' ');
        if (t.desc === 1) {
          text('You decide to execute a fortitude-focused workout session together with your followers.');
        }
        text(' ');
        if (t.desc >= 2) {
          text(
            "You decide to initiate a training session with a heavy focus on stamina and bodily fortitude that'll hopfully improve your students' general toughness.",
          );
        }
        text(' ');
      } else {
        text(
          ' You decide to start a tedious workout session that you hope will improve your stamina and bodily fortitude. ',
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br> And it pays off! Your <strong>STAMINA (+1)</strong> has increased! ');
      s.masterstamina += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html("<br><br> Unfortunately, it's not enough to raise your STAMINA this time. ");
    }
    html('<br><br>');
    if (s.cslot1 >= 1 && s.cs1_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs1_health >= 20) {
          s.cs1_health -= 5;
        }
        text(' ');
        if (s.cs1_tempstamina >= 12) {
          s.cs1_tempstamina -= 8;
        }
        text(' ');
      }
      text(' ');
      if (s.cs1_stamina <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs1_stamina >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_stamina >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_stamina >= 90) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs1_stamina >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs1_stamina >= 130) {
        s.chance -= 120;
      }
      text('  ');
      if (s.cs1_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_body >= 7) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs1_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs1_name, '$cs1_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs1_stamina += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs1_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' STAMINA! ');
      if (t.hup1 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text(' ');
    if (s.cslot2 >= 1 && s.cs2_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy2;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs2_health >= 20) {
          s.cs2_health -= 5;
        }
        text(' ');
        if (s.cs2_tempstamina >= 12) {
          s.cs2_tempstamina -= 8;
        }
        text(' ');
      }
      text(' ');
      if (s.cs2_stamina <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs2_stamina >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_stamina >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_stamina >= 90) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs2_stamina >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs2_stamina >= 130) {
        s.chance -= 120;
      }
      text(' ');
      if (s.cs2_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_body >= 7) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs2_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs2_name, '$cs2_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs2_stamina += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs2_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' STAMINA! ');
      if (t.hup2 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text(' ');
    if (s.cslot3 >= 1 && s.cs3_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy3;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs3_health >= 20) {
          s.cs3_health -= 5;
        }
        text(' ');
        if (s.cs3_tempstamina >= 12) {
          s.cs3_tempstamina -= 8;
        }
        text(' ');
      }
      text(' ');
      if (s.cs3_stamina <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs3_stamina >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_stamina >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_stamina >= 90) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs3_stamina >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs3_stamina >= 130) {
        s.chance -= 120;
      }
      text(' ');
      if (s.cs3_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_body >= 7) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs3_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs3_name, '$cs3_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs3_stamina += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs3_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' STAMINA! ');
      if (t.hup3 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text(' ');
    if (s.cslot4 >= 1 && s.cs4_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy4;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs4_health >= 20) {
          s.cs4_health -= 5;
        }
        text(' ');
        if (s.cs4_tempstamina >= 12) {
          s.cs4_tempstamina -= 8;
        }
        text(' ');
      }
      text(' ');
      if (s.cs4_stamina <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs4_stamina >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_stamina >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_stamina >= 90) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs4_stamina >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs4_stamina >= 130) {
        s.chance -= 120;
      }
      text(' ');
      if (s.cs4_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_body >= 7) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs4_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs4_name, '$cs4_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs4_stamina += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs4_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' STAMINA! ');
      if (t.hup4 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text('  ');
  }
  text('  ');
  if (s.adpos2 === 3) {
    text(' ');
    s.chance -= s.masterdex;
    text(' ');
    t.desc = random(1, 3);
    text(' ');
    if (s.masterdex <= 49) {
      s.chance += 15;
    }
    text(' ');
    if (s.masterdex >= 80) {
      s.chance -= 8;
    }
    text(' ');
    if (s.masterdex >= 90) {
      s.chance -= 8;
    }
    text(' ');
    if (s.masterdex >= 100) {
      s.chance -= 12;
    }
    text(' ');
    if (s.masterdex >= 110) {
      s.chance -= 20;
    }
    text(' ');
    if (s.masterdex >= 130 && s.plimp[6] !== 1) {
      s.chance -= 120;
    }
    text(' ');
    if (s.masterdex >= 150 && s.plimp[6] === 1) {
      s.chance -= 120;
    }
    text(' ');
    if (s.cumbuild >= 16) {
      s.chance -= 6;
    }
    text(' ');
    if (s.cumbuild >= 26) {
      s.chance -= 6;
    }
    text(' ');
    if (s.masterhealth <= 40) {
      s.chance -= 5;
    }
    text(' ');
    if (s.goodstart === true) {
      s.chance += 2;
    }
    text(' ');
    if (s.masterwill >= 60) {
      s.chance += 5;
    }
    text(' ');
    if (s.masterwill >= 80) {
      s.chance += 5;
    }
    text(' ');
    if (s.mctraitmountain >= 51) {
      s.chance -= 90;
    }
    text(' ');
    if (s.mctraitmountain >= 51 && s.masterdex >= 60) {
      s.chance -= 40;
    }
    text(' ');
    if (s.adpos3 >= 1) {
      s.chance += 65;
    }
    text(' ');
    if (s.adpos4 >= 1) {
      s.chance += 15;
      if (s.masterhealth >= 7 && t.ranh === 1) {
        t.mchealthdown = true;
        s.masterhealth -= 5;
      }
    }
    text(' ');
    if (s.masterage >= 45) {
      s.chance -= 5;
    }
    text(' ');
    if (s.masterage >= 50) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 60) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 80) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 90) {
      s.chance -= 50;
    }
    text(' ');
    if (s.adpos3 >= 1) {
      html(
        ' You initiate a workout session with the help of a local instructor. <br><br><strong>' + 'Trainer:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.desc === 1) {
          text("Okay. We'll start with ten laps around the building. That should warm you up.");
        }
        text(' ');
        if (t.desc === 2) {
          text("You'll be able to jump the walls of The Palace District when I'm done with you.");
        }
        text(' ');
        if (t.desc === 3) {
          text("Okay, Start with a ten minute stretch. You're gonna thank me later.");
        }
        text(' ');
      });
      text(' ');
    } else {
      text(' ');
      if (s.followers >= 1) {
        text(' ');
        if (t.desc === 1) {
          text('You decide to execute a  workout session focused on plasticity and combat dodge techniques.');
        }
        text(' ');
        if (t.desc >= 2) {
          text(
            'You decide to initiate a training session with a heavy focus on stretching, running and climbing walls.',
          );
        }
        text(' ');
      } else {
        text(
          ' After a long warmup, you start a tedious training session focused on improving your own running, dodging and climbing capabilities. ',
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br> And it pays off! Your <strong>DEXTERITY (+1)</strong> has increased! ');
      s.masterdex += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html("<br><br> Unfortunately, it's not enough to raise your DEXTERITY this time. ");
    }
    html('<br><br>');
    if (s.cslot1 >= 1 && s.cs1_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs1_health >= 20) {
          s.cs1_health -= 5;
        }
        text(' ');
        if (s.cs1_tempstamina >= 10) {
          s.cs1_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs1_dex <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs1_dex >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_dex >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_dex >= 90 && s.cs1_body >= 4) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs1_dex >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs1_legimp !== 1) {
        text(' ');
        if (s.cs1_dex >= 120 && s.cs1_body >= 3 && s.cs1_sex === 0) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs1_dex >= 120 && s.cs1_body >= 7 && s.cs1_sex === 1) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs1_dex >= 130) {
          s.chance -= 130;
        }
        text(' ');
      } else {
        text(' ');
        if (s.cs1_dex >= 150 && s.cs1_body <= 7) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs1_dex >= 130 && s.cs1_body >= 8) {
          s.chance -= 130;
        }
        text(' ');
      }
      text(' ');
      if (s.cs1_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_body <= 2) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs1_body >= 4) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_body >= 7) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs1_body >= 8) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs1_body >= 9 && s.cs1_dex >= 60) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs1_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs1_name, '$cs1_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs1_dex += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs1_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' DEXTERITY! <br>');
    }
    text(' ');
    if (s.cslot2 >= 1 && s.cs2_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy2;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs2_health >= 20) {
          s.cs2_health -= 5;
        }
        text(' ');
        if (s.cs2_tempstamina >= 10) {
          s.cs2_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs2_dex <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs2_dex >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_dex >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_dex >= 90 && s.cs2_body >= 4) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs2_dex >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs2_legimp !== 1) {
        text(' ');
        if (s.cs2_dex >= 120 && s.cs2_body >= 3 && s.cs2_sex === 0) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs2_dex >= 120 && s.cs2_body >= 7 && s.cs2_sex === 1) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs2_dex >= 130) {
          s.chance -= 130;
        }
        text(' ');
      } else {
        text(' ');
        if (s.cs2_dex >= 150 && s.cs2_body <= 7) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs2_dex >= 130 && s.cs2_body >= 8) {
          s.chance -= 130;
        }
        text(' ');
      }
      text(' ');
      if (s.cs2_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_body <= 2) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs2_body >= 4) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_body >= 7) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs2_body >= 8) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs2_body >= 9 && s.cs2_dex >= 60) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs2_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs2_name, '$cs2_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs2_dex += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs2_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' DEXTERITY! <br>');
    }
    text(' ');
    if (s.cslot3 >= 1 && s.cs3_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy3;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs3_health >= 20) {
          s.cs3_health -= 5;
        }
        text(' ');
        if (s.cs3_tempstamina >= 10) {
          s.cs3_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs3_dex <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs3_dex >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_dex >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_dex >= 90 && s.cs3_body >= 4) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs3_dex >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs3_legimp !== 1) {
        text(' ');
        if (s.cs3_dex >= 120 && s.cs3_body >= 3 && s.cs3_sex === 0) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs3_dex >= 120 && s.cs3_body >= 7 && s.cs3_sex === 1) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs3_dex >= 130) {
          s.chance -= 130;
        }
        text(' ');
      } else {
        text(' ');
        if (s.cs3_dex >= 150 && s.cs3_body <= 7) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs3_dex >= 130 && s.cs3_body >= 8) {
          s.chance -= 130;
        }
        text(' ');
      }
      text(' ');
      if (s.cs3_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_body <= 2) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs3_body >= 4) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_body >= 7) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs3_body >= 8) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs3_body >= 9 && s.cs3_dex >= 60) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs3_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs3_name, '$cs3_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs3_dex += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs3_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' DEXTERITY! <br>');
    }
    text(' ');
    if (s.cslot4 >= 1 && s.cs4_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy4;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs4_health >= 20) {
          s.cs4_health -= 5;
        }
        text(' ');
        if (s.cs4_tempstamina >= 10) {
          s.cs4_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs4_dex <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs4_dex >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_dex >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_dex >= 90 && s.cs4_body >= 4) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs4_dex >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs4_legimp !== 1) {
        text(' ');
        if (s.cs4_dex >= 120 && s.cs4_body >= 3 && s.cs3_sex === 0) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs4_dex >= 120 && s.cs4_body >= 7 && s.cs3_sex === 1) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs4_dex >= 130) {
          s.chance -= 130;
        }
        text(' ');
      } else {
        text(' ');
        if (s.cs4_dex >= 150 && s.cs4_body <= 7) {
          s.chance -= 130;
        }
        text(' ');
        if (s.cs4_dex >= 130 && s.cs4_body >= 8) {
          s.chance -= 130;
        }
        text(' ');
      }
      text(' ');
      if (s.cs4_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_body <= 2) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs4_body >= 4) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_body >= 7) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs4_body >= 8) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs4_body >= 9 && s.cs4_dex >= 60) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs4_afraid >= 6) {
        s.chance += 10;
      }
      text(' ');
      show(s.cs4_name, '$cs4_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs4_dex += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs4_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' DEXTERITY! <br>');
    }
    text('  ');
  }
  text('  ');
  if (s.adpos2 === 4) {
    text('  ');
    for (t.raanaChildTrain of values(s.npc)) {
      text(' ');
      if (
        (t.raanaChildTrain.actnpc === s.cs1_actnpc && s.cslot1 >= 1) ||
        (t.raanaChildTrain.actnpc === s.cs2_actnpc && s.cslot2 >= 1) ||
        (t.raanaChildTrain.actnpc === s.cs3_actnpc && s.cslot3 >= 1) ||
        (t.raanaChildTrain.actnpc === s.cs4_actnpc && s.cslot4 >= 1)
      ) {
        text(' ');
        if (setup.raanaModuleEnabledV16146('child_development')) {
          setup.raanaChildSpecTraining(t.raanaChildTrain, 'melee');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.chance -= s.melee;
    text(' ');
    t.desc = random(1, 3);
    text(' ');
    if (s.melee <= 49) {
      s.chance += 15;
    }
    text(' ');
    if (s.melee >= 80) {
      s.chance -= 8;
    }
    text(' ');
    if (s.melee >= 90) {
      s.chance -= 8;
    }
    text(' ');
    if (s.melee >= 100) {
      s.chance -= 12;
    }
    text(' ');
    if (s.melee >= 110) {
      s.chance -= 20;
    }
    text(' ');
    if (s.melee >= 130) {
      s.chance -= 150;
    }
    text(' ');
    if (s.cumbuild >= 16) {
      s.chance -= 6;
    }
    text(' ');
    if (s.cumbuild >= 26) {
      s.chance -= 6;
    }
    text(' ');
    if (s.masterhealth <= 40) {
      s.chance -= 5;
    }
    text(' ');
    if (s.goodstart === true) {
      s.chance += 2;
    }
    text(' ');
    if (s.masterwill >= 60) {
      s.chance += 5;
    }
    text(' ');
    if (s.masterwill >= 80) {
      s.chance += 5;
    }
    text(' ');
    if (s.adpos3 >= 1) {
      s.chance += 65;
    }
    text(' ');
    if (s.adpos4 >= 1) {
      s.chance += 15;
      if (s.masterhealth >= 7 && t.ranh === 1) {
        t.mchealthdown = true;
        s.masterhealth -= 5;
      }
    }
    text(' ');
    if (s.masterage >= 45) {
      s.chance -= 5;
    }
    text(' ');
    if (s.masterage >= 50) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 60) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 80) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage >= 90) {
      s.chance -= 30;
    }
    text(' ');
    if (s.adpos3 >= 1) {
      html(
        ' You initiate a melee combat session with the help of a local instructor. <br><br><strong>' +
          'Trainer:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.desc === 1) {
          text('You have to become one with your weapon. See it as an extension of your arm.');
        }
        text(' ');
        if (t.desc === 2) {
          text("Alright, let's get this show on the road. Pick your weapons.");
        }
        text(' ');
        if (t.desc === 3) {
          text("The sacred arts of fighting with swords. It's a life-long training session. Alright. Let's go!");
        }
        text(' ');
      });
      text(' ');
    } else {
      text(' ');
      if (s.followers >= 1) {
        text(' ');
        if (t.desc === 1) {
          text('You decide to execute a combat session focused on raw power and dodge techniques.');
        }
        text(' ');
        if (t.desc >= 2) {
          text(
            "You decide to initiate a training session with a heavy focus on swings and thrusts, hoping it'll increase your and your follower's kinetic combat power.",
          );
        }
        text(' ');
      } else {
        text(
          ' After a long warmup, you start a tedious melee session focused on improving your swings, thrusts and dodging techniques. ',
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br> And it pays off! Your <strong>Melee combat skill (+1)</strong> has increased! ');
      s.melee += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html("<br><br> Unfortunately, it's not enough to raise your Melee combat skill this time. ");
    }
    html('<br><br>');
    if (s.cslot1 >= 1 && s.cs1_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs1_health >= 20) {
          s.cs1_health -= 5;
        }
        text(' ');
        if (s.cs1_tempstamina >= 10) {
          s.cs1_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs1_melee <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs1_melee >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_melee >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_melee <= 89 && s.cs1_body >= 7) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_melee >= 110) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs1_melee >= 120) {
        s.chance -= 150;
      }
      text(' ');
      if (s.cs1_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_brawler >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_body >= 7) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs1_body >= 8) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs1_traitaggro <= 24) {
        s.chance -= 20;
      }
      text(' ');
      show(s.cs1_name, '$cs1_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs1_melee += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs1_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' Melee combat skill! ');
      if (t.hup1 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text(' ');
    if (s.cslot2 >= 1 && s.cs2_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy2;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs2_health >= 20) {
          s.cs2_health -= 5;
        }
        text(' ');
        if (s.cs2_tempstamina >= 10) {
          s.cs2_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs2_melee <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs2_melee >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_melee >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_melee <= 89 && s.cs2_body >= 7) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_melee >= 110) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs2_melee >= 120) {
        s.chance -= 150;
      }
      text(' ');
      if (s.cs2_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_brawler >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_body >= 7) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs2_body >= 8) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs2_traitaggro <= 24) {
        s.chance -= 20;
      }
      text(' ');
      show(s.cs2_name, '$cs2_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs2_melee += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs2_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' Melee combat skill! ');
      if (t.hup2 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text(' ');
    if (s.cslot3 >= 1 && s.cs3_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy3;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs3_health >= 20) {
          s.cs3_health -= 5;
        }
        text(' ');
        if (s.cs3_tempstamina >= 10) {
          s.cs3_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs3_melee <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs3_melee >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_melee >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_melee <= 89 && s.cs3_body >= 7) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_melee >= 110) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs3_melee >= 120) {
        s.chance -= 150;
      }
      text(' ');
      if (s.cs3_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_brawler >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_body >= 7) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs3_body >= 8) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs3_traitaggro <= 24) {
        s.chance -= 20;
      }
      text(' ');
      show(s.cs3_name, '$cs3_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs3_melee += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs3_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' Melee combat skill! ');
      if (t.hup3 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text(' ');
    if (s.cslot4 >= 1 && s.cs4_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy4;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs4_health >= 20) {
          s.cs4_health -= 5;
        }
        text(' ');
        if (s.cs4_tempstamina >= 10) {
          s.cs4_tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
      if (s.cs4_melee <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs4_melee >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_melee >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_melee <= 89 && s.cs4_body >= 7) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_melee >= 110) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs4_melee >= 120) {
        s.chance -= 150;
      }
      text(' ');
      if (s.cs4_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_brawler >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_body >= 7) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs4_body >= 8) {
        s.chance += 20;
      }
      text(' ');
      if (s.cs4_traitaggro <= 24) {
        s.chance -= 20;
      }
      text(' ');
      show(s.cs4_name, '$cs4_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs4_melee += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs4_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' Melee combat techniques! ');
      if (t.hup4 === true) {
        html('<div class="green blink_me">Maximum Health (+1)!</div>');
      }
      html('<br>');
    }
    text('  ');
  }
  text('  ');
  if (s.adpos2 === 5) {
    text('  ');
    for (t.raanaChildTrain of values(s.npc)) {
      text(' ');
      if (
        (t.raanaChildTrain.actnpc === s.cs1_actnpc && s.cslot1 >= 1) ||
        (t.raanaChildTrain.actnpc === s.cs2_actnpc && s.cslot2 >= 1) ||
        (t.raanaChildTrain.actnpc === s.cs3_actnpc && s.cslot3 >= 1) ||
        (t.raanaChildTrain.actnpc === s.cs4_actnpc && s.cslot4 >= 1)
      ) {
        text(' ');
        if (setup.raanaModuleEnabledV16146('child_development')) {
          setup.raanaChildSpecTraining(t.raanaChildTrain, 'ranged');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.chance -= s.ranged;
    text(' ');
    t.desc = random(1, 3);
    text(' ');
    if (s.ranged <= 49) {
      s.chance += 15;
    }
    text(' ');
    if (s.ranged >= 80) {
      s.chance -= 8;
    }
    text(' ');
    if (s.ranged >= 90) {
      s.chance -= 8;
    }
    text(' ');
    if (s.ranged >= 100) {
      s.chance -= 12;
    }
    text(' ');
    if (s.ranged >= 110) {
      s.chance -= 20;
    }
    text(' ');
    if (s.ranged >= 130) {
      s.chance -= 120;
    }
    text(' ');
    if (s.cumbuild >= 16) {
      s.chance -= 6;
    }
    text(' ');
    if (s.cumbuild >= 26) {
      s.chance -= 6;
    }
    text(' ');
    if (s.masterhealth <= 40) {
      s.chance -= 5;
    }
    text(' ');
    if (s.goodstart === true) {
      s.chance += 2;
    }
    text(' ');
    if (s.masterwill >= 60) {
      s.chance += 5;
    }
    text(' ');
    if (s.masterwill >= 80) {
      s.chance += 5;
    }
    text(' ');
    if (s.adpos3 >= 1) {
      s.chance += 65;
    }
    text(' ');
    if (s.adpos4 >= 1) {
      s.chance += 15;
      if (s.masterhealth >= 7 && t.ranh === 1) {
        t.mchealthdown = true;
        s.masterhealth -= 5;
      }
    }
    text(' ');
    if (t.focash >= 1) {
      s.cash -= t.focash;
    }
    text(' ');
    if (s.adpos3 >= 1) {
      html(
        ' You decide to participate in a ranged combat session together with a local trainer that brings a set of rifle-like crossbows. <br>' +
          '<br><strong>Trainer:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.desc === 1) {
          text('I brought the quiet guns today. I know you have... very special neighbours up here.');
        }
        text(' ');
        if (t.desc === 2) {
          text("Alright, let's get this show on the road. Pick your crossbow.");
        }
        text(' ');
        if (t.desc === 3) {
          text('Try not to shoot anyone now, okay?');
        }
        text(' ');
      });
      text(' ');
    } else {
      text(' ');
      if (s.followers >= 1) {
        text(' ');
        if (t.desc === 1) {
          text('You decide to lead a ranged combat session using some leftover training crossbows from your brother.');
        }
        text(' ');
        if (t.desc >= 2) {
          text(
            'You decide to arrange a ranged combat session outside in your yard using a set of old training crossbows.',
          );
        }
        text(' ');
      } else {
        text(
          " You grab one of your brother's old training crossbows and head out to your yard for a session of shooting practice. ",
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br> And it pays off! Your <strong>Ranged combat skill (+1)</strong> has increased! ');
      s.ranged += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html("<br><br> Unfortunately, it's not enough to raise your Ranged combat skill this time. ");
    }
    html('<br><br>');
    if (s.cslot1 >= 1 && s.cs1_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs1_tempstamina >= 7) {
          s.cs1_tempstamina -= 3;
        }
        text(' ');
      }
      text(' ');
      if (s.cs1_ranged <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs1_ranged >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_ranged >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_ranged >= 90) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs1_ranged >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs1_ranged >= 120) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs1_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_traitaggro <= 24) {
        s.chance -= 20;
      }
      text(' ');
      show(s.cs1_name, '$cs1_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs1_ranged += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs1_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' Ranged combat skill! <br>');
    }
    text(' ');
    if (s.cslot2 >= 1 && s.cs2_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy2;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs2_tempstamina >= 7) {
          s.cs1_tempstamina -= 3;
        }
        text(' ');
      }
      text(' ');
      if (s.cs2_ranged <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs2_ranged >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_ranged >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_ranged >= 90) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs2_ranged >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs2_ranged >= 120) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs2_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_traitaggro <= 24) {
        s.chance -= 20;
      }
      text(' ');
      show(s.cs2_name, '$cs2_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs2_ranged += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs2_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' Ranged combat skill! <br>');
    }
    text(' ');
    if (s.cslot3 >= 1 && s.cs3_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy3;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs3_tempstamina >= 7) {
          s.cs3_tempstamina -= 3;
        }
        text(' ');
      }
      text(' ');
      if (s.cs3_ranged <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs3_ranged >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_ranged >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_ranged >= 90) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs3_ranged >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs3_ranged >= 120) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs3_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_traitaggro <= 24) {
        s.chance -= 20;
      }
      text(' ');
      show(s.cs3_name, '$cs3_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs3_ranged += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs3_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' Ranged combat skill! <br>');
    }
    text(' ');
    if (s.cslot4 >= 1 && s.cs4_girlid >= 0) {
      text(' ');
      s.chance = t.genchance;
      text(' ');
      s.chance -= t.randy4;
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance += 30;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
        text(' ');
        if (s.cs4_tempstamina >= 7) {
          s.cs4_tempstamina -= 3;
        }
        text(' ');
      }
      text(' ');
      if (s.cs4_ranged <= 39) {
        s.chance += 15;
      }
      text(' ');
      if (s.cs4_ranged >= 60) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_ranged >= 80) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_ranged >= 90) {
        s.chance -= 20;
      }
      text(' ');
      if (s.cs4_ranged >= 100) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs4_ranged >= 120) {
        s.chance -= 90;
      }
      text(' ');
      if (s.cs4_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_warrior >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_traitaggro <= 24) {
        s.chance -= 20;
      }
      text(' ');
      show(s.cs4_name, '$cs4_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs4_ranged += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs4_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' Ranged combat techniques! <br>');
    }
    text('  ');
  }
  text('  ');
  if (s.adpos2 === 6) {
    text(' ');
    t.machance = 0;
    text(' ');
    if (s.ranged >= 80) {
      t.machance += 5;
    }
    text(' ');
    if (s.melee >= 90) {
      t.machance += 5;
    }
    text(' ');
    if (s.masterwill >= 60) {
      t.machance += 5;
    }
    text(' ');
    if (s.masterwill >= 80) {
      t.machance += 5;
    }
    html(
      ' You decide to hold a lecture to your followers, discussing the art of war and how to read the battlefield on a subconscious level. <br>' +
        '<br>',
    );
    if (s.cslot1 >= 1 && s.cs1_girlid >= 0) {
      text(' ');
      s.chance = 10;
      text(' ');
      s.chance -= t.randy;
      text(' ');
      s.chance += t.machance;
      text(' ');
      if (s.cs1_ranged <= 49) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs1_melee <= 49) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs1_ranged >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_melee >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_melee >= 120) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_traitaggro >= 70) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_traitaggro <= 24) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs1_kind >= 60) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs1_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs1_discipline <= 30) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs1_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_discipline >= 90) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs1_warrior >= 100) {
        s.chance -= 500;
      }
      text(' ');
      for (t.check1 of values(s.npc)) {
        text(' ');
        if (t.check1.girlid === s.cs1_girlid) {
          text(' ');
          if (t.check1.battles >= 50) {
            s.chance += 10;
          }
          text(' ');
          if (t.check1.battles >= 150) {
            s.chance += 10;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      show(s.cs1_name, '$cs1_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs1_warrior += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs1_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' Warrior Trait value! <br>');
    }
    text(' ');
    if (s.cslot2 >= 1 && s.cs2_girlid >= 0) {
      text(' ');
      s.chance = 10;
      text(' ');
      s.chance -= t.randy;
      text(' ');
      s.chance += t.machance;
      text(' ');
      if (s.cs2_ranged <= 49) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs2_melee <= 49) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs2_ranged >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_melee >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_melee >= 120) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_traitaggro >= 70) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_traitaggro <= 24) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs2_kind >= 60) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs2_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs2_discipline <= 30) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs2_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_discipline >= 90) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs2_warrior >= 100) {
        s.chance -= 500;
      }
      text(' ');
      for (t.check1 of values(s.npc)) {
        text(' ');
        if (t.check1.girlid === s.cs2_girlid) {
          text(' ');
          if (t.check1.battles >= 50) {
            s.chance += 10;
          }
          text(' ');
          if (t.check1.battles >= 150) {
            s.chance += 10;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      show(s.cs2_name, '$cs2_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs2_warrior += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs2_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' Warrior Trait value! <br>');
    }
    text(' ');
    if (s.cslot3 >= 1 && s.cs3_girlid >= 0) {
      text(' ');
      s.chance = 10;
      text(' ');
      s.chance -= t.randy;
      text(' ');
      s.chance += t.machance;
      text(' ');
      if (s.cs3_ranged <= 49) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs3_melee <= 49) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs3_ranged >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_melee >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_melee >= 120) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_traitaggro >= 70) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_traitaggro <= 24) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs3_kind >= 60) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs3_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs3_discipline <= 30) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs3_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_discipline >= 90) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs3_warrior >= 100) {
        s.chance -= 500;
      }
      text(' ');
      for (t.check1 of values(s.npc)) {
        text(' ');
        if (t.check1.girlid === s.cs3_girlid) {
          text(' ');
          if (t.check1.battles >= 50) {
            s.chance += 10;
          }
          text(' ');
          if (t.check1.battles >= 150) {
            s.chance += 10;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      show(s.cs3_name, '$cs3_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs3_warrior += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs3_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' Warrior Trait value! <br>');
    }
    text(' ');
    if (s.cslot4 >= 1 && s.cs4_girlid >= 0) {
      text(' ');
      s.chance = 10;
      text(' ');
      s.chance -= t.randy;
      text(' ');
      s.chance += t.machance;
      text(' ');
      if (s.cs4_ranged <= 49) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs4_melee <= 49) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs4_ranged >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_melee >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_melee >= 120) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_traitaggro >= 70) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_traitaggro <= 24) {
        s.chance -= 10;
      }
      text(' ');
      if (s.cs4_kind >= 60) {
        s.chance -= 30;
      }
      text(' ');
      if (s.cs4_aff >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cs4_discipline <= 30) {
        s.chance -= 15;
      }
      text(' ');
      if (s.cs4_discipline >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 75) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_discipline >= 90) {
        s.chance += 5;
      }
      text(' ');
      if (s.cs4_warrior >= 100) {
        s.chance -= 500;
      }
      text(' ');
      for (t.check1 of values(s.npc)) {
        text(' ');
        if (t.check1.girlid === s.cs4_girlid) {
          text(' ');
          if (t.check1.battles >= 50) {
            s.chance += 10;
          }
          text(' ');
          if (t.check1.battles >= 150) {
            s.chance += 10;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      show(s.cs4_name, '$cs4_name');
      text(' ');
      if (s.chance >= 1) {
        el('div', { class: 'green' }, () => {
          text('successfully (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' increases');
        s.cs4_warrior += 1;
      } else {
        el('div', { class: 'red' }, () => {
          text('fails (chance: ');
          show(s.chance, '$chance');
          text(')');
        });
        text(' to increase');
      }
      text(' ');
      if (s.cs4_sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' Warrior Trait value! <br>');
    }
    text('  ');
  }
  text(' ');
  include('InjectFollow');
  if (s.mctraitstiff >= 75 && s.masterdex > 70) {
    s.masterdex = 70;
  }
  if (s.mctraitwb >= 75 && s.masterstrength > 70) {
    s.masterstrength = 70;
  }
  if (s.mctraitww >= 75 && s.masterwill > 70) {
    s.masterwill = 70;
  }
}
