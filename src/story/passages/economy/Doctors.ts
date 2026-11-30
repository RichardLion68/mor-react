// Migrated from Twine passage "Doctors" (tags: no-transition gray).
import {
  action,
  el,
  goto,
  hovertip,
  html,
  image,
  include,
  link,
  numberbox,
  print,
  random,
  s,
  setup,
  show,
  t,
  text,
  timed,
  values,
} from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'Doctors', tags: ['no-transition', 'gray'] };

export default function p_Doctors() {
  el('style', {}, () => {
    html('<br><br>.pic {<br>    overflow-y: auto;<br>    overflow-x: hidden;<br>}<br>');
  });
  html('<br><br>');
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.fasttravel === 1 && s.wopos === 1) {
            text(' ');
            addmins(18);
            text(' ');
            s.daycount += 3;
            text(' ');
            delete s.fasttravel;
            text(' ');
          }
          text(' ');
          s.inside = true;
          text(' ');
          s.wopos = 94;
          text(' ');
          s.noshow = true;
          text(' ');
          include('WeatherTimeEffect');
          text(' ');
          if (s.plimp === undefined) {
            s.plimp = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
            if (s.himplant >= 1) {
              s.plimp[0] = s.himplant;
            }
          }
          text(' ');
          if (s.owndoctor === undefined) {
            s.owndoctor = 1;
          }
          text(' ');
          if (s.cerebrocap === undefined) {
            s.cerebrocap = 0;
          }
          text(' ');
          include('Checker');
          text(' ');
          if (s.gonnamedic === true) {
            text(' ');
            include('IniTop');
            text('  ');
            if (t.npc.girlid === 1) {
              text(' ');
              t.hasop = true;
              text(' ');
            }
            text('  ');
            if (t.npc.traittrad >= 75) {
              text(' ');
              t.blockimp = 1;
              text(' ');
            }
            text('  ');
            if (t.npc.masterlove <= 14 || t.npc.hate >= 25 || t.npc.scarefactor >= 10) {
              text(' ');
              t.blockimp = 2;
              text(' ');
            }
            text('  ');
            if (t.npc.traitrel === 9 && t.npc.devotion >= 60 && t.npc.sex === 1) {
              text(' ');
              t.blockimp = 3;
              text(' ');
            }
            text(' ');
            if (t.npc.willpower <= 14 || t.npc.afraid >= 10 || t.npc.respect >= 30) {
              text(' ');
              delete t.blockimp;
              text(' ');
            }
            text(' ');
          }
          t.bad = random(1, 100);
          if (s.event22 === true || s.event220 === true) {
            text(' ');
            t.price = 750000;
            text(' ');
            t.credcost = 30000;
            text(' ');
            if (s.cerebrocap >= 3) {
              t.price += 50000;
            }
            text(' ');
            if (s.cerebrocap >= 10) {
              t.price += 50000;
            }
            text(' ');
            if (s.cerebrocap >= 15) {
              t.price += 50000;
            }
            text(' ');
            if (s.cerebrocap >= 25) {
              t.price += 100000;
              t.credcost += 5000;
            }
            text(' ');
          }
          if (s.event101 === true || s.event1010 === true) {
            text(' ');
            t.price = 8000000;
            text(' ');
            t.credcost = 30000;
            text(' ');
            if (s.strykercap >= 3) {
              t.price += 250000;
            }
            text(' ');
            if (s.strykercap >= 6) {
              t.price += 250000;
            }
            text(' ');
            if (s.strykercap >= 10) {
              t.price += 500000;
            }
            text(' ');
            if (s.strykercap >= 15) {
              t.price += 1000000;
              t.credcost += 25000;
            }
            text(' ');
          }
          if (s.event1 === true || s.event100 === true) {
            t.price = 25000;
          }
          if (s.event2 === true || s.event200 === true) {
            t.price = 50000;
          }
          if (s.event3 === true || s.event300 === true) {
            t.price = 75000;
          }
          html('<div class="headsign">DOCTOR\'S HALL</div>');
          if (s.action === 0) {
            text(
              " Doctor's Hall, formally known as Crystal Height's Hospital, is the only remaining high-tech medical facility on Raana. ",
            );
            if (s.endshift === true) {
              html(
                '<br><br>' +
                  ' You finish your shift but decide to spend a little more time at the hospital before heading home. ',
              );
              delete s.endshift;
              text(' ');
            }
            text(' ');
            if (s.ver >= 10830 && s.sawdoctor === undefined) {
              html(
                '<br><br><div class="blink_me"> <center><strong>' +
                  'Doctor\'s Hall added to "Tasks &amp; Locations" (NPC Menu)!</strong></center> </div>',
              );
              s.missiontake = true;
              s.sawdoctor = 1;
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text('  ');
          if (s.action === 3) {
            html(
              " Crystal Heights' medical facility offers courses in basic and advanced medicine, providing students with practical training under the guidance of experienced physicians. <br>" +
                '<br>' +
                " All courses are led by the esteemed Dr. Arben Kodra, Senior Lecturer in Clinical Medicine and one of Crystal Heights' foremost authorities on pre-Severance technology. <br>" +
                '<br>',
            );
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (s.aca_med1 <= 4 || s.aca_med1 === undefined) {
                  text(' ');
                  if (s.daycount >= 80 && s.daycount <= 120) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('clinical medicine', 'GenCou', () => {
                        s.coursenr = 2;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">clinical medicine</p>');
                  }
                  text(' ');
                } else if (s.aca_med1 >= 5) {
                  html('<p class="ulvendoriown">clinical medicine</p>');
                }
              });
              html('<div class="vendorleft"> </div>');
            });
          }
          text('  ');
          if (s.action === 4) {
            html(
              " Crystal Heights' hospital offers employment opportunities for both you and your household members. To work as a doctor, you must have a sufficient <strong>" +
                'Medicine skill (70+)</strong>' +
                ' and successfully complete a formal interview and medical competency examination. <br><br>' +
                ' Household members of any Status may also serve as doctors if they meet the <strong>' +
                'Medicine (70+)</strong> requirement. They can also work as nurses if their <strong>' +
                'Medicine skill is 35+</strong>. <br><br> • <strong>[YOU]</strong> Compensation is paid <em>' +
                'per shift</em>' +
                ' and determined by your Medicine skill, Reputation and length of service at the hospital.<br>' +
                ' • <strong>[NPCs]</strong>' +
                ' Daily income is determined by Medicine skill, Discipline, Science skill and Prestige.<br>',
            );
            if (s.sawhospital === undefined) {
              html(
                '<br><br><center> <div class="blink_me"> <strong>' +
                  "Doctor's Hall Job assignment added to NPC MENU!</strong> </div> </center>",
              );
              s.sawhospital = 1;
              s.missiontake = true;
              s.maxdoc = 6;
              s.maxnurse = 10;
            }
            text(' ');
          }
          text(' ');
          if (s.action === 5) {
            text(' ');
            t.ransay = random(1, 10);
            text(' ');
            if (s.docdonate === undefined) {
              s.docdonate = 0;
            }
            text(' ');
            s.docdonate += 250000;
            html(
              ' You decide to make a substantial donation to Crystal Heights Hospital, hoping to ease some of its financial difficulties.  <br>' +
                '<br><strong>Dr. Safranek:</strong> ',
            );
            el('em', {}, () => {
              text(' ');
              if (t.ransay === 1) {
                text('Thank you, ');
                show(s.mctitle, '$mctitle');
                text('. These are troublesome times and every contribution helps. Especially one of this size.');
              }
              text(' ');
              if (t.ransay === 2) {
                text(
                  "Well, this is a pleasant surprise. I didn't expect such generosity from one of our own physicians. You have my thanks.",
                );
              }
              text(' ');
              if (t.ransay === 3) {
                text('An impressive contribution, ');
                show(s.mctitle, '$mctitle');
                text(
                  ". The hospital's finances have been rather strained lately. This should ease the pressure considerably.",
                );
              }
              text(' ');
              if (t.ransay === 4) {
                text(
                  "I must admit, I'm impressed. Most physicians complain about our lack of resources. Very few are willing to do anything about it.",
                );
              }
              text(' ');
              if (t.ransay === 5) {
                text(
                  "Excellent news! I've already instructed the administration to allocate your donation where it's needed most. You have my gratitude.",
                );
              }
              text(' ');
              if (t.ransay === 6) {
                text('A most welcome gesture, ');
                show(s.mctitle, '$mctitle');
                text(
                  '. We have equipment in desperate need of maintenance and suppliers demanding payment. Your money will be put to good use.',
                );
              }
              text(' ');
              if (t.ransay === 7) {
                text(
                  'I wish more members of this faculty shared your sense of responsibility. Some of our colleagues seem to think hospitals run on goodwill alone.',
                );
              }
              text(' ');
              if (t.ransay === 8) {
                text('Quite generous of you, Dr. ');
                show(s.pcLastName, '$pcLastName');
                text(
                  ". I'll make certain the Medical Faculty is informed of your contribution. Such gestures definetly deserve recognition.",
                );
              }
              text(' ');
              if (t.ransay === 9) {
                text('Thank you, ');
                show(s.mctitle, '$mctitle');
                text(
                  ". Between rising expenses and the administration's endless incompetence, keeping this place running has become a considerable headache. This will help.",
                );
              }
              text(' ');
              if (t.ransay === 10) {
                text(
                  "Well, well. A physician willing to part with a substantial sum for the benefit of the hospital. That's something you don't see every day. You have my sincere thanks.",
                );
              }
              text(' ');
            });
            text(' ');
            if (s.docdonate === 1000000) {
              text(' ');
              el('em', {}, () => {
                text(
                  "In recognition of your extraordinary generosity, I'll personally ensure that one of our wards is named in your honor, ",
                );
                show(s.mctitle, '$mctitle');
                text(". You've certainly earned it.");
              });
              html('<br><br>');
              el('center', {}, () => {
                el('div', { class: 'blink_me' }, () => {
                  el('strong', {}, () => {
                    text(' The ');
                    show(s.pcFirstName, '$pcFirstName');
                    text(' ');
                    show(s.pcLastName, '$pcLastName');
                    html(' Psychiatric Ward <br> has been officially established!');
                  });
                });
                s.missiontake = true;
              });
            } else {
              html('<br>');
            }
            html(
              '<br><strong>Money (You):</strong><div class="red">-$250,000.</div><br><strong>Money (CHH):</strong> ',
            );
            hovertip(
              () => {
                el('center', {}, () => {
                  html('total money donated<br> $');
                  print(setup.formatNumber(s.docdonate));
                });
              },
              () => {
                html('<div class="green">+$250,000.</div>');
              },
            );
            html(
              '<br><strong>Administration fee:</strong><div class="red">-$5,000.</div><br><br> Your <strong>' +
                'Medical Faculty Reputation (+30)</strong> and <strong>Influence (+500)</strong> have increased! ',
            );
            s.credit += 500;
            text(' ');
            s.docrep += 30;
            text(' ');
            s.removebutt = true;
            text(' ');
            s.cash -= 250000;
            text(' ');
            s.doccash += 245000;
            text(' ');
          }
          text(' ');
          if (s.action1 === true) {
            text(' ');
            if (t.blockimp >= 1) {
              el('center', {}, () => {
                el('strong', {}, () => {
                  html(' IMPLANT OPERATIONS DISABLED!<br>');
                  if (t.blockimp === 1) {
                    text('(Traditionalist Trait Effect)!');
                  }
                  text(' ');
                  if (t.blockimp === 2) {
                    text('(');
                    show(t.girlname, '_girlname');
                    text(' distrusts you)!');
                  }
                  text(' ');
                  if (t.blockimp === 3) {
                    text('(Haiboko Trait Effect)!');
                  }
                  text(' ');
                });
              });
              html(
                '<br><br> To enable implant operations, one of these conditions must be met:<br><br> • <strong>' +
                  'WILLPOWER:</strong> 14 or less.<br> • <strong>Fear:</strong> 10+.<br> • <strong>Respect:</strong>' +
                  ' 30+. ',
              );
              if (t.blockimp === 2) {
                html('<br><br><strong>Temporary distrust effect!</strong> Implant operations require ');
                show(t.girlname, '_girlname');
                text(' to have Affection Unfriendly+, less than 25 Hate and less than 10 Anger. ');
              }
              text(' ');
            }
            text(' ');
            if (s.ver >= 1 && t.blockimp === undefined) {
              el('div', { class: 'row ulvendor' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  if (s.gonnamedic === true) {
                    text(' ');
                    if (t.npc.healimp === 0) {
                      text(' ');
                      action('healing imp. (m1)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event100 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (t.npc.healimp === 1) {
                      text(' ');
                      action('healing imp. (m2)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event200 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (t.npc.healimp === 2) {
                      text(' ');
                      action('healing imp. (m3)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event300 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (t.npc.healimp === 3) {
                      html('<p class="ulvendoriown"> healing imp. (max)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.plimp[0] === 0) {
                      text(' ');
                      action('healing imp. (m1)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event1 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (s.plimp[0] === 1) {
                      text(' ');
                      action('healing imp. (m2)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event2 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (s.plimp[0] === 2) {
                      text(' ');
                      action('healing imp. (m3)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event3 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (s.plimp[0] === 3) {
                      html('<p class="ulvendoriown"> healing imp. (max)</p>');
                    }
                    text(' ');
                  }
                  html('<div class="tex3px"><br></div>');
                  if (s.gonnamedic === true) {
                    text(' ');
                    if (t.npc.himp === 0) {
                      text(' ');
                      action('health imp. (m1)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event40 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (t.npc.himp === 1) {
                      text(' ');
                      action('health imp. (m2)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event50 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (t.npc.himp === 2) {
                      text(' ');
                      action('health imp. (m3)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event555 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (t.npc.himp === 3) {
                      html('<p class="ulvendoriown"> health imp. (max)</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (t.npc.sex === 0) {
                      text(' ');
                      if (t.npc.seximp === 0) {
                        text(' ');
                        action('erosyn', () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event666 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        });
                        text(' ');
                      } else {
                        html('<p class="ulvendoriown"> evercock</p>');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (t.npc.seximp === 0) {
                        text(' ');
                        action('evercock', () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event66 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        });
                        text(' ');
                      } else {
                        html('<p class="ulvendoriown"> evercock</p>');
                      }
                      text(' ');
                    }
                    text('  ');
                  } else {
                    text(' ');
                    if (s.plimp[1] === 0) {
                      text(' ');
                      action('health imp. (m1)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event4 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (s.plimp[1] === 1) {
                      text(' ');
                      action('health imp. (m2)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event5 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (s.plimp[1] === 2) {
                      text(' ');
                      action('health imp. (m3)', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event55 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    }
                    text(' ');
                    if (s.plimp[1] === 3) {
                      html('<p class="ulvendoriown"> health imp. (max)</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.plimp[2] <= 0) {
                      text(' ');
                      action('evercock', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event6 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else {
                      html('<p class="ulvendoriown"> evercock</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.plimp[4] <= 0) {
                      text(' ');
                      action('joycum', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event16 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (s.plimp[4] >= 1 && (s.joyaddict <= 0 || s.joyaddict === undefined)) {
                      text(' ');
                      action('joycum addict', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event18 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else {
                      html('<p class="ulvendoriown"> joycum</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.cock <= 2) {
                      text(' ');
                      action('optigrow', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event17 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (s.cock <= 3) {
                      text(' ');
                      action('adonis module', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event170 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else {
                      html('<p class="ulvendoriown">adonis module</p>');
                    }
                    text(' ');
                  }
                  html('<div class="tex3px"><br></div>');
                  if (s.gonnamedic === true) {
                    text(' ');
                    action('beauty (npc)', () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event11 = true;
                      text(' \t');
                      s.action = 2;
                      text(' ');
                    });
                    text(' ');
                  } else {
                    text(' ');
                    action('beauty', () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event10 = true;
                      text(' \t');
                      s.action = 2;
                      text(' ');
                    });
                    text(' ');
                  }
                });
                el('div', { class: 'vendorleft' }, () => {
                  if (s.gonnamedic !== true) {
                    text(' ');
                    if (s.plimp[6] === 0 || s.plimp[6] === 2) {
                      text(' ');
                      action('neurostride', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event19 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (s.plimp[6] === 1) {
                      html('<p class="ulvendoriown"> neurostride</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.plimp[6] <= 0 || s.plimp[6] === 1) {
                      text(' ');
                      action('shockframe', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event20 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (s.plimp[6] === 2) {
                      html('<p class="ulvendoriown"> shockframe</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.s3 !== 1) {
                      text(' ');
                      action('stryker v3', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event101 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (s.s3 === 1) {
                      html('<p class="ulvendoriown"> stryker v3</p>');
                    }
                    text('  ');
                  } else {
                    text(' ');
                    if (t.npc.legimp === 0 || t.npc.legimp === 2) {
                      text(' ');
                      action('neurostride', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event1900 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (t.npc.legimp === 1) {
                      html('<p class="ulvendoriown"> neurostride</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (t.npc.legimp <= 0 || t.npc.legimp === 1) {
                      text(' ');
                      action('shockframe', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event2000 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (t.npc.legimp === 2) {
                      html('<p class="ulvendoriown"> shockframe</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (t.npc.armimp !== 1) {
                      text(' ');
                      action('stryker v3', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event1010 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (t.npc.armimp === 1) {
                      html('<p class="ulvendoriown"> stryker v3</p>');
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'vendorleft' }, () => {
                  if (s.gonnamedic !== true) {
                    text(' ');
                    if (s.plimp[3] === 0 || s.plimp[3] === 2) {
                      text(' ');
                      action('sureshot', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event7 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (s.plimp[3] === 1) {
                      html('<p class="ulvendoriown"> sureshot</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.plimp[3] === 0 || s.plimp[3] === 1) {
                      text(' ');
                      action('predator', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event21 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (s.plimp[3] === 2) {
                      html('<p class="ulvendoriown"> predator</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.plimp[7] <= 0) {
                      text(' ');
                      action('Cerebrocore', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event22 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (s.plimp[7] === 1) {
                      html('<p class="ulvendoriown"> Cerebrocore</p>');
                    }
                    text('  ');
                  } else {
                    text(' ');
                    if (t.npc.eyeimp === 0 || t.npc.eyeimp === 2) {
                      text(' ');
                      action('sureshot', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event70 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (t.npc.eyeimp === 1) {
                      html('<p class="ulvendoriown"> sureshot</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (t.npc.eyeimp === 0 || t.npc.eyeimp === 1) {
                      text(' ');
                      action('predator', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event210 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (t.npc.eyeimp === 2) {
                      html('<p class="ulvendoriown"> predator</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (t.npc.headimp <= 0) {
                      text(' ');
                      action('Cerebrocore', () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event220 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      });
                      text(' ');
                    } else if (t.npc.headimp === 1) {
                      html('<p class="ulvendoriown"> Cerebrocore</p>');
                    }
                    text(' ');
                  }
                });
              });
            } else if (s.oldies67 === true) {
              el('div', { class: 'storybox' }, () => {
                el('div', { class: 'row' }, () => {
                  if (s.plimp[4] >= 1 && (s.joyaddict <= 0 || s.joyaddict === undefined)) {
                    el('div', { class: 'resholder lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/semenaddictbutt.png');
                        },
                        () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event18 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        },
                      );
                    });
                  } else {
                    el('div', { class: 'resholder' }, () => {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + '/Weapons/buttempty.png');
                      });
                    });
                  }
                  el('div', { class: 'resholder' }, () => {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/buttempty.png');
                    });
                  });
                });
                html('<br><br>');
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/charmbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Doctors');
                        text(' \t');
                        s.event10 = true;
                        text(' \t');
                        s.action = 2;
                        text(' ');
                      },
                    );
                  });
                  el('div', { class: 'resholder lighthover' }, () => {
                    if (s.ver < 10830) {
                      text(' ');
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/charmbuttsl.png');
                        },
                        () => {
                          text(' \t');
                          goto('Doctors');
                          text(' \t');
                          s.event11 = true;
                          text(' \t');
                          s.action = 2;
                          text(' ');
                        },
                      );
                      text(' ');
                    } else {
                      text(' ');
                      if (s.gonnamedic === true) {
                        text(' ');
                        action(
                          () => {
                            image(s.imgpath + '/Stuff/charmbuttsl.png');
                          },
                          () => {
                            text(' \t');
                            goto('Doctors');
                            text(' \t');
                            s.event11 = true;
                            text(' \t');
                            s.action = 2;
                            text(' ');
                          },
                        );
                        text(' ');
                      } else {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + '/Weapons/buttempty.png');
                        });
                      }
                      text(' ');
                    }
                  });
                  el('div', { class: 'resholder lighthover' }, () => {
                    if (s.gonnamedic === true) {
                      text(' ');
                      if (t.npc.himp === 0) {
                        text(' ');
                        action(
                          () => {
                            image(s.imgpath + '/Stuff/health1buttb.png');
                          },
                          () => {
                            text(' \t');
                            goto('Doctors');
                            text(' \t');
                            s.event40 = true;
                            text(' \t');
                            s.action = 2;
                            text(' ');
                          },
                        );
                        text(' ');
                      }
                      text(' ');
                      if (t.npc.himp === 1) {
                        text(' ');
                        action(
                          () => {
                            image(s.imgpath + '/Stuff/health2buttb.png');
                          },
                          () => {
                            text(' \t');
                            goto('Doctors');
                            text(' \t');
                            s.event50 = true;
                            text(' \t');
                            s.action = 2;
                            text(' ');
                          },
                        );
                        text(' ');
                      }
                      text(' ');
                      if (t.npc.himp === 2) {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + '/Stuff/health2buttb.png');
                        });
                      }
                      text(' ');
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + '/Stuff/buttempty.png');
                      });
                    }
                  });
                  el('div', { class: 'resholder' }, () => {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Stuff/buttempty.png');
                    });
                  });
                });
              });
            }
            text('  ');
          }
          text(' ');
          if (s.action2 === true) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/doctorsbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event14 = true;
                      text(' \t');
                      s.action = 2;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/injectorbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event9 = true;
                      text(' \t');
                      s.action = 2;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/pcorebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event = 8;
                      text(' \t');
                      s.action = 99;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/nanitebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Doctors');
                      text(' \t');
                      s.event = 187;
                      text(' \t');
                      s.action = 99;
                      text(' ');
                    },
                  );
                });
              });
            });
          }
          text(' ');
          if (s.healpart === 1) {
            text(' ');
            include('LoadFollow');
            html(
              ' You ask discretely for one of your old colleges, Doctor Tarian Gray.<br><br>' +
                ' Mr. Gray is with you in a matter of minutes and escorts you ',
            );
            if (s.followers === 1) {
              text('and your follower ');
            } else if (s.followers >= 2) {
              text('and your followers');
            } else {
            }
            html(' to his office. <br><br>');
            t.ran = random(1, 5);
            html('<strong>Mr. Gray:</strong>');
            el('em', {}, () => {
              text('  ');
              if (t.ran === 1) {
                text('Hello, brother. How can I help you? Need to get stitched up?');
              }
              text(' ');
              if (t.ran === 2) {
                text("You don't look too bad. Need some help?");
              }
              text(' ');
              if (t.ran === 3) {
                text('Hope everything is fine with you, doc. Need some supplies?');
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  'At your service, friend. Better make this quick, though. I have a Spheremaster that needs his spine flushed.',
                );
              }
              text(' ');
              if (t.ran === 5) {
                text('Hey. I have a spine flush coming up so we need to make this quick.');
              }
              text(' ');
            });
            html(
              '<br><br>' +
                " Thanks to your connections at The Doctor's Hall, you're able to heal yourself and your entire party once every two days at this location. ",
            );
          }
          text(' ');
          if (s.healpart === 2) {
            text(' ');
            s.stimmed = true;
            html(
              " <strong>You:</strong> <em>Alright, let's do this.</em><br><br><strong>Mr. Gray:</strong> <em>" +
                'There you go! Take it easy now, okay?</em> ',
            );
            s.masterhealth = s.mastermaxhealth;
            text(' ');
            if (s.cslot1 >= 1) {
              s.cs1_health = s.cs1_maxhealth;
            }
            text(' ');
            if (s.cslot2 >= 1) {
              s.cs2_health = s.cs2_maxhealth;
            }
            text(' ');
            if (s.cslot3 >= 1) {
              s.cs3_health = s.cs3_maxhealth;
            }
            text(' ');
            if (s.cslot4 >= 1) {
              s.cs4_health = s.cs4_maxhealth;
            }
            text(' ');
            include('InjectFollow');
            text(' ');
            s.healpart = 99;
            text(' ');
          }
          text(' ');
          if (s.healpart === 3) {
            html(
              ' <strong>You:</strong> <em>' +
                "On second thought, I don't want to strain your supplies. Catch you another day, my friend.</em><br>" +
                '<br><strong>Mr. Gray:</strong> ',
            );
            el('em', {}, () => {
              text('Sure. It was good to see you! Take care, ');
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            });
            text(' ');
            s.healpart = 99;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.removebutt === true && s.action2 !== true) {
            addmins(30);
            s.daycount += 5;
          }
          text(' ');
          if (s.action !== 99) {
            text(' ');
            if (s.action === 3) {
              text(' ');
              image(s.imgpath + 'Interiors/teach_doctor.jpg');
              text(' ');
            } else if (s.action === 4 || s.action === 5) {
              text(' ');
              image(s.imgpath + 'qpics/doc2.jpg');
              text(' ');
            } else if (s.action <= 1) {
              text(' ');
              if (s.action1 === true && s.event <= 0) {
                text(' ');
                if (s.gonnamedic === true) {
                  text(' ');
                  image(s.imgpath + 'Interiors/docimp_npc.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Interiors/docimp.jpg');
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.weatherroll <= 4) {
                  text(' ');
                  image(s.imgpath + 'Interiors/doc.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Interiors/doc2.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              el('div', { class: 'vendorpicwalton' }, () => {
                if (
                  s.event1 === true ||
                  s.event2 === true ||
                  s.event4 === true ||
                  s.event5 === true ||
                  s.event55 === true ||
                  s.event3 === true
                ) {
                  text(' ');
                  image(s.imgpath + '/Stuff/opmc.jpg');
                  text(' ');
                }
                text(' ');
                if (s.event7 === true) {
                  text(' ');
                  image(s.imgpath + '/Stuff/eyeimp.jpg');
                  text(' ');
                }
                text(' ');
                if (s.event9 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">INJECTOR (x10)</div></strong>' +
                      '</center><br><br><br>',
                  );
                  image(s.imgpath + '/Stuff/injector.png');
                  text(' ');
                }
                text(' ');
                if (s.event8 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">POWER CORE</div></strong>' +
                      '</center><br><br><br>',
                  );
                  image(s.imgpath + '/Stuff/powercore.png');
                  text(' ');
                }
                text(' ');
                if (s.event10 === true || s.event12 === true || s.event13 === true) {
                  text(' ');
                  image(s.imgpath + '/Interiors/op.jpg');
                  text(' ');
                }
                text(' ');
                if (s.event14 === true) {
                  html(
                    '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DOCTOR\'S KIT</div></strong>' +
                      '</center><br><br><br>',
                  );
                  image(s.imgpath + '/Stuff/doctorbig.png');
                  text(' ');
                }
                text(' ');
                if (
                  s.nsfw === undefined &&
                  (s.event6 === true || s.event16 === true || s.event17 === true || s.event18 === true)
                ) {
                  text(' ');
                  image(s.imgpath + '/Stuff/cockimp.jpg');
                  text(' ');
                }
                text(' ');
                if (s.nsfw === undefined && s.event170 === true) {
                  text(' ');
                  image(s.imgpath + '/Stuff/cock4imp.jpg');
                  text(' ');
                }
                text(' ');
                if (s.event19 === true || s.event20 === true) {
                  text(' ');
                  image(s.imgpath + '/Stuff/legimp.jpg');
                  text(' ');
                }
                text(' ');
                if (s.event101 === true) {
                  text(' ');
                  image(s.imgpath + '/Stuff/strykerimp.jpg');
                  text(' ');
                }
                text(' ');
                if (s.event21 === true) {
                  text(' ');
                  image(s.imgpath + '/Stuff/eyeimp2.jpg');
                  text(' ');
                }
                text(' ');
                if (s.event22 === true) {
                  text(' ');
                  image(s.imgpath + '/Stuff/headimp.jpg');
                  text(' ');
                }
                text(' ');
                if (s.gonnamedic === true && s.action === 2) {
                  text('  ');
                  if (t.hasop === true && s.event666 !== true) {
                    text(' ');
                    if (t.npc.girlid >= 100) {
                      text(' ');
                      if (s.state === 0) {
                        text(' ');
                        t.img = 'C:/Telsior/Pics/AvRan/Av' + t.npc.girlid + '/';
                        text(' ');
                      } else {
                        text(' ');
                        t.img = 'Pics/AvRan/Av' + t.npc.girlid + '/';
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (s.state === 0) {
                        text(' ');
                        t.img = 'C:/Telsior/Pics/Av' + t.npc.girlid + '/';
                        text(' ');
                      } else {
                        text(' ');
                        t.img = 'Pics/Av' + t.npc.girlid + '/';
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                    image(setup.raanaInheritedGraphicV16171(t.img + 'op.jpg', t.npc, false));
                    text(' ');
                  } else if (t.sex === 0) {
                    text(' ');
                    if (s.event666 === true) {
                      text(' ');
                      image(s.imgpath + 'Stuff/npcero.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + '/Stuff/npcop.jpg');
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + '/Stuff/npcop_male.jpg');
                    text(' ');
                  }
                  text(' ');
                }
              });
              if (s.event1 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'A 12x10 mm nanite generating ezx-ejector fueled by body heat. Improves healing rate by 100%. Wearer also regains Stamina Points much faster (50%).</em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +3</center><br>');
                      if (s.cash >= t.price) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event1 = true;
                            s.cash -= t.price;
                            s.plimp[0] = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event1 = false;
              }
              text(' ');
              if (s.event2 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'Upgrade your nanite generating ezx-ejector with this overclocked micro processor. Improves healing rate by 200%. </em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +6</center><br>');
                      if (s.cash >= t.price) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event2 = true;
                            s.cash -= t.price;
                            s.plimp[0] = 2;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event2 = false;
              }
              text(' ');
              if (s.event3 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'An experimental modulator attached to the already over-clocked ezx-ejector. Improves healing rate by 300%. Produces a nanite-based emergency foam if wearer is either burned or hit by kinetic damage (+5 HP per round during combat).</em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +12</center><br>');
                      if (s.cash >= t.price) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event3 = true;
                            s.cash -= t.price;
                            s.plimp[0] = 3;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event3 = false;
              }
              text('  ');
              if (s.event100 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text('A 12x10 mm nanite generating ezx-ejector fueled by body heat. Improves ');
                      el('strong', {}, () => {
                        show(t.girlnames, '_girlnames');
                      });
                      text(' healing rate by 100%. Wearer also regains Stamina Points much faster (50%).');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +3</center><br>');
                      if (s.cash >= t.price) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event100 = true;
                            s.cash -= t.price;
                            t.npc.healimp = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                delete s.event100;
              }
              text(' ');
              if (s.event200 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text('Upgrade ');
                      el('strong', {}, () => {
                        show(t.girlnames, '_girlnames');
                      });
                      text(
                        ' nanite generating ezx-ejector with this overclocked micro processor. Improves healing rate by 200%. ',
                      );
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +6</center><br>');
                      if (s.cash >= t.price) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event200 = true;
                            s.cash -= t.price;
                            t.npc.healimp = 2;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                delete s.event200;
              }
              text(' ');
              if (s.event300 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text('An experimental modulator attached to the already over-clocked ezx-ejector. Improves ');
                      el('strong', {}, () => {
                        show(t.girlnames, '_girlnames');
                      });
                      text(
                        ' healing rate by 300%. Produces a nanite-based emergency foam if wearer is either burned or hit by kinetic damage (+5 HP per round during combat).',
                      );
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +12</center><br>');
                      if (s.cash >= t.price) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event300 = true;
                            s.cash -= t.price;
                            t.npc.healimp = 3;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                delete s.event300;
              }
              text('   ');
              if (s.event4 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      "One of the few remaining DMT implants (Daedalus Muscle-Tissue enhancers) shipped from Earth to Raana in the late 2280s. The basic model enhances wearer's muscles with a honeycomb structure. <strong>" +
                      'Increases max Health by +25.</strong></em> </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 50000) {
                        html('<center><strong>PRICE:</strong> $50,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($50,000)</strong></center>');
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +4</center><br>');
                      if (s.cash >= 50000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event4 = true;
                            s.cash -= 50000;
                            s.plimp[1] = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event4 = false;
              }
              text(' ');
              if (s.event5 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      "An upgrade to the original DMT implant. The overclocked CPU contains new algorithms that add a honeycomb structure to the wearer's skeleton. <strong>" +
                      'Max Health increased by +50.</strong></em> </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 95000) {
                        html('<center><strong>PRICE:</strong> $95,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($95,000)</strong></center>');
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +8</center><br>');
                      if (s.cash >= 95000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event5 = true;
                            s.cash -= 95000;
                            s.plimp[1] = 2;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event5 = false;
              }
              text(' ');
              if (s.event40 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      html(
                        "One of the few remaining DMT implants (Daedalus Muscle-Tissue enhancers) shipped from Earth to Raana in the late 2280s. The basic model enhances wearer's muscles with a honeycomb structure. <strong>" +
                          'Increases </strong>',
                      );
                      show(t.girlnames, '_girlnames');
                      html('<strong> max Health by +25.</strong>');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 50000) {
                        html('<center><strong>PRICE:</strong> $50,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($50,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 50000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event40 = true;
                            s.cash -= 50000;
                            t.npc.himp = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Implant installed!</em></strong></center>');
                      include('HealthCalc');
                      text(' ');
                      include('LoadFollow');
                      html('<br><br><p class="ulvendorown">Install</p>');
                    }
                  });
                });
                delete s.event40;
              }
              text(' ');
              if (s.event50 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(
                        "An upgrade to the original DMT implant. The overclocked CPU contains new algorithms that add a honeycomb structure to the wearer's skeleton. ",
                      );
                      el('strong', {}, () => {
                        show(t.girlnames, '_girlnames');
                        text(' Max Health increased by +50.');
                      });
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 95000) {
                        html('<center><strong>PRICE:</strong> $95,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($95,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 95000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event50 = true;
                            s.cash -= 95000;
                            t.npc.himp = 2;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Implant installed!</em></strong></center>');
                      include('HealthCalc');
                      text(' ');
                      include('LoadFollow');
                      html('<br><br><p class="ulvendorown">Install</p>');
                    }
                  });
                });
                delete s.event50;
              }
              text('  ');
              if (s.event55 === true) {
                t.price = 1200000;
                t.credcost = 5000;
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'A unique experimental version of the D.M.T. Health implant. This installment adds a nanite-woven durasteel layer to crucial joint nodes throughout the body.  <br>' +
                      '<br><strong>Maximum Health increased by +50.</strong></em> </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      text(' ');
                      if (s.credit >= t.credcost) {
                        el('center', {}, () => {
                          html('<strong>INFLUENCE COST:</strong> ');
                          print(setup.formatNumber(t.credcost));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient Influence (');
                            print(setup.formatNumber(t.credcost));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +16</center>');
                      if (s.cash >= t.price && s.credit >= t.credcost) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('install', 'Doctors', () => {
                            s.event55 = true;
                            s.cash -= t.price;
                            s.credit -= t.credcost;
                            s.plimp[1] = 3;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      s.stampoints -= 5;
                      s.masterhealth -= 5;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event55;
              }
              text('  ');
              if (s.event555 === true) {
                t.price = 1200000;
                t.credcost = 5000;
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'A unique experimental version of the D.M.T. Health implant. This installment adds a nanite-woven durasteel layer to crucial joint nodes throughout the body.  <br>' +
                      '<br><strong>Maximum Health increased by +50.</strong></em> </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      text(' ');
                      if (s.credit >= t.credcost) {
                        el('center', {}, () => {
                          html('<strong>INFLUENCE COST:</strong> ');
                          print(setup.formatNumber(t.credcost));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient Influence (');
                            print(setup.formatNumber(t.credcost));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +16</center>');
                      if (s.cash >= t.price && s.credit >= t.credcost) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('install', 'Doctors', () => {
                            s.event555 = true;
                            s.cash -= t.price;
                            s.credit -= t.credcost;
                            t.npc.himp = 3;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event555;
              }
              text(' ');
              if (s.event6 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    html(
                      '<em>' +
                        'The EverCock(TM) implant was a popular libido enhancer introduced back in the 2280s. A crescent titanium ring is inserted underneath the skin between the scrotum and penis, granting its wearer an almost immediate recovery from the <strong>' +
                        'sexually depleted</strong> state.</em>',
                    );
                    if (s.plimp[2] >= 1) {
                      t.nobuyy = true;
                    }
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= 125000) {
                        html('<center><strong>PRICE:</strong> $125,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($125,000)</strong></center>');
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +2</center><br>');
                      if (s.cash >= 125000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event6 = true;
                            s.cash -= 125000;
                            s.plimp[2] = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event6 = false;
              }
              text('  ');
              if (s.event66 === true) {
                t.price = 125000;
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    html(
                      '<em> </em>' +
                        'The EverCock(TM) implant was a popular libido enhancer introduced back in the 2280s. A crescent titanium ring is inserted underneath the skin between the scrotum and penis, which greatly increases ',
                    );
                    el('strong', {}, () => {
                      show(t.girlnames, '_girlnames');
                    });
                    html(' sexual drive.<em> </em>');
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (
                      t.npc.willpower >= 15 &&
                      t.npc.afraid <= 9 &&
                      t.npc.respect <= 29 &&
                      t.npc.likesadist <= 9 &&
                      t.npc.masterlove <= 89
                    ) {
                      text(' ');
                      el('strong', {}, () => {
                        show(t.girlname, '_girlname');
                        text(' refuses to undergo implant procedure!');
                      });
                      html(
                        '<br>Compliance requires either WILLPOWER &lt;14, Fear 10+, Respect 30+, Affection Soulmate+ <em>' +
                          'or</em> Corruption 10+. ',
                      );
                    } else {
                      text(' ');
                      if (s.removebutt === false && s.action15 === false) {
                        text(' ');
                        if (s.cash >= t.price) {
                          el('center', {}, () => {
                            html('<strong>PRICE:</strong> $');
                            print(setup.formatNumber(t.price));
                          });
                        } else {
                          el('center', {}, () => {
                            el('strong', {}, () => {
                              text('Insufficient funds ($');
                              print(setup.formatNumber(t.price));
                              text(')');
                            });
                          });
                        }
                        html('<center><strong>SYNTHETIC LOAD:</strong> +1</center><br>');
                        if (s.cash >= t.price) {
                          el('div', { class: 'ulvendor' }, () => {
                            link('install', 'Doctors', () => {
                              s.event66 = true;
                              s.cash -= t.price;
                              t.npc.seximp = 1;
                              s.removebutt = true;
                            });
                          });
                        } else {
                          html('<p class="ulvendorown">Purchase</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Operation performed!</em></strong></center><strong>Affection:</strong> +10.<br>' +
                          '<strong>Happiness:</strong> +10.<br><strong>Respect:</strong> +3.<br>',
                      );
                      addhours(2);
                      text(' ');
                      s.daycount += 20;
                      text(' ');
                      t.npc.masterlove += 10;
                      text(' ');
                      t.npc.happiness += 10;
                      text(' ');
                      t.npc.respect += 3;
                      text(' ');
                    }
                  });
                });
                delete s.event66;
              }
              text('  ');
              if (s.event666 === true) {
                t.price = 15000;
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      ' The Erosyn implant enhances female sexual sensitivity through targeted neural stimulation, which greatly heightens <strong>' +
                      'Arousal (+4-8/day)</strong>' +
                      ' and pleasure responses. Originally developed to treat sexual dysfunction. <strong>' +
                      'Provides a +30 seduction/sex persuasion modifier.</strong> </em> </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (
                      t.npc.willpower >= 15 &&
                      t.npc.afraid <= 9 &&
                      t.npc.respect <= 29 &&
                      t.npc.likesadist <= 59 &&
                      t.npc.masterlove <= 89
                    ) {
                      text(' ');
                      el('strong', {}, () => {
                        show(t.girlname, '_girlname');
                        text(' refuses to undergo implant procedure!');
                      });
                      html(
                        '<br>Compliance requires either WILLPOWER &lt;14, Fear 10+, Respect 30+, Affection Soulmate+ <em>' +
                          'or</em> Corruption 60+. ',
                      );
                    } else {
                      text(' ');
                      if (s.removebutt === false && s.action15 === false) {
                        text(' ');
                        if (s.cash >= t.price) {
                          el('center', {}, () => {
                            html('<strong>PRICE:</strong> $');
                            print(setup.formatNumber(t.price));
                          });
                        } else {
                          el('center', {}, () => {
                            el('strong', {}, () => {
                              text('Insufficient funds ($');
                              print(setup.formatNumber(t.price));
                              text(')');
                            });
                          });
                        }
                        html('<center><strong>SYNTHETIC LOAD:</strong> +1</center><br>');
                        if (s.cash >= t.price) {
                          el('div', { class: 'ulvendor' }, () => {
                            link('install', 'Doctors', () => {
                              s.event666 = true;
                              s.cash -= t.price;
                              t.npc.seximp = 2;
                              s.removebutt = true;
                            });
                          });
                        } else {
                          html('<p class="ulvendorown">Purchase</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event666;
              }
              text(' ');
              if (s.event7 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text('The SureShot(TM) bionic eye implant provides a +75 hit chance if your Health is above 9. ');
                      if (s.plimp[3] === 2 || s.plimp[3] === 3) {
                        html('<br><br><strong>Operation removes:</strong> Predator Lens. ');
                      }
                      text(' ');
                    });
                    if (s.plimp[3] === 1) {
                      t.nobuyy = true;
                    }
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= 25000) {
                        html('<center><strong>PRICE:</strong> $25,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($25,000)</strong></center>');
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +3</center><br>');
                      if (s.cash >= 25000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event7 = true;
                            s.cash -= 25000;
                            s.plimp[3] = 1;
                            s.removebutt = true;
                            s.masterbeauty -= 5;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                s.event7 = false;
              }
              text(' ');
              if (s.event70 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text('The SureShot(TM) bionic eye implant provides a +75 Ranged combat hit chance if ');
                      el('strong', {}, () => {
                        show(t.girlnames, '_girlnames');
                      });
                      text(' Health is above 9. ');
                      if (t.npc.eyeimp === 2 || t.npc.eyeimp === 3) {
                        html('<br><br><strong>Operation removes:</strong> Predator Lens. ');
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 25000) {
                        html('<center><strong>PRICE:</strong> $25,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($25,000)</strong></center>');
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +3</center><br>');
                      if (s.cash >= 25000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event70 = true;
                            s.cash -= 25000;
                            t.npc.eyeimp = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                delete s.event70;
              }
              text(' ');
              if (s.event8 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'A standard-issue power core from the last batch sent through the Celassi stargate in 2289. Used in crafting sessions and for running energy-cell dependent power supplies.</em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 1200) {
                        html('<center><strong>PRICE:</strong> $1,200</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($1,200)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 1200) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Purchase', 'Doctors', () => {
                            s.event8 = true;
                            s.cash -= 1200;
                            s.pcores += 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Item added to Inventory!</em></strong></center><br><br>');
                      timed('1s', () => {
                        text(' ');
                        goto('Doctors');
                        text(' ');
                        s.event8 = true;
                        text(' ');
                      });
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                  });
                });
                s.event8 = false;
              }
              text(' ');
              if (s.event9 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>A batch of ten empty injectors. Used for crafting.</em> </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 220) {
                        html('<center><strong>PRICE:</strong> $220</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($220)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 220) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Purchase', 'Doctors', () => {
                            s.event9 = true;
                            s.cash -= 220;
                            s.injectors += 10;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html('<center><strong><em>Items (x10) added to Inventory!</em></strong></center><br><br>');
                      timed('1s', () => {
                        text(' ');
                        goto('Doctors');
                        text(' ');
                        s.event9 = true;
                        text(' ');
                      });
                      html('<p class="ulvendorown">Purchase</p>');
                    }
                  });
                });
                s.event9 = false;
              }
              text(' ');
              if (s.event10 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(
                        'Put yourself under the knife and enhance your BEAUTY by one point per operation. You can raise your BEAUTY up to ',
                      );
                      show(s.masterbeautycap, '$masterbeautycap');
                      html(
                        ' with the help of plastic surgery. <br><br> This procedure requires a minimum of 7 Stamina points! ',
                      );
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 2000) {
                        html('<center><strong>PRICE:</strong> $2,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($2,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 2000 && s.stampoints >= 7 && s.masterbeauty < s.masterbeautycap) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Operate', 'Doctors', () => {
                            s.event10 = true;
                            s.cash -= 2000;
                            s.stampoints -= 5;
                            s.masterbeauty += 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        el('p', { class: 'ulvendorown' }, () => {
                          if (s.masterbeauty >= s.masterbeautycap) {
                            text('Cap reached!');
                          } else {
                            text('Operate');
                          }
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center>');
                      addmins(30);
                      text(' ');
                      s.daycount += 5;
                      text(' ');
                      timed('0.2s', () => {
                        text(' ');
                        s.event10 = true;
                        text(' ');
                        goto('Doctors');
                        text(' ');
                      });
                      html('<br><br><p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                s.event10 = false;
              }
              text(' ');
              if (s.event11 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    if (s.beauty <= 29) {
                      t.costi = 300;
                    }
                    if (s.beauty >= 30 && s.beauty <= 49) {
                      t.costi = 500;
                    }
                    if (s.beauty >= 50 && s.beauty <= 64) {
                      t.costi = 2000;
                    }
                    if (s.beauty >= 65 && s.beauty <= 79) {
                      t.costi = 4000;
                    }
                    if (s.beauty >= 80) {
                      t.costi = 6000;
                    }
                    el('em', {}, () => {
                      text('Put your current active NPC (');
                      show(s.girlname, '$girlname');
                      html(
                        ") under the knife and increase their Beauty by 5 points per operation. You can raise an NPC's Beauty up to 85 with the help of plastic surgery. <br>" +
                          '<br> This procedure requires a minimum of 7 Stamina! ',
                      );
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.costi) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.costi));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.costi));
                            text(')');
                          });
                        });
                      }
                      html('<br><br>');
                      if (s.cash >= t.costi && s.tempstamina >= 7 && s.beauty <= 84) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Operate', 'Doctors', () => {
                            s.event11 = true;
                            s.cash -= t.costi;
                            s.tempstamina -= 5;
                            s.beauty += 5;
                            s.removebutt = true;
                            s.health -= 2;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Operate</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center>');
                      addmins(18);
                      text(' ');
                      s.daycount += 3;
                      text(' ');
                      timed('1s', () => {
                        text(' ');
                        goto('Doctors');
                        text(' ');
                        s.event11 = true;
                        text(' ');
                      });
                      html('<br><br><p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                s.event11 = false;
              }
              text(' ');
              if (s.event12 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      'With the aid of bio-organic proto nanites, mothers from Earth were able to speed up their pregnancies. A few of these vials remain on Raana today. The painless procedure only has a 0.00001% risk of miscarriage and deducts 60 days from the calculated pregnancy. </em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 12000) {
                        html('<center><strong>PRICE:</strong> $12,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($12,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 12000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Purchase', 'Doctors', () => {
                            s.event12 = true;
                            s.cash -= 12000;
                            s.w_tempstamina -= 5;
                            s.removebutt = true;
                            s.pregnant += 60;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Vial administered!</em></strong></center>');
                      addmins(30);
                      s.daycount += 5;
                      if (s.pregnant >= 280) {
                        s.pregnant = 279;
                      }
                      html('<br><br><p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                s.event12 = false;
              }
              text(' ');
              if (s.event13 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(' ');
                      if (s.is_41[3] >= 18 && s.is_42[3] >= 18) {
                        text(' Unable to perform operation. Your child(ren) is too old!');
                        t.tooold = true;
                        text(' ');
                      } else {
                        text(
                          ' The Esterhazy growth accelerators became unimaginably popular in the late 2200s. Despite its harmless side effects, the cell-infusing nanites were banned in 2276. Fortunately, a hundred or so vials remain on Raana today. Adds two years to your first-born child. ',
                        );
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= 25000 && t.tooold !== true) {
                        html('<center><strong>PRICE:</strong> $25,000</center>');
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            if (t.tooold !== true) {
                              text('Insufficient funds ($25,000)');
                            } else {
                              text('ERROR!');
                            }
                          });
                        });
                      }
                    }
                    html('<br><br>');
                    if (s.cash >= 25000 && s.removebutt !== true) {
                      el('div', { class: 'row' }, () => {
                        if (s.is_41 !== undefined) {
                          if (s.is_41[3] <= 16) {
                            el('div', { class: 'ulvendorhalf' }, () => {
                              link('+ (1st)', 'Doctors', () => {
                                s.event13 = true;
                                s.cash -= 25000;
                                s.removebutt = true;
                                s.is_41[3] += 2;
                                s.childraise = 1;
                              });
                            });
                          } else {
                            html('<p class="ulvendorhalfown">+ (1st)</p>');
                          }
                        }
                        text(' ');
                        if (s.is_42 !== undefined) {
                          if (s.is_42[3] <= 16) {
                            el('div', { class: 'ulvendorhalf' }, () => {
                              link('+ (2nd)', 'Doctors', () => {
                                s.event13 = true;
                                s.cash -= 25000;
                                s.removebutt = true;
                                s.is_42[3] += 2;
                                s.childraise = 2;
                              });
                            });
                          } else {
                            html('<p class="ulvendorhalfown">+ (2nd)</p>');
                          }
                        } else {
                          html('<p class="ulvendorhalfown">+ (2nd)</p>');
                        }
                      });
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center>');
                      addmins(30);
                      s.daycount += 5;
                      if (s.childraise === 1) {
                        text(' ');
                        s.is_41[5] += 6;
                        text(' ');
                        s.is_41[7] += 6;
                        text(' ');
                        s.is_41[8] += 6;
                        text(' ');
                        s.is_41[17] += 4;
                        text(' ');
                        s.is_41[9] += 3;
                        text(' ');
                        s.is_41[10] += 5;
                        text(' ');
                        s.is_41[11] += 4;
                        text(' ');
                        s.is_41[12] += 5;
                        text(' ');
                        s.is_41[13] += 4;
                        text(' ');
                      }
                      if (s.childraise === 2) {
                        text(' ');
                        s.is_42[5] += 6;
                        text(' ');
                        s.is_42[7] += 6;
                        text(' ');
                        s.is_42[8] += 6;
                        text(' ');
                        s.is_42[17] += 4;
                        text(' ');
                        s.is_42[9] += 3;
                        text(' ');
                        s.is_42[10] += 5;
                        text(' ');
                        s.is_42[11] += 4;
                        text(' ');
                        s.is_42[12] += 5;
                        text(' ');
                        s.is_42[13] += 4;
                        text(' ');
                      }
                      delete s.childraise;
                      html('<br><br>');
                    }
                  });
                });
                s.event13 = false;
              }
              text(' ');
              if (s.event14 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      "A Doctor's kit can restore an incapacitated follower's Health without causing permanent injuries to his or her ATTRIBUTES. <br>" +
                      '<br><strong>You must have a Medicine skill of 40+ to use this kit!</strong></em> </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (setup.raanaModuleEnabledV16146('custom_trading')) {
                      el('div', { class: 'raana-shop-qty' }, () => {
                        el('center', {}, () => {
                          html('<strong>Quantity (stackable items):</strong> ');
                          numberbox('_raanaShopQty', 1);
                        });
                      });
                      html('<div class="tex4px"><br></div>');
                    }
                    text(' ');
                    if (s.removebutt === false) {
                      text(' ');
                      if (s.cash >= 600) {
                        html('<center><strong>PRICE:</strong> $600</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($600)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 600) {
                        el('div', { class: 'ulvendor' }, () => {
                          if (setup.raanaModuleEnabledV16146('custom_trading')) {
                            link('Purchase', 'Doctors', () => {
                              t.raanaQty = Math.floor(t.raanaShopQty);
                              t.raanaQty = Math.max(1, t.raanaQty);
                              t.raanaQty = Math.min(100000, t.raanaQty);
                              t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 600));
                              s.event14 = true;
                              s.cash -= 600 * t.raanaQty;
                              s.owndoctor += 1 * t.raanaQty;
                              s.removebutt = true;
                            });
                          } else {
                            link('Purchase', 'Doctors', () => {
                              s.event14 = true;
                              s.cash -= 600;
                              s.owndoctor += 1;
                              s.removebutt = true;
                            });
                          }
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Item purchased!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Purchase</p>',
                      );
                      timed('1s', () => {
                        text(' ');
                        goto('Doctors');
                        text(' ');
                        s.event14 = true;
                        text(' ');
                      });
                      text(' ');
                    }
                  });
                });
                delete s.event14;
              }
              text(' ');
              if (s.event16 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    html(
                      '<em>' +
                        "The JoyCum(TM) implant, placed inside a male's prostate with the help of a large needle, disperse a fixed amount of 5-HTP and synthetic Oxytocin-2, which greatly increases the mood of anyone consuming the wearer's semen. <strong>" +
                        'Gives a +2 Happiness boost if a female NPC successfully swallows your entire load.</strong></em>',
                    );
                    if (s.plimp[4] >= 1) {
                      t.nobuyy = true;
                    }
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= 15000) {
                        html('<center><strong>PRICE:</strong> $15,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($15,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 15000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event16 = true;
                            s.cash -= 15000;
                            s.plimp[4] = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                delete s.event16;
              }
              text(' ');
              if (s.event17 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      html(
                        'The erectile tissue-expanding technology known as OptiGrow has been used since the mid-21st century to enlarge the male reproductive organ. <br>' +
                          '<br><strong>Post-operation genital diameter:</strong> ',
                      );
                      if (s.measure === 1) {
                        text('6.2 cm');
                      } else {
                        text('2.4 inches');
                      }
                      text('. ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= 25000) {
                        html('<center><strong>PRICE:</strong> $25,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($25,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 25000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event17 = true;
                            s.cash -= 25000;
                            s.cock = 3;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      s.stampoints -= 5;
                      s.masterhealth -= 5;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event17;
              }
              text(' ');
              if (s.event170 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      html(
                        'The Adonis Module, also known as OptiGrow+, can further expand the girth of the male genital organ. <strong>' +
                          'Note</strong>' +
                          ' that this upgrade might impose noticeable sexual difficulties, especially with petite partners. <br>' +
                          '<strong>Post-operation genital diameter:</strong> ',
                      );
                      if (s.measure === 1) {
                        text('7 cm');
                      } else {
                        text('2.8 inches');
                      }
                      text('. ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= 85000) {
                        html('<center><strong>PRICE:</strong> $85,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($85,000)</strong></center>');
                      }
                      html('<br><br>');
                      if (s.cash >= 85000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event170 = true;
                            s.cash -= 85000;
                            s.cock = 4;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      s.stampoints -= 5;
                      s.masterhealth -= 5;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event170;
              }
              text(' ');
              if (s.event18 === true) {
                t.price = 25000;
                t.credcost = 12000;
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      ' An off-market upgrade to the JoyCum implant that loads it with 200 doses of a highly addictive substance. The effect can be manually turned off at Home &gt; Drugs &amp; Stimulants. NPCs that swallow your load might obtain a semen addiction. </em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      text(' ');
                      if (s.credit >= t.credcost) {
                        el('center', {}, () => {
                          html('<strong>INFLUENCE COST:</strong> ');
                          print(setup.formatNumber(t.credcost));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient Influence (');
                            print(setup.formatNumber(t.credcost));
                            text(')');
                          });
                        });
                      }
                      html('<br>');
                      if (
                        s.cash >= t.price &&
                        s.credit >= t.credcost &&
                        (s.joyaddict <= 0 || s.joyaddict === undefined)
                      ) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Purchase', 'Doctors', () => {
                            s.event18 = true;
                            s.cash -= t.price;
                            s.credit -= t.credcost;
                            s.joyaddict = 200;
                            s.ownjoyaddict = 1;
                          });
                        });
                      } else if (s.joyaddict >= 1) {
                        html('<strong>Implant loaded! Refill available after depletion.</strong>');
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      s.stampoints -= 5;
                      s.masterhealth -= 5;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event18;
              }
              text('  ');
              if (s.event19 === true) {
                t.price = 85000;
                t.credcost = 10000;
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(
                        ' The Neurostride implant enhances lower-body coordination through direct neuromuscular stimulation. DEXTERITY is instantly increased by 5 points and caps at 150. ',
                      );
                      if (s.plimp[6] === 2) {
                        html('<br><br><strong>This operation removes:</strong> Shockframe implant. ');
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      text(' ');
                      if (s.credit >= t.credcost) {
                        el('center', {}, () => {
                          html('<strong>INFLUENCE COST:</strong> ');
                          print(setup.formatNumber(t.credcost));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient Influence (');
                            print(setup.formatNumber(t.credcost));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +8</center>');
                      if (s.cash >= t.price && s.credit >= t.credcost && s.plimp[6] !== 1) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('install', 'Doctors', () => {
                            s.event19 = true;
                            s.cash -= t.price;
                            s.credit -= t.credcost;
                            s.plimp[6] = 1;
                            s.masterdex += 5;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      s.stampoints -= 5;
                      s.masterhealth -= 5;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event19;
              }
              text('  ');
              if (s.event20 === true) {
                t.price = 75000;
                t.credcost = 5000;
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      html(
                        ' The Shockframe implant reinforces the lower body with impact-absorbing supports and structural bracing designed to withstand trauma. <strong>' +
                          'Increases max HEALTH by 15.</strong> Decreases <strong>DEXTERITY (-5)</strong>. ',
                      );
                      if (s.plimp[6] === 1) {
                        html('<br><strong>This operation removes:</strong> Neurostride implant. ');
                        s.justbsh = true;
                        text(' ');
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      text(' ');
                      if (s.credit >= t.credcost) {
                        el('center', {}, () => {
                          html('<strong>INFLUENCE COST:</strong> ');
                          print(setup.formatNumber(t.credcost));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient Influence (');
                            print(setup.formatNumber(t.credcost));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +4</center>');
                      if (s.cash >= t.price && s.credit >= t.credcost && s.plimp[6] !== 2) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('install', 'Doctors', () => {
                            s.event20 = true;
                            s.cash -= t.price;
                            s.credit -= t.credcost;
                            s.plimp[6] = 2;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      s.stampoints -= 5;
                      s.masterhealth -= 5;
                      if (s.justbsh === true) {
                        s.masterdex -= 5;
                      }
                      delete s.justbsh;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event20;
              }
              text('  ');
              if (s.event1900 === true) {
                t.price = 85000;
                t.credcost = 10000;
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(' The Neurostride implant enhances ');
                      el('strong', {}, () => {
                        show(t.girlnames, '_girlnames');
                      });
                      text(
                        ' lower-body coordination through direct neuromuscular stimulation. DEXTERITY is instantly increased by 5 points and caps at 150. ',
                      );
                      if (t.npc.legimp === 2) {
                        html('<br><br><strong>This operation removes:</strong> Shockframe implant. ');
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      text(' ');
                      if (s.credit >= t.credcost) {
                        el('center', {}, () => {
                          html('<strong>INFLUENCE COST:</strong> ');
                          print(setup.formatNumber(t.credcost));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient Influence (');
                            print(setup.formatNumber(t.credcost));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +8</center>');
                      if (s.cash >= t.price && s.credit >= t.credcost) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('install', 'Doctors', () => {
                            s.event1900 = true;
                            s.cash -= t.price;
                            s.credit -= t.credcost;
                            t.npc.legimp = 1;
                            t.npc.dex += 5;
                            s.av_dex += 5;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event1900;
              }
              text('  ');
              if (s.event2000 === true) {
                t.price = 75000;
                t.credcost = 5000;
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(' The Shockframe implant reinforces ');
                      el('strong', {}, () => {
                        show(t.girlnames, '_girlnames');
                      });
                      html(
                        ' lower body with impact-absorbing supports and structural bracing designed to withstand trauma. <strong>' +
                          'Increases max HEALTH by 15.</strong> Decreases <strong>DEXTERITY (-5)</strong>. ',
                      );
                      if (t.npc.legimp === 1) {
                        html('<br><strong>This operation removes:</strong> Neurostride implant. ');
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      text(' ');
                      if (s.credit >= t.credcost) {
                        el('center', {}, () => {
                          html('<strong>INFLUENCE COST:</strong> ');
                          print(setup.formatNumber(t.credcost));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient Influence (');
                            print(setup.formatNumber(t.credcost));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +4</center>');
                      if (s.cash >= t.price && s.credit >= t.credcost) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('install', 'Doctors', () => {
                            s.event2000 = true;
                            s.cash -= t.price;
                            s.credit -= t.credcost;
                            t.npc.legimp = 2;
                            s.removebutt = true;
                            t.npc.dex -= 5;
                            s.av_dex -= 5;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Purchase</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event2000;
              }
              text('  ');
              if (s.event21 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(
                        'The Predator Lens eye implant provides a +15% critical hit and +30 chance bonus for ranged weapons. Its devilish appearance comes with significant Senate, Charm, BEAUTY and CHARISMA penalties, however (see implant tooltip). ',
                      );
                      if (s.plimp[3] === 1 || s.plimp[3] === 3) {
                        html('<br><strong>Operation removes:</strong> SureShot implant. ');
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= 45000) {
                        html('<center><strong>PRICE:</strong> $45,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($45,000)</strong></center>');
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +3</center><br>');
                      if (s.cash >= 45000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event21 = true;
                            s.cash -= 45000;
                            s.plimp[3] = 2;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                delete s.event21;
              }
              text(' ');
              if (s.event210 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(
                        'The Predator Lens eye implant provides a +15% critical hit and +30 chance bonus for ranged weapons. ',
                      );
                      if (t.npc.eyeimp === 1 || t.npc.eyeimp === 3) {
                        html('<br><strong>Operation removes:</strong> SureShot implant. ');
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false && t.nobuyy !== true) {
                      text(' ');
                      if (s.cash >= 45000) {
                        html('<center><strong>PRICE:</strong> $45,000</center>');
                      } else {
                        html('<center><strong>Insufficient funds ($45,000)</strong></center>');
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +3</center><br>');
                      if (s.cash >= 45000) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('Install', 'Doctors', () => {
                            s.event210 = true;
                            s.cash -= 45000;
                            t.npc.eyeimp = 2;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">Install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html(
                        '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
                          'Install</p>',
                      );
                    }
                  });
                });
                delete s.event210;
              }
              text('  ');
              if (s.event22 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(' ');
                      if (s.action5 === true) {
                        html(
                          '<div class="red">WARNING!</div>' +
                            ' This is a high-risk operation due to deteriorating pre-Severance medical equipment. There is a 3% chance of surgical failure, resulting in a -10 INTELLIGENCE, Academics and Science penalty. ',
                        );
                      } else if (s.action6 === true) {
                        html(
                          '<div class="red">Unfortunately,</div>' +
                            ' the Astrah bot suffers a critical mechanical failure during the operation, inflicting severe neurological damage that impairs your cognitive abilities.  <br>' +
                            '<div class="tex8px"><br></div><strong>Doctor:</strong> ',
                        );
                        el('em', {}, () => {
                          text('We apologize for the unfortunate outcome, ');
                          show(s.mctitle, '$mctitle');
                          text('. You will not be charged for the procedure.');
                        });
                        text(' ');
                        s.masterint -= 10;
                        text(' ');
                        s.aca -= 10;
                        text(' ');
                        s.tech -= 10;
                        text(' ');
                      } else {
                        text(
                          ' The Cerebocore implant enhances higher cognitive processing through accelerated neural integration and memory reinforcement. INTELLIGENCE is immediately increased by 3, with a daily chance (5-10%) to further improve INT, Academics and Science. ',
                        );
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.action5 !== true && s.action6 !== true) {
                        text(' ');
                        if (s.cash >= t.price) {
                          el('center', {}, () => {
                            html('<strong>PRICE:</strong> $');
                            print(setup.formatNumber(t.price));
                          });
                        } else {
                          el('center', {}, () => {
                            el('strong', {}, () => {
                              text('Insufficient funds ($');
                              print(setup.formatNumber(t.price));
                              text(')');
                            });
                          });
                        }
                        text(' ');
                        if (s.credit >= t.credcost) {
                          el('center', {}, () => {
                            html('<strong>INFLUENCE COST:</strong> ');
                            print(setup.formatNumber(t.credcost));
                          });
                        } else {
                          el('center', {}, () => {
                            el('strong', {}, () => {
                              text('Insufficient Influence (');
                              print(setup.formatNumber(t.credcost));
                              text(')');
                            });
                          });
                        }
                        html('<center><strong>SYNTHETIC LOAD:</strong> +18</center>');
                      }
                      text(' ');
                      if (s.diff >= 3) {
                        text(' ');
                        if (s.action5 !== true) {
                          text(' ');
                          if (s.cash >= t.price && s.credit >= t.credcost && s.plimp[7] !== 1) {
                            el('div', { class: 'ulvendor' }, () => {
                              link('install', 'Doctors', () => {
                                s.event22 = true;
                                s.action5 = true;
                              });
                            });
                          } else {
                            html('<p class="ulvendorown">install</p>');
                          }
                          text(' ');
                        } else {
                          html('<br>');
                          el('div', { class: 'ulvendor' }, () => {
                            link('cancel', 'Doctors', () => {
                              s.event22 = true;
                              s.action5 = false;
                            });
                          });
                          if (t.bad <= 3) {
                            el('div', { class: 'ulvendor' }, () => {
                              link('continue', 'Doctors', () => {
                                s.event22 = true;
                                s.credit -= t.credcost;
                                s.cerebrocap += 1;
                                s.removebutt = true;
                                s.action6 = true;
                              });
                            });
                          } else {
                            el('div', { class: 'ulvendor' }, () => {
                              link('continue', 'Doctors', () => {
                                s.event22 = true;
                                s.cash -= t.price;
                                s.credit -= t.credcost;
                                s.plimp[7] = 1;
                                s.cerebrocap += 1;
                                s.removebutt = true;
                              });
                            });
                          }
                          text(' ');
                        }
                        text(' ');
                      } else {
                        text(' ');
                        if (s.cash >= t.price && s.credit >= t.credcost && s.plimp[7] !== 1) {
                          el('div', { class: 'ulvendor' }, () => {
                            link('install', 'Doctors', () => {
                              s.event22 = true;
                              s.cash -= t.price;
                              s.credit -= t.credcost;
                              s.plimp[7] = 1;
                              s.cerebrocap += 1;
                              s.removebutt = true;
                            });
                          });
                        } else {
                          html('<p class="ulvendorown">install</p>');
                        }
                        text(' ');
                      }
                      text('  ');
                    }
                    text('  ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      el('center', {}, () => {
                        el('strong', {}, () => {
                          el('em', {}, () => {
                            if (t.bad <= 3 && s.diff >= 3) {
                              t.failed = true;
                              html('<div class="red">Operation failed!</div>');
                            } else {
                              text('Operation performed!');
                            }
                          });
                        });
                      });
                      html('<br><br>');
                      addhours(3);
                      s.daycount += 30;
                      s.stampoints -= 15;
                      s.masterhealth -= 5;
                      if (t.failed !== true) {
                        text(' ');
                        s.masterint += 3;
                        text(' ');
                      }
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event22;
              }
              text('  ');
              if (s.event220 === true) {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorinfonew' }, () => {
                    el('em', {}, () => {
                      text(' ');
                      if (s.action5 === true) {
                        html(
                          '<div class="red">WARNING!</div>' +
                            ' This is a high-risk operation due to deteriorating pre-Severance medical equipment. There is a 3% chance of surgical failure, resulting in a -10 INTELLIGENCE, Academics and Science penalty. ',
                        );
                      } else if (s.action6 === true) {
                        html(
                          '<div class="red">Unfortunately,</div>' +
                            ' the Astrah bot suffers a critical mechanical failure during the operation, inflicting severe neurological damage that impairs ',
                        );
                        show(t.girlnames, '_girlnames');
                        html(
                          ' cognitive abilities.  <br><div class="tex8px"><br></div><strong>Doctor:</strong> <em>' +
                            'We apologize for the unfortunate outcome. You will not be charged for the procedure.</em> ',
                        );
                        s.av_int -= 10;
                        text(' ');
                        s.av_aca -= 10;
                        text(' ');
                        s.av_tech -= 10;
                        text(' ');
                      } else {
                        text(
                          ' The Cerebocore implant enhances higher cognitive processing through accelerated neural integration and memory reinforcement. INTELLIGENCE is immediately increased by 3, with a daily chance (5-10%) to further improve INT, Academics and Science. ',
                        );
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.action5 !== true && s.action6 !== true) {
                        text(' ');
                        if (s.cash >= t.price) {
                          el('center', {}, () => {
                            html('<strong>PRICE:</strong> $');
                            print(setup.formatNumber(t.price));
                          });
                        } else {
                          el('center', {}, () => {
                            el('strong', {}, () => {
                              text('Insufficient funds ($');
                              print(setup.formatNumber(t.price));
                              text(')');
                            });
                          });
                        }
                        text(' ');
                        if (s.credit >= t.credcost) {
                          el('center', {}, () => {
                            html('<strong>INFLUENCE COST:</strong> ');
                            print(setup.formatNumber(t.credcost));
                          });
                        } else {
                          el('center', {}, () => {
                            el('strong', {}, () => {
                              text('Insufficient Influence (');
                              print(setup.formatNumber(t.credcost));
                              text(')');
                            });
                          });
                        }
                        html('<center><strong>SYNTHETIC LOAD:</strong> +18</center>');
                      }
                      text(' ');
                      if (s.diff >= 3) {
                        text(' ');
                        if (s.action5 !== true) {
                          text(' ');
                          if (s.cash >= t.price && s.credit >= t.credcost && t.npc.headimp !== 1) {
                            el('div', { class: 'ulvendor' }, () => {
                              link('install', 'Doctors', () => {
                                s.event220 = true;
                                s.action5 = true;
                              });
                            });
                          } else {
                            html('<p class="ulvendorown">install</p>');
                          }
                          text(' ');
                        } else {
                          html('<br>');
                          el('div', { class: 'ulvendor' }, () => {
                            link('cancel', 'Doctors', () => {
                              s.event220 = true;
                              s.action5 = false;
                            });
                          });
                          if (t.bad <= 3) {
                            el('div', { class: 'ulvendor' }, () => {
                              link('continue', 'Doctors', () => {
                                s.event220 = true;
                                s.credit -= t.credcost;
                                s.cerebrocap += 1;
                                s.removebutt = true;
                                s.action6 = true;
                              });
                            });
                          } else {
                            el('div', { class: 'ulvendor' }, () => {
                              link('continue', 'Doctors', () => {
                                s.event220 = true;
                                s.cash -= t.price;
                                s.credit -= t.credcost;
                                t.npc.headimp = 1;
                                s.cerebrocap += 1;
                                s.removebutt = true;
                              });
                            });
                          }
                          text(' ');
                        }
                        text(' ');
                      } else {
                        text(' ');
                        if (s.cash >= t.price && s.credit >= t.credcost && t.npc.headimp !== 1) {
                          el('div', { class: 'ulvendor' }, () => {
                            link('install', 'Doctors', () => {
                              s.event220 = true;
                              s.cash -= t.price;
                              s.credit -= t.credcost;
                              t.npc.headimp = 1;
                              s.cerebrocap += 1;
                              s.removebutt = true;
                            });
                          });
                        } else {
                          html('<p class="ulvendorown">install</p>');
                        }
                        text(' ');
                      }
                      text('  ');
                    }
                    text('  ');
                    if (s.removebutt === true || t.nobuyy === true) {
                      el('center', {}, () => {
                        el('strong', {}, () => {
                          el('em', {}, () => {
                            if (t.bad <= 3 && s.diff >= 3) {
                              t.failed = true;
                              html('<div class="red">Operation failed!</div>');
                            } else {
                              text('Operation performed!');
                            }
                          });
                        });
                      });
                      html('<br><br>');
                      addhours(3);
                      s.daycount += 30;
                      if (t.failed !== true) {
                        text(' ');
                        s.av_int += 3;
                        text(' ');
                        t.npc.int += 3;
                        text(' ');
                      }
                      html('<p class="ulvendorown">Operate</p>');
                    }
                  });
                });
                delete s.event220;
              }
              text('  ');
              if (s.event101 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      " The Stryker V3 implant adds brushless, piston-driven nanite-reinforced micro engines to the arm and leg joints, using the body's natural heat and fat reserves as fuel. Provides +20 damage to all <strong>" +
                      'Power strikes</strong>' +
                      ' in melee combat but the extreme eruption of kinetic force also costs 3 Health points per attack. </em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      text(' ');
                      if (s.credit >= t.credcost) {
                        el('center', {}, () => {
                          html('<strong>INFLUENCE COST:</strong> ');
                          print(setup.formatNumber(t.credcost));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient Influence (');
                            print(setup.formatNumber(t.credcost));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +10</center>');
                      if (s.cash >= t.price && s.credit >= t.credcost) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('install', 'Doctors', () => {
                            s.event101 = true;
                            s.cash -= t.price;
                            s.credit -= t.credcost;
                            s.s3 = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      html('<p class="ulvendorown">install</p>');
                    }
                  });
                });
                delete s.event101;
              }
              text('  ');
              if (s.event1010 === true) {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="vendorinfonew"> <em>' +
                      " The Stryker V3 implant adds brushless, piston-driven nanite-reinforced micro engines to the arm and leg joints, using the body's natural heat and fat reserves as fuel. Provides +20 damage to all <strong>" +
                      'Power strikes</strong>' +
                      ' in melee combat but the extreme eruption of kinetic force also costs 3 Health points per attack. </em>' +
                      ' </div>',
                  );
                  el('div', { class: 'vendorbuynew' }, () => {
                    if (s.removebutt === false && s.action15 === false) {
                      text(' ');
                      if (s.cash >= t.price) {
                        el('center', {}, () => {
                          html('<strong>PRICE:</strong> $');
                          print(setup.formatNumber(t.price));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient funds ($');
                            print(setup.formatNumber(t.price));
                            text(')');
                          });
                        });
                      }
                      text(' ');
                      if (s.credit >= t.credcost) {
                        el('center', {}, () => {
                          html('<strong>INFLUENCE COST:</strong> ');
                          print(setup.formatNumber(t.credcost));
                        });
                      } else {
                        el('center', {}, () => {
                          el('strong', {}, () => {
                            text('Insufficient Influence (');
                            print(setup.formatNumber(t.credcost));
                            text(')');
                          });
                        });
                      }
                      html('<center><strong>SYNTHETIC LOAD:</strong> +10</center>');
                      if (s.cash >= t.price && s.credit >= t.credcost) {
                        el('div', { class: 'ulvendor' }, () => {
                          link('install', 'Doctors', () => {
                            s.event1010 = true;
                            s.cash -= t.price;
                            s.credit -= t.credcost;
                            t.npc.armimp = 1;
                            s.removebutt = true;
                          });
                        });
                      } else {
                        html('<p class="ulvendorown">install</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.removebutt === true) {
                      html('<center><strong><em>Operation performed!</em></strong></center><br><br>');
                      addhours(2);
                      s.daycount += 20;
                      html('<p class="ulvendorown">install</p>');
                    }
                  });
                });
                delete s.event1010;
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            include('GenBuy');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.healpart === 1) {
              text(' ');
              t.nogo = true;
              text(' ');
              link('Proceed', 'Doctors', () => {
                s.healpart = 2;
              });
              text(' ');
              link('Decline', 'Doctors', () => {
                s.healpart = 3;
              });
              text(' ');
            } else {
              text(' ');
              if (s.action1 !== true) {
                link('Implants & Surgery', 'Doctors', () => {
                  s.action1 = true;
                  s.action2 = false;
                  s.action = 1;
                });
              } else {
                html('<p class="usedpass">Implants &amp; Surgery</p>');
              }
              text(' ');
              if (s.action2 !== true) {
                link('Healing & materials', 'Doctors', () => {
                  s.action2 = true;
                  s.action1 = false;
                  s.action = 1;
                });
              } else {
                html('<p class="usedpass">Healing &amp; materials</p>');
              }
              text(' ');
              if (s.back_doc >= 3 && s.healpart === undefined) {
                link('Heal party', 'Doctors', () => {
                  s.healpart = 1;
                  s.action1 = false;
                  s.action2 = false;
                  s.action = 1;
                });
              }
              text(' ');
              if (s.action !== 3) {
                link('courses', 'Doctors', () => {
                  s.action1 = false;
                  s.action2 = false;
                  s.action = 3;
                });
              } else {
                html('<p class="usedpass">courses</p>');
              }
              text(' ');
              if (s.sawhospital === undefined || s.sawhospital === 1) {
                if (s.action !== 4) {
                  link('apply for work', 'Doctors', () => {
                    s.action1 = false;
                    s.action2 = false;
                    s.action = 4;
                  });
                } else {
                  html('<p class="usedpass">apply for work</p>');
                }
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.healpart !== 1) {
              text(' ');
              link('Leave', 'Heights');
              text(' ');
              if (s.sawhospital === 1 && s.medicine >= 70) {
                text(' ');
                link('Take examination', 'M4Scaving', () => {
                  s.m4scaving = 31;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.sawhospital >= 2) {
                text(' ');
                if (s.daycount >= 80 && s.daycount <= 110) {
                  text(' ');
                  link('start shift', 'M4Scaving', () => {
                    s.m4scaving = 32;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.docevent1 = random(1, 11);
                    s.docevent2 = random(1, 12);
                    s.docevent3 = random(1, 10);
                  });
                  text(' ');
                } else {
                  el('p', { class: 'usedpass' }, () => {
                    text('st. shift (too ');
                    if (s.daycount >= 50 && s.daycount <= 79) {
                      text('early');
                    } else {
                      text('late');
                    }
                    text(')');
                  });
                }
                text(' ');
                if (s.daycount >= 80 && s.daycount <= 150) {
                  text(' ');
                  if (s.docrep >= 75) {
                    link('research', 'M4Scaving', () => {
                      s.m4scaving = 32;
                      s.adpos = 3;
                      s.adpos2 = 0;
                    });
                  } else {
                    html('<p class="usedpass">research (rep 75+)</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="usedpass">research (too late)</p>');
                }
                text(' ');
                if (s.doccash <= 2999999 && s.cash >= 250000) {
                  link('donate ($250k)', 'Doctors', () => {
                    s.action = 5;
                    s.action1 = false;
                    s.action2 = false;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.quest_docscav === undefined || s.quest_docres >= 50) {
                text(' ');
                link('collect resources', 'M4Scaving', () => {
                  s.m4scaving = 37;
                  s.adpos = 0;
                });
                text(' ');
              } else if (s.quest_docscav === 50) {
                text(' ');
                link('return resources', 'M4Scaving', () => {
                  s.m4scaving = 37;
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_safranek === 20) {
                text(' ');
                for (t.ns of values(s.npc)) {
                  text(' ');
                  if (t.ns.state >= 1 && t.ns.elstimmed >= 1) {
                    t.blocketh = true;
                    t.checkav = t.ns.girlid;
                    t.checkstate = t.ns.state;
                    if (t.ns.elstimmed >= 1 && t.ns.bondage <= 0) {
                      t.ns.elstimmed = 0;
                      delete t.blocketh;
                    }
                  }
                  text(' ');
                }
                text(' ');
                if (t.blocketh !== true) {
                  text(' ');
                  link('Talk (safranek)', 'M4Scaving', () => {
                    s.m4scaving = 36;
                    s.adpos = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (s.doccash !== undefined) {
              el('div', { class: 'interactbox' }, () => {
                html('<strong>- CHH TREASURY -</strong><br>');
                el('strong', {}, () => {
                  text('$');
                  print(setup.formatNumber(s.doccash));
                });
                text(' ');
                if (s.docrep >= -100) {
                  html('<br><div class="tex10px"><br></div><strong>- REPUTATION -</strong><br>');
                  el('strong', {}, () => {
                    print(setup.formatNumber(s.docrep));
                  });
                  text(' ');
                }
                text(' ');
                if (s.docresexp >= 1 && t.maxres !== undefined) {
                  html('<br><div class="tex10px"><br></div><strong>- RESEARCH PROGRESS -</strong>');
                  el('progress', { value: String(s.docresexp), max: String(t.maxres) });
                }
              });
            } else {
              text(' ');
              include('InteractStart');
              text(' ');
            }
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
        s.removebutt = false;
        s.action5 = false;
        s.action6 = false;
      });
    });
  });
}
