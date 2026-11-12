// Migrated from Twine passage "AcaDo2".
import { el, html, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'AcaDo2', tags: [] };

export default function p_AcaDo2() {
  delete s.programch;
  text(' ');
  delete s.teacherch;
  text(' ');
  if (s.action3 === true) {
    el('div', { class: 'headsign' }, () => {
      el('div', { class: 'uppernocut' }, () => {
        show(t.girlname, '_girlname');
        text(' ');
        if (t.npc.status === 10) {
          show(s.pcLastName, '$pcLastName');
        } else {
          show(t.npc.last, '_npc.last');
        }
      });
    });
    html('<br>');
    if (s.event1 !== true && s.event2 !== true && t.chancellor !== true) {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft' }, () => {
          html('<div class="signvendor">STUDENT</div><div class="tex12px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            if (t.program === 0 && t.teacher === 0 && t.dayblock === 0) {
              text(' ');
              link('SCIENCE AND HARDWARE', 'SMenu2', () => {
                s.action10 = true;
                s.event1 = true;
              });
              html('<div class="tex10px"><br></div>');
              link('HISTORY AND Anthropology', 'SMenu2', () => {
                s.action11 = true;
                s.event1 = true;
              });
              html('<div class="tex10px"><br></div>');
              link('ADMINISTRATION AND DOMESTIC ART', 'SMenu2', () => {
                s.action12 = true;
                s.event1 = true;
              });
              html('<div class="tex10px"><br></div>');
              link('GYMNASTICS AND PERFORMANCE', 'SMenu2', () => {
                s.action13 = true;
                s.event1 = true;
              });
              text(' ');
            }
          });
        });
        el('div', { class: 'vendorleft' }, () => {
          html('<div class="signvendor">TEACHER</div><div class="tex12px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            if (t.age >= 21) {
              t.okage = true;
            }
            if (s.credit >= 6000) {
              t.okage = true;
            }
            if (t.program === 0 && t.teacher === 0 && t.dayblock === 0) {
              text(' ');
              if (t.av_aca >= 40) {
                link('ACADEMICS (LECTURER)', 'SMenu2', () => {
                  s.action10b = true;
                  s.event2 = true;
                });
              } else {
                html('<p class="ulvendorown">Academics (lecturer)</p>');
              }
              html('<div class="tex10px"><br></div>');
              if (t.av_tech >= 40) {
                link('SCIENCE PROGRAM (LECTURER)', 'SMenu2', () => {
                  s.action11b = true;
                  s.event2 = true;
                });
              } else {
                html('<p class="ulvendorown">Science program (lecturer)</p>');
              }
              html('<div class="tex10px"><br></div>');
              if (t.av_aca >= 70 && t.okage === true) {
                link('ACADEMICS (PROFESSOR)', 'SMenu2', () => {
                  s.action12b = true;
                  s.event2 = true;
                });
              } else {
                html('<p class="ulvendorown">Academics (professor)</p>');
              }
              html('<div class="tex10px"><br></div>');
              if (t.av_tech >= 70 && t.okage === true) {
                link('SCIENCE PROGRAM (PROFESSOR)', 'SMenu2', () => {
                  s.action13b = true;
                  s.event2 = true;
                });
              } else {
                html('<p class="ulvendorown">Science program (professor)</p>');
              }
              text(' ');
            }
          });
        });
      });
    } else {
      text(' ');
      if (s.action10 === true || s.action11 === true || s.action12 === true || s.action13 === true) {
        text(' ');
        include('Programs2');
        text(' ');
      }
      text(' ');
      if (s.action10b === true || s.action11b === true || s.action12b === true || s.action13b === true) {
        text(' ');
        include('AcaSl2');
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (
    s.action4 === true ||
    s.action5 === true ||
    s.action6 === true ||
    s.action7 === true ||
    s.action8 === true ||
    s.action9 === true
  ) {
    text(' ');
    t.goco = true;
    text(' ');
    if (s.action5 === true || s.action9 === true) {
      t.gowolf = true;
    }
    text(' ');
    if (t.unsetnogo === true) {
      text(' ');
      delete t.goco;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.program >= 1 || t.teacher >= 1) {
    html('<br><br><br><br><br>');
    el('center', {}, () => {
      el('strong', {}, () => {
        el('em', {}, () => {
          show(t.girlname, '_girlname');
          text(' has an active application at the Academy!');
        });
      });
      html('<br>');
      el('strong', {}, () => {
        text('( ');
        if (t.program === 1) {
          text('Science and Hardware');
        }
        text(' ');
        if (t.program === 2) {
          text('History and Anthropology');
        }
        text(' ');
        if (t.program === 3) {
          text('Administration and Domestic art');
        }
        text(' ');
        if (t.program === 4) {
          text('Gymnastics and Performance');
        }
        text(' ');
        if (t.teacher === 1) {
          text('Academics Lecturer');
        }
        text(' ');
        if (t.teacher === 2) {
          text('Science Lecturer');
        }
        text(' ');
        if (t.teacher === 3) {
          text('Academics Professor');
        }
        text(' ');
        if (t.teacher === 4) {
          text('Science Professor');
        }
        text(' )');
      });
    });
  }
  text(' ');
  if (t.dayblock >= 1 && t.teacher === 0 && t.program === 0 && t.chancellor !== true) {
    html('<br><br><br><br>');
    el('center', {}, () => {
      el('em', {}, () => {
        el('strong', {}, () => {
          text('Free ');
          show(t.girlname, '_girlname');
          text(' from all other assignments before applying ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' to the Academy.');
        });
      });
    });
  }
  text(' ');
  if (t.chancellor === true) {
    html(
      '<br><br><br><br><center> <em><strong>' +
        'The Chancellor of Ikaanos cannot be assigned to The Academy!</strong></em> </center>',
    );
  }
  text(' ');
  s.event1 = false;
  text(' ');
  s.event2 = false;
}
