// Migrated from Twine passage "ExOpt".
import { action, el, goto, hovertip, html, image, imageLink, passage, popup, s, show, t, text } from '../../api';

export const meta = { name: 'ExOpt', tags: [] };

export default function p_ExOpt() {
  delete s.passage2;
  html('<div class="tex9px"><br></div>');
  if (s.wopos === 180) {
    t.noscaving = true;
  }
  t.passage = passage();
  if (s.faction.ikaanos.control <= 4) {
    t.nomap = true;
  }
  html('<div class="tex4px"><br></div>');
  el('div', { class: 'row padd30left padd40right' }, () => {
    if (t.isinmap !== true && t.noexopt !== true) {
      el('div', { class: 'resholder lighthover' }, () => {
        hovertip('Spend time', () => {
          text(' ');
          action(
            () => {
              image(s.imgpath + 'Butt/sidebutttime.png');
            },
            () => {
              text(' \t');
              goto(t.passage);
              text(' \t');
              s.loiter = true;
              text(' ');
            },
          );
          text(' ');
        });
      });
    } else {
      el('div', { class: 'resholder opac' }, () => {
        image(s.imgpath + 'Butt/sidebutttime.png');
      });
    }
    text(' ');
    if (t.isinmap !== true) {
      el('div', { class: 'resholder lighthover' }, () => {
        hovertip('Followers', () => {
          text(' ');
          imageLink(s.imgpath + 'Butt/sidebuttparty.png', 'Followers');
          text(' ');
        });
      });
    } else {
      el('div', { class: 'resholder opac' }, () => {
        image(s.imgpath + 'Butt/sidebuttparty.png');
      });
    }
    text(' ');
    if (s.ver >= 10830) {
      text(' ');
      if (t.noexopt !== true && t.nonpc !== true && t.athome !== true) {
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('NPCs', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttannex.png', 'SMenu2', () => {
              s.comesfromcity = true;
              s.passage2 = passage();
            });
          });
        });
      } else {
        el('div', { class: 'resholder opac' }, () => {
          image(s.imgpath + 'Butt/manbuttannex.png');
        });
      }
      text(' ');
    } else {
      text(' ');
      if (t.noexopt !== true) {
        el('div', { class: 'resholder lighthover' }, () => {
          hovertip('Household', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttannex.png', 'Issid', () => {
              s.activeissid = 0;
              s.comesfromcity = true;
            });
          });
        });
      } else {
        el('div', { class: 'resholder opac' }, () => {
          image(s.imgpath + 'Butt/manbuttannex.png');
        });
      }
      text(' ');
    }
    if (s.wopos === 75 || s.wopos >= 100 || s.wopos === 58 || s.wopos === 59) {
      text(' ');
      t.okcamp = 1;
      text(' ');
      if (s.camp >= 1) {
        text(' ');
        t.okcamp = 2;
        text(' ');
      }
      text(' ');
    }
    if (s.wopos === 999) {
      delete t.okcamp;
    }
    el('div', { class: 'resholder' }, () => {
      if (t.okcamp === 2) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('Camping', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/sidebuttcamp.png', 'Camp', () => {
              s.action2 = true;
            });
            text(' ');
          });
        });
      } else {
        text(' ');
        if (t.okcamp === 1) {
          el('div', { class: 'lighthover' }, () => {
            hovertip('Camping', () => {
              text(' ');
              action(
                () => {
                  image(s.imgpath + 'Butt/sidebuttcamp.png');
                },
                () => {
                  text(' ');
                  s.history = 32;
                  text('      ');
                  popup('History');
                  text(' ');
                },
              );
              text(' ');
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Butt/sidebuttcamp.png');
          });
        }
        text(' ');
      }
    });
  });
  html('<br>');
  el('div', { class: 'row padd30left padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      if (t.isinmap !== true) {
        text(' ');
        if (t.nomap !== true && t.atsphere !== true) {
          el('div', { class: 'lighthover' }, () => {
            hovertip('City Map', () => {
              text(' ');
              imageLink(s.imgpath + 'Butt/manbuttmap.png', 'Ikaanos');
              text(' ');
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            hovertip('Fast travel disabled!', () => {
              text(' ');
              image(s.imgpath + 'Butt/manbuttmap.png');
              text(' ');
            });
          });
        }
        text(' ');
      } else {
        text(' ');
        hovertip('Back', () => {
          text(' ');
          action(
            () => {
              image(s.imgpath + 'Butt/manbuttback.png');
            },
            () => {
              text(' ');
              goto(s.return);
              text(' ');
              s.wasino = true;
              text(' ');
              delete s.noclick;
            },
          );
          text(' ');
        });
        text(' ');
      }
    });
    if (t.isinmap !== true && t.noexopt !== true && t.atsphere !== true) {
      el('div', { class: 'resholder lighthover' }, () => {
        hovertip('Library', () => {
          text(' ');
          imageLink(s.imgpath + 'Butt/sidebuttlib.png', 'Library');
          text(' ');
        });
      });
    } else {
      el('div', { class: 'resholder opac' }, () => {
        image(s.imgpath + 'Butt/sidebuttlib.png');
      });
    }
    el('div', { class: 'resholder lighthover' }, () => {
      if (t.noexopt !== true && t.atsphere !== true && t.athome !== true && t.noscaving === undefined) {
        text(' ');
        hovertip('Investigate area', () => {
          text(' ');
          imageLink(s.imgpath + 'Butt/manbuttinv.png', 'RanEngine', () => {
            s.huntpass = passage();
          });
          text(' ');
        });
        text(' ');
      } else {
        el('div', { class: 'resholder opac' }, () => {
          image(s.imgpath + 'Butt/manbuttinv.png');
        });
      }
    });
    el('div', { class: 'resholder z1' }, () => {
      if (s.wopos === 3 || s.wopos === 60 || s.wopos === 92 || s.wopos === 105 || s.action === 0) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('Inspect captured slaves', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/manbuttslave.png', 'BusinessEngine', () => {
              s.scaving = 57;
              s.pic = 87;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/manbuttslave.png');
        });
      }
      el('div', { class: 'slavecount' }, () => {
        if (s.wopos === 3 || s.wopos === 92 || s.wopos === 105) {
          show(s.takensl, '$takensl');
        } else {
          el('div', { class: 'opac' }, () => {
            show(s.takensl, '$takensl');
          });
        }
      });
    });
  });
}
