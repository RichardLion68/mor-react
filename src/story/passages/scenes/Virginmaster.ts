// Migrated from Twine passage "Virginmaster" (tags: gray no-transition).
import { el, include, link, s, text } from '../../api';

export const meta = { name: 'Virginmaster', tags: ['gray', 'no-transition'] };

export default function p_Virginmaster() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          s.asscum = false;
          s.pussycum = false;
          s.pic = 101;
          el('div', { class: 'headsign' }, () => {
            if (s.gotoanalvirgin) {
              text('ANAL SEX');
            }
            text(' ');
            if (s.gotovirgin) {
              text('VAGINAL SEX');
            }
          });
          include('Libido');
          text(' ');
          if (s.gotoanalvirgin) {
            text(' ');
            include('AnalVirginreactions');
            text(' ');
          }
          text(' ');
          if (s.gotovirgin) {
            text(' ');
            include('Virginreactions');
            text(' ');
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
            if (s.adpos === 0) {
              text(' ');
              link('Normal', 'Virginmaster', () => {
                s.normsuggest = true;
                s.suggestdone = true;
                s.adpos = 1;
              });
              text(' ');
              link('Dominant', 'Virginmaster', () => {
                s.domsuggest = true;
                s.suggestdone = true;
                s.adpos = 1;
              });
              text(' ');
              if (s.wsex === 1) {
                text(' ');
              } else {
                text(' ');
                link('Nevermind', 'Interact', () => {
                  s.suggestdone = false;
                  s.normsuggest = false;
                  s.domsuggest = false;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.suggestdone === true) {
              text(' ');
              if (s.chance >= 1) {
                link('Continue', 'Virginsimulation', () => {
                  s.refusedanalvirgin = false;
                  s.refusedvirgin = false;
                  s.pic = 102;
                });
              }
              text(' ');
              if (s.chance <= 0) {
                text(' ');
                if (s.refusedanalvirgin === true || s.refusedvirgin === true) {
                  text(' ');
                  if (s.wsex === 1) {
                    text(' ');
                  } else {
                    text(' ');
                    link('Cancel', 'Interact', () => {
                      s.suggestdone = false;
                      s.normsuggest = false;
                      s.domsuggest = false;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.refusedanalvirgin === true || s.refusedvirgin === true) {
              text(' ');
              if (s.comesfrom === 1) {
                link('Go back', 'Oralsimulation', () => {
                  s.gotopussy = false;
                  s.gotoanal = false;
                  s.gotooral = false;
                  s.cancelact = false;
                });
              }
              text(' ');
              if (s.comesfrom === 2) {
                link('Go back', 'Analsimulation', () => {
                  s.gotopussy = false;
                  s.gotoanal = false;
                  s.gotooral = false;
                  s.cancelact = false;
                });
              }
              text(' ');
              if (s.comesfrom === 3) {
                link('Go back', 'Pussysimulation', () => {
                  s.gotopussy = false;
                  s.gotoanal = false;
                  s.gotooral = false;
                  s.cancelact = false;
                });
              }
              text(' ');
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
