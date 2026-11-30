// Migrated from Twine passage "ArenaFight".
import { el, html, image, include, link, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'ArenaFight', tags: [] };

export default function p_ArenaFight() {
  html('<br>');
  if (t.slavefight === true) {
    text(' ');
    t.nogo = true;
    text(' ');
    t.blockall = true;
    text(' ');
    if (s.slaveround === 0) {
      text(' ');
      if (s.wpchange === true) {
        text(' ');
        if (s.wpbefore === 'staff') {
          s.ownstaff += 1;
        }
        text(' ');
        if (s.wpbefore === 'knife') {
          s.ownknife += 1;
        }
        text(' ');
        if (s.wpbefore === 'sword') {
          s.ownsword += 1;
        }
        text(' ');
        if (s.wpbefore === 'sledge') {
          s.ownsledge += 1;
        }
        text(' ');
        if (s.wpbefore === 'powerkatana') {
          s.ownpowerkatana += 1;
        }
        text(' ');
        delete s.wpchange;
        text(' ');
        delete s.wpbefore;
        text(' ');
      }
      text(' ');
      t.show2 = t.npc.meleeweapon;
      text(' ');
      if (t.side === 1) {
        el('center', {}, () => {
          el('strong', {}, () => {
            text('Choose ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' opponent in the right window.');
          });
          html('<br><div class="tex8px"><br></div><strong>WEAPON</strong><br>');
          if (t.show2 === 'fists') {
            text('Fists');
          }
          text(' ');
          if (t.show2 === 'knife') {
            text('Combat knife');
          }
          text(' ');
          if (t.show2 === 'sword') {
            text('Sword');
          }
          text(' ');
          if (t.show2 === 'staff') {
            text('Combat staff');
          }
          text(' ');
          if (t.show2 === 'sledge') {
            text('Sledgehammer');
          }
          text(' ');
          if (t.show2 === 'powerkatana') {
            text('Power Katana');
          }
          html('<br><strong>ARMOR</strong><br> Gladiatrix Combat Armor<br>');
        });
        html('<br><div class="signvendor">WEAPONS</div>');
        el('div', { class: 'padd80right' }, () => {
          html('<br>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'resholder' }, () => {
              if (t.npc.meleeweapon !== 'fists') {
                el('div', { class: 'ulsmall' }, () => {
                  link('Fists', 'Arena', () => {
                    s.wpchange = true;
                    s.wpbefore = t.npc.meleeweapon;
                    t.npc.meleeweapon = 'fists';
                  });
                });
              } else {
                html('<p class="ulsmallused">Fists</p>');
              }
            });
            el('div', { class: 'resholder' }, () => {
              if (t.npc.meleeweapon !== 'knife' && s.ownknife >= 1) {
                el('div', { class: 'ulsmall' }, () => {
                  link('knife', 'Arena', () => {
                    s.wpchange = true;
                    s.wpbefore = t.npc.meleeweapon;
                    t.npc.meleeweapon = 'knife';
                    s.ownknife -= 1;
                  });
                });
              } else {
                html('<p class="ulsmallused">knife</p>');
              }
            });
            el('div', { class: 'resholder' }, () => {
              if (t.npc.meleeweapon !== 'staff' && s.ownstaff >= 1) {
                el('div', { class: 'ulsmall' }, () => {
                  link('staff', 'Arena', () => {
                    s.wpchange = true;
                    s.wpbefore = t.npc.meleeweapon;
                    t.npc.meleeweapon = 'staff';
                    s.ownstaff -= 1;
                  });
                });
              } else {
                html('<p class="ulsmallused">staff</p>');
              }
            });
          });
          el('div', { class: 'row' }, () => {
            el('div', { class: 'resholder' }, () => {
              if (t.npc.meleeweapon !== 'sword' && s.ownsword >= 1) {
                el('div', { class: 'ulsmall' }, () => {
                  link('sword', 'Arena', () => {
                    s.wpchange = true;
                    s.wpbefore = t.npc.meleeweapon;
                    t.npc.meleeweapon = 'sword';
                  });
                });
              } else {
                html('<p class="ulsmallused">sword</p>');
              }
            });
            el('div', { class: 'resholder' }, () => {
              if (t.npc.meleeweapon !== 'powerkatana' && s.ownpowerkatana >= 1) {
                el('div', { class: 'ulsmall' }, () => {
                  link('power katana', 'Arena', () => {
                    s.wpchange = true;
                    s.wpbefore = t.npc.meleeweapon;
                    t.npc.meleeweapon = 'powerkatana';
                    s.ownpowerkatana -= 1;
                  });
                });
              } else {
                html('<p class="ulsmallused">power katana</p>');
              }
            });
            el('div', { class: 'resholder' }, () => {
              if (t.npc.meleeweapon !== 'sledge' && s.ownsledge >= 1) {
                el('div', { class: 'ulsmall' }, () => {
                  link('sledgehammer', 'Arena', () => {
                    s.wpchange = true;
                    s.wpbefore = t.npc.meleeweapon;
                    t.npc.meleeweapon = 'sledge';
                    s.ownsledge -= 1;
                  });
                });
              } else {
                html('<p class="ulsmallused">sledgehammer</p>');
              }
            });
          });
        });
      }
      text(' ');
      if (t.side === 2) {
        if (s.stoproll !== true) {
          text(' ');
          s.ranop = random(1, 5);
          text(' ');
          s.ranop2 = random(6, 10);
          text(' ');
          s.stoproll = true;
          text(' ');
        }
        if (s.ranop === 1) {
          text(' ');
          t.opname = 'FELICIA MARK';
          text(' ');
          t.opskill = 'Veteran';
          text(' ');
          t.opweapon = 'Staff';
          text(' ');
          t.opage = '22';
          text(' ');
          t.opreward = 300;
          text(' ');
          t.imgname = 'Soldiers/arena_11.png';
          text(' ');
        }
        if (s.ranop === 2) {
          text(' ');
          t.opname = 'LINN NYBERG';
          text(' ');
          t.opskill = 'Heroic';
          text(' ');
          t.opweapon = 'Sword';
          text(' ');
          t.opage = '28';
          text(' ');
          t.opreward = 900;
          text(' ');
          t.imgname = 'Soldiers/arena_12.png';
          text(' ');
        }
        if (s.ranop === 3) {
          text(' ');
          t.opname = 'ADRIANA ELI';
          text(' ');
          t.opskill = 'Heroic';
          text(' ');
          t.opweapon = 'Sword';
          text(' ');
          t.opage = '33';
          text(' ');
          t.opreward = 1100;
          text(' ');
          t.imgname = 'Soldiers/arena_13.png';
          text(' ');
        }
        if (s.ranop === 4) {
          text(' ');
          t.opname = 'RAVEN';
          text(' ');
          t.opskill = 'Legendary';
          text(' ');
          t.opweapon = 'Power Katana';
          text(' ');
          t.opage = '19';
          text(' ');
          t.opreward = 3000;
          text(' ');
          t.imgname = 'Soldiers/arena_14.png';
          text(' ');
        }
        if (s.ranop === 5) {
          text(' ');
          t.opname = 'SOFIA NUMAGE';
          text(' ');
          t.opskill = 'Ordinary';
          text(' ');
          t.opweapon = 'Sword';
          text(' ');
          t.opage = '25';
          text(' ');
          t.opreward = 200;
          text(' ');
          t.imgname = 'Soldiers/arena_15.png';
          text(' ');
        }
        if (s.ranop2 === 6) {
          text(' ');
          t.opname2 = 'DAINARA MARK';
          text(' ');
          t.opskill2 = 'Ordinary';
          text(' ');
          t.opweapon2 = 'Sword';
          text(' ');
          t.opage2 = '20';
          text(' ');
          t.opreward2 = 150;
          text(' ');
          t.imgname2 = 'Soldiers/arena_21.png';
          text(' ');
        }
        if (s.ranop2 === 7) {
          text(' ');
          t.opname2 = 'LARA HIGGS';
          text(' ');
          t.opskill2 = 'Heroic';
          text(' ');
          t.opweapon2 = 'Staff';
          text(' ');
          t.opage2 = '23';
          text(' ');
          t.opreward2 = 800;
          text(' ');
          t.imgname2 = 'Soldiers/arena_22.png';
          text(' ');
        }
        if (s.ranop2 === 8) {
          text(' ');
          t.opname2 = 'FIREFLY';
          text(' ');
          t.opskill2 = 'Veteran';
          text(' ');
          t.opweapon2 = 'Fists';
          text(' ');
          t.opage2 = '27';
          text(' ');
          t.opreward2 = 600;
          text(' ');
          t.imgname2 = 'Soldiers/arena_23.png';
          text(' ');
        }
        if (s.ranop2 === 9) {
          text(' ');
          t.opname2 = 'RADIANCE';
          text(' ');
          t.opskill2 = 'Heroic';
          text(' ');
          t.opweapon2 = 'Sledgehammer';
          text(' ');
          t.opage2 = '24';
          text(' ');
          t.opreward2 = 1200;
          text(' ');
          t.imgname2 = 'Soldiers/arena_24.png';
          text(' ');
        }
        if (s.ranop2 === 10) {
          text(' ');
          t.opname2 = 'DARK PEARL';
          text(' ');
          t.opskill2 = 'Legendary';
          text(' ');
          t.opweapon2 = 'Power Axe';
          text(' ');
          t.opage2 = '22';
          text(' ');
          t.opreward2 = 2800;
          text(' ');
          t.imgname2 = 'Soldiers/arena_25.png';
          text(' ');
        }
        if (t.npc.melee <= 25) {
          t.opreward += 100;
        }
        if (t.npc.melee >= 50) {
          t.opreward -= 400;
        }
        if (t.npc.melee >= 90) {
          t.opreward -= 400;
        }
        if (t.npc.melee >= 110) {
          t.opreward -= 200;
        }
        if (t.npc.str >= 50) {
          t.opreward -= 200;
        }
        if (t.npc.dex >= 60) {
          t.opreward -= 100;
        }
        if (t.npc.meleeweapon === 'fists') {
          t.opreward += 200;
        }
        if (t.npc.meleeweapon === 'fists' && t.opweapon === 'Power Katana') {
          t.opreward += 600;
        }
        if (t.opreward <= 50) {
          t.opreward = 50;
        }
        if (t.npc.melee <= 25) {
          t.opreward2 += 50;
        }
        if (t.npc.melee >= 50) {
          t.opreward2 -= 400;
        }
        if (t.npc.melee >= 90) {
          t.opreward2 -= 400;
        }
        if (t.npc.melee >= 110) {
          t.opreward2 -= 200;
        }
        if (t.npc.str >= 50) {
          t.opreward2 -= 200;
        }
        if (t.npc.dex >= 60) {
          t.opreward2 -= 100;
        }
        if (t.npc.meleeweapon === 'fists') {
          t.opreward2 += 200;
        }
        if (t.npc.meleeweapon === 'fists' && t.opweapon2 === 'Power Axe') {
          t.opreward2 += 400;
        }
        if (t.opreward2 <= 50) {
          t.opreward2 = 50;
        }
        el('div', { class: 'row' }, () => {
          el('div', { class: 'vendorleft' }, () => {
            image(s.imgpath + '' + t.imgname);
            html('<div class="tex6px"><br></div>');
            el('div', { class: 'introchofilled lefttex' }, () => {
              html('<div class="tex6px"><br></div>');
              el('center', {}, () => {
                el('strong', {}, () => {
                  show(t.opname, '_opname');
                });
              });
              html(
                '<div class="vsmalltex"><hr color="black"></div><div class="tex6px"><br></div><strong>' +
                  'Skill: </strong> ',
              );
              show(t.opskill, '_opskill');
              html('<br><strong>Weapon:</strong> ');
              show(t.opweapon, '_opweapon');
              html('<br><strong>Age:</strong> ');
              show(t.opage, '_opage');
              html('<br><strong>Reward: </strong> $');
              show(t.opreward, '_opreward');
              html('<br>');
            });
            html('<div class="tex6px"><br></div>');
            el('div', { class: 'ulsmall' }, () => {
              link('Select', 'Arena', () => {
                s.slaveround = 1;
                s.arop = s.ranop;
                s.reward = t.opreward;
                s.introd = true;
              });
            });
          });
          el('div', { class: 'vendorleft' }, () => {
            image(s.imgpath + '' + t.imgname2);
            html('<div class="tex6px"><br></div>');
            el('div', { class: 'introchofilled lefttex' }, () => {
              html('<div class="tex6px"><br></div>');
              el('center', {}, () => {
                el('strong', {}, () => {
                  show(t.opname2, '_opname2');
                });
              });
              html(
                '<div class="vsmalltex"><hr color="black"></div><div class="tex6px"><br></div><strong>' +
                  'Skill: </strong> ',
              );
              show(t.opskill2, '_opskill2');
              html('<br><strong>Weapon:</strong> ');
              show(t.opweapon2, '_opweapon2');
              html('<br><strong>Age:</strong> ');
              show(t.opage2, '_opage2');
              html('<br><strong>Reward: </strong> $');
              show(t.opreward2, '_opreward2');
              html('<br>');
            });
            html('<div class="tex6px"><br></div>');
            el('div', { class: 'ulsmall' }, () => {
              link('Select', 'Arena', () => {
                s.slaveround = 1;
                s.arop = s.ranop2;
                s.reward = t.opreward2;
                s.introd = true;
              });
            });
          });
        });
        el('div', { class: 'storybottom' }, () => {
          el('div', { class: 'ulsmall' }, () => {
            link('Reroll', 'Arena', () => {
              s.stoproll = false;
            });
          });
        });
      }
      text(' ');
    }
    text(' ');
    if (s.slaveround >= 1) {
      text(' ');
      t.event = true;
      text(' ');
      s.skillroll = random(1, 105);
      text(' ');
      s.chance = t.npc.melee;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 5;
      text(' ');
      if (t.npc.str >= 50) {
        s.chance += 10;
      }
      text(' ');
      if (t.npc.str <= 39) {
        s.chance -= 10;
      }
      text(' ');
      if (t.npc.dex >= 70) {
        s.chance += 10;
      }
      text(' ');
      if (t.npc.dex <= 39) {
        s.chance -= 10;
      }
      text(' ');
      if (t.npc.traitpure <= 24) {
        s.chance += 10;
      }
      text(' ');
      if (t.npc.traitpure >= 75) {
        s.chance -= 15;
      }
      text(' ');
      if (t.npc.kind >= 75) {
        s.chance -= 15;
      }
      text(' ');
      if (t.npc.traitsub >= 50) {
        s.chance -= 15;
      }
      text(' ');
      if (t.npc.traitbrawler >= 1) {
        s.chance += 10;
      }
      text(' ');
      if (t.npc.traitaggro >= 51) {
        s.chance += 10;
      }
      text(' ');
      if (t.npc.traitaggro <= 48) {
        s.chance -= 15;
      }
      text(' ');
      if (t.npc.willpower >= 40) {
        s.chance += 15;
      }
      text(' ');
      if (t.npc.willpower >= 80) {
        s.chance += 5;
      }
      text(' ');
      if (t.npc.traittough <= 24) {
        s.chance -= 15;
      }
      text(' ');
      if (t.npc.traittough >= 70) {
        s.chance += 5;
      }
      text(' ');
      if (t.npc.traittough >= 90) {
        s.chance += 5;
      }
      text(' ');
      if (t.npc.traitwarrior >= 50) {
        s.chance += 15;
      }
      text(' ');
      if (t.npc.willpower >= 30 && t.npc.traitrel === 4) {
        s.chance += 5;
      }
      text(' ');
      if (t.npc.willpower >= 30 && t.npc.traitrel === 9) {
        s.chance += 5;
      }
      text(' ');
      if (t.npc.girlid === 22) {
        s.chance += 15;
      }
      text('  ');
      if (t.npc.girlid === 201) {
        s.chance += 5;
      }
      text('  ');
      if (t.npc.girlid === 207) {
        s.chance += 15;
      }
      text('  ');
      if (t.npc.health <= 19) {
        s.chance -= 20;
      }
      text(' ');
      if (t.npc.health <= 49) {
        s.chance -= 10;
      }
      text(' ');
      if (s.diff >= 3) {
        s.chance -= 10;
      }
      text(' ');
      if (s.arop === 1) {
        s.chance -= 10;
        t.wpfactor = 1;
        t.opname = 'Felicia';
        s.infl = 20;
        text(' ');
      }
      text(' ');
      if (s.arop === 2) {
        s.chance -= 20;
        t.wpfactor = 3;
        t.opname = 'Linn';
        s.infl = 30;
        text(' ');
      }
      text(' ');
      if (s.arop === 3) {
        s.chance -= 25;
        t.wpfactor = 3;
        t.opname = 'Adriana';
        s.infl = 35;
        text(' ');
      }
      text(' ');
      if (s.arop === 4) {
        s.chance -= 95;
        t.wpfactor = 6;
        t.opname = 'Raven';
        s.infl = 80;
        text(' ');
      }
      text(' ');
      if (s.arop === 5) {
        t.wpfactor = 3;
        t.opname = 'Sofia';
        s.infl = 10;
        text(' ');
      }
      text(' ');
      if (s.arop === 6) {
        s.chance += 9;
        t.wpfactor = 3;
        t.opname = 'Dainara';
        s.infl = 5;
        text(' ');
      }
      text(' ');
      if (s.arop === 7) {
        s.chance -= 20;
        t.wpfactor = 1;
        t.opname = 'Lara';
        s.infl = 25;
        text(' ');
      }
      text(' ');
      if (s.arop === 8) {
        s.chance -= 28;
        t.wpfactor = 0;
        t.opname = 'Firefly';
        s.infl = 30;
        text(' ');
      }
      text(' ');
      if (s.arop === 9) {
        s.chance -= 25;
        t.wpfactor = 5;
        t.opname = 'Radiance';
        s.infl = 35;
        text(' ');
      }
      text(' ');
      if (s.arop === 10) {
        s.chance -= 85;
        t.wpfactor = 6;
        t.opname = 'Dark Pearl';
        s.infl = 70;
        text(' ');
      }
      text(' ');
      if (t.wpfactor === 0 && t.npc.meleeweapon !== 'fists') {
        s.chance += 10;
      }
      text(' ');
      if (t.wpfactor >= 2 && t.npc.meleeweapon === 'fists') {
        s.chance -= 12;
      }
      text(' ');
      if (s.twomoons === true) {
        s.chance += 15;
      }
      text(' ');
      if (t.wpfactor >= 6 && t.npc.meleeweapon !== 'powerkatana') {
        s.chance -= 10;
      }
      text(' ');
      if (t.wpfactor <= 2 && t.npc.meleeweapon === 'sword') {
        s.chance += 5;
      }
      text(' ');
      if (t.wpfactor !== 6 && t.npc.meleeweapon === 'powerkatana') {
        s.chance += 15;
      }
      text(' ');
      if (s.outcome === 2) {
        s.chance += 30;
      }
      text(' ');
      if (s.outcome === 1) {
        s.chance -= 15;
      }
      text(' ');
      if (t.npc.girlid === 213) {
        s.infl *= 3;
      }
      text(' ');
      if (s.arop === 7 && t.npc.girlid === 2) {
        s.chance += 15;
      }
      text(' ');
      if (s.arop === 10 && t.npc.melee <= 49) {
        text(' ');
        if (t.npc.girlid === 1 || t.npc.girlid === 6 || t.npc.girlid === 16) {
          s.chance -= 10;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.slaveround === 1 && s.introd === true) {
      text(' ');
      t.ran = random(1, 5);
      text(' ');
      t.ran2 = random(1, 9);
      text(' ');
      t.npc.battles += 1;
      text('  ');
      if (setup.raanaModuleEnabledV16146('child_development')) {
        setup.raanaChildSpecArenaCombat(t.npc);
      }
      text(' ');
      if (t.ran === 1) {
        show(t.opname, '_opname');
        text(
          " enters the arena first, and bathes in the cacophony of Crystal Hills' cheering crowd. You can hear in the cries of Ikaanos' finest that they want nothing other than blood, gore and girls crying out in agony today.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "The two Gladiatrix walk out and on to the arena floor, with the cheer of a blood-craving crowd filling the air around them. It's an almost dreamy atmosphere as ",
        );
        show(t.npc.girlname, '_npc.girlname');
        text(" positions herself in the western end of the arena, while studying her opponent's every movement.");
      }
      text(' ');
      if (t.ran === 3) {
        show(t.opname, '_opname');
        text(' is already standing in the western parts of the arena, glaring hatefully against ');
        show(t.npc.girlname, '_npc.girlname');
        text(' as she walks out from the eastern door. Everything, the cheering crowd, the mad laughter from ');
        show(t.opname, '_opname');
        text(', suggest that this might become an unusually bloody fight.');
      }
      text(' ');
      if (t.ran === 4) {
        text(
          'The two girls walk out simultaneously, from the bottom of the arena, to the roar of a hungry crowd that wants nothing more than to watch the two girls beating each other to two fleshy pulps. This will be an unpleasant scenario. At least for the loser. ',
        );
      }
      text(' ');
      if (t.ran === 5) {
        if (s.arop === 10 || s.arop === 4) {
          text('The crowd roars as one of their absolute favorites, the feared ');
          show(t.opname, '_opname');
          text(', walks out from the eastern door. The girl positions herself ten yards away from ');
          show(t.npc.girlname, '_npc.girlname');
          text(', glaring confidently at her opponent.');
        } else {
          show(t.npc.girlname, '_npc.girlname');
          text(' walks out first, greeting the gore-hungry crowd with raised arms. A moment later, ');
          show(t.opname, '_opname');
          text(
            ' walks out from the western door, and the two girls position themselves a couple of yards away from each other.',
          );
        }
      }
      text(' ');
      if (t.ran2 === 8) {
        html('<br><br>');
        el('strong', {}, () => {
          text('THE TWO MOONS smile at ');
          show(t.npc.girlname, '_npc.girlname');
          text(' today. Her chance roll has been boosted by a noticeable amount (+15).');
        });
        text(' ');
        s.twomoons = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.slaveround === 1 && s.introd !== true) {
      text(' ');
      delete s.introd;
      text(' ');
      t.ran = random(1, 5);
      text(' ');
      t.ran2 = random(1, 3);
      text('  ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        if (t.ran === 1) {
          show(t.opname, '_opname');
          text(' is all over ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ' in a second, but your slave successfully defends herself from the flurry of strikes before launching into a violent counter attack that leaves her opponent severely injured.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          show(t.opname, '_opname');
          text(' studies ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            " for a couple of seconds before launching into a deadly strike that is both deafening and surprisingly violent. But the gladiatrix misses and your slave is able to smite the back of her opponent's head, leaving her dazed and confused as the fighting continues.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          show(t.npc.girlname, '_npc.girlname');
          text(' spots an opportunity and launches out in a successful strike that throws ');
          show(t.opname, '_opname');
          text(
            ' on the ground. Her dazed opponent is quickly back on her feet and the fighting continues to the cheers of a bloodthirsty crowd. ',
          );
          t.npc.health -= 3;
        }
        text(' ');
        if (t.ran === 4) {
          show(t.npc.girlname, '_npc.girlname');
          text(' takes the initiative and launches herself towards her opponent. ');
          show(t.opname, '_opname');
          text(
            ' dodges her first, second and third attack, but fails to parry the forth, which leaves a nasty wound that paints the sand red underneath her feet.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          show(t.opname, '_opname');
          text(' fails to parry an incoming strike from ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            ', who gains the initiative and hammers her opponent with a series of deadly blows. The crowd cheers as the two women scream out loud, like two mother cats fighting over territory.',
          );
        }
        html('<br><br>');
        if (t.npc.melee >= 50) {
          text('  ');
          if (t.ran2 === 1) {
            text(
              "Your fighter showcases her professional weapon skills, making everyone aware that she's not to be trifled with.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "There's no doubt about your fighter's professional skills. She handles her weapon like a maid handles the broomstick, leaving every spectator impressed.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Your fighter uses her weapon with ease and professionalism, leaving every spectator impressed.');
          }
          text(' ');
        } else {
          text('  ');
          if (t.ran2 === 1) {
            text(
              "Your fighter is indeed lucky as she's a long way off from handling her weapons professionally. A trained warrior can instantly recognize that ",
            );
            show(t.npc.girlnames, '_npc.girlnames');
            text(" skills are lackluster – she's stiff, and holding her feet too close to each other. ");
            t.npc.health -= 5;
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              'Your fighter impresses the spectators with her quick initiative, but her weapon skills are still in need of some serious polishing.',
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Your fighter is close to winning, but that's probably more due to luck and mindset, since her weapon skills are still a bit lackluster.",
            );
          }
          text(' ');
        }
        html(
          '<br><br><strong>' +
            "Your slave's quick initiative and favorable tactics provide an improved Chance Bonus for the final round!</strong>" +
            ' ',
        );
        s.outcome = 2;
        text(' ');
        t.npc.tempstamina -= 10;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br>');
        t.npc.health -= 15;
        t.npc.tempstamina -= 12;
        if (t.ran === 1) {
          show(t.opname, '_opname');
          text(' quickly takes the initiative and is all over ');
          show(t.npc.girlname, '_npc.girlname');
          text(
            " in a matter of seconds. You're not impressed by your slave's choice of tactics, as she both fails to parry incoming blows or execute any successful counterattacks. The only ones cheering is Crystal Hills crowd, who've got a frenzied taste for female blood.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          show(t.npc.girlname, '_npc.girlname');
          text(' takes the initiative but stumbles and falls before the mercy of ');
          show(t.opname, '_opname');
          text(
            ", who shows her no form of leniency. A terrible strike, that leaves your slave's slender legs soaked in blood, prevents her from making a successful counter attack, and ",
          );
          show(t.opname, '_opname');
          text(' uses that moment to grind the poor girl down with a series of strikes. ');
          t.npc.health -= 5;
        }
        text(' ');
        if (t.ran === 3) {
          show(t.npc.girlname, '_npc.girlname');
          html(
            " launches forward but receives a terrible blow to her head that'll leave her permanently disfigured <strong>" +
              '(Beauty -1)</strong>. ',
          );
          t.npc.beauty -= 1;
          text(' And the scene that follows is nothing other than pure agony to watch, at least for ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(' team. ');
          show(t.opname, '_opname');
          text(
            " manhandles the poor girl with a series of strikes that splatters blood all over the hot sand, and your slave's erratic dodges and movements leave a red pattern that zig-zags all over the arena. Listening to the crowd's deafening cheer feels like a dagger moving through your spine, and you have to bury your face in your hands, not wanting to watch the scene taking place in front of you.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          show(t.opname, '_opname');
          text(' takes the initiative right away and strikes high in order to destroy ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(
            ' chances of even getting close to executing an attack of her own. One strike hits her on the side of the head, another jolts her right arm with a flash of pain and a third causes her to fall back on her ass, to the laughter and cheers of a bloodhungry crowd.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          show(t.opname, '_opname');
          text(' comes close to nailing this fight right from the start as she hits ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(' legs with such force that your slave is thrown to the ground. ');
          show(t.npc.girlnames, '_npc.girlnames');
          html(
            " terrible cries tell you that something's broken <strong>(DEXTERITY –1)</strong>" +
              ' as she tries to get back up to her feet. ',
          );
          t.npc.dex -= 1;
        }
        html('<br><br>');
        if (t.npc.melee >= 50) {
          text('  ');
          if (t.ran2 === 1) {
            text(
              "Your fighter's impressive skills are of no help right now. Not even all the training in the world could make up for a mistake in a situation like this.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "You sigh due to your fighter's unacceptable sloppiness. Her skills are good, you know that, but of no help after performing this poorly. Too bad that half of Crystal Hills are here watching her unprofessional debacle.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Your fighter's skills should be better than this, and you sigh deeply over her unacceptable performance today. Maybe she needs some additional discipline after this is over.",
            );
          }
          text(' ');
        } else {
          text('  ');
          if (t.ran2 === 1) {
            text(
              "You suspect that your fighter's lackluster skills have cost her, and created this unfortunate situation. Training her properly in close combat would probably prevent outcomes like this in the future. ",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "You know that your fighter's melee skills need some polishing, and this is a painful example of why that is so. ",
            );
            t.npc.health -= 5;
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'You, and around 3500 other spectators, spot several mistakes in the way your fighter handles herself in close combat, and you understand that she still needs some serious training before even getting close to calling herself a professional fighter.',
            );
          }
          text(' ');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlnames, '_npc.girlnames');
          text(' failed tactics give her a noticeable penalty for the final round!');
        });
        text(' ');
        s.outcome = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.slaveround === 2) {
      text(' ');
      t.ran = random(1, 4);
      text(' ');
      t.npc.tempstamina -= 5;
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        t.npc.health -= 5;
        t.npc.warfame += 1;
        if (s.infl >= 20 && t.npc.warfame <= 399) {
          text(' ');
          t.mfame = s.infl;
          t.mfame *= 0.1;
          t.mfame = Math.round(t.mfame);
          text(' ');
          if (t.mfame >= 1) {
            t.npc.warfame += t.mfame;
          }
          text(' ');
        }
        if (t.npc.health <= 10) {
          t.npc.health = 10;
        }
        if (t.npc.tempstamina <= 10) {
          t.npc.tempstamina = 10;
        }
        if (t.npc.killed >= 0) {
          text(' ');
          t.npc.killed += 1;
          text(' ');
        }
        if (s.outcome === 1) {
          text(' ');
          if (t.ran === 1) {
            text('But then something happens! ');
            show(t.opname, '_opname');
            text(' stumbles and ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              " moves sideways and executes a perfect strike right over her opponent's neck. The startled woman, who was so close to winning, falls down with her spine severely injured.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "But the Two Moons seem to smile upon you! Your slave suddenly gets back on her feet and thrusts a mauling blow that connects with her opponent's head, causing the startled female to fall back like a timber log before losing consciousness.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'Through stout determination, and with pulsating, adrenaline-soaked veins, your slave turns the tide of battle and strikes her opponent right between her legs, causing the startled woman to fall to the sand and curl up into a fetal position. Mr. ',
            );
            show(s.pcLastName, '$pcLastName');
            text(
              ' will bring home the prize-money today, as his bloodied and exhausted slave raises her arms in victory to the cheering crowd.',
            );
          }
          text(' ');
          if (t.ran >= 4) {
            text('Then suddenly, something happens. ');
            show(t.opname, '_opname');
            text(', confident in her victory, raises her arms in just the wrong moment, giving ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              " the chance to retaliate. And she shows no mercy towards her sister Gladiatrix, who's dealt two powerful blows to her head before falling down unconscious into the hot sand. ",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('And the humiliation continues, all up until the end. Your fighter dominates ');
            show(t.opname, '_opname');
            text(
              ' and is finally able to force her down onto the hot sand, where the startled woman surrenders by throwing away her sword.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'It feels like watching a grown woman playing with her little sister as your skilled warrior continues to dominate ',
            );
            show(t.opname, '_opname');
            text('. The battle comes to an end when ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              " finally deals a serious blow to her opponent's head, causing the beaten Gladiatrix to fall unconscious down into the red-stained sand.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            show(t.opname, '_opname');
            text(
              " makes one final counterattack. But it's not enough to break through your fighter's stout defense, and she's able to finish her opponent with a bashing blow to the back of her head.",
            );
          }
          text(' ');
          if (t.ran >= 4) {
            text(
              "Your warrior continues to dominate her opponent as the seconds pass and she's never in any serious danger. ",
            );
            show(t.opname, '_opname');
            text(' finally falls unconscious after a series of heavy blows against her armored chest.');
          }
          text(' ');
        }
        html('<br><br>');
        el('center', {}, () => {
          el('div', { class: 'green' }, () => {
            el('div', { class: 'blink_me' }, () => {
              el('strong', {}, () => {
                show(t.npc.girlname, '_npc.girlname');
                text(' has won the battle!');
              });
            });
            html('<br><br> +');
            show(s.reward, '$reward');
            html(' dollars added to inventory!<br> +');
            show(s.infl, '$infl');
            html(' Influence!<br>');
            s.cash += s.reward;
            if (s.infl !== undefined) {
              s.credit += s.infl;
            }
            s.slwon += 1;
            s.justfight = 1;
            t.ran = random(1, 5);
            if (
              setup.raanaTeenGrowthAttemptV1608(
                t.npc,
                'willpower',
                t.npc.willpower <= 69 && t.ran >= 4,
                true,
                t.npc.willpower,
                70,
              )
            ) {
              t.npc.willpower += 1;
            }
            if (
              setup.raanaTeenGrowthAttemptV1608(t.npc, 'melee', t.npc.melee < 90 && t.ran === 1, true, t.npc.melee, 90)
            ) {
              html('<br><br>');
              show(t.npc.girlnames, '_npc.girlnames');
              text(' Melee skill has increased (+1)!');
              t.npc.melee += 1;
            }
          });
        });
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        t.npc.health = 2;
        text(' ');
        t.npc.tempstamina = 5;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.outcome === 1) {
          text(' ');
          if (t.ran === 1) {
            text('And if just continues going downhill from there. ');
            show(t.opname, '_opname');
            text(' completely dominates the fight and pushes ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              ' to the other side of the arena before dealing a lethal blow to her side, leaving her incapacitated.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            show(t.npc.girlname, '_npc.girlname');
            text(' is not even close to dominating ');
            show(t.opname, '_opname');
            text(
              ', who plays with her opponent for a couple of minutes before dealing an incapacitating blow to her right side.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'Your slave pulls herself closer and closer to the brink of defeat before receiving a final, deafening blow to the side of her head, which leaves her lying unconscious, with her face buried in the hot sand. ',
            );
          }
          text(' ');
          if (t.ran >= 4) {
            show(t.npc.girlnames, '_npc.girlnames');
            text(' heaving chest and sweaty legs run around like a scared rabbit before ');
            show(t.opname, '_opname');
            text(
              ' deals a final blow to the side of her chest. You watch in terror as your slave stumbles down toward the ground, like a falling timber log. It remains there, looking like a lifeless heap of flesh.',
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('But the once almost certain outcome changes completely after ');
            show(t.opname, '_opname');
            text(' deals a hard blow to ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(
              " head, causing your slave to stumble and fall to the ground. She's unable to get back to her feet and one final strike to her left arm leaves her lying incapacitated in the sand. The crowd roars, obviously amused over the sudden turn of events.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('The line between victory and defeat is thin. ');
            show(t.npc.girlname, '_npc.girlname');
            text(", almost certain she's won this match, fails to parry an incoming blow from ");
            show(t.opname, '_opname');
            text(
              ', which leaves her severely dazed. She receives another three well-placed strikes and stumbles to the ground, defeated and incapacitated.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('As ');
            show(t.npc.girlname, '_npc.girlname');
            text(" prepares to end this fight with a well-placed strike to her opponent's head, ");
            show(t.opname, '_opname');
            text(' launches a surprise attack that hits your slave right in the groin. Startled and in severe pain, ');
            show(t.npc.girlname, '_npc.girlname');
            text(' backs away and receives another flurry of strikes that throws her down on the ground. ');
            show(t.opname, '_opname');
            text(' is there, quickly, to finish the fight by knocking your brave fighter unconscious.');
          }
          text(' ');
          if (t.ran >= 4) {
            show(t.opname, '_opname');
            text(' returns to the fight with rejuvenated strength and surprises ');
            show(t.npc.girlname, '_npc.girlname');
            text(
              " with an aggressiveness that pushes her back. The two girls exchange blows and parry each other's strikes before ",
            );
            show(t.opname, '_opname');
            text(' lands a perfect hit on ');
            show(t.npc.girlnames, '_npc.girlnames');
            text(' throat, causing your unfortunate slave to stumble to the ground, gasping for air.');
          }
          text(' ');
        }
        html('<br><br>');
        el('center', {}, () => {
          el('div', { class: 'red' }, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(' has lost the fight! ');
          });
          html('<br><br><div class="tex17px"><strong>INJURIES SUSTAINED</strong></div>');
          s.sllost += 1;
          s.justfight = 0;
          t.ran = random(1, 5);
          t.ran2 = random(1, 10);
          t.dexloss = 0;
          t.strloss = 1;
          t.beuloss = 0;
          if (t.ran === 1) {
            t.dexloss += 1;
          }
          if (t.ran2 === 1) {
            t.beuloss += 1;
          }
          if (s.arop === 7 && t.npc.girlid === 2 && t.npc.dex >= 30 && s.skillroll >= 60) {
            t.dexloss += 1;
          }
          html('<strong>STRENGTH:</strong> -');
          show(t.strloss, '_strloss');
          html('.<br>');
          if (t.dexloss >= 1) {
            html('<strong>DEXTERITY:</strong> -');
            show(t.dexloss, '_dexloss');
            html('<br>');
            t.npc.dex -= 1;
          }
          text(' ');
          if (t.beuloss >= 1) {
            html('<strong>BEAUTY:</strong> -');
            show(t.beuloss, '_beuloss');
            html('<br>');
            t.npc.beauty -= 1;
          }
          text(' ');
          t.npc.str -= 1;
          text(' ');
          t.ran = random(1, 5);
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(t.npc, 'melee', t.npc.melee < 70 && t.ran === 1, true, t.npc.melee, 70)
          ) {
            html('<br>');
            show(t.npc.girlnames, '_npc.girlnames');
            html(' <strong>Melee skill</strong> has increased by one point, however!');
            t.npc.melee += 1;
          }
        });
      }
      text(' ');
      t.showfinal = true;
      text(' ');
      s.slavefought = 1;
      text(' ');
      delete s.slavefighting;
      text(' ');
      delete s.slaveround;
      text(' ');
      t.showafterpic = true;
      text(' ');
      delete s.reward;
      text(' ');
      delete s.twomoons;
      text('  ');
    }
    text('  ');
  }
  html('<br>');
}
