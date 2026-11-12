// Migrated from Twine passage "CombatEngine".
import { el, html, include, s, show, t, text } from '../../api';

export const meta = { name: 'CombatEngine', tags: [] };

export default function p_CombatEngine() {
  if (s.setstart === 1) {
    text(' ');
    if (s.cs1_state >= 1 && s.cs1_posb === 3) {
      s.cs1_pos = 3;
    }
    text(' ');
    if (s.cs2_state >= 1 && s.cs2_posb === 3) {
      s.cs2_pos = 3;
    }
    text(' ');
    if (s.cs3_state >= 1 && s.cs3_posb === 3) {
      s.cs3_pos = 3;
    }
    text(' ');
    if (s.cs4_state >= 1 && s.cs4_posb === 3) {
      s.cs4_pos = 3;
    }
    text(' ');
    delete s.setstart;
    text(' ');
  }
  if (s.combat === 175 && s.pallen === 10 && s.enemy2_health >= 10 && s.enemy2_health <= 190) {
    s.enemy2_health += 10;
  }
  if (s.combat === 190 && s.dengif === 99 && s.enemy3_health >= 3 && s.enemy3_health <= 190) {
    s.enemy3_health += 15;
  }
  if (s.combat === 190 && s.dengif === 99 && s.enemy2_health >= 3 && s.enemy2_health <= 290) {
    s.enemy2_health += 10;
  }
  if (s.combat === 190 && s.dengif === 99 && s.enemy4_health >= 3 && s.enemy4_health <= 290) {
    s.enemy4_health += 10;
  }
  if (s.combat === 190 && s.dengif === 99 && s.enemy5_health >= 3 && s.enemy5_health <= 190) {
    s.enemy5_health += 10;
  }
  if (s.combat === 190 && s.dengidiff === 4 && s.enemy3_health >= 10 && s.enemy3_health <= 170 && s.dengif === 14) {
    s.enemy3_health += 10;
  }
  if (s.combat === 183 && s.enemy2_health >= 10 && s.enemy2_health <= 200) {
    s.enemy2_health += 10;
  }
  html('<div class="vsmalltex"><br></div>');
  el('strong', {}, () => {
    el('em', {}, () => {
      el('center', {}, () => {
        if (s.round === 1) {
          text(' ');
          if (s.masterhealth >= 1) {
            text(' ');
            if (s.action === 0) {
              text('Select action! ');
              s.equipped = s.activeweapon;
              text(' ');
            }
            text(' ');
            if (s.action === 1) {
              text('Select target!');
            }
            text(' ');
            if (s.action === 2) {
              include('CombatRoll');
            }
            text('  ');
          } else {
            s.round = 2;
          }
          text(' ');
        }
        text(' ');
        if (s.round === 2) {
          text('  ');
          s.action3 = false;
          text(' ');
          if (s.cslot1 >= 1 && s.cs1_state >= 1) {
            text(' ');
            if (s.cs1_rweapon !== 'none') {
              text(' ');
              if (s.cs1_pos <= 2 || s.curpos <= 2) {
                text(' ');
                s.equipped = s.cs1_rweapon;
                text(' ');
              }
            } else {
              s.equipped = s.cs1_mweapon;
            }
            text(' ');
            if (s.curpos === 3) {
              text(' ');
              s.equipped = s.cs1_mweapon;
              text(' ');
            }
            text('  ');
            if (s.action === 2) {
              include('CombatRoll');
            }
            text('  ');
          } else {
            s.round = 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.round === 3) {
          text(' ');
          if (s.cslot2 >= 1 && s.cs2_state >= 1) {
            text(' ');
            if (s.cs2_rweapon !== 'none') {
              text(' ');
              if (s.cs2_pos <= 2 || s.curpos <= 2) {
                text(' ');
                s.equipped = s.cs2_rweapon;
                text(' ');
              }
            } else {
              s.equipped = s.cs2_mweapon;
            }
            text(' ');
            if (s.curpos === 3) {
              text(' ');
              s.equipped = s.cs2_mweapon;
              text(' ');
            }
            text(' ');
            if (s.action === 0) {
              text('Select ');
              show(s.cs2_name, '$cs2_name');
              text("'s action!");
            }
            text(' ');
            if (s.action === 1) {
              text('Select ');
              show(s.cs2_name, '$cs2_name');
              text("'s target!");
            }
            text(' ');
            if (s.action === 2) {
              include('CombatRoll');
            }
            text(' ');
            if (s.action === 3) {
              show(s.cs2_name, '$cs2_name');
              text(' runs toward the enemy and enters close combat!');
            }
            text(' ');
            if (s.action === 4) {
              show(s.cs2_name, '$cs2_name');
              text(' pulls back and enters a ranged combat position.');
            }
            text(' ');
          } else {
            s.round = 4;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.round === 4) {
          text(' ');
          if (s.cslot3 >= 1 && s.cs3_state >= 1) {
            text(' ');
            if (s.cs3_rweapon !== 'none') {
              text(' ');
              if (s.cs3_pos <= 2 || s.curpos <= 2) {
                text(' ');
                s.equipped = s.cs3_rweapon;
                text(' ');
              }
            } else {
              s.equipped = s.cs3_mweapon;
            }
            text(' ');
            if (s.curpos === 3) {
              text(' ');
              s.equipped = s.cs3_mweapon;
              text(' ');
            }
            text(' ');
            if (s.action === 0) {
              text('Select ');
              show(s.cs3_name, '$cs3_name');
              text("'s action!");
            }
            text(' ');
            if (s.action === 1) {
              text('Select ');
              show(s.cs3_name, '$cs3_name');
              text("'s target!");
            }
            text(' ');
            if (s.action === 2) {
              include('CombatRoll');
            }
            text(' ');
            if (s.action === 3) {
              show(s.cs3_name, '$cs3_name');
              text(' runs toward the enemy and enters close combat!');
            }
            text(' ');
            if (s.action === 4) {
              show(s.cs3_name, '$cs3_name');
              text(' pulls back and enters a ranged combat position.');
            }
            text(' ');
          } else {
            s.round = 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.round === 5) {
          text(' ');
          if (s.cslot4 >= 1 && s.cs4_state >= 1) {
            text(' ');
            if (s.cs4_rweapon !== 'none') {
              text(' ');
              if (s.cs4_pos <= 2 || s.curpos <= 2) {
                text(' ');
                s.equipped = s.cs4_rweapon;
                text(' ');
              }
            } else {
              s.equipped = s.cs4_mweapon;
            }
            text(' ');
            if (s.curpos === 3) {
              text(' ');
              s.equipped = s.cs4_mweapon;
              text(' ');
            }
            text(' ');
            if (s.action === 0) {
              text('Select ');
              show(s.cs4_name, '$cs4_name');
              text("'s action!");
            }
            text(' ');
            if (s.action === 1) {
              text('Select ');
              show(s.cs4_name, '$cs4_name');
              text("'s target!");
            }
            text(' ');
            if (s.action === 2) {
              include('CombatRoll');
            }
            text(' ');
            if (s.action === 3) {
              show(s.cs4_name, '$cs4_name');
              text(' runs toward the enemy and enters close combat!');
            }
            text(' ');
            if (s.action === 4) {
              show(s.cs4_name, '$cs4_name');
              text(' pulls back and enters a ranged combat position.');
            }
            text(' ');
          } else {
            s.round = 6;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.round === 6) {
          html(
            '<br><br><br><div class="tex10px"><br></div> PLAYER troops have exhausted all actions.<br>' +
              " Enemies' turn. ",
          );
        }
        text(' ');
        if (s.round === 7) {
          text(' ');
          if (s.enemy1_state >= 1) {
            text(' ');
            if (s.enemy1_poswant === 2) {
              s.enemy1_pos = 2;
              s.action = 2;
            }
            text('  ');
            if (s.enemy1_poswant === 3 && s.enemy1_pos === 3) {
              s.action = 2;
            }
            text(' ');
            if (s.enemy1_poswant === 3 && s.enemy1_pos !== 3) {
              s.enemy1_pos = 3;
              s.action = 3;
            }
            text('  ');
            if (s.action === 2) {
              include('CombatRoll');
            }
            text(' ');
          } else {
            s.round += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.round === 8) {
          text(' ');
          if (s.enemy2_state >= 1) {
            text(' ');
            if (s.enemy2_poswant === 2) {
              s.enemy2_pos = 2;
              s.action = 2;
            }
            text('  ');
            if (s.enemy2_poswant === 3 && s.enemy2_pos === 3) {
              s.action = 2;
            }
            text(' ');
            if (s.enemy2_poswant === 3 && s.enemy2_pos !== 3) {
              s.enemy2_pos = 3;
              s.action = 3;
            }
            text('  ');
            if (s.action === 2) {
              include('CombatRoll');
            }
            text(' ');
          } else {
            s.round += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.round === 9) {
          text(' ');
          if (s.enemy3_state >= 1) {
            text(' ');
            if (s.enemy3_poswant === 2) {
              s.enemy3_pos = 2;
              s.action = 2;
            }
            text('  ');
            if (s.enemy3_poswant === 3 && s.enemy3_pos === 3) {
              s.action = 2;
            }
            text(' ');
            if (s.enemy3_poswant === 3 && s.enemy3_pos !== 3) {
              s.enemy3_pos = 3;
              s.action = 3;
            }
            text('  ');
            if (s.action === 2) {
              include('CombatRoll');
            }
            text(' ');
          } else {
            s.round += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.round === 10) {
          text(' ');
          if (s.enemy4_state >= 1) {
            text(' ');
            if (s.enemy4_poswant === 2) {
              s.enemy4_pos = 2;
              s.action = 2;
            }
            text('  ');
            if (s.enemy4_poswant === 3 && s.enemy4_pos === 3) {
              s.action = 2;
            }
            text(' ');
            if (s.enemy4_poswant === 3 && s.enemy4_pos !== 3) {
              s.enemy4_pos = 3;
              s.action = 3;
            }
            text('  ');
            if (s.action === 2) {
              include('CombatRoll');
            }
            text(' ');
          } else {
            s.round += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.round === 11) {
          text(' ');
          if (s.enemy5_state >= 1) {
            text(' ');
            if (s.enemy5_poswant === 2) {
              s.enemy5_pos = 2;
              s.action = 2;
            }
            text('  ');
            if (s.enemy5_poswant === 3 && s.enemy5_pos === 3) {
              s.action = 2;
            }
            text(' ');
            if (s.enemy5_poswant === 3 && s.enemy5_pos !== 3) {
              s.enemy5_pos = 3;
              s.action = 3;
            }
            text('  ');
            if (s.action === 2) {
              include('CombatRoll');
            }
            text(' ');
          } else {
            s.round += 1;
            text(' ');
          }
          text(' ');
        }
        text('  ');
        if (s.noboxy === undefined) {
          text(' ');
          if (s.round >= 1 && s.round <= 6) {
            el('div', { class: 'enemyhead' }, () => {
              if (s.fo1 !== undefined) {
                show(s.fo1, '$fo1');
                text(' ');
                if (s.fo1inc === true) {
                  html('<div class="green"> INCAPACITATED!</div>');
                }
                if (s.fo1dead === true) {
                  html('<div class="red"> KILLED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.fo2 !== undefined) {
                show(s.fo2, '$fo2');
                text(' ');
                if (s.fo2inc === true) {
                  html('<div class="green"> INCAPACITATED!</div>');
                }
                if (s.fo2dead === true) {
                  html('<div class="red"> KILLED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.fo3 !== undefined) {
                show(s.fo3, '$fo3');
                text(' ');
                if (s.fo3inc === true) {
                  html('<div class="green"> INCAPACITATED!</div>');
                }
                if (s.fo3dead === true) {
                  html('<div class="red"> KILLED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.fo4 !== undefined) {
                show(s.fo4, '$fo4');
                text(' ');
                if (s.fo4inc === true) {
                  html('<div class="green"> INCAPACITATED!</div>');
                }
                if (s.fo4dead === true) {
                  html('<div class="red"> KILLED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.fo5 !== undefined) {
                show(s.fo5, '$fo5');
                text(' ');
                if (s.fo5inc === true) {
                  html('<div class="green"> INCAPACITATED!</div>');
                }
                if (s.fo5dead === true) {
                  html('<div class="red"> KILLED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.fo6 !== undefined) {
                show(s.fo6, '$fo6');
                text(' ');
                if (s.fo6inc === true) {
                  html('<div class="green"> INCAPACITATED!</div>');
                }
                if (s.fo6dead === true) {
                  html('<div class="red"> KILLED!</div>');
                }
                html('<br>');
              }
            });
          }
          text(' ');
          if (s.round >= 7 && s.round <= 12) {
            delete s.fo1;
            delete s.fo2;
            delete s.fo3;
            delete s.fo4;
            delete s.fo5;
            delete s.fo6;
            delete s.fo1dead;
            delete s.fo1inc;
            delete s.fo2dead;
            delete s.fo2inc;
            delete s.fo3dead;
            delete s.fo3inc;
            delete s.fo4dead;
            delete s.fo4inc;
            delete s.fo5dead;
            delete s.fo5inc;
            el('div', { class: 'enemyhead' }, () => {
              if (s.ene1 !== undefined) {
                show(s.ene1, '$ene1');
                text(' ');
                if (s.ene1inc === true) {
                  html('<div class="red"> INCAPACITATED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.ene2 !== undefined) {
                show(s.ene2, '$ene2');
                text(' ');
                if (s.ene2inc === true) {
                  html('<div class="red"> INCAPACITATED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.ene3 !== undefined) {
                show(s.ene3, '$ene3');
                text(' ');
                if (s.ene3inc === true) {
                  html('<div class="red"> INCAPACITATED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.ene4 !== undefined) {
                show(s.ene4, '$ene4');
                text(' ');
                if (s.ene4inc === true) {
                  html('<div class="red"> INCAPACITATED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.ene5 !== undefined) {
                show(s.ene5, '$ene5');
                text(' ');
                if (s.ene5inc === true) {
                  html('<div class="red"> INCAPACITATED!</div>');
                }
                html('<br>');
              }
            });
          }
          text('  ');
        } else {
          text(' ');
          if (s.round >= 1 && s.round <= 6) {
            el('div', { class: 'enemyhead2' }, () => {
              if (s.fo1 !== undefined) {
                show(s.fo1, '$fo1');
                text(' ');
                if (s.fo1inc === true) {
                  html('<div class="green"> INCAPACITATED!</div>');
                }
                if (s.fo1dead === true) {
                  html('<div class="red"> KILLED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.fo2 !== undefined) {
                show(s.fo2, '$fo2');
                text(' ');
                if (s.fo2inc === true) {
                  html('<div class="green"> INCAPACITATED!</div>');
                }
                if (s.fo2dead === true) {
                  html('<div class="red"> KILLED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.fo3 !== undefined) {
                show(s.fo3, '$fo3');
                text(' ');
                if (s.fo3inc === true) {
                  html('<div class="green"> INCAPACITATED!</div>');
                }
                if (s.fo3dead === true) {
                  html('<div class="red"> KILLED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.fo4 !== undefined) {
                show(s.fo4, '$fo4');
                text(' ');
                if (s.fo4inc === true) {
                  html('<div class="green"> INCAPACITATED!</div>');
                }
                if (s.fo4dead === true) {
                  html('<div class="red"> KILLED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.fo5 !== undefined) {
                show(s.fo5, '$fo5');
                text(' ');
                if (s.fo5inc === true) {
                  html('<div class="green"> INCAPACITATED!</div>');
                }
                if (s.fo5dead === true) {
                  html('<div class="red"> KILLED!</div>');
                }
                html('<br>');
              }
            });
          }
          text(' ');
          if (s.round >= 7 && s.round <= 12) {
            delete s.fo1;
            delete s.fo2;
            delete s.fo3;
            delete s.fo4;
            delete s.fo5;
            delete s.fo1dead;
            delete s.fo1inc;
            delete s.fo2dead;
            delete s.fo2inc;
            delete s.fo3dead;
            delete s.fo3inc;
            delete s.fo4dead;
            delete s.fo4inc;
            delete s.fo5dead;
            delete s.fo5inc;
            delete s.gatestate;
            delete s.gatedown;
            el('div', { class: 'enemyhead2' }, () => {
              if (s.ene1 !== undefined) {
                show(s.ene1, '$ene1');
                text(' ');
                if (s.ene1inc === true) {
                  html('<div class="red"> INCAPACITATED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.ene2 !== undefined) {
                show(s.ene2, '$ene2');
                text(' ');
                if (s.ene2inc === true) {
                  html('<div class="red"> INCAPACITATED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.ene3 !== undefined) {
                show(s.ene3, '$ene3');
                text(' ');
                if (s.en3inc === true) {
                  html('<div class="red"> INCAPACITATED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.ene4 !== undefined) {
                show(s.ene4, '$ene4');
                text(' ');
                if (s.ene4inc === true) {
                  html('<div class="red"> INCAPACITATED!</div>');
                }
                html('<br>');
              }
              text(' ');
              if (s.ene5 !== undefined) {
                show(s.ene5, '$ene5');
                text(' ');
                if (s.ene5inc === true) {
                  html('<div class="red"> INCAPACITATED!</div>');
                }
                html('<br>');
              }
            });
          }
          text(' ');
        }
        text(' ');
        if (s.round === 12) {
          html(
            '<br><br><br><div class="tex10px"><br></div> Enemies have exhausted all their actions. <br>' +
              'Your turn! ',
          );
        }
        if (s.round === 12) {
          text('  ');
          delete s.ene1;
          text(' ');
          delete s.ene2;
          text(' ');
          delete s.ene3;
          text(' ');
          delete s.ene4;
          text(' ');
          delete s.ene5;
          text(' ');
          delete s.ene1inc;
          text(' ');
          delete s.ene2inc;
          text(' ');
          delete s.ene3inc;
          text(' ');
          delete s.ene4inc;
          text(' ');
          delete s.ene5inc;
          text(' ');
          s.enemypos = 0;
          text(' ');
        }
      });
      el('strong', {}, () => {
        el('em', {}, () => {
          text(' ');
          if (s.round === 2) {
            t.csnow = s.cs1_id;
            t.csam = s.cs1_traitammo;
          }
          text(' ');
          if (s.round === 3) {
            t.csnow = s.cs2_id;
            t.csam = s.cs2_traitammo;
          }
          text(' ');
          if (s.round === 4) {
            t.csnow = s.cs3_id;
            t.csam = s.cs3_traitammo;
          }
          text(' ');
          if (s.round === 5) {
            t.csnow = s.cs4_id;
            t.csam = s.cs4_traitammo;
          }
          text('  ');
          if (s.round === 1) {
            t.cs_se = s.mc_se;
            if (s.masterhealth < s.mastermaxhealth) {
              t.healthlow = true;
            }
            t.curstr = s.masterstrength;
            t.curwill = s.masterwill;
          }
          text(' ');
          if (s.round === 2) {
            t.cs_se = s.cs1_se;
            if (s.cs1_health < s.cs1_maxh) {
              t.healthlow = true;
            }
            t.combatid = s.cs1_girlid;
            t.traitrel = s.cs1_rel;
            t.curstr = s.cs1_str;
            t.aff = s.cs1_aff;
            t.curwill = s.cs1_will;
          }
          text(' ');
          if (s.round === 3) {
            t.cs_se = s.cs2_se;
            if (s.cs2_health < s.cs2_maxh) {
              t.healthlow = true;
            }
            t.combatid = s.cs2_girlid;
            t.traitrel = s.cs2_rel;
            t.curstr = s.cs2_str;
            t.aff = s.cs2_aff;
            t.curwill = s.cs2_will;
          }
          text(' ');
          if (s.round === 4) {
            t.cs_se = s.cs3_se;
            if (s.cs3_health < s.cs3_maxh) {
              t.healthlow = true;
            }
            t.combatid = s.cs3_girlid;
            t.traitrel = s.cs3_rel;
            t.curstr = s.cs3_str;
            t.aff = s.cs3_aff;
            t.curwill = s.cs3_will;
          }
          text(' ');
          if (s.round === 5) {
            t.cs_se = s.cs4_se;
            if (s.cs4_health < s.cs4_maxh) {
              t.healthlow = true;
            }
            t.combatid = s.cs4_girlid;
            t.traitrel = s.cs4_rel;
            t.curstr = s.cs4_str;
            t.aff = s.cs4_aff;
            t.curwill = s.cs4_will;
          }
          text(' ');
          if (s.round === 1) {
            text(' ');
            t.cs_se = s.mc_se;
            text(' ');
            if (s.masterhealth < s.mastermaxhealth) {
              t.healthlow = true;
            }
            text(' ');
            t.curstr = s.masterstrength;
            text(' ');
            t.curwill = s.masterwill;
            text(' ');
            t.actnpc = -99;
            text(' ');
            t.ironorder = s.mctraitiron;
            text(' ');
          }
          text(' ');
          if (s.round === 2) {
            text(' ');
            t.cs_se = s.cs1_se;
            text(' ');
            if (s.cs1_health < s.cs1_maxh) {
              t.healthlow = true;
            }
            text(' ');
            t.combatid = s.cs1_girlid;
            text(' ');
            t.traitrel = s.cs1_rel;
            text(' ');
            t.curstr = s.cs1_str;
            text(' ');
            t.aff = s.cs1_aff;
            text(' ');
            t.curwill = s.cs1_will;
            text(' ');
            t.combatprow = s.cs1_combatprow;
            text(' ');
            t.actnpc = s.cs1_actnpc;
            text(' ');
            t.happiness = s.cs1_happiness;
            text(' ');
            t.rangedw = s.cs1_rweapon;
            text(' ');
            t.ironorder = s.cs1_traitiron;
            text(' ');
            t.traitstima = s.cs1_traitstima;
            text(' ');
          }
          text(' ');
          if (s.round === 3) {
            text(' ');
            t.cs_se = s.cs2_se;
            text(' ');
            if (s.cs2_health < s.cs2_maxh) {
              t.healthlow = true;
            }
            text(' ');
            t.combatid = s.cs2_girlid;
            text(' ');
            t.traitrel = s.cs2_rel;
            text(' ');
            t.curstr = s.cs2_str;
            text(' ');
            t.aff = s.cs2_aff;
            text(' ');
            t.curwill = s.cs2_will;
            text(' ');
            t.combatprow = s.cs2_combatprow;
            text(' ');
            t.actnpc = s.cs2_actnpc;
            text(' ');
            t.happiness = s.cs2_happiness;
            text(' ');
            t.rangedw = s.cs2_rweapon;
            text(' ');
            t.ironorder = s.cs2_traitiron;
            text(' ');
            t.traitstima = s.cs2_traitstima;
            text(' ');
          }
          text(' ');
          if (s.round === 4) {
            text(' ');
            t.cs_se = s.cs3_se;
            text(' ');
            if (s.cs3_health < s.cs3_maxh) {
              t.healthlow = true;
            }
            text(' ');
            t.combatid = s.cs3_girlid;
            text(' ');
            t.traitrel = s.cs3_rel;
            text(' ');
            t.curstr = s.cs3_str;
            text(' ');
            t.aff = s.cs3_aff;
            text(' ');
            t.curwill = s.cs3_will;
            text(' ');
            t.combatprow = s.cs3_combatprow;
            text(' ');
            t.actnpc = s.cs3_actnpc;
            text(' ');
            t.happiness = s.cs3_happiness;
            text(' ');
            t.rangedw = s.cs3_rweapon;
            text(' ');
            t.ironorder = s.cs3_traitiron;
            text(' ');
            t.traitstima = s.cs3_traitstima;
            text(' ');
          }
          text(' ');
          if (s.round === 5) {
            text(' ');
            t.cs_se = s.cs4_se;
            text(' ');
            if (s.cs4_health < s.cs4_maxh) {
              t.healthlow = true;
            }
            text(' ');
            t.combatid = s.cs4_girlid;
            text(' ');
            t.traitrel = s.cs4_rel;
            text(' ');
            t.curstr = s.cs4_str;
            text(' ');
            t.aff = s.cs4_aff;
            text(' ');
            t.curwill = s.cs4_will;
            text(' ');
            t.combatprow = s.cs4_combatprow;
            text(' ');
            t.actnpc = s.cs4_actnpc;
            text(' ');
            t.happiness = s.cs4_happiness;
            text(' ');
            t.rangedw = s.cs4_rweapon;
            text(' ');
            t.ironorder = s.cs4_traitiron;
            text(' ');
            t.traitstima = s.cs4_traitstima;
            text(' ');
          }
          text('   ');
          if (s.round <= 5 && t.combatid === 30 && t.aff >= 60 && s.equipped !== 'cybercannon') {
            text(' ');
            delete t.noammopack;
            text(' ');
            s.budok = true;
            text(' ');
            delete t.showam;
            text(' ');
          }
          text(' ');
          if (s.round === 1 || t.csam <= 0 || s.equipped === 'cybercannon' || t.noammopack === true) {
            t.showam = true;
          }
          text('  ');
          if (s.round <= 5 && t.combatid === 39) {
            text(' ');
            delete t.noammopack;
            text(' ');
            delete t.showam;
            text(' ');
          }
        });
      });
    });
  });
}
