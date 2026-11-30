// Migrated from Twine passage "ShowReport" (tags: nobr).
import {
  breakLoop,
  clone,
  continueLoop,
  el,
  entries,
  html,
  loop,
  print,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';
import { daysLeftOf, logEntries, openOps } from '../../lib/spy-reports';

export const meta = { name: 'ShowReport', tags: ['nobr'] };

export default function p_ShowReport() {
  el('div', { id: 'wrapper2' }, () => {
    t.title = 'LOG';
    if (s.report_npc) {
      text(' ');
      t.report_npc = clone(s.report_npc);
      text('  ');
      t.report = [t.report_npc];
      text(' ');
      t.title = "Yesterday's report for " + s.report_npc.girlname + ' ' + s.report_npc.last;
      text(' ');
      if (s.superior) {
        text(' ');
        t.relations = [
          ['title', 1, 5, 'HOUSE STAFF REPORT'],
          ['dayblock', 17, 16, 'GUARD CAPTAIN REPORT'],
          ['dayblock', 19, 'assigned', 'EDUCATOR REPORT'],
        ];
        text(' ');
        loop(values(s.relations), (v) => {
          t.relation = v;
          text('       ');
          if (s.report_npc[t.relation[0]] === t.relation[1]) {
            text('      ');
            t.title = t.relation[3];
            text('       ');
            if (t.relation[2] === 'assigned') {
              text('   ');
              for (t.current_npc of values(s.npc)) {
                text('     ');
                if (t.current_npc[t.relation[2]] === s.report_npc.actnpc) {
                  text('     ');
                  t.report.push(t.current_npc);
                  text('     ');
                }
                text('   ');
              }
              text('   ');
            } else {
              text('   ');
              for (t.current_npc of values(s.npc)) {
                text('     ');
                if (t.current_npc.dayblock === t.relation[2] && t.current_npc.actnpc !== t.report_npc.actnpc) {
                  text('     ');
                  t.report.push(t.current_npc);
                  text('     ');
                }
                text('   ');
              }
              text('   ');
            }
            text('   ');
            breakLoop();
            text('   ');
          }
          text(' ');
        });
        text('    ');
      }
      text(' ');
    } else {
      text(' ');
      t.report = s.npc;
      text(' ');
    }
    el('center', {}, () => {
      el('h2', {}, () => {
        show(t.title, '_title');
      });
    });
    html('<hr>');
    // spy network: what came in lately and what is waiting on you
    if (logEntries().length || openOps().length) {
      html('<br><center><h3>SPY NETWORK</h3></center><hr>');
      for (const op of openOps()) {
        html(
          `<center><strong>${op.title}</strong> (${op.type}, ${daysLeftOf(op)} day${daysLeftOf(op) === 1 ? '' : 's'} left)</center>`,
        );
      }
      for (const e of logEntries()) html(`<center>${e.text}</center>`);
      html('<br>');
    }
    t.raanaReportOrder168 = setup.raanaModuleEnabledV16146('npc_reports') ? [1, 2, 3] : [3, 2, 1];
    for (t.raanaReportSection168 of values(t.raanaReportOrder168)) {
      text(' ');
      switch (t.raanaReportSection168) {
        case 1: {
          text(' ');
          t.writeHeader = true;
          text(' ');
          if (s.relats) {
            text(' ');
            for (t.relat of values(s.relats)) {
              text('   ');
              if (t.relat) {
                text('     ');
                if (t.writeHeader === true) {
                  html('<br><center><h3>RELATIONSHIPS</h3></center><hr>');
                  t.writeHeader = false;
                }
                el('center', {}, () => {
                  show(t.relat, '_relat');
                  html('<br>');
                });
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          break;
        }
        case 2: {
          text(' ');
          t.writeHeader = true;
          text(' ');
          t.bevents = 0;
          text(' ');
          for (t.birthday of values(t.report)) {
            text(' ');
            if (t.birthday.state >= 1) {
              text(' ');
              if (t.birthday.revitaluses === undefined) {
                text(' ');
                t.bdays = t.birthday.agedays;
                text(' ');
              } else if (t.birthday.revitaluses >= 0) {
                text(' ');
                t.bdays = t.birthday.realagedays;
                text(' ');
              }
              text(' ');
              t.bi = 365;
              t.bi -= t.bdays;
              text(' ');
              if ((t.bdays >= 360 && t.bdays <= 364) || t.bdays === 0) {
                text(' ');
                if (t.writeHeader === true) {
                  html('<br><center><h3>BIRTHDAYS</h3></center><hr>');
                }
                text(' ');
                t.writeHeader = false;
                text(' ');
                if (t.bdays === 0) {
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      show(t.birthday.girlname, '_birthday.girlname');
                      text(' birthday is today!');
                    });
                    html('<br>');
                  });
                } else {
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      show(t.birthday.girlname, '_birthday.girlname');
                      text(' (');
                      show(t.bi, '_bi');
                      text(' day');
                      if (t.bi !== 1) {
                        text('s');
                      }
                      text(' left)!');
                    });
                    html('<br>');
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          break;
        }
        case 3: {
          text(' ');
          loop(values(t.report), (v) => {
            t.chs = v;
            text('     ');
            if (!t.chs.reports || t.chs.state < 1) {
              text('       ');
              continueLoop();
              text('     ');
            }
            text('   ');
            t.printName = true;
            text('      ');
            if (s.report_npc && !s.superior) {
              text('   ');
              t.printName = false;
              text('   ');
            }
            text('   ');
            for ([t.counter, t.entry] of entries(t.chs.reports[1])) {
              text('     ');
              t.value = t.chs.reports[1][t.counter];
              text('    ');
              if (
                (t.value !== 0 && typeof t.value === 'number' && !Number.isNaN(t.value)) ||
                t.chs.actnpc === s.bedslave ||
                (t.chs.salarynow != null &&
                  t.chs.salary != null &&
                  t.chs.salarynow < t.chs.salary &&
                  t.printName === true)
              ) {
                text('     ');
                if (t.printName === true) {
                  text('     ');
                  if (t.chs.salarynow != null && t.chs.salary != null && t.chs.salarynow < t.chs.salary) {
                    el('div', { class: 'red uppernocut' }, () => {
                      el('strong', {}, () => {
                        print(t.chs.girlname + ' ' + t.chs.last);
                      });
                    });
                  } else {
                    el('div', { class: 'uppernocut' }, () => {
                      el('strong', {}, () => {
                        print(t.chs.girlname + ' ' + t.chs.last);
                      });
                    });
                  }
                  text('     ');
                  t.printName = false;
                  text('     ');
                }
                text('     ');
                if (t.value !== 0) {
                  t.label = t.chs.reports[0][t.counter];
                  t.sign = t.value >= 1 ? '+' : '';
                  el('div', { class: 'padd20left' }, () => {
                    html('<strong>-</strong>    ');
                    print('<b>' + t.label + '</b> ' + ' ' + t.sign + t.value + '.');
                    html('<br>');
                  });
                }
                text('     ');
              }
              text('         ');
            }
            text('           ');
            if (s.report_npc && s.superior === undefined) {
              text('   ');
              if (t.chs.reports[2].length !== 0) {
                html('<br>');
                el('div', {}, () => {
                  print(t.chs.girlname + ' was working as a scavanger and collected:');
                });
                t.scavanger = [
                  'Merchandise',
                  'Tendstims',
                  'Energy cells',
                  'Durasteel',
                  'Common Artifact',
                  'Uncommon Artifact',
                  'Rare Artifact',
                ];
                for ([t.counter, t.label] of entries(t.scavanger)) {
                  text('      ');
                  if (t.chs.reports[2][t.counter] !== 0) {
                    t.value = t.chs.reports[2][t.counter];
                    el('div', { class: 'padd20left' }, () => {
                      el('li', {}, () => {
                        show(t.label, '_label');
                        text(': ');
                        show(t.value, '_value');
                      });
                    });
                  }
                  text('   ');
                }
                text('   ');
              } else if (t.chs.reports[3].length !== 0) {
                html('<br>');
                el('div', {}, () => {
                  print(t.chs.girlname + ' was working as a hunter and collected:');
                });
                t.hunter = ['Food', 'Raw meat', 'Leather', 'Skins', 'Pelts'];
                for ([t.counter, t.label] of entries(t.hunter)) {
                  text('      ');
                  if (t.chs.reports[3][t.counter] !== 0) {
                    t.value = t.chs.reports[3][t.counter];
                    el('div', { class: 'padd20left' }, () => {
                      el('li', {}, () => {
                        show(t.label, '_label');
                        text(': ');
                        show(t.value, '_value');
                      });
                    });
                  }
                  text('   ');
                }
                text('   ');
              }
              text('   ');
            }
            text('               ');
            if (t.chs.actnpc === s.bedslave && s.superior === undefined) {
              el('div', { class: 'padd20left' }, () => {
                html('<strong>[BED SLAVE]</strong>   \t');
                if (s.bedslavesex === undefined) {
                  show(t.chs.girlname, '_chs.girlname');
                  text(' (assigned bed partner) failed to provide you with her services tonight!');
                }
                text(' \t');
                if (s.bedslavesex === 1) {
                  text('Right before bedtime, ');
                  show(t.chs.girlname, '_chs.girlname');
                  text(
                    ' provides you with a 20-minute long session of oral sex that ends with you cumming in her mouth.     \t',
                  );
                  if (s.bedslavetype >= 1) {
                    text(
                      'The session is pretty rough – you deepthroat the girl on several occasions and make sure she gets to taste your cock in all possible ways.',
                    );
                  }
                  text('     ');
                }
                text(' \t');
                if (s.bedslavesex === 2) {
                  text('After undressing for the night, you summon ');
                  show(t.chs.girlname, '_chs.girlname');
                  text(' to your bedchamber where you');
                  if (t.chs.belted >= 1) {
                    text(' remove her belt temporarily and');
                  }
                  text(' fuck her for a good 20 minutes before spraying your load inside her pussy.     \t');
                  if (s.bedslavetype >= 1) {
                    html(
                      'The session is far from <em>vanilla</em>' +
                        ' – you ram the girl really hard and push your manhood deep inside her with each thrust.',
                    );
                  }
                  text('     ');
                }
                text(' ');
                if (s.bedslavesex === 3) {
                  text('After undressing yourself and ');
                  show(t.chs.girlname, '_chs.girlname');
                  text(', you');
                  if (t.chs.belted >= 1) {
                    text(' remover her belt temporarily and');
                  }
                  text(
                    ' start giving her ass a good pounding and thrust your cock in and out of her anus for almost 30 minutes before filling her intestines with your cum. \t',
                  );
                  if (s.bedslavetype >= 1) {
                    text('The session is pretty wild - ');
                    show(t.chs.girlname, '_chs.girlname');
                    text(' will definitely feel this fuck tomorrow.');
                  }
                  text(' ');
                }
                t.aff = true;
              });
            }
            text(' ');
            if (t.chs.state >= 1 && s.demandsal === true) {
              text(' ');
              if (t.chs.salarynow < t.chs.salary) {
                text(' ');
                if (t.name === t.chs.girlname && t.named !== true) {
                  t.named = true;
                  el('div', { class: 'uppernocut' }, () => {
                    el('strong', {}, () => {
                      show(t.chs.girlname, '_chs.girlname');
                    });
                  });
                  html('<br>');
                }
                el('div', { class: 'padd20left' }, () => {
                  html('<strong>[SALARY DEMAND]</strong> ');
                  show(t.chs.girlname, '_chs.girlname');
                  text(' ');
                  if (t.chs.actnpc === s.firstwife) {
                    text('would like');
                  } else {
                    text('wants');
                  }
                  text(' a higher Salary (minimum $');
                  show(t.chs.salary, '_chs.salary');
                  text(')! ');
                  t.aff = true;
                });
              }
              text(' ');
            }
            text(' ');
            if (t.chs.state >= 1) {
              text(' ');
              if (t.chs.notpaid >= 1) {
                text(' ');
                if (t.name === t.chs.girlname && t.named !== true) {
                  t.named = true;
                  el('div', { class: 'uppernocut' }, () => {
                    el('strong', {}, () => {
                      show(t.chs.girlname, '_chs.girlname');
                    });
                  });
                  html('<br>');
                }
                el('div', { class: 'padd20left' }, () => {
                  html('<strong>[SALARY NOT PAID]</strong> ');
                  show(t.chs.girlname, '_chs.girlname');
                  text(' is not getting paid due to insufficient funds. ');
                  if (t.chs.sex === 0) {
                    text('Her');
                  } else {
                    text('His');
                  }
                  text(' Affection and Anger have been modified! ');
                  t.aff = true;
                });
              }
              text(' ');
            }
            text('      ');
            if (t.printName === false) {
              html('<br>');
            }
            text('    ');
          });
          text(' ');
          break;
        }
      }
      text(' ');
    }
    delete s.report_npc;
    if (s.superior) {
      text(' ');
      delete s.superior;
      text(' ');
    }
    html('<br>');
  });
}
