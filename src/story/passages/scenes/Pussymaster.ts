// Migrated from Twine passage "Pussymaster" (tags: gray no-transition).
import { el, html, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'Pussymaster', tags: ['gray', 'no-transition'] };

export default function p_Pussymaster() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          t.pussygo = true;
          text(' ');
          include('RoomGo2');
          s.pussynow = true;
          s.pussyscene1 = false;
          s.pussyscene2 = false;
          s.pussyscene3 = false;
          if (s.action12 === false) {
            text(' ');
            s.sexscene = 0;
            text(' ');
            s.gotopussy = false;
            text(' ');
          }
          s.penetratepussy = false;
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          include('IniDescs');
          text('  ');
          if (s.action12 === true && s.action6 === true && s.action11 === false) {
            text(' What position did you have in mind? ');
          }
          text(' ');
          if (s.action11 === true) {
            html(' <strong>Sadistic focus activated!</strong> ');
          }
        });
        el('div', { class: 'pic' }, () => {
          include('Actives');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action12 === false && s.action11 === false) {
              text(' ');
              include('RoomGo');
              text(' ');
            }
            text(' ');
            if (s.action12 === true && s.action6 === false) {
              text(' ');
              if (s.naked === false) {
                text(' ');
                link('Undress', 'Pussymaster', () => {
                  s.action6 = true;
                });
                text(' ');
              } else {
                text(' ');
                link('Continue', 'Pussymaster', () => {
                  s.action6 = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action12 === true && s.action6 === true) {
              text(' ');
              t.blockmiss = true;
              text(' ');
              if (
                s.girlid !== 7 &&
                s.girlid !== 17 &&
                s.girlid !== 105 &&
                s.girlid !== 35 &&
                s.girlid !== 9 &&
                s.goingtooff === undefined
              ) {
                text(' ');
                delete t.blockmiss;
                text(' ');
              }
              text('  ');
              if (
                t.girlid === 7 ||
                t.girlid === 35 ||
                t.girlid === 45 ||
                t.girlid === 50 ||
                t.girlid === 212 ||
                t.girlid === 211 ||
                t.girlid === 17
              ) {
                delete t.blockmiss;
              }
              text(' ');
              if (t.blockmiss !== true) {
                link('Missionary', 'Pussyini', () => {
                  s.pussyscene1 = true;
                  s.action12 = false;
                  s.action6 = false;
                });
              }
              text(' ');
              link('Doggy style', 'Pussyini', () => {
                s.pussyscene2 = true;
                s.action12 = false;
                s.action6 = false;
              });
              text(' ');
              link('Cowgirl', 'Pussyini', () => {
                s.pussyscene3 = true;
                s.action12 = false;
                s.action6 = false;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action12 === true && s.action6 === true && s.action11 === false && s.state === 0) {
              text(' ');
              link('Make it rough!', 'Pussymaster', () => {
                s.action11 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.action11 === true && s.state === 0) {
              html('<p class="usedpass">Make it rough!</p>');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('BondInt');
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
      });
    });
  });
}
