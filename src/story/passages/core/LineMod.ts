// Migrated from Twine passage "LineMod" (tags: nobr).
import { el, hovertip, html, image, imageLink, include, link, s, text } from '../../api';

export const meta = { name: 'LineMod', tags: ['nobr'] };

export default function p_LineMod() {
  if (s.debugg !== true) {
    el('div', { class: 'linemodholder' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Economy & Influence', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttman.png', 'EcoList');
            text(' ');
          });
        });
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Bathroom', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttbath.png', 'Bathroom', () => {
              s.pic = 85;
            });
            text(' ');
          });
        });
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Crafting', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttcraft.png', 'Crafting', () => {
              s.craftstage = 0;
            });
            text(' ');
          });
        });
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Training', () => {
            text(' ');
            if (s.trained <= 1) {
              imageLink(s.imgpath + 'Butt/manbutttrain.png', 'EduMaster');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/manbutttrain.png');
              });
            }
            text(' ');
          });
        });
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Library', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/sidebuttlib.png', 'Library');
            text(' ');
          });
        });
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Prostitution ring', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttprosti.png', 'ProstEngine');
            text(' ');
          });
        });
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Followers', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttparty.png', 'Followers', () => {
              s.comesfromhouse = true;
            });
            text(' ');
          });
        });
        el('div', { class: 'resholder lighthover' }, () => {
          if (s.ver >= 10830) {
            text(' ');
            hovertip('NPCs', () => {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Butt/manbuttannex.png', 'SMenu2');
              });
            });
            text(' ');
          } else {
            text(' ');
            hovertip('household', () => {
              el('div', { class: 'lighthover' }, () => {
                imageLink(s.imgpath + 'Butt/manbuttannex.png', 'Issid', () => {
                  s.activeissid = 0;
                });
              });
            });
            text(' ');
          }
        });
      });
      html('<div class="tex8px"><br></div>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Manage house', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbutthouse.png', 'House2', () => {
              s.activehouse = 1;
              s.event2 = 0;
              s.event = 0;
            });
            text(' ');
          });
        });
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Manage yard', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttyard.png', 'House', () => {
              s.activehouse = 1;
              s.event2 = 0;
              s.event = 0;
            });
            text(' ');
          });
        });
        el('div', { class: 'resholder lighthover' }, () => {
          if (s.ver >= 10830) {
            text(' ');
            hovertip('Nursery', () => {
              text(' ');
              imageLink(s.imgpath + 'Butt/manbuttnurse.png', 'Nursery2');
              text(' ');
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/manbuttnurse.png');
            });
          }
        });
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Arrange event', () => {
            text(' ');
            delete s.mainactive;
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttevent.png', 'Party', () => {
              s.guests = 0;
              s.outguests = 0;
            });
            text(' ');
          });
        });
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Religion', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttrel.png', 'Religion');
            text(' ');
          });
        });
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('debug', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/debugg.png', 'Home1', () => {
              s.debugg = true;
            });
            text(' ');
          });
        });
        if (s.techmod >= 1) {
          el('div', { class: 'resholder lighthover' }, () => {
            hovertip('Tech Module', () => {
              text(' ');
              imageLink(s.imgpath + 'Butt/manbuttgrid.png', 'Grid', () => {
                s.opencomp = true;
              });
              text(' ');
            });
          });
        } else {
          el('div', { class: 'resholder opac' }, () => {
            image(s.imgpath + 'Butt/manbuttgrid.png');
          });
        }
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('City Map', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttmap.png', 'Ikaanos');
            text(' ');
          });
        });
      });
      el('div', { class: 'row ul' }, () => {
        if (s.stampoints >= 1) {
          link('Spend time', 'Home', () => {
            s.addtime = true;
          });
        }
        text(' ');
        include('Conclude');
      });
    });
  }
}
