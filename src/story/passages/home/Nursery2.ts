// Migrated from Twine passage "Nursery2" (tags: gray no-transition nobr).
import {
  action,
  capture,
  el,
  goto,
  hovertip,
  html,
  include,
  link,
  print,
  random,
  replace,
  s,
  setup,
  show,
  t,
  text,
  textbox,
  timed,
  values,
} from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'Nursery2', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Nursery2() {
  delete s.mychild;
  delete s.mother;
  delete s.addingchild;
  if (s.nursehappy === undefined) {
    s.nursehappy = 0;
  }
  s.nursepage = Math.max(1, Math.min(setup.raanaNurseryPagesV16143(), Math.floor(Number(s.nursepage) || 1)));
  include('GirlCheck');
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      if (s.nursecommand >= 1) {
        text(' ');
        s.stampoints -= 10;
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
      el('div', { class: 'row' }, () => {
        el('div', { class: 'slavesides' }, () => {
          html('<div class="headsign">Nursery</div>');
          if (s.namechild !== true) {
            html('<br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                html('<div class="signvendor">Nannies / Mannies</div>');
                t.nannynr = 0;
                t.nancor = 0;
                t.nankind = 0;
                t.nansmart = 0;
                t.nandis = 0;
                t.nanwar = 0;
                t.kids = 0;
                t.kidsnr = 0;
                t.job = 0;
                for (t.testkid of values(s.nursery)) {
                  text('     ');
                  if (t.testkid.state >= 1) {
                    text('    ');
                    t.kids += 1;
                    text('       ');
                    t.kidsnr += 1;
                    text('    ');
                  }
                  text('    ');
                }
                text('   ');
                for (t.nann of values(s.npc)) {
                  text(' ');
                  if (t.nann.title === 4) {
                    text(' ');
                    t.war = 0;
                    text(' ');
                    t.phys = 0;
                    text(' ');
                    t.cor = 0;
                    text(' ');
                    t.will = 0;
                    text(' ');
                    t.dis = 0;
                    text(' ');
                    t.int = 0;
                    text(' ');
                    t.edu = 0;
                    text(' ');
                    t.sur = 0;
                    text(' ');
                    if (t.nann.melee <= 24 || t.nann.ranged <= 24) {
                      t.war -= 1;
                    }
                    text(' ');
                    if (t.nann.melee >= 60 || t.nann.ranged >= 60) {
                      t.war += 3;
                    }
                    text(' ');
                    if (t.nann.melee >= 90 || t.nann.ranged >= 90) {
                      t.war += 2;
                    }
                    text(' ');
                    if (t.nann.dex <= 24 || t.nann.str <= 24) {
                      t.phys -= 1;
                    }
                    text(' ');
                    if (t.nann.dex >= 60 || t.nann.str >= 60) {
                      t.phys += 3;
                    }
                    text(' ');
                    if (t.nann.dex >= 90 || t.nann.str >= 90) {
                      t.phys += 2;
                    }
                    text(' ');
                    if (t.nann.likesadist <= 14 || t.nann.traitpure >= 75) {
                      t.cor -= 1;
                    }
                    text(' ');
                    if (t.nann.likesadist >= 60) {
                      t.cor += 3;
                    }
                    text(' ');
                    if (t.nann.willpower <= 14) {
                      t.will -= 1;
                    }
                    text(' ');
                    if (t.nann.willpower >= 60) {
                      t.will += 3;
                    }
                    text(' ');
                    if (t.nann.discipline <= 24) {
                      t.dis -= 1;
                    }
                    text(' ');
                    if (t.nann.discipline >= 60) {
                      t.dis += 3;
                    }
                    text(' ');
                    if (t.nann.int <= 24) {
                      t.int -= 1;
                    }
                    text(' ');
                    if (t.nann.int >= 60) {
                      t.int += 3;
                    }
                    text(' ');
                    if (t.nann.int >= 90) {
                      t.int += 2;
                    }
                    text(' ');
                    if (t.nann.tech <= 24 || t.nann.aca <= 24) {
                      t.edu -= 1;
                    }
                    text(' ');
                    if (t.nann.tech >= 60 || t.nann.aca >= 60) {
                      t.edu += 3;
                    }
                    text(' ');
                    if (t.nann.tech >= 90 || t.nann.aca >= 90) {
                      t.edu += 2;
                    }
                    text(' ');
                    if (t.nann.survival <= 24) {
                      t.sur -= 1;
                    }
                    text(' ');
                    if (t.nann.survival >= 60) {
                      t.sur += 3;
                    }
                    text(' ');
                    if (t.nann.survival >= 90) {
                      t.sur += 2;
                    }
                    text(' ');
                    hovertip(
                      () => {
                        html(' <strong>Combat school:</strong> ');
                        if (t.war >= 0) {
                          text('+');
                        }
                        show(t.war, '_war');
                        html('.<br><strong>Physical training:</strong> ');
                        if (t.phys >= 0) {
                          text('+');
                        }
                        show(t.phys, '_phys');
                        html('.<br><strong>Discipline:</strong> ');
                        if (t.dis >= 0) {
                          text('+');
                        }
                        show(t.dis, '_dis');
                        html('.<br><strong>Free thinking:</strong> ');
                        if (t.will >= 0) {
                          text('+');
                        }
                        show(t.will, '_will');
                        html('.<br><strong>Mental training:</strong> ');
                        if (t.int >= 0) {
                          text('+');
                        }
                        show(t.int, '_int');
                        html('.<br><strong>Education:</strong> ');
                        if (t.edu >= 0) {
                          text('+');
                        }
                        show(t.edu, '_edu');
                        html('.<br><strong>Corruption:</strong> ');
                        if (t.cor >= 0) {
                          text('+');
                        }
                        show(t.cor, '_cor');
                        html('.<br><strong>Adventures:</strong> ');
                        if (t.sur >= 0) {
                          text('+');
                        }
                        show(t.sur, '_sur');
                        html('.<br>');
                      },
                      () => {
                        el('div', { class: 'nurbox' }, () => {
                          show(t.nann.girlname, '_nann.girlname');
                          text(' ');
                          show(t.nann.last, '_nann.last');
                        });
                      },
                    );
                    text(' ');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'vendorleft' }, () => {
                html(
                  '<div class="signvendor">Atmospheres</div><div class="tex7px"><br></div><strong>' +
                    'COMBAT SCHOOL</strong><br>',
                );
                hovertip(
                  () => {
                    el('center', {}, () => {
                      html('<strong>Current:</strong> ');
                      show(s.nurq.war, '$nurq.war');
                      text('/100');
                    });
                    html('<br> Click to start session. <br><strong>Stamina points:</strong> ');
                    if (s.stampoints >= 11) {
                      text('-10.');
                    } else {
                      text('Exhausted!');
                    }
                    html('<br><strong>Time:</strong> ');
                    if (s.daycount <= 190) {
                      text('2 hours.');
                    } else {
                      text('Too late!');
                    }
                    text(' ');
                  },
                  () => {
                    text(' ');
                    action(
                      () => {
                        text(' ');
                        if (s.nurq.war <= 9) {
                          html('<div class="red">Very poor!</div>');
                        } else if (s.nurq.war <= 19) {
                          html('<div class="red">Inadequate</div>');
                        } else if (s.nurq.war <= 29) {
                          html('<div class="black">Infrequent</div>');
                        } else if (s.nurq.war <= 59) {
                          html('<div class="black">Organized</div>');
                        } else if (s.nurq.war <= 79) {
                          html('<div class="green">Superb</div>');
                        } else {
                          html('<div class="green">Excellent!</div>');
                        }
                        text(' ');
                      },
                      () => {
                        text(' ');
                        if (t.kidsnr >= 1 && s.stampoints >= 11 && s.daycount <= 190) {
                          text(' ');
                          goto('Nursery2');
                          text(' ');
                          s.nursecommand = 6;
                          text(' ');
                          s.nurq.war += 1;
                          text(' ');
                        }
                        text(' ');
                      },
                    );
                    text(' ');
                  },
                );
                html('<br><div class="tex5px"><br></div><strong>PHYSICAL TRAINING</strong><br>');
                hovertip(
                  () => {
                    el('center', {}, () => {
                      html('<strong>Current:</strong> ');
                      show(s.nurq.phys, '$nurq.phys');
                      text('/100');
                    });
                    html('<br> Click to start session. <br><strong>Stamina points:</strong> ');
                    if (s.stampoints >= 11) {
                      text('-10.');
                    } else {
                      text('Exhausted!');
                    }
                    html('<br><strong>Time:</strong> ');
                    if (s.daycount <= 190) {
                      text('2 hours.');
                    } else {
                      text('Too late!');
                    }
                    text(' ');
                  },
                  () => {
                    text(' ');
                    action(
                      () => {
                        text(' ');
                        if (s.nurq.phys <= 9) {
                          html('<div class="red">Very poor!</div>');
                        } else if (s.nurq.phys <= 19) {
                          html('<div class="red">Poor</div>');
                        } else if (s.nurq.phys <= 29) {
                          html('<div class="black">Infrequent</div>');
                        } else if (s.nurq.phys <= 59) {
                          html('<div class="black">Organized</div>');
                        } else if (s.nurq.phys <= 79) {
                          html('<div class="green">Superb</div>');
                        } else {
                          html('<div class="green">Excellent!</div>');
                        }
                        text(' ');
                      },
                      () => {
                        text(' ');
                        if (t.kidsnr >= 1 && s.stampoints >= 11 && s.daycount <= 190) {
                          text(' ');
                          goto('Nursery2');
                          text(' ');
                          s.nursecommand = 6;
                          text(' ');
                          s.nurq.phys += 1;
                          text(' ');
                        }
                        text(' ');
                      },
                    );
                    text(' ');
                  },
                );
                html('<br><div class="tex5px"><br></div><strong>DISCIPLINE</strong><br>');
                hovertip(
                  () => {
                    el('center', {}, () => {
                      html('<strong>Current:</strong> ');
                      show(s.nurq.dis, '$nurq.dis');
                      text('/100');
                    });
                    html('<br> Click to start session. <br><strong>Stamina points:</strong> ');
                    if (s.stampoints >= 11) {
                      text('-10.');
                    } else {
                      text('Exhausted!');
                    }
                    html('<br><strong>Time:</strong> ');
                    if (s.daycount <= 190) {
                      text('2 hours.');
                    } else {
                      text('Too late!');
                    }
                    text(' ');
                  },
                  () => {
                    text(' ');
                    action(
                      () => {
                        text(' ');
                        if (s.nurq.dis <= 9) {
                          html('<div class="red">Disorder!</div>');
                        } else if (s.nurq.dis <= 19) {
                          html('<div class="red">Poor</div>');
                        } else if (s.nurq.dis <= 29) {
                          html('<div class="black">Lacking</div>');
                        } else if (s.nurq.dis <= 59) {
                          html('<div class="black">Good</div>');
                        } else if (s.nurq.dis <= 79) {
                          html('<div class="green">Superb</div>');
                        } else {
                          html('<div class="green">Excellent!</div>');
                        }
                        text(' ');
                      },
                      () => {
                        text(' ');
                        if (t.kidsnr >= 1 && s.stampoints >= 11 && s.daycount <= 190) {
                          text(' ');
                          goto('Nursery2');
                          text(' ');
                          s.nursecommand = 6;
                          text(' ');
                          s.nurq.dis += 1;
                          text(' ');
                        }
                        text(' ');
                      },
                    );
                    text(' ');
                  },
                );
                html('<br><div class="tex5px"><br></div><strong>FREE THINKING</strong><br>');
                hovertip(
                  () => {
                    el('center', {}, () => {
                      html('<strong>Current:</strong> ');
                      show(s.nurq.will, '$nurq.will');
                      text('/100');
                    });
                    html('<br> Click to start session. <br><strong>Stamina points:</strong> ');
                    if (s.stampoints >= 11) {
                      text('-10.');
                    } else {
                      text('Exhausted!');
                    }
                    html('<br><strong>Time:</strong> ');
                    if (s.daycount <= 190) {
                      text('2 hours.');
                    } else {
                      text('Too late!');
                    }
                    text(' ');
                  },
                  () => {
                    text(' ');
                    action(
                      () => {
                        text(' ');
                        if (s.nurq.will <= 9) {
                          html('<div class="red">None!</div>');
                        } else if (s.nurq.will <= 19) {
                          html('<div class="red">Poor</div>');
                        } else if (s.nurq.will <= 29) {
                          html('<div class="black">Lacking</div>');
                        } else if (s.nurq.will <= 59) {
                          html('<div class="black">Frequent</div>');
                        } else if (s.nurq.will <= 79) {
                          html('<div class="green">Liberal</div>');
                        } else {
                          html('<div class="green">Enlightenment!</div>');
                        }
                        text(' ');
                      },
                      () => {
                        text(' ');
                        if (t.kidsnr >= 1 && s.stampoints >= 11 && s.daycount <= 190) {
                          text(' ');
                          goto('Nursery2');
                          text(' ');
                          s.nursecommand = 6;
                          text(' ');
                          s.nurq.will += 1;
                          text(' ');
                        }
                        text(' ');
                      },
                    );
                    text(' ');
                  },
                );
                html('<br><div class="tex5px"><br></div><strong>MENTAL TRAINING</strong><br>');
                hovertip(
                  () => {
                    el('center', {}, () => {
                      html('<strong>Current:</strong> ');
                      show(s.nurq.int, '$nurq.int');
                      text('/100');
                    });
                    html('<br> Click to start session. <br><strong>Stamina points:</strong> ');
                    if (s.stampoints >= 11) {
                      text('-10.');
                    } else {
                      text('Exhausted!');
                    }
                    html('<br><strong>Time:</strong> ');
                    if (s.daycount <= 190) {
                      text('2 hours.');
                    } else {
                      text('Too late!');
                    }
                    text(' ');
                  },
                  () => {
                    text(' ');
                    action(
                      () => {
                        text(' ');
                        if (s.nurq.int <= 9) {
                          html('<div class="red">None!</div>');
                        } else if (s.nurq.int <= 19) {
                          html('<div class="red">Poor</div>');
                        } else if (s.nurq.int <= 29) {
                          html('<div class="black">Lacking</div>');
                        } else if (s.nurq.int <= 59) {
                          html('<div class="black">Frequent</div>');
                        } else if (s.nurq.int <= 79) {
                          html('<div class="green">Superb</div>');
                        } else {
                          html('<div class="green">Excellent!</div>');
                        }
                        text(' ');
                      },
                      () => {
                        text(' ');
                        if (t.kidsnr >= 1 && s.stampoints >= 11 && s.daycount <= 190) {
                          text(' ');
                          goto('Nursery2');
                          text(' ');
                          s.nursecommand = 6;
                          text(' ');
                          s.nurq.int += 1;
                          text(' ');
                        }
                        text(' ');
                      },
                    );
                    text(' ');
                  },
                );
                html('<br><div class="tex5px"><br></div><strong>EDUCATION</strong><br>');
                hovertip(
                  () => {
                    el('center', {}, () => {
                      html('<strong>Current:</strong> ');
                      show(s.nurq.edu, '$nurq.edu');
                      text('/100');
                    });
                    html('<br> Click to start session. <br><strong>Stamina points:</strong> ');
                    if (s.stampoints >= 11) {
                      text('-10.');
                    } else {
                      text('Exhausted!');
                    }
                    html('<br><strong>Time:</strong> ');
                    if (s.daycount <= 190) {
                      text('2 hours.');
                    } else {
                      text('Too late!');
                    }
                    text(' ');
                  },
                  () => {
                    text(' ');
                    action(
                      () => {
                        text(' ');
                        if (s.nurq.edu <= 9) {
                          html('<div class="red">None!</div>');
                        } else if (s.nurq.edu <= 19) {
                          html('<div class="red">Poor</div>');
                        } else if (s.nurq.edu <= 29) {
                          html('<div class="black">Mediocre</div>');
                        } else if (s.nurq.edu <= 59) {
                          html('<div class="black">Frequent</div>');
                        } else if (s.nurq.edu <= 79) {
                          html('<div class="green">Superb</div>');
                        } else {
                          html('<div class="green">Excellent!</div>');
                        }
                        text(' ');
                      },
                      () => {
                        text(' ');
                        if (t.kidsnr >= 1 && s.stampoints >= 11 && s.daycount <= 190) {
                          text(' ');
                          goto('Nursery2');
                          text(' ');
                          s.nursecommand = 6;
                          text(' ');
                          s.nurq.edu += 1;
                          text(' ');
                        }
                        text(' ');
                      },
                    );
                    text(' ');
                  },
                );
                html('<br><div class="tex5px"><br></div><strong>CORRUPTION</strong><br>');
                hovertip(
                  () => {
                    el('center', {}, () => {
                      html('<strong>Current:</strong> ');
                      show(s.nurq.cor, '$nurq.cor');
                      text('/100');
                    });
                    html('<br> Click to start session. <br><strong>Stamina points:</strong> ');
                    if (s.stampoints >= 11) {
                      text('-10.');
                    } else {
                      text('Exhausted!');
                    }
                    html('<br><strong>Time:</strong> ');
                    if (s.daycount <= 190) {
                      text('2 hours.');
                    } else {
                      text('Too late!');
                    }
                    text(' ');
                  },
                  () => {
                    text(' ');
                    action(
                      () => {
                        text(' ');
                        if (s.nurq.cor <= 9) {
                          html('<div class="green">None!</div>');
                        } else if (s.nurq.cor <= 19) {
                          html('<div class="black">Non-existant</div>');
                        } else if (s.nurq.cor <= 29) {
                          html('<div class="black">Normal</div>');
                        } else if (s.nurq.cor <= 59) {
                          html('<div class="black">Frequent</div>');
                        } else if (s.nurq.cor <= 79) {
                          html('<div class="red">Degenerative</div>');
                        } else {
                          html('<div class="red">Massive!</div>');
                        }
                        text(' ');
                      },
                      () => {
                        text(' ');
                        if (t.kidsnr >= 1 && s.stampoints >= 11 && s.daycount <= 190) {
                          text(' ');
                          goto('Nursery2');
                          text(' ');
                          s.nursecommand = 6;
                          text(' ');
                          s.nurq.cor += 1;
                          text(' ');
                        }
                        text(' ');
                      },
                    );
                    text(' ');
                  },
                );
                html('<br><div class="tex5px"><br></div><strong>ADVENTURES</strong><br>');
                hovertip(
                  () => {
                    el('center', {}, () => {
                      html('<strong>Current:</strong> ');
                      show(s.nurq.sur, '$nurq.sur');
                      text('/100');
                    });
                    html('<br> Click to start an adventure! <br><strong>Stamina points:</strong> ');
                    if (s.stampoints >= 11) {
                      text('-10.');
                    } else {
                      text('Exhausted!');
                    }
                    html('<br><strong>Time:</strong> ');
                    if (s.daycount <= 190) {
                      text('2 hours.');
                    } else {
                      text('Too late!');
                    }
                    text(' ');
                  },
                  () => {
                    text(' ');
                    action(
                      () => {
                        text(' ');
                        if (s.nurq.sur <= 9) {
                          html('<div class="red">None!</div>');
                        } else if (s.nurq.sur <= 19) {
                          html('<div class="red">Infrequent</div>');
                        } else if (s.nurq.sur <= 29) {
                          html('<div class="black">Normal</div>');
                        } else if (s.nurq.sur <= 59) {
                          html('<div class="black">Frequent</div>');
                        } else if (s.nurq.sur <= 79) {
                          html('<div class="green">Very frequent</div>');
                        } else {
                          html('<div class="green">Daily!</div>');
                        }
                        text(' ');
                      },
                      () => {
                        text(' ');
                        if (t.kidsnr >= 1 && s.stampoints >= 11 && s.daycount <= 190) {
                          text(' ');
                          goto('Nursery2');
                          text(' ');
                          s.nursecommand = 8;
                          text(' ');
                          s.nurq.sur += 1;
                          text(' ');
                        }
                        text(' ');
                      },
                    );
                    text(' ');
                  },
                );
                html('<br><div class="tex5px"><br></div><br>');
                if (s.nursecommand >= 1) {
                  text('  ');
                  if (s.nursecommand === 1) {
                    html(' You spend roughly two hours entertaining and <br>playing with the ');
                    if (t.kids >= 2) {
                      text('kids');
                    } else {
                      text('child');
                    }
                    html(
                      ". It's exhausting but also a pretty fun experience. <br><br><li>-10 Stamina points.<br></li><li>" +
                        '+1 Happiness.<br></li>',
                    );
                    s.nursehappy += 1;
                  }
                  text(' ');
                  if (s.nursecommand === 2) {
                    html(' You spend roughly two hours <br>training the ');
                    if (t.kids >= 2) {
                      text('children');
                    } else {
                      text('child');
                    }
                    html(' in various <br> combat techniques. ');
                    s.missiontake = true;
                    text('  ');
                  }
                  text(' ');
                  if (s.nursecommand === 3) {
                    html(' You spend roughly two hours <br>educating the ');
                    if (t.kids >= 2) {
                      text('children');
                    } else {
                      text('child');
                    }
                    html(' in various intellectual subjects. <br><br><li>-10 Stamina points.<br></li>');
                    for (t.int of values(s.nursery)) {
                      text(' ');
                      t.ran = random(1, 10);
                      text(' ');
                      if (t.int.state === 1 && t.int.smart <= 69 && t.ran === 1) {
                        t.int.smart += 1;
                        t.intup = true;
                      }
                      text(' ');
                    }
                    text(' ');
                    if (t.intup === true) {
                      html('<li>+1 Intelligence.</li>');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.nursecommand === 8) {
                    text(' ');
                    t.ranad = random(1, 5);
                    text(' ');
                    if (t.ranad >= 3) {
                      text("You're able to scavenge ");
                      el('strong', {}, () => {
                        show(t.ranad, '_ranad');
                        text(' units');
                      });
                      html('<br>of Merchandise!');
                      s.swag += t.ranad;
                    }
                    text(' ');
                    timed('1s', () => {
                      text(' ');
                      goto('Nursery2');
                      text(' ');
                    });
                    text(' ');
                  }
                  text(' ');
                  delete s.nursecommand;
                  text(' ');
                }
              });
              el('div', { class: 'lowbottom ulsmall padd20left' }, () => {
                link('Return', 'Home');
              });
            });
          }
        });
        el('div', { class: 'slavesides' }, () => {
          if (s.namechild !== undefined) {
            t.temp = s.nursery[s.namechild];
            html('<br><br><br>');
            el('center', {}, () => {
              html('<div class="tex18px"> <strong>Enter new name</strong><br> </div>');
              textbox('$newname', '');
              html('<br><br>');
              el('div', { class: 'ulvendor' }, () => {
                action('Continue', () => {
                  text(' \t');
                  t.temp.name = s.newname.trim();
                  text(' \t');
                  if (s.newname === '') {
                    text(' \t\t');
                    replace('#input-error', () => {
                      html('<center>Please enter at least one character.</center>');
                    });
                    text(' \t');
                  } else {
                    text(' \t\t');
                    goto('Nursery2');
                    text('         ');
                    delete s.inputname;
                    text(' ');
                    delete s.namechild;
                    text(' ');
                    delete s.newname;
                    text(' \t');
                  }
                  text(' ');
                });
              });
              html('<span id="input-error"></span>');
            });
          } else {
            text(' ');
            if (s.nursepage === 1) {
              html('<br><br>');
              el('div', { class: 'row padd30right' }, () => {
                t.state = s.nursery.slot1.state;
                t.beauty = s.nursery.slot1.beauty;
                t.smart = s.nursery.slot1.smart;
                t.phys = s.nursery.slot1.phys;
                t.nimble = s.nursery.slot1.nimble;
                t.name = s.nursery.slot1.name;
                t.mother = s.nursery.slot1.mother;
                t.age = s.nursery.slot1.age;
                t.sex = s.nursery.slot1.sex;
                t.dis = s.nursery.slot1.dis;
                t.slotted = 'slot1';
                t.slotcheck = 1;
                t.numerial = 'I';
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot2.state;
                text(' ');
                t.beauty = s.nursery.slot2.beauty;
                text(' ');
                t.smart = s.nursery.slot2.smart;
                text(' ');
                t.phys = s.nursery.slot2.phys;
                text(' ');
                t.nimble = s.nursery.slot2.nimble;
                text(' ');
                t.name = s.nursery.slot2.name;
                text(' ');
                t.mother = s.nursery.slot2.mother;
                text(' ');
                t.age = s.nursery.slot2.age;
                text(' ');
                t.sex = s.nursery.slot2.sex;
                text(' ');
                t.dis = s.nursery.slot2.dis;
                text(' ');
                t.slotted = 'slot2';
                text(' ');
                t.slotcheck = 2;
                text(' ');
                t.numerial = 'II';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot3.state;
                text(' ');
                t.beauty = s.nursery.slot3.beauty;
                text(' ');
                t.smart = s.nursery.slot3.smart;
                text(' ');
                t.phys = s.nursery.slot3.phys;
                text(' ');
                t.nimble = s.nursery.slot3.nimble;
                text(' ');
                t.name = s.nursery.slot3.name;
                text(' ');
                t.mother = s.nursery.slot3.mother;
                text(' ');
                t.age = s.nursery.slot3.age;
                text(' ');
                t.sex = s.nursery.slot3.sex;
                text(' ');
                t.dis = s.nursery.slot3.dis;
                text(' ');
                t.slotted = 'slot3';
                text(' ');
                t.slotcheck = 3;
                text(' ');
                t.numerial = 'III';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
              });
              html('<br><br>');
              el('div', { class: 'row padd30right' }, () => {
                t.state = s.nursery.slot4.state;
                t.beauty = s.nursery.slot4.beauty;
                t.smart = s.nursery.slot4.smart;
                t.phys = s.nursery.slot4.phys;
                t.nimble = s.nursery.slot4.nimble;
                t.name = s.nursery.slot4.name;
                t.mother = s.nursery.slot4.mother;
                t.age = s.nursery.slot4.age;
                t.sex = s.nursery.slot4.sex;
                t.dis = s.nursery.slot4.dis;
                t.slotted = 'slot4';
                t.slotcheck = 4;
                t.numerial = 'IV';
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot5.state;
                text(' ');
                t.beauty = s.nursery.slot5.beauty;
                text(' ');
                t.smart = s.nursery.slot5.smart;
                text(' ');
                t.phys = s.nursery.slot5.phys;
                text(' ');
                t.nimble = s.nursery.slot5.nimble;
                text(' ');
                t.name = s.nursery.slot5.name;
                text(' ');
                t.mother = s.nursery.slot5.mother;
                text(' ');
                t.age = s.nursery.slot5.age;
                text(' ');
                t.sex = s.nursery.slot5.sex;
                text(' ');
                t.dis = s.nursery.slot5.dis;
                text(' ');
                t.slotted = 'slot5';
                text(' ');
                t.slotcheck = 5;
                text(' ');
                t.numerial = 'V';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot6.state;
                text(' ');
                t.beauty = s.nursery.slot6.beauty;
                text(' ');
                t.smart = s.nursery.slot6.smart;
                text(' ');
                t.phys = s.nursery.slot6.phys;
                text(' ');
                t.nimble = s.nursery.slot6.nimble;
                text(' ');
                t.name = s.nursery.slot6.name;
                text(' ');
                t.mother = s.nursery.slot6.mother;
                text(' ');
                t.age = s.nursery.slot6.age;
                text(' ');
                t.sex = s.nursery.slot6.sex;
                text(' ');
                t.dis = s.nursery.slot6.dis;
                text(' ');
                t.slotted = 'slot6';
                text(' ');
                t.slotcheck = 6;
                text(' ');
                t.numerial = 'VI';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
              });
              html('<br><br>');
              el('div', { class: 'row padd30right' }, () => {
                t.state = s.nursery.slot7.state;
                t.beauty = s.nursery.slot7.beauty;
                t.smart = s.nursery.slot7.smart;
                t.phys = s.nursery.slot7.phys;
                t.nimble = s.nursery.slot7.nimble;
                t.name = s.nursery.slot7.name;
                t.mother = s.nursery.slot7.mother;
                t.age = s.nursery.slot7.age;
                t.sex = s.nursery.slot7.sex;
                t.dis = s.nursery.slot7.dis;
                t.slotted = 'slot7';
                t.slotcheck = 7;
                t.numerial = 'VII';
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot8.state;
                text(' ');
                t.beauty = s.nursery.slot8.beauty;
                text(' ');
                t.smart = s.nursery.slot8.smart;
                text(' ');
                t.phys = s.nursery.slot8.phys;
                text(' ');
                t.nimble = s.nursery.slot8.nimble;
                text(' ');
                t.name = s.nursery.slot8.name;
                text(' ');
                t.mother = s.nursery.slot8.mother;
                text(' ');
                t.age = s.nursery.slot8.age;
                text(' ');
                t.sex = s.nursery.slot8.sex;
                text(' ');
                t.dis = s.nursery.slot8.dis;
                text(' ');
                t.slotted = 'slot8';
                text(' ');
                t.slotcheck = 8;
                text(' ');
                t.numerial = 'VIII';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot9.state;
                text(' ');
                t.beauty = s.nursery.slot9.beauty;
                text(' ');
                t.smart = s.nursery.slot9.smart;
                text(' ');
                t.phys = s.nursery.slot9.phys;
                text(' ');
                t.nimble = s.nursery.slot9.nimble;
                text(' ');
                t.name = s.nursery.slot9.name;
                text(' ');
                t.mother = s.nursery.slot9.mother;
                text(' ');
                t.age = s.nursery.slot9.age;
                text(' ');
                t.sex = s.nursery.slot9.sex;
                text(' ');
                t.dis = s.nursery.slot9.dis;
                text(' ');
                t.slotted = 'slot9';
                text(' ');
                t.slotcheck = 9;
                text(' ');
                t.numerial = 'IX';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.nursepage === 2) {
              html('<br><br>');
              el('div', { class: 'row padd30right' }, () => {
                t.state = s.nursery.slot10.state;
                t.beauty = s.nursery.slot10.beauty;
                t.smart = s.nursery.slot10.smart;
                t.phys = s.nursery.slot10.phys;
                t.nimble = s.nursery.slot10.nimble;
                t.name = s.nursery.slot10.name;
                t.mother = s.nursery.slot10.mother;
                t.age = s.nursery.slot10.age;
                t.sex = s.nursery.slot10.sex;
                t.dis = s.nursery.slot10.dis;
                t.slotted = 'slot10';
                t.slotcheck = 10;
                t.numerial = 'X';
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot11.state;
                text(' ');
                t.beauty = s.nursery.slot11.beauty;
                text(' ');
                t.smart = s.nursery.slot11.smart;
                text(' ');
                t.phys = s.nursery.slot11.phys;
                text(' ');
                t.nimble = s.nursery.slot11.nimble;
                text(' ');
                t.name = s.nursery.slot11.name;
                text(' ');
                t.mother = s.nursery.slot11.mother;
                text(' ');
                t.age = s.nursery.slot11.age;
                text(' ');
                t.sex = s.nursery.slot11.sex;
                text(' ');
                t.dis = s.nursery.slot11.dis;
                text(' ');
                t.slotted = 'slot11';
                text(' ');
                t.slotcheck = 11;
                text(' ');
                t.numerial = 'XI';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot12.state;
                text(' ');
                t.beauty = s.nursery.slot12.beauty;
                text(' ');
                t.smart = s.nursery.slot12.smart;
                text(' ');
                t.phys = s.nursery.slot12.phys;
                text(' ');
                t.nimble = s.nursery.slot12.nimble;
                text(' ');
                t.name = s.nursery.slot12.name;
                text(' ');
                t.mother = s.nursery.slot12.mother;
                text(' ');
                t.age = s.nursery.slot12.age;
                text(' ');
                t.sex = s.nursery.slot12.sex;
                text(' ');
                t.dis = s.nursery.slot12.dis;
                text(' ');
                t.slotted = 'slot12';
                text(' ');
                t.slotcheck = 12;
                text(' ');
                t.numerial = 'XII';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
              });
              html('<br><br>');
              el('div', { class: 'row padd30right' }, () => {
                t.state = s.nursery.slot13.state;
                t.beauty = s.nursery.slot13.beauty;
                t.smart = s.nursery.slot13.smart;
                t.phys = s.nursery.slot13.phys;
                t.nimble = s.nursery.slot13.nimble;
                t.name = s.nursery.slot13.name;
                t.mother = s.nursery.slot13.mother;
                t.age = s.nursery.slot13.age;
                t.sex = s.nursery.slot13.sex;
                t.dis = s.nursery.slot13.dis;
                t.slotted = 'slot13';
                t.slotcheck = 13;
                t.numerial = 'XIII';
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot14.state;
                text(' ');
                t.beauty = s.nursery.slot14.beauty;
                text(' ');
                t.smart = s.nursery.slot14.smart;
                text(' ');
                t.phys = s.nursery.slot14.phys;
                text(' ');
                t.nimble = s.nursery.slot14.nimble;
                text(' ');
                t.name = s.nursery.slot14.name;
                text(' ');
                t.mother = s.nursery.slot14.mother;
                text(' ');
                t.age = s.nursery.slot14.age;
                text(' ');
                t.sex = s.nursery.slot14.sex;
                text(' ');
                t.dis = s.nursery.slot14.dis;
                text(' ');
                t.slotted = 'slot14';
                text(' ');
                t.slotcheck = 14;
                text(' ');
                t.numerial = 'XIV';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot15.state;
                text(' ');
                t.beauty = s.nursery.slot15.beauty;
                text(' ');
                t.smart = s.nursery.slot15.smart;
                text(' ');
                t.phys = s.nursery.slot15.phys;
                text(' ');
                t.nimble = s.nursery.slot15.nimble;
                text(' ');
                t.name = s.nursery.slot15.name;
                text(' ');
                t.mother = s.nursery.slot15.mother;
                text(' ');
                t.age = s.nursery.slot15.age;
                text(' ');
                t.sex = s.nursery.slot15.sex;
                text(' ');
                t.dis = s.nursery.slot15.dis;
                text(' ');
                t.slotted = 'slot15';
                text(' ');
                t.slotcheck = 15;
                text(' ');
                t.numerial = 'XV';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
              });
              html('<br><br>');
              el('div', { class: 'row padd30right' }, () => {
                t.state = s.nursery.slot16.state;
                t.beauty = s.nursery.slot16.beauty;
                t.smart = s.nursery.slot16.smart;
                t.phys = s.nursery.slot16.phys;
                t.nimble = s.nursery.slot16.nimble;
                t.name = s.nursery.slot16.name;
                t.mother = s.nursery.slot16.mother;
                t.age = s.nursery.slot16.age;
                t.sex = s.nursery.slot16.sex;
                t.dis = s.nursery.slot16.dis;
                t.slotted = 'slot16';
                t.slotcheck = 16;
                t.numerial = 'XVI';
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot17.state;
                text(' ');
                t.beauty = s.nursery.slot17.beauty;
                text(' ');
                t.smart = s.nursery.slot17.smart;
                text(' ');
                t.phys = s.nursery.slot17.phys;
                text(' ');
                t.nimble = s.nursery.slot17.nimble;
                text(' ');
                t.name = s.nursery.slot17.name;
                text(' ');
                t.mother = s.nursery.slot17.mother;
                text(' ');
                t.age = s.nursery.slot17.age;
                text(' ');
                t.sex = s.nursery.slot17.sex;
                text(' ');
                t.dis = s.nursery.slot17.dis;
                text(' ');
                t.slotted = 'slot17';
                text(' ');
                t.slotcheck = 17;
                text(' ');
                t.numerial = 'XVII';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
                text(' ');
                t.state = s.nursery.slot18.state;
                text(' ');
                t.beauty = s.nursery.slot18.beauty;
                text(' ');
                t.smart = s.nursery.slot18.smart;
                text(' ');
                t.phys = s.nursery.slot18.phys;
                text(' ');
                t.nimble = s.nursery.slot18.nimble;
                text(' ');
                t.name = s.nursery.slot18.name;
                text(' ');
                t.mother = s.nursery.slot18.mother;
                text(' ');
                t.age = s.nursery.slot18.age;
                text(' ');
                t.sex = s.nursery.slot18.sex;
                text(' ');
                t.dis = s.nursery.slot18.dis;
                text(' ');
                t.slotted = 'slot18';
                text(' ');
                t.slotcheck = 18;
                text(' ');
                t.numerial = 'XVIII';
                text(' ');
                capture(['slotted _slotcheck'], () => {
                  text(' ');
                  include('BabySlot');
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.nursepage >= 3) {
              text(' ');
              for (t.raanaNurseryRow = 0; t.raanaNurseryRow < 3; t.raanaNurseryRow++) {
                html('<br><br>');
                el('div', { class: 'row padd30right' }, () => {
                  for (t.raanaNurseryCol = 0; t.raanaNurseryCol < 3; t.raanaNurseryCol++) {
                    text(' ');
                    t.slotcheck = (s.nursepage - 1) * 9 + t.raanaNurseryRow * 3 + t.raanaNurseryCol + 1;
                    text(' ');
                    t.slotted = 'slot' + t.slotcheck;
                    text(' ');
                    t.raanaNurseryCard = s.nursery[t.slotted];
                    text(' ');
                    if (t.raanaNurseryCard) {
                      text(' ');
                      t.state = t.raanaNurseryCard.state;
                      text(' ');
                      t.beauty = t.raanaNurseryCard.beauty;
                      text(' ');
                      t.smart = t.raanaNurseryCard.smart;
                      text(' ');
                      t.phys = t.raanaNurseryCard.phys;
                      text(' ');
                      t.nimble = t.raanaNurseryCard.nimble;
                      text(' ');
                      t.name = t.raanaNurseryCard.name;
                      text(' ');
                      t.mother = t.raanaNurseryCard.mother;
                      text(' ');
                      t.age = t.raanaNurseryCard.age;
                      text(' ');
                      t.sex = t.raanaNurseryCard.sex;
                      text(' ');
                      t.dis = t.raanaNurseryCard.dis;
                      text(' ');
                      t.numerial = String(t.slotcheck);
                      text(' ');
                      capture(['slotted _slotcheck'], () => {
                        include('BabySlot');
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                });
              }
              text(' ');
            }
            text('   ');
            el(
              'div',
              {
                id: 'raana-nursery-controls',
                style:
                  'position:absolute;bottom:35px;left:0;right:30px;display:flex;align-items:center;justify-content:center;gap:24px;text-align:center;',
              },
              () => {
                el(
                  'div',
                  {
                    class: 'ulsmall',
                    style:
                      'width:150px;margin:0;padding:0;border:0;box-shadow:none;background:none;opacity:1;line-height:18px;',
                  },
                  () => {
                    if (s.nursepage > 1) {
                      action('Previous room', () => {
                        s.nursepage -= 1;
                        goto('Nursery2');
                      });
                    } else {
                      html('<p class="ulsmallused">Previous room</p>');
                    }
                    el(
                      'div',
                      { style: 'font-weight:normal;letter-spacing:normal;text-transform:none;color:black;' },
                      () => {
                        text('Room ');
                        show(s.nursepage, '$nursepage');
                        text(' / ');
                        print(setup.raanaNurseryPagesV16143());
                      },
                    );
                    if (s.nursepage < setup.raanaNurseryPagesV16143()) {
                      action('Next room', () => {
                        s.nursepage += 1;
                        goto('Nursery2');
                      });
                    } else {
                      html('<p class="ulsmallused">Next room</p>');
                    }
                  },
                );
                el(
                  'div',
                  {
                    class: 'ulsmall',
                    style:
                      'width:150px;margin:0;padding:0;border:0;box-shadow:none;background:none;opacity:1;line-height:20px;',
                  },
                  () => {
                    if (setup.raanaModuleEnabledV16146('nursery')) {
                      if (s.cash >= 100000) {
                        action('Expand Nursery ($100,000)', () => {
                          setup.raanaNurseryExpandV16143();
                          goto('Nursery2');
                        });
                      } else {
                        html('<p class="ulsmallused">Expand Nursery ($100,000)</p>');
                      }
                    }
                  },
                );
              },
            );
            text(' ');
            include('NewSounds');
            text('  ');
          }
        });
      });
    });
  });
}
