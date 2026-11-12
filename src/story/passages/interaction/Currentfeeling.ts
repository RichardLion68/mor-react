// Migrated from Twine passage "Currentfeeling" (tags: gray no-transition).
import { el, html, include, link, random, s, show, text } from '../../api';

export const meta = { name: 'Currentfeeling', tags: ['gray', 'no-transition'] };

export default function p_Currentfeeling() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          s.pic = 1;
          s.skillroll = random(1, 100);
          s.skillroll2 = random(1, 100);
          s.comesfromchange = false;
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          if (s.actsugg === false) {
            text(' How do you deliver your request to ');
            show(s.girlname, '$girlname');
            html('?<br><br>');
          }
          text(' ');
          if (s.actsugg === true) {
            text(' ');
            include('Suggest');
            text(' ');
            include('Currentfeelingengine');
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
            if (s.actsugg === false) {
              text(' ');
              link('Politely (charm)', 'Currentfeeling', () => {
                s.normsuggest = true;
                s.actsugg = true;
              });
              text(' ');
              link('Demanding (manipulate)', 'Currentfeeling', () => {
                s.domsuggest = true;
                s.actsugg = true;
              });
              text('  ');
            }
            text(' ');
            if (s.actsugg) {
              link('Continue', 'Persuade', () => {
                s.actsugg = false;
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
