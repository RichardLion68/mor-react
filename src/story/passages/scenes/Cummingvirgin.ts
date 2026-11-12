// Migrated from Twine passage "Cummingvirgin" (tags: gray no-transition).
import { el, include, link, s, t, text } from '../../api';

export const meta = { name: 'Cummingvirgin', tags: ['gray', 'no-transition'] };

export default function p_Cummingvirgin() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          t.isvirgin = true;
          s.hascummed = true;
          s.cumbuild = 0;
          el('div', { class: 'headsign' }, () => {
            if (s.gotoanalvirgin) {
              text('ANAL SEX');
              t.anal = true;
            }
            text(' ');
            if (s.gotovirgin) {
              text('VAGINAL SEX');
              t.vag = true;
            }
          });
          include('Libido');
          text(' ');
          include('VirginCumEngine');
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
            if (s.hadvirgin === true && s.action5 === true) {
              text(' ');
              if (s.virgincancel === false) {
                text(' ');
                link('Cum (pussy)!', 'Cummingvirgin', () => {
                  s.pussycum = true;
                  s.action5 = false;
                });
                text(' ');
              }
              text(' ');
              if (s.virgincancel === true) {
                text(' ');
                link('Cum (belly)!', 'Cummingvirgin', () => {
                  s.pussycum = true;
                  s.action5 = false;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.hadanalvirgin === true && s.action5 === true) {
              text(' ');
              if (s.analvirgincancel === false) {
                text(' ');
                link('Cum in ass!', 'Cummingvirgin', () => {
                  s.asscum = true;
                  s.action5 = false;
                });
                text(' ');
              }
              text(' ');
              if (s.analvirgincancel === true) {
                text(' ');
                link('Cum over ass!', 'Cummingvirgin', () => {
                  s.asscum = true;
                  s.action5 = false;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action5 === false) {
              text(' ');
              link('Continue', 'Finishvirgin', () => {
                s.action13 = true;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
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
