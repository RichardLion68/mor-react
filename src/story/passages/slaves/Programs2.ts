// Migrated from Twine passage "Programs2".
import { el, html, link, s, show, t, text } from '../../api';

export const meta = { name: 'Programs2', tags: [] };

export default function p_Programs2() {
  if (s.action10 === true) {
    html(
      '<center><strong>SCIENCE AND HARDWARE</strong></center><div class="tex8px"><br></div>' +
        " A five-year program that trains Ikaanos' future engineers. The SAH, as it's called, delves into everything from natural history to advanced computers and Grid navigation.  <br>" +
        '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAIN CHANCE</strong>' +
        '</center> <div class="padd70left"> <ul> <li><strong>Science:</strong> 18% </li> <li><strong>' +
        'Academics:</strong> 12% </li> <li><strong>Discipline:</strong> 8% </li> <li><strong>' +
        'INTELLIGENCE:</strong> 8% </li> <li><strong>WILLPOWER:</strong> 8% </li> <li><strong>' +
        'Influence: </strong> +2/day </li> </ul> </div> </div> <div class="vendorleft left"> <center><strong>' +
        'OTHER NOTES</strong></center> <div class="padd70left"> <ul> <li><strong>Schedule:</strong>' +
        ' 9am-4pm</li> <li><strong>Stamina loss:</strong> -10 </li> </ul> </div> <br><div class="tex5px"><br>' +
        '</div> <center><strong>HEAD PROFESSOR</strong><br> Obaar Walker </center> </div> </div>',
    );
    t.costm = '($60/day)';
  }
  text(' ');
  if (s.action11 === true) {
    html(
      '<center><strong>HISTORY AND ANTHROPOLOGY</strong></center><div class="tex8px"><br></div>' +
        " A three-year program that offers a complete understanding of Earth's history, Raanic history, and a thorough overview of life and events on other planets before the severance.  <br>" +
        '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAIN CHANCE</strong>' +
        '</center> <div class="padd70left"> <ul> <li><strong>Academics:</strong> 22% </li> <li><strong>' +
        'Science:</strong> 12% </li> <li><strong>Discipline:</strong> 9% </li> <li><strong>' +
        'INTELLIGENCE:</strong> 9% </li> <li><strong>WILLPOWER:</strong> 6% </li> <li><strong>' +
        'Influence: </strong> +2/day </li> </ul> </div> </div> <div class="vendorleft left"> <center><strong>' +
        'OTHER NOTES</strong></center> <div class="padd70left"> <ul> <li><strong>Schedule:</strong>' +
        ' 9am-4pm</li> <li><strong>Stamina loss:</strong> -10 </li> </ul> </div> <br> <center><strong>' +
        'HEAD PROFESSOR</strong><br> Nadarian Wolf </center> </div> </div>',
    );
    t.costm = '($60/day)';
  }
  text(' ');
  if (s.action12 === true) {
    html(
      '<center><strong>ADMINISTRATION AND DOMESTIC ART</strong></center><div class="tex8px"><br></div>' +
        ' A three-year program that offers the students a thorough understanding of household economy, gastronomy, and maid services.  <br>' +
        '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAIN CHANCE</strong>' +
        '</center> <div class="padd70left"> <ul> <li><strong>Domestic:</strong> 18% </li> <li><strong>' +
        'Administration:</strong> 18% </li> <li><strong>Gardening:</strong> 16% </li> <li><strong>' +
        'Discipline:</strong> 12% </li> <li><strong>Medicine:</strong> 10% </li>  <li><strong>' +
        'Influence: </strong> +2/day </li> </ul> </div> </div> <div class="vendorleft left"> <center><strong>' +
        'OTHER NOTES</strong></center> <div class="padd70left"> <ul> <li><strong>Schedule:</strong>' +
        ' 9am-4pm</li> <li><strong>Stamina loss:</strong> -10 </li> </ul> </div> <br><br> <center><strong>' +
        'HEAD PROFESSOR</strong><br> Theresa Vimaar </center> </div> </div>',
    );
    t.costm = '($60/day)';
  }
  text(' ');
  if (s.action13 === true) {
    html(
      '<center><strong>GYMNASTICS AND PERFORMANCE</strong></center><div class="tex8px"><br></div>' +
        " A three-year program that molds the student's body into chiseled perfection. Has trained some of Raana's most famous artists. <br>" +
        '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAIN CHANCE</strong>' +
        '</center> <div class="padd70left"> <ul> <li><strong>Acrobatics:</strong> 20% </li> <li><strong>' +
        'Dancing:</strong> 15% </li> <li><strong>Discipline:</strong> 15% </li> <li><strong>' +
        'Performance:</strong> 6% </li> <li><strong>DEXTERITY:</strong> 8% </li> <li><strong>' +
        'STAMINA:</strong> 15% </li> <li><strong>STRENGTH:</strong> 8% </li> <li><strong>Influence: </strong>' +
        ' +2/day </li> </ul> </div> </div> <div class="vendorleft left"> <center><strong>OTHER NOTES</strong>' +
        '</center> <div class="padd70left"> <ul> <li><strong>Schedule:</strong> 9am-4pm</li> <li><strong>' +
        'Stamina loss:</strong> -25 </li> <li><div class="red">Injury risk</div></li> <li><div class="red">' +
        'Risk (other)</div></li> </ul> </div> <br> <center><strong>HEAD PROFESSOR</strong><br>' +
        ' Geoffrey Dolme </center> </div> </div>',
    );
    t.costm = '($80/day)';
  }
  el('div', { class: 'acabutts' }, () => {
    el('div', { class: 'ulvendor' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft' }, () => {
          link('Back', 'SMenu2', () => {
            s.event1 = false;
          });
        });
        el('div', { class: 'vendorleft padd10right' }, () => {
          if (s.action10 === true) {
            text(' ');
            if (t.npc.title !== 901) {
              link(
                () => show('Apply ' + t.costm, '"Apply " +_costm'),
                'SMenu2',
                () => {
                  t.npc.program = 1;
                  s.event1 = false;
                  t.npc.dayblock = 6;
                },
              );
            }
            text(' ');
          }
          text(' ');
          if (s.action11 === true) {
            text(' ');
            if (t.npc.title !== 901) {
              link(
                () => show('Apply ' + t.costm, '"Apply " +_costm'),
                'SMenu2',
                () => {
                  t.npc.program = 2;
                  s.event1 = false;
                  t.npc.dayblock = 6;
                },
              );
            }
            text(' ');
          }
          text(' ');
          if (s.action12 === true) {
            text(' ');
            if (t.npc.title !== 901) {
              link(
                () => show('Apply ' + t.costm, '"Apply " +_costm'),
                'SMenu2',
                () => {
                  t.npc.program = 3;
                  s.event1 = false;
                  t.npc.dayblock = 6;
                },
              );
            }
            text(' ');
          }
          text(' ');
          if (s.action13 === true) {
            text(' ');
            if (t.npc.title !== 901) {
              link(
                () => show('Apply ' + t.costm, '"Apply " +_costm'),
                'SMenu2',
                () => {
                  t.npc.program = 4;
                  s.event1 = false;
                  t.npc.dayblock = 6;
                },
              );
            }
            text(' ');
          }
        });
      });
    });
  });
  s.action10 = false;
  s.action11 = false;
  s.action12 = false;
  s.action13 = false;
}
