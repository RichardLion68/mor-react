// Migrated from Twine passage "ComSounds".
import { audio, random, s, t, text, timed } from '../../api';

export const meta = { name: 'ComSounds', tags: [] };

export default function p_ComSounds() {
  if (s.sounds === true) {
    text(' ');
    if (s.incombatroom === true) {
      text(' ');
      audio(':playing', 'fadeoverto', 1, 0);
      text(' ');
      timed('0.5s', () => {
        text(' ');
        audio(':playing', 'stop');
        text(' ');
      });
      text(' ');
      timed('1s', () => {
        text(' ');
        if (s.wopos <= 99 && s.combat !== 197) {
          text(' ');
          if (s.weatherroll <= 5) {
            text(' ');
            audio('combat3', 'loop', 'volume', 0.8, 'play');
            text(' ');
          } else {
            text(' ');
            audio('combat1', 'loop', 'volume', 0.8, 'play');
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.combat === 197) {
            text(' ');
            audio('combat5', 'loop', 'volume', 0.8, 'play');
            text(' ');
          } else {
            text(' ');
            audio('combat2', 'loop', 'volume', 0.8, 'play');
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      delete s.incombatroom;
      text(' ');
    }
    text(' ');
    if (s.arenacrowd === true) {
      text(' ');
      audio('arenacrowd', 'play');
      text(' ');
      delete s.arenacrowd;
      text(' ');
    }
    text(' ');
    if (s.comestopost === true) {
      text(' ');
      audio(':playing', 'fadeoverto', 1, 0);
      text(' ');
      timed('1s', () => {
        text(' ');
        audio(':playing', 'stop');
        text(' ');
      });
      text(' ');
      if (s.lostcombat === true) {
        text(' ');
        timed('1.5s', () => {
          text(' ');
          audio('lostcombat', 'play');
          text(' ');
        });
        text(' ');
        delete s.lostcombat;
        text(' ');
      }
      text(' ');
      if (s.woncombat === true) {
        text(' ');
        timed('1.5s', () => {
          text(' ');
          audio('woncombat', 'volume', 0.8, 'play');
          text(' ');
          if (s.siren === true) {
            text(' ');
            audio('siren', 'volume', 2.5, 'play');
            text(' ');
          }
          text(' ');
        });
        text(' ');
        delete s.woncombat;
        text(' ');
      }
      text(' ');
      delete s.comestopost;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.effect === true) {
    text(' ');
    if (s.cydikar === true) {
      text(' ');
      audio('cydikar', 'volume', 2, 'play');
      text(' ');
    }
    text(' ');
    if (s.action === 2 || s.action === 99 || s.action === 100) {
      text(' ');
      if (s.hits === true || s.enemyhits === true) {
        text(' ');
        if (s.equipped === 'rifle') {
          text(' ');
          if (s.round === 1) {
            text(' ');
            audio('riflefire2', 'play');
            text(' ');
          } else if (s.round === 2) {
            text(' ');
            audio('riflefire', 'play');
            text(' ');
          } else if (s.round === 4) {
            text(' ');
            audio('riflefire3', 'play');
            text(' ');
          } else if (s.round === 8) {
            text(' ');
            audio('riflefire2', 'play');
            text(' ');
          } else if (s.round === 9) {
            text(' ');
            audio('riflefire', 'play');
            text(' ');
          } else {
            text(' ');
            audio('riflefire3', 'play');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.equipped === 'pistol') {
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            audio('pistolfiremiss', 'play');
            text(' ');
          } else {
            text(' ');
            audio('pistolfire', 'play');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.equipped === 'shotgun') {
          text(' ');
          audio('shotgunfire', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'automaticrifle' && s.enemyhits !== true) {
          text(' ');
          if (s.round <= 2) {
            text(' ');
            audio('556fire', 'volume', 1.2, 'play');
            text(' ');
          } else if (s.round <= 4) {
            text(' ');
            audio('556fire2', 'volume', 1.2, 'play');
            text(' ');
          } else {
            text(' ');
            audio('556fire', 'volume', 1.2, 'play');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.equipped === 'automaticrifle' && s.round === 7) {
          text(' ');
          audio('autofire', 'volume', 1.2, 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'automaticrifle' && s.round === 8) {
          text(' ');
          audio('556fire', 'volume', 1.2, 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'automaticrifle' && s.round >= 9) {
          text(' ');
          audio('556fire3', 'volume', 1.2, 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'crossbow') {
          text(' ');
          audio('crossbowfire', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'revolver') {
          text(' ');
          audio('revolverfire', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'prifle') {
          text(' ');
          audio('priflefire', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'rifle50') {
          text(' ');
          audio('rifle50fire', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'gl') {
          text(' ');
          audio('gl', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'neme') {
          text(' ');
          audio('neme', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'r55') {
          text(' ');
          audio('r55', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'cybercannon') {
          text(' ');
          audio('cybercannon', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'nspit') {
          text(' ');
          audio('nspit', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'coil') {
          text(' ');
          if (s.round <= 2) {
            text(' ');
            audio('coil', 'play');
            text(' ');
          } else if (s.round <= 3) {
            text(' ');
            audio('coil2', 'play');
            text(' ');
          } else if (s.round <= 4) {
            text(' ');
            audio('coil', 'play');
            text(' ');
          } else {
            text(' ');
            audio('coil3', 'play');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.equipped === 'machine40') {
          text(' ');
          if (s.round <= 8) {
            text(' ');
            audio('machine40', 'play');
            text(' ');
          } else {
            text(' ');
            audio('machine402', 'play');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.equipped === 'tank100') {
          text(' ');
          audio('tank100', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'minigun') {
          text(' ');
          audio('minigun', 'volume', 1.8, 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'psi') {
          text(' ');
          audio('psi', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'plasma') {
          text(' ');
          if (s.round === 7) {
            text(' ');
            audio('plasma5', 'play');
            text(' ');
          } else if (s.round === 8) {
            text(' ');
            audio('plasma2', 'play');
            text(' ');
          } else if (s.round === 9) {
            text(' ');
            audio('plasma', 'play');
            text(' ');
          } else if (s.round === 10) {
            text(' ');
            audio('plasma4', 'play');
            text(' ');
          } else if (s.round === 11) {
            text(' ');
            audio('plasma3', 'play');
            text(' ');
          } else {
            text(' ');
            audio('plasma2', 'play');
            text(' ');
          }
          text(' ');
        }
        text('  ');
        if (
          s.equipped === 'sword' ||
          s.equipped === 'powerkatana' ||
          s.equipped === 'dualpowerkatana' ||
          s.equipped === 'iceblade'
        ) {
          text(' ');
          if (s.round <= 4) {
            text(' ');
            audio('swordhit2', 'play');
            text(' ');
          } else if (s.round <= 7) {
            text(' ');
            audio('swordhit3', 'play');
            text(' ');
          } else if (s.round <= 9) {
            text(' ');
            audio('swordhit', 'play');
            text(' ');
          } else {
            text(' ');
            audio('swordhit2', 'play');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.equipped === 'waki') {
          text(' ');
          if (s.round <= 4) {
            text(' ');
            audio('waki1', 'play');
            text(' ');
          } else if (s.round <= 9) {
            text(' ');
            audio('waki2', 'play');
            text(' ');
          } else {
            text(' ');
            audio('waki1', 'play');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.equipped === 'gsword' || s.equipped === 'azuk') {
          text(' ');
          audio('heavysword', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'gaxe' || s.equipped === 'mal') {
          text(' ');
          audio('gaxe', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'sledge' || s.equipped === 'spear') {
          text(' ');
          audio('sledgehit', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'knife') {
          text(' ');
          audio('knifehit', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'staff' || s.equipped === 'ss') {
          text(' ');
          audio('staffhit', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'whipstick') {
          text(' ');
          audio('whiphit', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'natural') {
          text(' ');
          audio('claw', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'fists' && s.round >= 2 && s.round <= 4) {
          text(' ');
          audio('punch1', 'play');
          text(' ');
        }
        text(' ');
        if (s.equipped === 'fists') {
          text(' ');
          if (s.round === 1 || s.round >= 5) {
            text(' ');
            audio('punch2', 'play');
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event1 === true && s.masterhealth <= 0) {
        text(' ');
        timed('0.5s', () => {
          text(' ');
          audio('playerdie', 'play');
          text(' ');
        });
        text(' ');
        s.event1 = false;
        text(' ');
      }
      text(' ');
      if (s.event2 === true && s.cs1_health <= 0) {
        text(' ');
        if (s.cs1_sex === 1) {
          text(' ');
          timed('0.3s', () => {
            text(' ');
            audio('mercdie', 'play');
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          timed('0.3s', () => {
            text(' ');
            audio('girl1die', 'play');
            text(' ');
          });
          text(' ');
        }
        text(' ');
        s.event2 = false;
        text(' ');
      }
      text(' ');
      if (s.event3 === true && s.cs2_health <= 0) {
        text(' ');
        if (s.cs2_sex === 1) {
          text(' ');
          timed('0.3s', () => {
            text(' ');
            audio('mercdie', 'play');
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          timed('0.3s', () => {
            text(' ');
            audio('girl2die', 'play');
            text(' ');
          });
          text(' ');
        }
        text(' ');
        s.event3 = false;
        text(' ');
      }
      text(' ');
      if (s.event4 === true && s.cs3_health <= 0) {
        text(' ');
        if (s.cs3_sex === 1) {
          text(' ');
          timed('0.3s', () => {
            text(' ');
            audio('mercdie', 'play');
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          timed('0.3s', () => {
            text(' ');
            audio('girl1die', 'play');
            text(' ');
          });
          text(' ');
        }
        text(' ');
        s.event4 = false;
        text(' ');
      }
      text(' ');
      if (s.event5 === true && s.cs4_health <= 0) {
        text(' ');
        if (s.cs4_sex === 1) {
          text(' ');
          timed('0.3s', () => {
            text(' ');
            audio('mercdie', 'play');
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          timed('0.3s', () => {
            text(' ');
            audio('girl2die', 'play');
            text(' ');
          });
          text(' ');
        }
        text(' ');
        s.event5 = false;
        text(' ');
      }
      text(' ');
      t.rande = random(1, 4);
      text('  ');
      if (s.calc === 1 && s.enemy1_state <= 0) {
        t.enemytyp = s.enemy1_type;
        if (s.enemy1_sex === 'him') {
          t.sex = 1;
        } else {
          t.sex = 0;
        }
      }
      text(' ');
      if (s.calc === 2 && s.enemy2_state <= 0) {
        t.enemytyp = s.enemy2_type;
        if (s.enemy2_sex === 'him') {
          t.sex = 1;
        } else {
          t.sex = 0;
        }
      }
      text(' ');
      if (s.calc === 3 && s.enemy3_state <= 0) {
        t.enemytyp = s.enemy3_type;
        if (s.enemy3_sex === 'him') {
          t.sex = 1;
        } else {
          t.sex = 0;
        }
      }
      text(' ');
      if (s.calc === 4 && s.enemy4_state <= 0) {
        t.enemytyp = s.enemy4_type;
        if (s.enemy4_sex === 'him') {
          t.sex = 1;
        } else {
          t.sex = 0;
        }
      }
      text(' ');
      if (s.calc === 5 && s.enemy5_state <= 0) {
        t.enemytyp = s.enemy5_type;
        if (s.enemy5_sex === 'him') {
          t.sex = 1;
        } else {
          t.sex = 0;
        }
      }
      text(' ');
      if (t.enemytyp >= 0 && t.incombat === true) {
        text(' ');
        timed('0.4s', () => {
          text(' ');
          if (t.enemytyp === 20 || t.enemytyp === 75) {
            text(' ');
            audio('ghouldie', 'volume', 1.7, 'play');
            text(' ');
          } else if (t.enemytyp >= 49 && t.enemytyp <= 51) {
            text(' ');
            audio('wrooldie', 'volume', 1.7, 'play');
            text(' ');
          } else if (t.enemytyp === 59) {
            text(' ');
            audio('wrooldie', 'volume', 1.9, 'play');
            text(' ');
          } else if (t.enemytyp === 69) {
            text(' ');
            audio('wasp', 'play');
            text(' ');
          } else if (t.enemytyp === 99) {
            text(' ');
            audio('noxipededeath', 'play');
            text(' ');
          } else if (
            (t.enemytyp >= 100 && t.enemytyp <= 199) ||
            t.enemytyp === 73 ||
            t.enemytyp === 218 ||
            t.enemytyp === 219
          ) {
            text(' ');
            audio('monsterdie', 'play');
            text(' ');
          } else if (t.enemytyp === 93) {
            text(' ');
            audio('machinedie1', 'play');
            text('  ');
          } else if (t.enemytyp >= 70 && t.enemytyp <= 83) {
            text(' ');
            audio('dengidie', 'volume', 1.9, 'play');
            text('   ');
          } else if (t.sex === 1) {
            text(' ');
            if (t.rande === 1) {
              text(' ');
              audio('enemydie2', 'volume', 0.7, 'play');
              text('  ');
            } else if (t.rande === 2) {
              text(' ');
              audio('enemydie', 'volume', 0.7, 'play');
              text(' ');
            } else if (t.rande === 3) {
              text(' ');
              audio('enemydie3', 'volume', 0.7, 'play');
              text(' ');
            } else if (t.rande === 4) {
              text(' ');
              audio('enemydie4', 'volume', 0.7, 'play');
              text(' ');
            }
            text(' ');
          } else if (t.sex === 0) {
            text(' ');
            if (t.rande === 1) {
              text(' ');
              audio('girl1die', 'volume', 0.7, 'play');
              text(' ');
            } else if (t.rande === 2) {
              text(' ');
              audio('girl2die', 'volume', 0.7, 'play');
              text(' ');
            } else if (t.rande === 3) {
              text(' ');
              audio('girl3die', 'volume', 0.7, 'play');
              text(' ');
            } else if (t.rande === 4) {
              text(' ');
              audio('girl4die', 'volume', 0.7, 'play');
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      delete s.enemyhits;
      text(' ');
      delete s.hits;
      text(' ');
    }
    text(' ');
    if (s.take >= 1 && s.take <= 2) {
      text(' ');
      audio('equip', 'volume', 1.5, 'play');
      text(' ');
      delete s.take;
      text(' ');
    }
    text(' ');
    if (s.take === 3) {
      text(' ');
      audio('equip2', 'volume', 1.5, 'play');
      text(' ');
      delete s.take;
      text(' ');
    }
    text(' ');
    if (s.take === 4) {
      text(' ');
      audio('equip3', 'volume', 3.8, 'play');
      text(' ');
      delete s.take;
      text(' ');
    }
    text(' ');
    if (s.take >= 5) {
      text(' ');
      audio('money', 'volume', 1.5, 'play');
      text(' ');
      delete s.take;
      text(' ');
    }
    text(' ');
    if (s.crash === true) {
      text(' ');
      audio('crash', 'volume', 1.2, 'play');
      text(' ');
    }
    text('  ');
  }
  text(' ');
  delete s.crash;
  text(' ');
  delete s.cydikar;
  text(' ');
  delete s.take;
  text(' ');
  delete s.siren;
}
