// Migrated from Twine passage "Cumming" (tags: no-transition gray).
import { el, html, include, link, s, show, text } from '../../api';

export const meta = { name: 'Cumming', tags: ['no-transition', 'gray'] };

export default function p_Cumming() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          s.hascummed = true;
          s.cumbuild = 0;
          s.hastasted += 1;
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          if (s.othercum === false && s.action11 === false) {
            text(' ');
            if (s.deepcum) {
              text(' ');
              show(s.girlnames, '$girlnames');
              text(' throat take a few drops of precum! Where do you want to  dump the rest of your load? ');
            }
            text(' ');
            if (s.hadoral === true && s.deepcum === false) {
              text('  The bitter taste of oozing precum hits ');
              show(s.girlnames, '$girlnames');
              text(' tongue! Where do you squirt the rest of your load? ');
            }
            text(' ');
            if (s.hadanal) {
              text('  Where do you place your load? ');
            }
            text(' ');
            if (s.hadpussy) {
              text(' You begin to squirt your cum into ');
              show(s.girlnames, '$girlnames');
              text(' pussy! ');
            }
            text(' ');
          }
          text(' ');
          if (s.othercum === true) {
            text(' ');
            include('CumEngine');
            text(' ');
          }
          text(' ');
          if (s.action11 === true && s.othercum === false) {
            html(' <strong>Degradation focus activated!</strong> ');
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
            if (s.cancelact === true) {
              text(' ');
              link('Damn it!', 'Finishsex');
              text(' ');
            }
            text(' ');
            if (s.othercum === false && s.cancelact === false) {
              text(' ');
              if (s.deepcum) {
                text(' ');
                link('Cum in throat', 'Cumming', () => {
                  s.throatcum = true;
                  s.othercum = true;
                  s.pic = 47;
                  s.oraltimetotal += 2;
                });
                text(' ');
                link('Cum in her mouth', 'Cumming', () => {
                  s.mouthcum = true;
                  s.othercum = true;
                  s.action12 = true;
                  s.pic = 48;
                  s.oraltimetotal += 2;
                });
                text(' ');
                link('Cum over her face', 'Cumming', () => {
                  s.facecum = true;
                  s.othercum = true;
                  s.pic = 46;
                });
                text(' ');
              }
              text(' ');
              if (s.hadoral === true && s.deepcum === false) {
                text('  ');
                link('Cum in her mouth', 'Cumming', () => {
                  s.mouthcum = true;
                  s.othercum = true;
                  s.action12 = true;
                  s.pic = 48;
                  s.oraltimetotal += 2;
                });
                text(' ');
                link('Cum in her throat', 'Cumming', () => {
                  s.throatcum = true;
                  s.othercum = true;
                  s.pic = 47;
                  s.oraltimetotal += 2;
                });
                text(' ');
                link('Cum over her face', 'Cumming', () => {
                  s.facecum = true;
                  s.othercum = true;
                  s.pic = 46;
                });
                text(' ');
              }
              text(' ');
              if (s.hadanal) {
                text('  ');
                link('Cum in her ass', 'Cumming', () => {
                  s.asscum = true;
                  s.othercum = true;
                  s.pic = 50;
                });
                text('  ');
                link('Cum in her mouth', 'Cumming', () => {
                  s.mouthcum = true;
                  s.othercum = true;
                  s.action10 = true;
                  s.pic = 48;
                  s.oraltimetotal += 2;
                });
                text(' ');
                link('Cum over her face', 'Cumming', () => {
                  s.facecum = true;
                  s.othercum = true;
                  s.pic = 46;
                });
                text(' ');
              }
              text(' ');
              if (s.hadpussy) {
                text(' ');
                link('Creampie', 'Cumming', () => {
                  s.pussycum = true;
                  s.othercum = true;
                  s.pic = 51;
                });
                text(' ');
                link('Cum in her mouth', 'Cumming', () => {
                  s.mouthcum = true;
                  s.othercum = true;
                  s.action10 = true;
                  s.pic = 48;
                  s.oraltimetotal += 2;
                });
                text(' ');
                link('Cum on her face', 'Cumming', () => {
                  s.facecum = true;
                  s.othercum = true;
                  s.pic = 46;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.othercum === true && s.action10 === true && s.chance >= 1) {
              text(' ');
              link('Continue', 'Cumming', () => {
                s.action12 = true;
                s.action10 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.othercum === true && s.action10 === true && s.chance <= 0) {
              text(' ');
              link('Finish', 'Finishsex', () => {
                s.action10 = false;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.othercum === true && s.action12 === true && s.action2 === false) {
              text(' ');
              link('Continue', 'Cumming', () => {
                s.action12 = false;
                s.action9 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.othercum === true && s.action12 === false && s.action10 === false) {
              link('Finish', 'Finishsex', () => {
                s.action11 = false;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
              });
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action11 === false && s.othercum === false && s.action12 === false) {
              link('Focus: Normal', 'Cumming', () => {
                s.action11 = true;
              });
            }
            text(' ');
            if (s.action11 === true && s.action12 === false) {
              html('<p class="usedpass">Focus: Degrading!</p>');
            }
            text(' ');
            if (s.action12 === true) {
              text(' ');
              if (s.action3 === false) {
                link('Hold it!', 'Cumming', () => {
                  s.action2 = true;
                  s.holdrounds += 1;
                  s.pic = 53;
                });
              }
              text(' ');
              if (s.action1 === false && s.action2 === false) {
                link('Swallow!', 'Cumming', () => {
                  s.action1 = true;
                  s.action2 = false;
                  s.action12 = false;
                  s.holdrounds = 1;
                  s.pic = 54;
                });
              }
              text(' ');
              if (s.action2 === true) {
                link('Swallow!', 'Cumming', () => {
                  s.action3 = true;
                  s.action2 = false;
                  s.action12 = false;
                  s.pic = 54;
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
