// Migrated from Twine passage "TravelBar".
import { el, hovertip, html, image, imageLink, s, show, t, text } from '../../api';

export const meta = { name: 'TravelBar', tags: [] };

export default function p_TravelBar() {
  el('div', { class: 'storybottomlow' }, () => {
    el('center', {}, () => {
      el('div', { class: 'travelholderbox' }, () => {
        el('div', { class: 'row padd40right' }, () => {
          html('<div class="travelholder"> </div>');
          el('div', { class: 'travelholder' }, () => {
            if (s.sawdoctor >= 1) {
              text(' ');
              hovertip("Doctor's Hall", () => {
                text(' ');
                imageLink(s.imgpath + 'Butt/travel_doc.png', 'Doctors', () => {
                  s.fasttravel = 1;
                  s.comesfromhouse = true;
                });
                text(' ');
              });
              text(' ');
            } else if (s.nomars === 1 || s.faction.ikaanos.control <= 4) {
              text(' ');
              image(s.imgpath + 'Butt/emptytravelgray.png');
              text(' ');
            } else {
              el('div', { class: 'lighthover' }, () => {
                hovertip('Marston Ave.', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Butt/travel_mars.png', 'Marston', () => {
                    s.fasttravel = 1;
                    s.comesfromhouse = true;
                  });
                  text(' ');
                });
              });
            }
          });
          el('div', { class: 'travelholder' }, () => {
            if (s.sawshrine === true) {
              text(' ');
              if (s.prayers <= 4) {
                text(' ');
                hovertip('Use Shrine', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Butt/travel_shrine.png', 'House', () => {
                    s.activehslot = 10;
                    s.action = 1;
                    s.adpos = 0;
                    s.event2 = 0;
                  });
                  text(' ');
                });
                text(' ');
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/travel_shrine.png');
                });
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Butt/emptytravelgray.png');
              text(' ');
            }
          });
          el('div', { class: 'travelholder' }, () => {
            if (s.nobarrow === 1 || s.faction.ikaanos.control <= 4 || s.quest_dengi === 4) {
              text(' ');
              image(s.imgpath + 'Butt/emptytravelgray.png');
              text(' ');
            } else {
              el('div', { class: 'lighthover' }, () => {
                hovertip("Imogen's barrow", () => {
                  text(' ');
                  imageLink(s.imgpath + 'Butt/travel_barrow.png', 'Barrow', () => {
                    s.fasttravel = 3;
                    s.break = true;
                    s.music = 13;
                    s.comesfromhouse = true;
                  });
                  text(' ');
                });
              });
            }
          });
          el('div', { class: 'travelholder' }, () => {
            if (s.noaca === 1) {
              text(' ');
              image(s.imgpath + 'Butt/emptytravelgray.png');
              text(' ');
            } else {
              el('div', { class: 'lighthover' }, () => {
                hovertip('The Academy', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Butt/travel_aca.png', 'Academy', () => {
                    s.fasttravel = 4;
                    s.comesfromhouse = true;
                  });
                  text(' ');
                });
              });
            }
          });
          el('div', { class: 'travelholder' }, () => {
            t.necash = 100;
            if (s.followers >= 1) {
              t.necash += s.followers * 100;
            }
            if (s.sawne === undefined || s.quest_dengi === 4 || s.faction.ikaanos.control <= 4) {
              text(' ');
              image(s.imgpath + 'Butt/emptytravelgray.png');
              text(' ');
            } else {
              text(' ');
              if (s.cash < t.necash) {
                text(' ');
                hovertip('Red river basin (Insufficient funds!)', () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/travel_ne.png');
                  });
                });
                text(' ');
              } else {
                el('div', { class: 'lighthover' }, () => {
                  hovertip(
                    () => {
                      text('Red river basin (-$');
                      show(t.necash, '_necash');
                      text(')');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/travel_ne.png', 'NRiver', () => {
                        s.fasttravel = 5;
                        s.break = true;
                        s.music = 13;
                        s.comesfromhouse = true;
                        s.cash -= t.necash;
                        s.ticket = t.necash;
                        s.wopos = 112;
                      });
                      text(' ');
                    },
                  );
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'travelholder' }, () => {
            if (s.watertravel === true) {
              text(' ');
              image(s.imgpath + 'Butt/emptytravelgray.png');
              text(' ');
            } else {
              el('div', { class: 'lighthover' }, () => {
                hovertip('Watery Eyes', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Butt/travel_watery.png', 'Watery', () => {
                    s.fasttravel = 7;
                    s.break = true;
                    s.music = 2;
                    s.comesfromhouse = true;
                  });
                  text(' ');
                });
              });
            }
          });
        });
      });
    });
  });
}
