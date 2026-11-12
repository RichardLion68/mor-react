// Migrated from Twine passage "Oralmaster" (tags: gray no-transition).
import { el, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'Oralmaster', tags: ['gray', 'no-transition'] };

export default function p_Oralmaster() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          t.oralgo = true;
          text(' ');
          include('RoomGo2');
          s.gotooral = false;
          s.oralnow = true;
          s.washcockrounds = 0;
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text('  ');
          include('IniDescs');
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
            if (s.action12 === false) {
              text(' ');
              include('RoomGo');
              text('  ');
            }
            text(' ');
            if (s.action12 === true && s.action6 === false) {
              text(' ');
              if (s.naked === false) {
                text(' ');
                link('Undress', 'Oralmaster', () => {
                  s.action6 = true;
                });
                text(' ');
              } else {
                text(' ');
                link('Continue', 'Oralini', () => {
                  s.action12 = false;
                  s.action6 = false;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action12 === true && s.action6 === true) {
              text(' ');
              link('Continue', 'Oralini', () => {
                s.action12 = false;
                s.action6 = false;
              });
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
