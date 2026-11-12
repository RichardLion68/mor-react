// Migrated from Twine passage "Analmaster" (tags: gray no-transition).
import { el, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'Analmaster', tags: ['gray', 'no-transition'] };

export default function p_Analmaster() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          t.analgo = true;
          text(' ');
          include('RoomGo2');
          s.gotoanal = false;
          s.persuadeagainsuccess = false;
          s.penetrateanal = false;
          s.analnow = true;
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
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
            include('RoomGo');
            text(' ');
            if (s.action12 === true) {
              text(' ');
              if (s.naked === false) {
                text(' ');
                link('Undress', 'Analini', () => {
                  s.action6 = true;
                  s.action12 = false;
                });
                text(' ');
              } else {
                text(' ');
                link('Continue', 'Analini', () => {
                  s.action6 = true;
                  s.action12 = false;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            link('Cancel', 'Interact');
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
