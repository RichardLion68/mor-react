// Migrated from Twine passage "Ikaanos" (tags: gray no-transition menu).
import { el, hovertip, html, image, imageLink, include, s, t, text } from '../../api';

export const meta = { name: 'Ikaanos', tags: ['gray', 'no-transition', 'menu'] };

export default function p_Ikaanos() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          include('Checker');
          text(' ');
          if (s.stampoints <= 4) {
            t.tired = true;
          }
          text(' ');
          if (s.wopos === 1) {
            t.athome = true;
          }
          text(' ');
          t.nogo = true;
          text(' ');
          t.isinmap = true;
          text(' ');
          image(s.imgpath + 'Maps/ika.png');
          el('div', { class: 'ikacrow lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/ikacrow.png', 'Crows');
          });
          el('div', { class: 'ikared lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/ikared.png', 'Red');
          });
          el('div', { class: 'ikareds lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/ikareds.png', 'Reds');
          });
          el('div', { class: 'ikahamilton lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/ikahamilton.png', 'Hamilton');
          });
          el('div', { class: 'ikawhite lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/ikawhite.png', 'Whitehaven');
          });
          if (t.tired === true) {
            el('div', { class: 'ikadocks opac' }, () => {
              image(s.imgpath + 'Maps/ikadocks.png');
            });
          } else {
            el('div', { class: 'ikadocks lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/ikadocks.png', 'Docks');
            });
          }
          text(' ');
          if (s.nobarrow === undefined && t.tired !== true && s.terrormonster !== 1 && s.quest_dengi !== 4) {
            el('div', { class: 'ikaimogen lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/ikaimogen.png', 'Barrow', () => {
                s.fasttravel = 3;
              });
            });
          } else {
            el('div', { class: 'ikaimogen opac' }, () => {
              image(s.imgpath + 'Maps/ikaimogen.png');
            });
          }
          text(' ');
          if (t.travel === 1 && s.nodarkmere === undefined && t.tired !== true && s.quest_dengi !== 4) {
            el('div', { class: 'ikadarkmere lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/ikadarkmere.png', 'Darkmere', () => {
                s.locdark = true;
              });
            });
          } else {
            el('div', { class: 'ikadarkmere opac' }, () => {
              image(s.imgpath + 'Maps/ikadarkmere.png');
            });
          }
          text(' ');
          if (s.faction.ikaanos.control <= 4) {
            t.req = 10000;
          } else {
            t.req = 1500;
          }
          text(' ');
          if (t.tired === true) {
            el('div', { class: 'ikacrystal opac' }, () => {
              image(s.imgpath + 'Maps/ikacrystal.png');
            });
          } else {
            text(' ');
            if (s.credit < t.req) {
              el('div', { class: 'ikacrystal lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/ikacrystal.png', 'Scaving', () => {
                  s.scaving = 14;
                  s.action1 = true;
                });
              });
            } else {
              el('div', { class: 'ikacrystal lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/ikacrystal.png', 'Crystal');
              });
            }
            text(' ');
          }
          text(' ');
          if (t.tired === true) {
            el('div', { class: 'ikacrystalh opac' }, () => {
              image(s.imgpath + 'Maps/ikacrystalh.png');
            });
          } else {
            text(' ');
            if (s.credit <= t.req) {
              el('div', { class: 'ikacrystalh lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/ikacrystalh.png', 'Scaving', () => {
                  s.scaving = 14;
                  s.action1 = true;
                });
              });
            } else {
              el('div', { class: 'ikacrystalh lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/ikacrystalh.png', 'Heights');
              });
            }
            text(' ');
          }
          text(' ');
          if (t.tired === true) {
            el('div', { class: 'ikawest opac' }, () => {
              image(s.imgpath + 'Maps/ikawest.png');
            });
          } else {
            el('div', { class: 'ikawest lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/ikawest.png', 'West');
            });
          }
          el('div', { class: 'ikamarston' }, () => {
            hovertip('Marston Avenue', () => {
              text(' ');
              image(s.imgpath + 'Maps/ikabutt.png');
              text(' ');
            });
          });
          include('RaanaManhunterInit');
          el('div', { class: 'ikastokke' }, () => {
            if (s.manout.built === 1 && t.tired !== true) {
              el('div', { class: 'lighthover' }, () => {
                hovertip('Stokke Hills', () => {
                  imageLink(s.imgpath + 'Maps/ikabutt.png', 'Stokke');
                });
              });
            } else {
              text(' ');
              hovertip(
                () => {
                  text('Stokke Hills');
                  if (s.manout.built !== 1) {
                    text(' - Build the Manhunter Outpost to unlock fast travel.');
                  }
                },
                () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Maps/ikabutt.png');
                  });
                },
              );
              text(' ');
            }
          });
          el('div', { class: 'ikawatery' }, () => {
            hovertip('Watery eyes', () => {
              text(' ');
              image(s.imgpath + 'Maps/ikabutt.png');
              text(' ');
            });
          });
          el('div', { class: 'ikakasey' }, () => {
            hovertip("Kasey's park", () => {
              text(' ');
              image(s.imgpath + 'Maps/ikabutt.png');
              text(' ');
            });
          });
          el('div', { class: 'ikaraikan' }, () => {
            hovertip('Raikan', () => {
              text(' ');
              image(s.imgpath + 'Maps/ikabutt.png');
              text(' ');
            });
          });
          el('div', { class: 'ikaswamp' }, () => {
            hovertip('Marston Swamps', () => {
              text(' ');
              image(s.imgpath + 'Maps/ikabutt.png');
              text(' ');
            });
          });
          el('div', { class: 'ikawet' }, () => {
            hovertip('The Wetlands', () => {
              text(' ');
              image(s.imgpath + 'Maps/ikabutt.png');
              text(' ');
            });
          });
          el('div', { class: 'ikacole' }, () => {
            hovertip("Cole's Canyon", () => {
              text(' ');
              image(s.imgpath + 'Maps/ikabutt.png');
              text(' ');
            });
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            html(
              '<div class="utforskar_rubrik">IKAANOS CITY <div class="tex5px"><hr color="black"></div></div><br>' +
                '<br><br>',
            );
            if (t.tired === true) {
              html(
                '<center> <div class="red"> STAMINA POINTS LOW!<br>' +
                  ' You cannot fast travel outside the Ikaanos Metro Area in your current state. </div> </center>',
              );
            }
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
