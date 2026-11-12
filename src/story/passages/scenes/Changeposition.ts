// Migrated from Twine passage "Changeposition" (tags: no-transition gray).
import { el, html, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'Changeposition', tags: ['no-transition', 'gray'] };

export default function p_Changeposition() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          if (s.analxp <= 5 && s.cock >= 3) {
            t.toobig = true;
          }
          s.normsuggest = false;
          s.domsuggest = false;
          s.sadisuggest = false;
          s.penetrateanal = false;
          s.pussynow = false;
          s.oralnow = false;
          s.analnow = false;
          s.action8a = false;
          s.action8b = false;
          s.saidpout = 0;
          html('<div class="headsign">CHANGE POSITION</div>');
          include('Libido');
          text(' ');
          if (s.comesfrom === 1) {
            text(' You pull your slimy cock out from ');
            show(s.girlnames, '$girlnames');
            text(' mouth. ');
          }
          text(' ');
          if (s.comesfrom === 2) {
            text(' You eject your cock from ');
            show(s.girlnames, '$girlnames');
            text(' ');
            if (s.body <= 2) {
              text('little');
            }
            text(' ass. ');
          }
          text(' ');
          if (s.comesfrom === 3) {
            text(' You pull out your hard-on from ');
            show(s.girlnames, '$girlnames');
            text(' pussy. ');
          }
          html('<br><br> Where do you want to stick it instead? <br><br>');
          if (t.toobig === true) {
            text(' ');
            el('strong', {}, () => {
              el('em', {}, () => {
                text('The girth of your cock is too big for ');
                show(s.girlnames, '$girlnames');
                html(' untrained ass!<br> Anal sex disabled.');
              });
            });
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
            if (s.comesfrom === 1) {
              if (t.toobig !== true) {
                link('Her ass', 'ChgDirect', () => {
                  s.gotoanal = true;
                });
              } else {
                html('<p class="usedpass">her ass</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.comesfrom === 1) {
              link('Her pussy', 'ChgDirect', () => {
                s.gotopussy = true;
              });
            }
            text(' ');
            if (s.comesfrom === 2) {
              link('Her mouth', 'ChgDirect', () => {
                s.gotooral = true;
                s.gotopussy = false;
              });
            }
            text(' ');
            if (s.comesfrom === 2) {
              link('Her pussy', 'ChgDirect', () => {
                s.gotopussy = true;
              });
            }
            text(' ');
            if (s.comesfrom === 3) {
              link('Her mouth', 'ChgDirect', () => {
                s.gotooral = true;
                s.gotopussy = false;
              });
            }
            text(' ');
            if (s.comesfrom === 3) {
              if (t.toobig !== true) {
                link('Her ass', 'ChgDirect', () => {
                  s.gotoanal = true;
                  s.gotopussy = false;
                });
              } else {
                html('<p class="usedpass">her ass</p>');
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
