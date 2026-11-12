// Migrated from Twine passage "Persuadeagain" (tags: gray no-transition).
import { el, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Persuadeagain', tags: ['gray', 'no-transition'] };

export default function p_Persuadeagain() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          s.descroll = random(1, 4);
          s.descroll2 = random(1, 4);
          s.descroll3 = random(1, 9);
          s.descroll4 = random(1, 5);
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          include('PersuadeEngine');
          text(' ');
          include('PerText');
          t.pic = 1;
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
            if (s.action1 === true && s.action2 === false) {
              text(' ');
              link('Continue', 'Persuadeagain', () => {
                s.action2 = true;
                s.action1 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.action2 === true && s.chance >= 1) {
              text(' ');
              if (s.gotooral) {
                link('Continue', 'Oralmaster', () => {
                  s.action2 = false;
                });
              }
              text(' ');
              if (s.gotoanal) {
                link('Continue', 'Analmaster', () => {
                  s.action2 = false;
                });
              }
              text(' ');
              if (s.gotopussy) {
                link('Continue', 'Pussymaster', () => {
                  s.action2 = false;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.action2 === true && s.chance <= 0) {
              text(' ');
              if (s.comesfromsed === true && s.wsex !== 1) {
                link('Cancel', 'Makeoutsimulator', () => {
                  s.action2 = false;
                });
              }
              text(' ');
              if (s.comesfromint === true && s.wsex !== 1) {
                link('Cancel', 'Interact');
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
