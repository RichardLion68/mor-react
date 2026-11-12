// Migrated from Twine passage "CheckFo".
import { el, hovertip, html, image, imageLink, include, random, s, show, t, text, values } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'CheckFo', tags: [] };

export default function p_CheckFo() {
  include('TellCrew');
  text(' ');
  t.postcombat = true;
  text(' ');
  t.strpen = 1;
  text(' ');
  t.dexpen = 1;
  text(' ');
  if (s.diff >= 3) {
    text(' ');
    t.strpen = 5;
    text(' ');
    t.dexpen = 5;
    text(' ');
  }
  text(' ');
  if (s.ironman === 1) {
    text(' ');
    t.crewmed = 0;
    text(' ');
    t.crewmed = s.medicine;
    text(' ');
    t.deadhp = -20;
    text('  ');
    if (s.combat === 125 || s.combat === 126) {
      text(' ');
      if (s.cs1_girlid === 1) {
        t.no1 = true;
      }
      text(' ');
      if (s.cs2_girlid === 1) {
        t.no2 = true;
      }
      text(' ');
      if (s.cs3_girlid === 1) {
        t.no3 = true;
      }
      text(' ');
      if (s.cs4_girlid === 1) {
        t.no4 = true;
      }
      text(' ');
    }
    text('  ');
    if (s.combat === 166 || s.combat === 167 || s.combat === 187) {
      text(' ');
      t.deadhp = -10000;
      text(' ');
    }
    text('  ');
    if (s.combat === 191 && (s.newen === 4 || s.newen === 5)) {
      text(' ');
      if (s.cs1_girlid === 45) {
        t.no1 = true;
      }
      text(' ');
      if (s.cs2_girlid === 45) {
        t.no2 = true;
      }
      text(' ');
      if (s.cs3_girlid === 45) {
        t.no3 = true;
      }
      text(' ');
      if (s.cs4_girlid === 45) {
        t.no4 = true;
      }
      text(' ');
    }
    text('  ');
    if (s.combat === 199 && (s.neen === 53 || s.neen === 54 || s.neen === 55 || s.neen === 56)) {
      text(' ');
      if (s.cs1_girlid === 45) {
        t.no1 = true;
      }
      text(' ');
      if (s.cs2_girlid === 45) {
        t.no2 = true;
      }
      text(' ');
      if (s.cs3_girlid === 45) {
        t.no3 = true;
      }
      text(' ');
      if (s.cs4_girlid === 45) {
        t.no4 = true;
      }
      text(' ');
    }
    text('  ');
    if (s.combat === 199 && s.neen <= 2) {
      text(' ');
      if (s.cs1_girlid === 48) {
        t.no1 = true;
      }
      text(' ');
      if (s.cs2_girlid === 48) {
        t.no2 = true;
      }
      text(' ');
      if (s.cs3_girlid === 48) {
        t.no3 = true;
      }
      text(' ');
      if (s.cs4_girlid === 48) {
        t.no4 = true;
      }
      text(' ');
    }
    text('  ');
    if (s.combat === 192) {
      text(' ');
      if (s.cs1_girlid === 25) {
        t.no1 = true;
      }
      text(' ');
      if (s.cs2_girlid === 25) {
        t.no2 = true;
      }
      text(' ');
      if (s.cs3_girlid === 25) {
        t.no3 = true;
      }
      text(' ');
      if (s.cs4_girlid === 25) {
        t.no4 = true;
      }
      text(' ');
    }
    text('  ');
    if (s.combat === 124) {
      text(' ');
      if (s.cs1_girlid === 13) {
        t.no1 = true;
      }
      text(' ');
      if (s.cs2_girlid === 13) {
        t.no2 = true;
      }
      text(' ');
      if (s.cs3_girlid === 13) {
        t.no3 = true;
      }
      text(' ');
      if (s.cs4_girlid === 13) {
        t.no4 = true;
      }
      text(' ');
    }
    text('  ');
    if (s.combat === 194) {
      text(' ');
      if (s.cs1_girlid === 50) {
        t.no1 = true;
      }
      text(' ');
      if (s.cs2_girlid === 50) {
        t.no2 = true;
      }
      text(' ');
      if (s.cs3_girlid === 50) {
        t.no3 = true;
      }
      text(' ');
      if (s.cs4_girlid === 50) {
        t.no4 = true;
      }
      text(' ');
    }
    text('  ');
    if (s.combat === 125 || s.combat === 126) {
      text(' ');
      if (s.cs1_girlid === 1) {
        t.no1 = true;
      }
      text(' ');
      if (s.cs2_girlid === 1) {
        t.no2 = true;
      }
      text(' ');
      if (s.cs3_girlid === 1) {
        t.no3 = true;
      }
      text(' ');
      if (s.cs4_girlid === 1) {
        t.no4 = true;
      }
      text(' ');
    }
    text('  ');
    if (s.cs1_traitheal >= 1 && s.cs1_health >= -59) {
      t.no1 = true;
    }
    text(' ');
    if (s.cs2_traitheal >= 1 && s.cs2_health >= -59) {
      t.no2 = true;
    }
    text(' ');
    if (s.cs3_traitheal >= 1 && s.cs3_health >= -59) {
      t.no3 = true;
    }
    text(' ');
    if (s.cs4_traitheal >= 1 && s.cs4_health >= -59) {
      t.no4 = true;
    }
    text('  ');
    if (s.combat === 170 || s.combat === 175 || (s.combat >= 116 && s.combat <= 119)) {
      text(' ');
      if (s.cs1_girlid === 11) {
        t.no1 = true;
      }
      text(' ');
      if (s.cs2_girlid === 11) {
        t.no2 = true;
      }
      text(' ');
      if (s.cs3_girlid === 11) {
        t.no3 = true;
      }
      text(' ');
      if (s.cs4_girlid === 11) {
        t.no4 = true;
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.ironman >= 1) {
    text(' ');
    if (s.cs1_health <= t.deadhp && s.cslot1 >= 1 && t.no1 !== true) {
      text(' ');
      delete s.cs1_health;
      text(' ');
      delete s.cslot1;
      text(' ');
      s.cs1_dead = true;
      text(' ');
      t.name1 = s.cs1_name + ' ' + s.cs1_last + ' (day: ' + s.days + ', COD: combat, killed by ' + s.cs1_killedby + ')';
      text(' ');
      s.graveyard.push(t.name1);
      text(' ');
      for (t.death of values(s.npc)) {
        text(' ');
        if (t.death.actnpc === s.cs1_actnpc) {
          text(' ');
          t.clearslot = t.death.actnpc;
          text(' ');
          t.clearslot += 1;
          text(' ');
          t.npc = t.death;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.fallen += 1;
      text(' ');
      t.deathevent = true;
      text(' ');
      include('ClearSlot');
      text(' ');
    }
    text('  ');
    if (s.cs2_health <= t.deadhp && s.cslot2 >= 1 && t.no2 !== true) {
      text(' ');
      delete s.cs2_health;
      text(' ');
      delete s.cslot2;
      text(' ');
      s.cs2_dead = true;
      text(' ');
      t.name2 = s.cs2_name + ' ' + s.cs2_last + ' (day: ' + s.days + ', COD: combat, killed by ' + s.cs2_killedby + ')';
      text(' ');
      s.graveyard.push(t.name2);
      text(' ');
      for (t.death of values(s.npc)) {
        text(' ');
        if (t.death.actnpc === s.cs2_actnpc) {
          text(' ');
          t.clearslot = t.death.actnpc;
          text(' ');
          t.clearslot += 1;
          text(' ');
          t.npc = t.death;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.fallen += 1;
      text(' ');
      t.deathevent = true;
      text(' ');
      include('ClearSlot');
      text(' ');
    }
    text('  ');
    if (s.cs3_health <= t.deadhp && s.cslot3 >= 1 && t.no3 !== true) {
      text(' ');
      delete s.cs3_health;
      text(' ');
      delete s.cslot3;
      text(' ');
      s.cs3_dead = true;
      text(' ');
      t.name3 = s.cs3_name + ' ' + s.cs3_last + ' (day: ' + s.days + ', COD: combat, killed by ' + s.cs3_killedby + ')';
      text(' ');
      s.graveyard.push(t.name3);
      text(' ');
      for (t.death of values(s.npc)) {
        text(' ');
        if (t.death.actnpc === s.cs3_actnpc) {
          text(' ');
          t.clearslot = t.death.actnpc;
          text(' ');
          t.clearslot += 1;
          text(' ');
          t.npc = t.death;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.fallen += 1;
      text(' ');
      t.deathevent = true;
      text(' ');
      include('ClearSlot');
      text(' ');
    }
    text('  ');
    if (s.cs4_health <= t.deadhp && s.cslot4 >= 1 && t.no4 !== true) {
      text(' ');
      delete s.cs4_health;
      text(' ');
      s.cs4_dead = true;
      text(' ');
      t.name4 = s.cs4_name + ' ' + s.cs4_last + ' (day: ' + s.days + ', COD: combat, killed by ' + s.cs4_killedby + ')';
      text(' ');
      s.graveyard.push(t.name4);
      text(' ');
      delete s.cslot4;
      text(' ');
      for (t.death of values(s.npc)) {
        text(' ');
        if (t.death.actnpc === s.cs4_actnpc) {
          text(' ');
          t.clearslot = t.death.actnpc;
          text(' ');
          t.clearslot += 1;
          text(' ');
          t.npc = t.death;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.fallen += 1;
      text(' ');
      t.deathevent = true;
      text(' ');
      include('ClearSlot');
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.cs1_health <= 0 || s.cs2_health <= 0 || s.cs3_health <= 0 || s.cs4_health <= 0) {
    html(
      '<center> <div class="red"> <strong><em>You must clear all critical injuries before proceeding!</em>' +
        '</strong> </div> </center>',
    );
    t.nogo = true;
  }
  text(' ');
  if (s.getback >= 0) {
    el('center', {}, () => {
      t.abortroll = random(1, 4);
      for (t.abort of values(s.npc)) {
        text(' ');
        if (t.abort.actnpc === s.getback && t.abortroll === 1 && t.abort.pregnant >= 1) {
          t.abort.pregnant = 0;
          html('<br>');
          el('div', { class: 'red' }, () => {
            el('strong', {}, () => {
              show(t.abort.girlnames, '_abort.girlnames');
              text(' pregnancy has been terminated!');
            });
          });
          html('<br> Her <strong>Happiness (-25)</strong> has decreased! ');
          t.abort.happiness -= 25;
          text(' ');
        }
        text(' ');
      }
    });
    delete s.getback;
  }
  text(' ');
  if (s.comf >= 1) {
    html('<center> <br> You spend some time comforting your injured soldier. </center>');
    s.stampoints -= 3;
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    delete s.comf;
    text(' ');
  }
  text(' ');
  if (s.heal === true) {
    text(' ');
    t.ranhe = random(1, 5);
    text(' ');
    if (s.medicine <= 89 && t.ranhe <= 2) {
      text(' ');
      if (t.nogo === true) {
        html('<br>');
      }
      html('<center> Your <strong>Medicine skill (+1)</strong> has increased! </center>');
      s.medicine += 1;
    }
    text(' ');
    delete s.heal;
    text(' ');
  }
  text(' ');
  t.ranscol = random(1, 7);
  text(' ');
  if (s.scolding >= 1) {
    text(' ');
    if (s.cs1_combatprow === undefined) {
      s.cs1_combatprow = 0;
    }
    text(' ');
    if (s.cs2_combatprow === undefined) {
      s.cs2_combatprow = 0;
    }
    text(' ');
    if (s.cs3_combatprow === undefined) {
      s.cs3_combatprow = 0;
    }
    text(' ');
    if (s.cs4_combatprow === undefined) {
      s.cs4_combatprow = 0;
    }
    text(' ');
    if (s.scolding === 1) {
      text(' ');
      t.willy = s.cs1_will;
      text(' ');
      t.misses = s.cs1_misses;
      text(' ');
      t.sex = s.cs1_sex;
      text(' ');
      t.girlname = s.cs1_name;
      text(' ');
      t.status = s.cs1_status;
      text(' ');
    }
    text(' ');
    if (s.scolding === 2) {
      text(' ');
      t.willy = s.cs2_will;
      text(' ');
      t.misses = s.cs2_misses;
      text(' ');
      t.sex = s.cs2_sex;
      text(' ');
      t.girlname = s.cs2_name;
      text(' ');
      t.status = s.cs2_status;
      text(' ');
    }
    text(' ');
    if (s.scolding === 3) {
      text(' ');
      t.willy = s.cs3_will;
      text(' ');
      t.misses = s.cs3_misses;
      text(' ');
      t.sex = s.cs3_sex;
      text(' ');
      t.girlname = s.cs3_name;
      text(' ');
      t.status = s.cs3_status;
      text(' ');
    }
    text(' ');
    if (s.scolding === 4) {
      text(' ');
      t.willy = s.cs4_will;
      text(' ');
      t.misses = s.cs4_misses;
      text(' ');
      t.sex = s.cs4_sex;
      text(' ');
      t.girlname = s.cs4_name;
      text(' ');
      t.status = s.cs4_status;
      text(' ');
    }
    html('  <strong>You:</strong> ');
    el('em', {}, () => {
      text(' ');
      if (t.ranscol === 1) {
        show(t.girlname, '_girlname');
        text("! You could've fucking killed us all. ");
        if (t.sex === 0) {
          text(
            "I have a whip at home that has your name on it, young lady. If I see one more missed shot you'll spend the night down in my dungeon.",
          );
        }
      }
      text(' ');
      if (t.ranscol === 2) {
        text("You're a worthless slut, ");
        show(t.girlname, '_girlname');
        text("! If I ever see perform like that again I'll have you imprisoned. ");
        if (t.sex === 0) {
          text('Or better yet, give you a long, hard fuck in the dungeon.');
        }
        text(' Understood?');
      }
      text(' ');
      if (t.ranscol === 3) {
        show(t.girlname, '_girlname');
        text("! You're absolutely worthless! You could've had us all killed. There are better jobs for a ");
        if (t.sex === 0) {
          text('slut');
        } else {
          text('grunt');
        }
        text(' like you.');
      }
      text(' ');
      if (t.ranscol === 4) {
        text('That was very, very bad, ');
        show(t.girlname, '_girlname');
        text(". I won't tolerate another performance like that.");
      }
      text(' ');
      if (t.ranscol === 5) {
        text("You're worthless, ");
        show(t.girlname, '_girlname');
        text('. Absolutely terrible. What were you thinking?');
      }
      text(' ');
      if (t.ranscol === 6) {
        text('What the hell did you do, ');
        show(t.girlname, '_girlname');
        text("? What were you thinking? That was so lousy I can't... I can't even express myself.");
      }
      text(' ');
      if (t.ranscol === 7) {
        show(t.girlname, '_girlname');
        text("! Such lousy performance won't be tolerated.  Consider this your last warning. ");
        if (t.status <= 2 && t.sex === 0) {
          text('I have a training room in the basement for girls like you.');
        }
      }
      text(' ');
    });
    s.skillroll = random(1, 100);
    s.chance = s.manipulate;
    s.chance -= s.skillroll;
    t.mani = true;
    s.chance -= t.willy;
    if (t.status >= 4) {
      s.chance -= 50;
    }
    if (t.status >= 5) {
      s.chance -= 50;
    }
    if (t.sex === 1) {
      s.chance += 10;
    }
    if (t.willy >= 1) {
      s.chance -= t.willy;
    }
    s.chance += t.misses * 10;
    if (t.misses <= 0) {
      s.chance -= 70;
    }
    html('<br><div class="tex5px"><br></div>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><div class="tex5px"><br></div>');
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(
        ' <strong>WILLPOWER (-1)</strong>, <strong>Affection (-2)</strong> and <strong>' +
          'temp. combat prowess (+15)</strong> have been modified! ',
      );
      if (s.scolding === 1) {
        s.cs1_combatprow += 15;
        s.cs1_aff -= 2;
        s.cs1_will -= 1;
      }
      text(' ');
      if (s.scolding === 2) {
        s.cs2_combatprow += 15;
        s.cs2_aff -= 2;
        s.cs2_will -= 1;
      }
      text(' ');
      if (s.scolding === 3) {
        s.cs3_combatprow += 15;
        s.cs3_aff -= 2;
        s.cs3_will -= 1;
      }
      text(' ');
      if (s.scolding === 4) {
        s.cs4_combatprow += 15;
        s.cs4_aff -= 2;
        s.cs4_will -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><div class="tex5px"><br></div>');
      show(t.girlname, '_girlname');
      text(' remains unaffected. ');
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(' <strong>Affection (-5)</strong> toward you has decreased! ');
      if (s.scolding === 1) {
        s.cs1_aff -= 5;
      }
      text(' ');
      if (s.scolding === 2) {
        s.cs2_aff -= 5;
      }
      text(' ');
      if (s.scolding === 3) {
        s.cs3_aff -= 5;
      }
      text(' ');
      if (s.scolding === 4) {
        s.cs4_aff -= 5;
      }
      text(' ');
    }
    text(' ');
    delete s.scolding;
    text(' ');
  }
  el('div', { class: 'storybottom padd20right' }, () => {
    if (s.cslot1 >= 1 || s.cs1_dead === true) {
      el('div', { class: 'row' }, () => {
        html('<div class="resholder"> </div>');
        el('div', { class: 'resholder uppernocut' }, () => {
          el('div', { class: 'paddslnik' }, () => {
            el('div', { class: 'slnick' }, () => {
              el('div', { class: 'padd7top' }, () => {
                el('strong', {}, () => {
                  show(s.cs1_name, '$cs1_name');
                });
              });
            });
          });
        });
        el('div', { class: 'vendorleft padd20left' }, () => {
          html('<strong>STATUS:</strong>');
          el('div', { class: 'red' }, () => {
            if (s.cs1_dead !== true) {
              text(' ');
              if (s.cs1_health <= 0) {
                text('Critical!');
              }
              text(' ');
            } else {
              text(' Dead! ');
            }
            text(' ');
            if (s.cs1_health >= 1 && s.cs1_health <= 9) {
              text('Injured!');
            }
          });
          if (s.cs1_health >= 10) {
            html('<div class="green">Stable</div>');
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs1_health <= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- stabilize -</strong></center><strong>STRENGTH:</strong> -');
                show(t.strpen, '_strpen');
                html('.<br><strong>dexterity:</strong> -');
                show(t.dexpen, '_dexpen');
                text('.');
              },
              () => {
                el('div', { class: 'lighthover scale70' }, () => {
                  imageLink(s.imgpath + 'Butt/troopbutt8.png', 'LootRoom', () => {
                    s.heal = true;
                    s.stimmed = true;
                    s.cs1_health = 5;
                    s.cs1_str -= t.strpen;
                    s.cs1_dex -= t.dexpen;
                    s.helped1 = true;
                    s.getback = s.cs1_actnpc;
                  });
                });
              },
            );
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt8.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.owndoctor >= 1 && s.cs1_health <= 0 && s.medicine >= 40) {
            text(' ');
            hovertip("use doctor's kit", () => {
              el('div', { class: 'lighthover scale70' }, () => {
                imageLink(s.imgpath + 'Butt/troopbutt7.png', 'LootRoom', () => {
                  s.owndoctor -= 1;
                  s.heal = true;
                  s.stimmed = true;
                  s.cs1_health = 25;
                  s.getback = s.cs1_actnpc;
                });
              });
            });
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt7.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs1_health >= 1 && s.cs1_health <= 9 && s.stampoints >= 5) {
            hovertip('comfort', () => {
              el('div', { class: 'lighthover scale70' }, () => {
                imageLink(s.imgpath + 'Butt/troopbutt4.png', 'LootRoom', () => {
                  s.cs1_health += 5;
                  s.comf = s.cslot1;
                });
              });
            });
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt4.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs1_health >= 1 && s.stampoints >= 5 && s.cs1_scold === undefined && t.nogo === undefined) {
            hovertip(
              () => {
                el('center', {}, () => {
                  html('scold!<br><strong>Missed attacks:</strong> ');
                  show(s.cs1_misses, '$cs1_misses');
                  text('.');
                });
              },
              () => {
                el('div', { class: 'lighthover scale70' }, () => {
                  imageLink(s.imgpath + 'Butt/scold.png', 'LootRoom', () => {
                    s.cs1_scold = true;
                    s.scolding = 1;
                  });
                });
              },
            );
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/scold.png');
            });
          }
        });
      });
    }
    text(' ');
    if (s.cslot2 >= 1 || s.cs2_dead === true) {
      el('div', { class: 'row' }, () => {
        html('<div class="resholder"> </div>');
        el('div', { class: 'resholder uppernocut' }, () => {
          el('div', { class: 'paddslnik' }, () => {
            el('div', { class: 'slnick' }, () => {
              el('div', { class: 'padd7top' }, () => {
                el('strong', {}, () => {
                  show(s.cs2_name, '$cs2_name');
                });
              });
            });
          });
        });
        el('div', { class: 'vendorleft padd20left' }, () => {
          html('<strong>STATUS:</strong>');
          el('div', { class: 'red' }, () => {
            if (s.cs2_dead !== true) {
              text(' ');
              if (s.cs2_health <= 0) {
                text('Critical!');
              }
              text(' ');
            } else {
              text(' Dead! ');
            }
            text(' ');
            if (s.cs2_health >= 1 && s.cs2_health <= 9) {
              text('Injured!');
            }
          });
          if (s.cs2_health >= 10) {
            html('<div class="green">Stable</div>');
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs2_health <= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- stabilize -</strong></center><strong>STRENGTH:</strong> -');
                show(t.strpen, '_strpen');
                html('.<br><strong>dexterity:</strong> -');
                show(t.dexpen, '_dexpen');
                text('.');
              },
              () => {
                el('div', { class: 'lighthover scale70' }, () => {
                  imageLink(s.imgpath + 'Butt/troopbutt8.png', 'LootRoom', () => {
                    s.heal = true;
                    s.stimmed = true;
                    s.cs2_health = 5;
                    s.cs2_str -= t.strpen;
                    s.cs2_dex -= t.dexpen;
                    s.helped2 = true;
                    s.getback = s.cs2_actnpc;
                  });
                });
              },
            );
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt8.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.owndoctor >= 1 && s.cs2_health <= 0 && s.medicine >= 40) {
            text(' ');
            hovertip("use doctor's kit", () => {
              el('div', { class: 'lighthover scale70' }, () => {
                imageLink(s.imgpath + 'Butt/troopbutt7.png', 'LootRoom', () => {
                  s.owndoctor -= 1;
                  s.heal = true;
                  s.stimmed = true;
                  s.cs2_health = 25;
                  s.getback = s.cs2_actnpc;
                });
              });
            });
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt7.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs2_health >= 1 && s.cs2_health <= 9 && s.stampoints >= 5) {
            hovertip('comfort', () => {
              el('div', { class: 'lighthover scale70' }, () => {
                imageLink(s.imgpath + 'Butt/troopbutt4.png', 'LootRoom', () => {
                  s.cs2_health += 5;
                  s.comf = s.cslot2;
                });
              });
            });
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt4.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs2_health >= 1 && s.stampoints >= 5 && s.cs2_scold === undefined && t.nogo === undefined) {
            hovertip(
              () => {
                el('center', {}, () => {
                  html('scold!<br><strong>Missed attacks:</strong> ');
                  show(s.cs2_misses, '$cs2_misses');
                  text('.');
                });
              },
              () => {
                el('div', { class: 'lighthover scale70' }, () => {
                  imageLink(s.imgpath + 'Butt/scold.png', 'LootRoom', () => {
                    s.cs2_scold = true;
                    s.scolding = 2;
                  });
                });
              },
            );
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/scold.png');
            });
          }
        });
      });
    }
    text(' ');
    if (s.cslot3 >= 1 || s.cs3_dead === true) {
      el('div', { class: 'row' }, () => {
        html('<div class="resholder"> </div>');
        el('div', { class: 'resholder uppernocut' }, () => {
          el('div', { class: 'paddslnik' }, () => {
            el('div', { class: 'slnick' }, () => {
              el('div', { class: 'padd7top' }, () => {
                el('strong', {}, () => {
                  show(s.cs3_name, '$cs3_name');
                });
              });
            });
          });
        });
        el('div', { class: 'vendorleft padd20left' }, () => {
          html('<strong>STATUS:</strong>');
          el('div', { class: 'red' }, () => {
            if (s.cs3_dead !== true) {
              text(' ');
              if (s.cs3_health <= 0) {
                text('Critical!');
              }
              text(' ');
            } else {
              text(' Dead! ');
            }
            text(' ');
            if (s.cs3_health >= 1 && s.cs3_health <= 9) {
              text('Injured!');
            }
          });
          if (s.cs3_health >= 10) {
            html('<div class="green">Stable</div>');
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs3_health <= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- stabilize -</strong></center><strong>STRENGTH:</strong> -');
                show(t.strpen, '_strpen');
                html('.<br><strong>dexterity:</strong> -');
                show(t.dexpen, '_dexpen');
                text('.');
              },
              () => {
                el('div', { class: 'lighthover scale70' }, () => {
                  imageLink(s.imgpath + 'Butt/troopbutt8.png', 'LootRoom', () => {
                    s.heal = true;
                    s.stimmed = true;
                    s.cs3_health = 5;
                    s.cs3_str -= t.strpen;
                    s.cs3_dex -= t.dexpen;
                    s.helped2 = true;
                    s.getback = s.cs3_actnpc;
                  });
                });
              },
            );
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt8.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.owndoctor >= 1 && s.cs3_health <= 0 && s.medicine >= 40) {
            text(' ');
            hovertip("use doctor's kit", () => {
              el('div', { class: 'lighthover scale70' }, () => {
                imageLink(s.imgpath + 'Butt/troopbutt7.png', 'LootRoom', () => {
                  s.owndoctor -= 1;
                  s.heal = true;
                  s.stimmed = true;
                  s.cs3_health = 25;
                  s.getback = s.cs3_actnpc;
                });
              });
            });
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt7.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs3_health >= 1 && s.cs3_health <= 9 && s.stampoints >= 5) {
            hovertip('comfort', () => {
              el('div', { class: 'lighthover scale70' }, () => {
                imageLink(s.imgpath + 'Butt/troopbutt4.png', 'LootRoom', () => {
                  s.cs3_health += 5;
                  s.comf = s.cslot3;
                });
              });
            });
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt4.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs3_health >= 1 && s.stampoints >= 5 && s.cs3_scold === undefined && t.nogo === undefined) {
            hovertip(
              () => {
                el('center', {}, () => {
                  html('scold!<br><strong>Missed attacks:</strong> ');
                  show(s.cs3_misses, '$cs3_misses');
                  text('.');
                });
              },
              () => {
                el('div', { class: 'lighthover scale70' }, () => {
                  imageLink(s.imgpath + 'Butt/scold.png', 'LootRoom', () => {
                    s.cs3_scold = true;
                    s.scolding = 3;
                  });
                });
              },
            );
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/scold.png');
            });
          }
        });
      });
    }
    text(' ');
    if (s.cslot4 >= 1 || s.cs4_dead === true) {
      el('div', { class: 'row' }, () => {
        html('<div class="resholder"> </div>');
        el('div', { class: 'resholder uppernocut' }, () => {
          el('div', { class: 'paddslnik' }, () => {
            el('div', { class: 'slnick' }, () => {
              el('div', { class: 'padd7top' }, () => {
                el('strong', {}, () => {
                  show(s.cs4_name, '$cs4_name');
                });
              });
            });
          });
        });
        el('div', { class: 'vendorleft padd20left' }, () => {
          html('<strong>STATUS:</strong>');
          el('div', { class: 'red' }, () => {
            if (s.cs4_dead !== true) {
              text(' ');
              if (s.cs4_health <= 0) {
                text('Critical!');
              }
              text(' ');
            } else {
              text(' Dead! ');
            }
            text(' ');
            if (s.cs4_health >= 1 && s.cs4_health <= 9) {
              text('Injured!');
            }
          });
          if (s.cs4_health >= 10) {
            html('<div class="green">Stable</div>');
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs4_health <= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- stabilize -</strong></center><strong>STRENGTH:</strong> -');
                show(t.strpen, '_strpen');
                html('.<br><strong>dexterity:</strong> -');
                show(t.dexpen, '_dexpen');
                text('.');
              },
              () => {
                el('div', { class: 'lighthover scale70' }, () => {
                  imageLink(s.imgpath + 'Butt/troopbutt8.png', 'LootRoom', () => {
                    s.heal = true;
                    s.stimmed = true;
                    s.cs4_health = 5;
                    s.cs4_str -= t.strpen;
                    s.cs4_dex -= t.dexpen;
                    s.helped2 = true;
                    s.getback = s.cs4_actnpc;
                  });
                });
              },
            );
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt8.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.owndoctor >= 1 && s.cs4_health <= 0 && s.medicine >= 40) {
            text(' ');
            hovertip("use doctor's kit", () => {
              el('div', { class: 'lighthover scale70' }, () => {
                imageLink(s.imgpath + 'Butt/troopbutt7.png', 'LootRoom', () => {
                  s.owndoctor -= 1;
                  s.heal = true;
                  s.stimmed = true;
                  s.cs4_health = 25;
                  s.getback = s.cs4_actnpc;
                });
              });
            });
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt7.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs4_health >= 1 && s.cs4_health <= 9 && s.stampoints >= 5) {
            hovertip('comfort', () => {
              el('div', { class: 'lighthover scale70' }, () => {
                imageLink(s.imgpath + 'Butt/troopbutt4.png', 'LootRoom', () => {
                  s.cs4_health += 5;
                  s.comf = s.cslot4;
                });
              });
            });
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/troopbutt4.png');
            });
          }
        });
        el('div', { class: 'resholder' }, () => {
          if (s.cs4_health >= 1 && s.stampoints >= 5 && s.cs4_scold === undefined && t.nogo === undefined) {
            hovertip(
              () => {
                el('center', {}, () => {
                  html('scold!<br><strong>Missed attacks:</strong> ');
                  show(s.cs4_misses, '$cs4_misses');
                  text('.');
                });
              },
              () => {
                el('div', { class: 'lighthover scale70' }, () => {
                  imageLink(s.imgpath + 'Butt/scold.png', 'LootRoom', () => {
                    s.cs4_scold = true;
                    s.scolding = 4;
                  });
                });
              },
            );
          } else {
            el('div', { class: 'opac scale70' }, () => {
              image(s.imgpath + 'Butt/scold.png');
            });
          }
        });
      });
    }
  });
}
