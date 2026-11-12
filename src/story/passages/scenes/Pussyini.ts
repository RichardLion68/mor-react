// Migrated from Twine passage "Pussyini" (tags: gray no-transition).
import { el, include, link, s, show, text } from '../../api';

export const meta = { name: 'Pussyini', tags: ['gray', 'no-transition'] };

export default function p_Pussyini() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          include('IniDescs');
          text(' ');
          if (s.pussyscene3 === true) {
            s.penetratepussy = true;
          }
          text(' ');
          include('PutinTexts');
          s.action11 = false;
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
            if (s.penetratepussy === false && s.pussyscene3 === false) {
              text(' ');
              link('Penetrate pussy', 'Pussyini', () => {
                s.penetratepussy = true;
                s.pussyrounds = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.penetratepussy === true) {
              text(' ');
              if (s.pussyscene3 !== true) {
                text(' ');
                link('Continue (careful)', 'Pussysimulation', () => {
                  s.actway = 1;
                });
                text(' ');
                link('Continue (normal)', 'Pussysimulation', () => {
                  s.actway = 2;
                });
                text(' ');
                link('Continue (hard!)', 'Pussysimulation', () => {
                  s.actway = 3;
                });
                text(' ');
              } else {
                text(' ');
                link('Start', 'Pussysimulation', () => {
                  s.actway = 1;
                  s.pussyrounds = 1;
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
