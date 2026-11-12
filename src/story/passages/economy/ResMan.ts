// Migrated from Twine passage "ResMan" (tags: nobr).
import { el, html, image, print, s, setup, show, t, text } from '../../api';

export const meta = { name: 'ResMan', tags: ['nobr'] };

export default function p_ResMan() {
  el('div', { class: 'resholdt' }, () => {
    html('<div class="tex2px"><br></div>');
    el('div', { class: 'row future' }, () => {
      if (t.steel >= 1) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/steel_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.steel <= s.steel) {
              el('div', { class: 'green' }, () => {
                show(t.steel, '_steel');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(t.steel, '_steel');
              });
            }
          });
        });
      }
      text(' ');
      if (t.wood >= 0 && t.stopwood !== true) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/wood_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.wood <= s.wood) {
              el('div', { class: 'green' }, () => {
                show(t.wood, '_wood');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(t.wood, '_wood');
              });
            }
          });
        });
      }
      text(' ');
      if (t.durasteel >= 1) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/durasteel_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.durasteel <= s.durasteel) {
              el('div', { class: 'green' }, () => {
                show(t.durasteel, '_durasteel');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(t.durasteel, '_durasteel');
              });
            }
          });
        });
      }
      text(' ');
      if (t.pcores >= 1) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/pcores_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.pcores <= s.pcores) {
              el('div', { class: 'green' }, () => {
                show(t.pcores, '_pcores');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(t.pcores, '_pcores');
              });
            }
          });
        });
      }
      text(' ');
      if (t.connect >= 0 && t.nocon !== true) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/connect_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.connect <= s.connect) {
              el('div', { class: 'green' }, () => {
                show(t.connect, '_connect');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(t.connect, '_connect');
              });
            }
          });
        });
      }
      text(' ');
      if (t.scrap >= 1) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/scrap_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.scrap <= s.scrap) {
              el('div', { class: 'green' }, () => {
                show(t.scrap, '_scrap');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(t.scrap, '_scrap');
              });
            }
          });
        });
      }
      text(' ');
      if (t.gpow >= 1) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/gpow_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.gpow <= s.gpow) {
              el('div', { class: 'green' }, () => {
                show(t.gpow, '_gpow');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(t.gpow, '_gpow');
              });
            }
          });
        });
      }
      text(' ');
      if (t.tendstims >= 1) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/tendstims_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.tendstims <= s.ownstimb) {
              el('div', { class: 'green' }, () => {
                show(t.tendstims, '_tendstims');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(t.tendstims, '_tendstims');
              });
            }
          });
        });
      }
      text(' ');
      if (t.injectors >= 1) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/injectors_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.injectors <= s.injectors) {
              el('div', { class: 'green' }, () => {
                show(t.injectors, '_injectors');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(t.injectors, '_injectors');
              });
            }
          });
        });
      }
      text(' ');
      if (t.nanites >= 1) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/nanites_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.nanites <= s.nanites) {
              el('div', { class: 'green' }, () => {
                show(t.nanites, '_nanites');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(t.nanites, '_nanites');
              });
            }
          });
        });
      }
      text(' ');
      if (t.aenergy >= 1) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/aenergy_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.aenergy <= s.aenergy) {
              el('div', { class: 'green' }, () => {
                show(t.aenergy, '_aenergy');
              });
            } else {
              el('div', { class: 'red' }, () => {
                show(t.aenergy, '_aenergy');
              });
            }
          });
        });
      }
    });
  });
  el('div', { class: 'resholdt' }, () => {
    el('div', { class: 'row padd30left padd30right' }, () => {
      if (t.prod >= 1) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/prod_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.prod <= t.active.other6) {
              el('div', { class: 'green' }, () => {
                print(setup.formatNumber(t.prod));
              });
            } else {
              el('div', { class: 'red' }, () => {
                print(setup.formatNumber(t.prod));
              });
            }
          });
        });
      }
      text(' ');
      if (t.aprod >= 0) {
        el('div', { class: 'resholder2' }, () => {
          image(s.imgpath + 'Stuff/Materials/aprod_s.png');
          el('div', { class: 'tex12px' }, () => {
            if (t.aprod <= t.active.other7) {
              el('div', { class: 'green' }, () => {
                print(setup.formatNumber(t.aprod));
              });
            } else {
              el('div', { class: 'red' }, () => {
                print(setup.formatNumber(t.aprod));
              });
            }
          });
        });
      }
    });
  });
}
