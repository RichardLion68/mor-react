// Migrated from Twine passage "KeyComb" (tags: nobr).
import { goto, onEvent, s, t, tags, text } from '../../api';

export const meta = { name: 'KeyComb', tags: ['nobr'] };

export default function p_KeyComb() {
  if (s.action === 0) {
    text(' ');
    if (s.round === 1) {
      t.pos = s.pos;
      t.rangedequip = s.rangedequip;
      if (s.masterhealth >= 1) {
        t.csok = true;
      }
      if (s.mctraitpac >= 75) {
        t.csok = false;
      }
      if (s.noammo === true) {
        t.ammoout = true;
      }
    }
    text(' ');
    if (s.round === 2) {
      t.pos = s.cs1_pos;
      if (s.cs1_rweapon !== 'none') {
        t.rangedequip = true;
      }
      if (s.cs1_health >= 1 && s.cslot1 >= 1) {
        t.csok = true;
      }
    }
    text(' ');
    if (s.round === 3) {
      t.pos = s.cs2_pos;
      if (s.cs2_rweapon !== 'none') {
        t.rangedequip = true;
      }
      if (s.cs2_health >= 1 && s.cslot2 >= 1) {
        t.csok = true;
      }
    }
    text(' ');
    if (s.round === 4) {
      t.pos = s.cs3_pos;
      if (s.cs3_rweapon !== 'none') {
        t.rangedequip = true;
      }
      if (s.cs3_health >= 1 && s.cslot3 >= 1) {
        t.csok = true;
      }
    }
    text(' ');
    if (s.round === 5) {
      t.pos = s.cs4_pos;
      if (s.cs4_rweapon !== 'none') {
        t.rangedequip = true;
      }
      if (s.cs4_health >= 1 && s.cslot4 >= 1) {
        t.csok = true;
      }
    }
    text('    ');
    if (s.round === 1 && s.meleeequip !== true) {
      t.nostrike = true;
    }
    text(' ');
    onEvent(
      'keyup',
      () => {
        text(' ');
      },
      {
        which: [
          [
            [70],
            () => {
              text(' /% the F key %/ ');
              if (s.round <= 5 && t.csok === true && t.ammoout !== true && s.stoploop !== true && s.isincomb === true) {
                text(' ');
                if (t.rangedequip === true && t.pos <= 2) {
                  text('     ');
                  if (!tags().includes('menu')) {
                    text(' /% avoid menu loop %/         ');
                    goto('NewCombatSimulator');
                    text(' ');
                    s.action = 1;
                    text(' ');
                    s.curpos = 2;
                    text('      ');
                    s.stoploop = true;
                    text(' ');
                    if (s.round === 1) {
                      s.pos = 2;
                    }
                    text(' ');
                    if (s.round === 2) {
                      s.cs1_pos = 2;
                    }
                    text(' ');
                    if (s.round === 3) {
                      s.cs2_pos = 2;
                    }
                    text(' ');
                    if (s.round === 4) {
                      s.cs3_pos = 2;
                    }
                    text(' ');
                    if (s.round === 5) {
                      s.cs4_pos = 2;
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.rangedequip === true && t.pos === 3 && s.isincomb === true) {
                  text('     ');
                  if (!tags().includes('menu')) {
                    text(' /% avoid menu loop %/         ');
                    goto('NewCombatSimulator');
                    text(' ');
                    s.action = 1;
                    text(' ');
                    s.curpos = 2;
                    text('      ');
                    s.stoploop = true;
                    text(' ');
                  }
                  text(' ');
                }
                text('     ');
              }
              text('                        ');
              t.cstest = t.csok;
              text('        ');
            },
          ],
          [
            [83],
            () => {
              text(' /% the S key %/         ');
              if (!tags().includes('menu')) {
                text(' /% avoid menu loop %/     ');
                if (
                  s.round <= 5 &&
                  t.csok === true &&
                  t.pos === 3 &&
                  s.stoploop !== true &&
                  s.isincomb === true &&
                  t.nostrike === undefined
                ) {
                  text('      ');
                  goto('NewCombatSimulator');
                  text(' ');
                  s.action = 1;
                  text(' ');
                  s.curpos = 3;
                  text('      ');
                  s.stoploop = true;
                  text(' ');
                }
                text(' ');
              }
              text('             ');
            },
          ],
        ],
      },
    );
    text('  ');
  }
  if (s.round <= 5 && s.retreatrounds === undefined) {
    text(' ');
    onEvent(
      'keyup',
      () => {
        text(' ');
      },
      {
        which: [
          [
            [49],
            () => {
              text(' /% the 1 key %/     ');
              if (!tags().includes('menu')) {
                text(' /% avoid menu loop %/     ');
                if (s.enemy1_state >= 1 && s.action === 1 && s.stoploop !== true && s.isincomb === true) {
                  text('         ');
                  goto('NewCombatSimulator');
                  text('         ');
                  s.calc = 1;
                  text('         ');
                  s.action = 2;
                  text('         ');
                  s.action1 = false;
                  text('         ');
                  s.hits = true;
                  text('         ');
                  s.rem = 1;
                  text('              ');
                  s.stoploop = true;
                  text('     ');
                }
                text('          ');
              }
              text('      ');
            },
          ],
          [
            [50],
            () => {
              text(' /% the 2 key %/     ');
              if (!tags().includes('menu')) {
                text(' /% avoid menu loop %/         ');
                if (s.enemy2_state >= 1 && s.action === 1 && s.stoploop !== true && s.isincomb === true) {
                  text('               ');
                  goto('NewCombatSimulator');
                  text('               ');
                  s.calc = 2;
                  text('         ');
                  s.action = 2;
                  text('         ');
                  s.hits = true;
                  text('         ');
                  s.rem = 2;
                  text('                         ');
                  s.stoploop = true;
                  text('     ');
                }
                text('  ');
              }
              text(' ');
            },
          ],
          [
            [51],
            () => {
              text(' /% the 3 key %/     ');
              if (!tags().includes('menu')) {
                text(' /% avoid menu loop %/       ');
                if (s.enemy3_state >= 1 && s.action === 1 && s.stoploop !== true && s.isincomb === true) {
                  text('               ');
                  s.calc = 3;
                  text('         ');
                  s.action = 2;
                  text('         ');
                  s.hits = true;
                  text('         ');
                  s.rem = 3;
                  text('                            ');
                  goto('NewCombatSimulator');
                  text('            ');
                  s.stoploop = true;
                  text('     ');
                }
                text('  ');
              }
              text(' ');
            },
          ],
          [
            [52],
            () => {
              text(' /% the 4 key %/     ');
              if (!tags().includes('menu')) {
                text(' /% avoid menu loop %/       ');
                if (s.enemy4_state >= 1 && s.action === 1 && s.stoploop !== true && s.isincomb === true) {
                  text('               ');
                  goto('NewCombatSimulator');
                  text('               ');
                  s.calc = 4;
                  text('         ');
                  s.action = 2;
                  text('         ');
                  s.hits = true;
                  text('         ');
                  s.rem = 4;
                  text('                       ');
                  s.stoploop = true;
                  text('     ');
                }
                text('  ');
              }
              text(' ');
            },
          ],
          [
            [53],
            () => {
              text(' /% the 5 key %/     ');
              if (!tags().includes('menu')) {
                text(' /% avoid menu loop %/       ');
                if (s.enemy5_state >= 1 && s.action === 1 && s.stoploop !== true && s.isincomb === true) {
                  text('               ');
                  goto('NewCombatSimulator');
                  text('               ');
                  s.calc = 5;
                  text('         ');
                  s.action = 2;
                  text('         ');
                  s.hits = true;
                  text('         ');
                  s.rem = 5;
                  text('                 ');
                  s.stoploop = true;
                  text('     ');
                }
                text('  ');
              }
              text(' ');
            },
          ],
          [
            [54],
            () => {
              text(' /% the 6 key %/     ');
              if (!tags().includes('menu')) {
                text(' /% avoid menu loop %/       ');
                if (s.enemy6_state >= 1 && s.action === 1 && s.stoploop !== true && s.isincomb === true) {
                  text('               ');
                  goto('NewCombatSimulator');
                  text('               ');
                  s.calc = 6;
                  text('         ');
                  s.action = 2;
                  text('         ');
                  s.hits = true;
                  text('         ');
                  s.rem = 6;
                  text('                 ');
                  s.stoploop = true;
                  text('     ');
                }
                text('  ');
              }
              text(' ');
            },
          ],
        ],
      },
    );
    text(' ');
  }
  onEvent(
    'keyup',
    () => {
      text(' ');
    },
    {
      which: [
        [
          [32],
          () => {
            text(' /% the SPACE key %/     ');
            if (!tags().includes('menu')) {
              text(' /% avoid menu loop %/ ');
              if (s.round === 12 && s.stoploop !== true && s.action <= 98 && s.isincomb === true) {
                text('         ');
                goto('NewCombatSimulator');
                text('    ');
                s.round = 1;
                s.action = 0;
                text('         ');
                s.stoploop = true;
                text('     ');
              }
              text(' ');
            }
            text(' ');
          },
        ],
      ],
    },
  );
  onEvent(
    'keyup',
    () => {
      text(' ');
    },
    {
      which: [
        [
          [32],
          () => {
            text(' /% the SPACE key %/     ');
            if (!tags().includes('menu')) {
              text(' /% avoid menu loop %/ ');
              if (s.round === 6 && s.stoploop !== true && s.action <= 98 && s.isincomb === true) {
                text('         ');
                goto('NewCombatSimulator');
                text('    ');
                s.round = 7;
                s.calc = 0;
                s.enemyhits = true;
                text('         ');
                s.stoploop = true;
                text('     ');
              }
              text(' ');
            }
            text(' ');
          },
        ],
      ],
    },
  );
  onEvent(
    'keyup',
    () => {
      text(' ');
    },
    {
      which: [
        [
          [67],
          () => {
            text(' /% the C key %/     ');
            if (!tags().includes('menu')) {
              text(' /% avoid menu loop %/ ');
              if (t.pos !== 3 && s.stoploop !== true && t.csok === true && s.isincomb === true) {
                text(' ');
                s.action = 3;
                text(' ');
                s.move = true;
                text(' ');
                if (s.round === 1) {
                  s.pos = 3;
                }
                text(' ');
                if (s.round === 2) {
                  s.cs1_pos = 3;
                }
                text(' ');
                if (s.round === 3) {
                  s.cs2_pos = 3;
                }
                text(' ');
                if (s.round === 4) {
                  s.cs3_pos = 3;
                }
                text(' ');
                if (s.round === 5) {
                  s.cs4_pos = 3;
                }
                text('         ');
                goto('NewCombatSimulator');
                text('         ');
                s.stoploop = true;
                text('     ');
              }
              text(' ');
            }
            text(' ');
          },
        ],
      ],
    },
  );
  onEvent(
    'keyup',
    () => {
      text(' ');
    },
    {
      which: [
        [
          [32],
          () => {
            text(' /% the SPACE key %/     ');
            if (!tags().includes('menu')) {
              text(' /% avoid menu loop %/ ');
              if (
                s.round <= 5 &&
                s.stoploop !== true &&
                s.action <= 98 &&
                s.isincomb === true &&
                s.retreatrounds === undefined
              ) {
                text('         ');
                goto('NewCombatSimulator');
                text(' ');
                s.round += 1;
                text('         ');
                s.stoploop = true;
                text('     ');
              }
              text(' ');
            }
            text(' ');
          },
        ],
      ],
    },
  );
  onEvent(
    'keyup',
    () => {
      text(' ');
    },
    {
      which: [
        [
          [81],
          () => {
            text(' /% the Q - AIM key %/     ');
            if (!tags().includes('menu')) {
              text(' /% avoid menu loop %/ ');
              if (s.round <= 5 && t.cs_se.aim === 0 && s.isincomb === true) {
                text('         ');
                goto('NewCombatSimulator');
                text(' ');
                t.cs_se.aim = 1;
                text(' ');
                t.cs_se.pattack = 0;
                text(' ');
                s.round += 1;
                text('         ');
                s.stoploop = true;
                text('     ');
              }
              text(' ');
            }
            text(' ');
          },
        ],
      ],
    },
  );
  onEvent(
    'keyup',
    () => {
      text(' ');
    },
    {
      which: [
        [
          [69],
          () => {
            text(' /% the E (power strike) key %/     ');
            if (!tags().includes('menu')) {
              text(' /% avoid menu loop %/ ');
              if (s.round <= 5 && t.cs_se.pattack === 0 && s.isincomb === true && s.action <= 0) {
                text('         ');
                goto('NewCombatSimulator');
                text(' ');
                t.cs_se.pattack = 1;
                text(' ');
                t.cs_se.aim = 0;
                text('         ');
                s.stoploop = true;
                text('     ');
              }
              text(' ');
            }
            text(' ');
          },
        ],
      ],
    },
  );
  if (s.newweapons !== true) {
    text(' ');
    onEvent(
      'keyup',
      () => {
        text(' ');
      },
      {
        which: [
          [
            [65],
            () => {
              text(' /% the A (change left) key %/     ');
              if (!tags().includes('menu')) {
                text(' /% avoid menu loop %/ ');
                if (
                  s.round === 1 &&
                  s.wheel >= 2 &&
                  s.specom !== 1 &&
                  s.action !== 2 &&
                  s.action !== 99 &&
                  s.action !== 100 &&
                  s.action !== 1 &&
                  s.stoploop !== true &&
                  s.isincomb === true
                ) {
                  text('         ');
                  goto('NewCombatSimulator');
                  text('         ');
                  s.wheel -= 1;
                  text('         ');
                  s.minus = true;
                  text('         ');
                  s.stoploop = true;
                  text('     ');
                }
                text(' ');
              }
              text(' ');
            },
          ],
        ],
      },
    );
    text(' ');
    onEvent(
      'keyup',
      () => {
        text(' ');
      },
      {
        which: [
          [
            [68],
            () => {
              text(' /% the D (change right) key %/     ');
              if (!tags().includes('menu')) {
                text(' /% avoid menu loop %/ ');
                if (
                  s.round === 1 &&
                  t.rightend !== true &&
                  s.specom !== 1 &&
                  s.action !== 2 &&
                  s.action !== 99 &&
                  s.action !== 100 &&
                  s.action !== 1 &&
                  s.stoploop !== true &&
                  s.isincomb === true
                ) {
                  text('         ');
                  goto('NewCombatSimulator');
                  text('         ');
                  s.wheel += 1;
                  text('         ');
                  s.plus = true;
                  text('         ');
                  s.stoploop = true;
                  text('     ');
                }
                text(' ');
              }
              text(' ');
            },
          ],
        ],
      },
    );
    text(' ');
  } else {
    text('  ');
    if (s.wheelnw1 === undefined) {
      s.wheelnw1 = 0;
    }
    text(' ');
    onEvent(
      'keyup',
      () => {
        text(' ');
      },
      {
        which: [
          [
            [68],
            () => {
              text(' /% the D (change weapon top right down) key %/     ');
              if (!tags().includes('menu')) {
                text(' /% avoid menu loop %/ ');
                if (
                  s.round === 1 &&
                  s.specom !== 1 &&
                  s.action !== 2 &&
                  s.action !== 99 &&
                  s.action !== 100 &&
                  s.action !== 1 &&
                  s.stoploop !== true &&
                  s.isincomb === true
                ) {
                  text('         ');
                  goto('NewCombatSimulator');
                  text('                  ');
                  s.wheelnw1 += 1;
                  text('                  ');
                  if (s.wheelnw1 === 1) {
                    s.activeweapon = s.mcwpslot1;
                  }
                  text('         ');
                  if (s.wheelnw1 === 2) {
                    s.activeweapon = s.mcwpslot2;
                  }
                  text('         ');
                  if (s.wheelnw1 === 3) {
                    s.activeweapon = s.mcwpslot3;
                  }
                  text('         ');
                  if (s.wheelnw1 === 4) {
                    s.activeweapon = s.mcwpslot4;
                  }
                  text('         ');
                  if (s.wheelnw1 >= 5) {
                    s.activeweapon = s.mcwpslot1;
                    s.wheelnw1 = 1;
                  }
                  text(' ');
                  if (s.activeweapon === 0) {
                    s.activeweapon = 'fists';
                  }
                  text('                  ');
                  s.stoploop = true;
                  text('     ');
                }
                text(' ');
              }
              text(' ');
            },
          ],
        ],
      },
    );
    text(' ');
    onEvent(
      'keyup',
      () => {
        text(' ');
      },
      {
        which: [
          [
            [65],
            () => {
              text(' /% the A (bottom left up to right) key %/     ');
              if (!tags().includes('menu')) {
                text(' /% avoid menu loop %/ ');
                if (
                  s.round === 1 &&
                  s.specom !== 1 &&
                  s.action !== 2 &&
                  s.action !== 99 &&
                  s.action !== 100 &&
                  s.action !== 1 &&
                  s.stoploop !== true &&
                  s.isincomb === true
                ) {
                  text('         ');
                  goto('NewCombatSimulator');
                  text('                ');
                  s.wheelnw1 -= 1;
                  text('         ');
                  if (s.wheelnw1 <= 0) {
                    s.wheelnw1 = 4;
                    s.activeweapon = s.mcwpslot4;
                  }
                  text('         ');
                  if (s.wheelnw1 === 1) {
                    s.activeweapon = s.mcwpslot1;
                  }
                  text('         ');
                  if (s.wheelnw1 === 2) {
                    s.activeweapon = s.mcwpslot2;
                  }
                  text('         ');
                  if (s.wheelnw1 === 3) {
                    s.activeweapon = s.mcwpslot3;
                  }
                  text('         ');
                  if (s.wheelnw1 === 4) {
                    s.activeweapon = s.mcwpslot4;
                  }
                  text(' ');
                  if (s.activeweapon === 0) {
                    s.activeweapon = 'fists';
                  }
                  text(' ');
                  if (s.activeweapon === 0) {
                    s.activeweapon = 'fists';
                  }
                  text('         ');
                  s.stoploop = true;
                  text('     ');
                }
                text(' ');
              }
              text(' ');
            },
          ],
        ],
      },
    );
    text(' ');
  }
  delete s.stoploop;
}
