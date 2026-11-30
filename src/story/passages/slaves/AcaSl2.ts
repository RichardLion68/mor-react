// Migrated from Twine passage "AcaSl2".
import { el, hovertip, html, link, s, show, t, text } from '../../api';

export const meta = { name: 'AcaSl2', tags: [] };

export default function p_AcaSl2() {
  text(' ');
  t.acaskill = 0;
  text(' ');
  t.techskill = 0;
  text(' ');
  t.prestgain = 0;
  text(' ');
  t.disloss = 0;
  text(' ');
  t.acabase = 90;
  text(' ');
  t.techbase = 110;
  text(' ');
  if (t.npc.aca >= 100) {
    t.acabase += 15;
    t.acaskill += 15;
  }
  text(' ');
  if (t.npc.aca >= 120) {
    t.acabase += 25;
    t.acaskill += 25;
  }
  text(' ');
  if (t.npc.tech >= 100) {
    t.techbase += 15;
    t.techskill += 15;
  }
  text(' ');
  if (t.npc.tech >= 120) {
    t.techbase += 25;
    t.techskill += 25;
  }
  text(' ');
  if (t.npc.prest >= 50) {
    t.acabase += 5;
    t.techbase += 5;
    t.prestgain += 5;
  }
  text(' ');
  if (t.npc.prest >= 150) {
    t.acabase += 15;
    t.techbase += 15;
    t.prestgain += 15;
  }
  text(' ');
  if (t.npc.discipline <= 19) {
    t.acabase -= 15;
    t.techbase -= 15;
    t.disloss += 15;
  }
  text(' ');
  if (t.npc.discipline <= 39) {
    t.acabase -= 15;
    t.techbase -= 15;
    t.disloss += 15;
  }
  text(' ');
  if (s.action10b === true) {
    html('<center><strong>ACADEMICS LECTURER ASSIGNMENT</strong></center><div class="tex8px"><br></div>');
    show(t.girlname, '_girlname');
    text(' will work as a lecturer that holds daily classes and fills in for the professors. ');
    if (t.sex === 0) {
      text("She'll");
    } else {
      text("He'll");
    }
    html(
      ' also act as a classroom assistant. <br><br><div class="row"> <div class="vendorleft left"> <center>' +
        '<strong>DAILY GAINS</strong></center> <div class="padd70left"> <ul> <li><strong>Discipline:</strong>' +
        ' 1.0% </li> <li><strong>INTELLIGENCE:</strong> 2.0% </li> <li><strong>WILLPOWER:</strong> 4.0% </li>' +
        ' <li><strong>Income: </strong> $40 </li> </ul> </div> </div> <div class="vendorleft left"> <center>' +
        '<strong>OTHER NOTES</strong></center> <div class="padd70left"> <ul> <li><strong>Schedule:</strong>' +
        ' 9am-4pm</li> <li><strong>Stamina loss:</strong> 20% </li> </ul> </div> <br> <center><strong>' +
        'HEAD PROFESSOR</strong><br> Nadarian Wolf </center> </div> </div>',
    );
  }
  text(' ');
  if (s.action11b === true) {
    html('<center><strong>SCIENCE LECTURER (SAH)</strong></center><div class="tex8px"><br></div>');
    show(t.girlname, '_girlname');
    text(' will work as a lecturer within the SAH department. ');
    if (t.sex === 0) {
      text('Her');
    } else {
      text('His');
    }
    html(
      ' daily chores include preparing for advanced computer classes, monitoring computers, and jumping in for professors.  <br>' +
        '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAINS</strong></center>' +
        ' <div class="padd70left"> <ul> <li><strong>Science:</strong> 1.0% </li> <li><strong>' +
        'INTELLIGENCE:</strong> 2.0% </li> <li><strong>WILLPOWER:</strong> 3.0% </li> <li><strong>' +
        'Income: </strong> $40 </li> </ul> </div> </div> <div class="vendorleft left"> <center><strong>' +
        'OTHER NOTES</strong></center> <div class="padd70left"> <ul> <li><strong>Schedule:</strong>' +
        ' 9am-4pm</li> <li><strong>Stamina loss:</strong> 20% </li> </ul> </div> <br> <center><strong>' +
        'HEAD PROFESSOR</strong><br> Dalmar Cornell </center> </div> </div>',
    );
  }
  text(' ');
  if (s.action12b === true) {
    html('<center><strong>ACADEMICS PROFESSOR</strong></center><div class="tex8px"><br></div>');
    show(t.girlname, '_girlname');
    html(
      " will earn a professor's assignment and teach classes as a master lecturer in history, geography and natural history.  <br>" +
        '<br>',
    );
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft left' }, () => {
        html('<center><strong>DAILY GAINS</strong></center>');
        el('div', { class: 'padd70left' }, () => {
          el('ul', {}, () => {
            html(
              '<li><strong>Discipline:</strong> 1.0% </li><li> <strong>Academics:</strong> 1.0%</li><li><strong>' +
                'INTELLIGENCE:</strong> 3.0% </li><li><strong>WILLPOWER:</strong> 8.0% </li>',
            );
            el('li', {}, () => {
              html('<strong>Income: </strong> ');
              hovertip(
                () => {
                  html('<strong>Base income:</strong> $90<br><strong>From skill:</strong> +$');
                  show(t.acaskill, '_acaskill');
                  html('<br><strong>From Prestige:</strong> +$');
                  show(t.prestgain, '_prestgain');
                  html('<br><strong>From Discipline:</strong> -$');
                  show(t.disloss, '_disloss');
                },
                () => {
                  el('div', { class: 'green' }, () => {
                    text('+$');
                    show(t.acabase, '_acabase');
                  });
                },
              );
            });
            html('<li><strong>Influence: </strong> +4/day </li>');
          });
        });
      });
      html(
        '<div class="vendorleft left"> <center><strong>OTHER NOTES</strong></center> <div class="padd70left">' +
          ' <ul> <li><strong>Schedule:</strong> 9am-4pm</li> <li><strong>Stamina loss:</strong> 20% </li> </ul>' +
          ' </div> <br> <center><strong>HEAD PROFESSOR</strong><br> Nadarian Wolf </center> </div>',
      );
    });
  }
  text(' ');
  if (s.action13b === true) {
    html('<center><strong>SCIENCE PROFESSOR</strong></center><div class="tex8px"><br></div>');
    show(t.girlname, '_girlname');
    text(' will work as a master lecturer within the SAH department. ');
    if (t.sex === 0) {
      text("She'll");
    } else {
      text("He'll");
    }
    html(' hold classes, handle computers and sit in the SAH council. <br><br>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft left' }, () => {
        html('<center><strong>DAILY GAINS</strong></center>');
        el('div', { class: 'padd70left' }, () => {
          el('ul', {}, () => {
            html(
              '<li><strong>Discipline:</strong> 2.0% </li><li> <strong>Science:</strong> 1.0%</li><li><strong>' +
                'INTELLIGENCE:</strong> 4.0% </li><li><strong>WILLPOWER:</strong> 10.0% </li>',
            );
            el('li', {}, () => {
              html('<strong>Income: </strong> ');
              hovertip(
                () => {
                  html('<strong>Base income:</strong> $110<br><strong>From skill:</strong> +$');
                  show(t.techskill, '_techskill');
                  html('<br><strong>From Prestige:</strong> +$');
                  show(t.prestgain, '_prestgain');
                  html('<br><strong>From Discipline:</strong> -$');
                  show(t.disloss, '_disloss');
                },
                () => {
                  el('div', { class: 'green' }, () => {
                    text('+$');
                    show(t.techbase, '_techbase');
                  });
                },
              );
            });
            html('<li><strong>Influence: </strong> +4/day </li>');
          });
        });
      });
      html(
        '<div class="vendorleft left"> <center><strong>OTHER NOTES</strong></center> <div class="padd70left">' +
          ' <ul> <li><strong>Schedule:</strong> 9am-4pm</li> <li><strong>Stamina loss:</strong> 30% </li> </ul>' +
          ' </div> <br> <center><strong>HEAD PROFESSOR</strong><br> Obaar Walker </center> </div>',
      );
    });
  }
  el('div', { class: 'acabutts' }, () => {
    el('div', { class: 'ulvendor' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft' }, () => {
          link('Back', 'SMenu2', () => {
            s.event2 = false;
          });
        });
        el('div', { class: 'vendorleft padd10right' }, () => {
          if (s.maxpro >= 1 && t.npc.age >= 15) {
            text(' ');
            if (s.action10b === true) {
              text(' ');
              if (t.npc.title !== 901) {
                link('Apply', 'SMenu2', () => {
                  t.npc.teacher = 1;
                  s.event2 = false;
                  t.npc.dayblock = 7;
                  s.maxpro -= 1;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.action11b === true) {
              text(' ');
              if (t.npc.title !== 901) {
                link('Apply', 'SMenu2', () => {
                  t.npc.teacher = 2;
                  s.event2 = false;
                  t.npc.dayblock = 7;
                  s.maxpro -= 1;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.action12b === true) {
              text(' ');
              if (t.npc.title !== 901) {
                link('Apply', 'SMenu2', () => {
                  t.npc.teacher = 3;
                  s.event2 = false;
                  t.npc.dayblock = 7;
                  s.maxpro -= 1;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.action13b === true) {
              text(' ');
              if (t.npc.title !== 901) {
                link('Apply', 'SMenu2', () => {
                  t.npc.teacher = 4;
                  s.event2 = false;
                  t.npc.dayblock = 7;
                  s.maxpro -= 1;
                });
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.age <= 14) {
              el('center', {}, () => {
                el('strong', {}, () => {
                  show(t.girlname, '_girlname');
                  html(' needs to be 15 years or older <br>to work at The Academy!');
                });
              });
            } else {
              html('<center><strong>You have reached the maximum number of Academy assignments!</strong></center>');
            }
            text(' ');
          }
        });
      });
    });
  });
  s.action10b = false;
  s.action11b = false;
  s.action12b = false;
  delete s.action13b;
}
