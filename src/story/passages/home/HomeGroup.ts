// Migrated from Twine passage "HomeGroup" (tags: nobr).
import { el, hovertip, html, image, imageLink, include, s, show, t, text, values } from '../../api';

export const meta = { name: 'HomeGroup', tags: ['nobr'] };

export default function p_HomeGroup() {
  if (s.removeall === true) {
    text(' ');
    include('DelAll');
    text(' ');
    delete s.removeall;
    text(' ');
  }
  text(' ');
  include('GrIni');
  text(' ');
  if (s.followers >= 1) {
    el('div', { class: 'row' }, () => {
      html('<div class="resholder3"> </div>');
      el('div', { class: 'resholder3' }, () => {
        hovertip('clear all followers', () => {
          text(' ');
          imageLink(s.imgpath + 'Butt/grclear.png', 'Home1', () => {
            s.removeall = true;
          });
          text(' ');
        });
      });
      html('<div class="resholder3"> </div>');
    });
  }
  el('div', { class: 'row' }, () => {
    el('div', { class: 'resholder3' }, () => {
      if (s.gr1.state >= 1) {
        text(' ');
        hovertip(
          () => {
            el('center', {}, () => {
              text('- ');
              show(s.gr1.name, '$gr1.name');
              text(' -');
            });
            for (t.gr1 of values(s.npc)) {
              if (t.gr1.group1 >= 1) {
                el('li', {}, () => {
                  show(t.gr1.girlname, '_gr1.girlname');
                  text(' ');
                  show(t.gr1.last, '_gr1.last');
                });
              }
            }
          },
          () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr1s.png', 'Home1', () => {
              s.groass = 1;
              s.followers = 0;
              s.hire = true;
            });
            text(' ');
          },
        );
        text(' ');
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/gr1s.png');
        });
      }
    });
    el('div', { class: 'resholder3' }, () => {
      if (s.gr2.state >= 1) {
        text(' ');
        hovertip(
          () => {
            el('center', {}, () => {
              text('- ');
              show(s.gr2.name, '$gr2.name');
              text(' -');
            });
            for (t.gr2 of values(s.npc)) {
              if (t.gr2.group2 >= 1) {
                el('li', {}, () => {
                  show(t.gr2.girlname, '_gr2.girlname');
                  text(' ');
                  show(t.gr2.last, '_gr2.last');
                });
              }
            }
          },
          () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr2s.png', 'Home1', () => {
              s.groass = 2;
              s.followers = 0;
              s.hire = true;
            });
            text(' ');
          },
        );
        text(' ');
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/gr2s.png');
        });
      }
    });
    el('div', { class: 'resholder3' }, () => {
      if (s.gr3.state >= 1) {
        text(' ');
        hovertip(
          () => {
            el('center', {}, () => {
              text('- ');
              show(s.gr3.name, '$gr3.name');
              text(' -');
            });
            for (t.gr3 of values(s.npc)) {
              if (t.gr3.group3 >= 1) {
                el('li', {}, () => {
                  show(t.gr3.girlname, '_gr3.girlname');
                  text(' ');
                  show(t.gr3.last, '_gr3.last');
                });
              }
            }
          },
          () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr3s.png', 'Home1', () => {
              s.groass = 3;
              s.followers = 0;
              s.hire = true;
            });
            text(' ');
          },
        );
        text(' ');
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/gr3s.png');
        });
      }
    });
  });
  html('<div class="tex5px"><br></div>');
  el('div', { class: 'row' }, () => {
    el('div', { class: 'resholder3' }, () => {
      if (s.gr4.state >= 1) {
        text(' ');
        hovertip(
          () => {
            el('center', {}, () => {
              text('- ');
              show(s.gr4.name, '$gr4.name');
              text(' -');
            });
            for (t.gr4 of values(s.npc)) {
              if (t.gr4.group4 >= 1) {
                el('li', {}, () => {
                  show(t.gr4.girlname, '_gr4.girlname');
                  text(' ');
                  show(t.gr4.last, '_gr4.last');
                });
              }
            }
          },
          () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr4s.png', 'Home1', () => {
              s.groass = 4;
              s.followers = 0;
              s.hire = true;
            });
            text(' ');
          },
        );
        text(' ');
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/gr4s.png');
        });
      }
    });
    el('div', { class: 'resholder3' }, () => {
      if (s.gr5.state >= 1) {
        text(' ');
        hovertip(
          () => {
            el('center', {}, () => {
              text('- ');
              show(s.gr5.name, '$gr5.name');
              text(' -');
            });
            for (t.gr5 of values(s.npc)) {
              if (t.gr5.group5 >= 1) {
                el('li', {}, () => {
                  show(t.gr5.girlname, '_gr5.girlname');
                  text(' ');
                  show(t.gr5.last, '_gr5.last');
                });
              }
            }
          },
          () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr5s.png', 'Home1', () => {
              s.groass = 5;
              s.followers = 0;
              s.hire = true;
            });
            text(' ');
          },
        );
        text(' ');
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/gr5s.png');
        });
      }
    });
    el('div', { class: 'resholder3' }, () => {
      if (s.gr6.state >= 1) {
        text(' ');
        hovertip(
          () => {
            el('center', {}, () => {
              text('- ');
              show(s.gr6.name, '$gr6.name');
              text(' -');
            });
            for (t.gr6 of values(s.npc)) {
              if (t.gr6.group6 >= 1) {
                el('li', {}, () => {
                  show(t.gr6.girlname, '_gr6.girlname');
                  text(' ');
                  show(t.gr6.last, '_gr6.last');
                });
              }
            }
          },
          () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr6s.png', 'Home1', () => {
              s.groass = 6;
              s.followers = 0;
              s.hire = true;
            });
            text(' ');
          },
        );
        text(' ');
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/gr6s.png');
        });
      }
    });
  });
}
