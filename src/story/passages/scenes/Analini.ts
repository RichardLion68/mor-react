// Migrated from Twine passage "Analini" (tags: gray no-transition).
import { el, include, link, random, s, show, text } from '../../api';

export const meta = { name: 'Analini', tags: ['gray', 'no-transition'] };

export default function p_Analini() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          s.descroll = random(1, 4);
          s.descroll2 = random(1, 6);
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          if (s.penetrateanal === false && s.toobig === false) {
            text(' ');
            include('IniDescs');
            text(' ');
          }
          text(' ');
          include('PutinTexts');
        });
        el('div', { class: 'pic' }, () => {
          include('Actives');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text('  ');
            if (s.penetrateanal === false && s.toobig === false && s.action12 === false) {
              text(' ');
              if (s.cock <= 2) {
                text(' ');
                link('Penetrate anus', 'Analini', () => {
                  s.penetrateanal = true;
                  s.pic = 24;
                });
                text(' ');
              }
              text(' ');
              if (s.cock >= 3 && s.analxp >= 6) {
                text(' ');
                link('Penetrate anus', 'Analini', () => {
                  s.penetrateanal = true;
                  s.pic = 24;
                });
                text(' ');
              }
              text(' ');
              if (s.cock >= 3 && s.analxp <= 5) {
                text(' ');
                link('Penetrate anus', 'Analini', () => {
                  s.toobig = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.penetrateanal === true) {
              text(' ');
              link('Continue (careful)', 'Analsimulation', () => {
                s.action6 = false;
                s.actway = 1;
                s.analrounds = 1;
              });
              text(' ');
              link('Continue (normal)', 'Analsimulation', () => {
                s.action6 = false;
                s.actway = 2;
                s.analrounds = 1;
              });
              text(' ');
              link('Continue (hard!)', 'Analsimulation', () => {
                s.action6 = false;
                s.actway = 3;
                s.analrounds = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.toobig === true) {
              text(' ');
              if (s.wsex === 1) {
                text(' ');
              } else {
                text(' ');
                link('Cancel', 'Interact', () => {
                  s.toobig = false;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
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
