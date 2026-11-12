// Migrated from Twine passage "Tech" (tags: nobr).
import { el, hovertip, html, image, imageLink, s, t, text } from '../../api';

export const meta = { name: 'Tech', tags: ['nobr'] };

export default function p_Tech() {
  el('div', { class: 'row padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.medicine >= 30 && s.tech >= 50 && s.artisan >= 30 && s.ownlab >= 1 && s.wopos === 1) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('Tendstim', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/tendstimbutt.png', 'CraftingStation', () => {
              s.addcommand = 15;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/tendstimbutt.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.medicine >= 50 && s.tech >= 50 && s.artisan >= 30 && s.ownlab >= 1 && s.wopos === 1) {
        el('div', { class: 'lighthover' }, () => {
          hovertip("Doctor's Kit", () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/doctorsbutt.png', 'CraftingStation', () => {
              s.addcommand = 16;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/doctorsbutt.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (s.tech >= 50 && s.artisan >= 40 && t.nocraft !== true && s.ownlab >= 1 && s.wopos === 1) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('Power core', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/pcorebutt.png', 'CraftingStation', () => {
              s.addcommand = 17;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/pcorebutt.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (s.artisan >= 25 && s.tech >= 25 && s.wopos === 1) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('injector', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/injectorbutt.png', 'CraftingStation', () => {
              s.what = 19;
              s.crafta = 4;
              s.pro4 = 0;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/injectorbutt.png');
        });
      }
    });
  });
  html('<br>');
  el('div', { class: 'row padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
  });
  html('<br>');
  el('div', { class: 'row padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
  });
  html('<br>');
  el('div', { class: 'row padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
  });
  html('<br>');
  el('div', { class: 'row padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
    el('div', { class: 'resholder' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + '/Stuff/buttempty.png');
      });
    });
  });
  html('<br>');
}
