// Migrated from Twine passage "NPCG" (tags: nobr).
import { action, el, goto, hovertip, html, image, imageLink, include, link, s, setup, show, t, text } from '../../api';

export const meta = { name: 'NPCG', tags: ['nobr'] };

export default function p_NPCG() {
  el('div', { class: 'row padd20left padd20right' }, () => {
    el('div', { class: 'resholdermed2' }, () => {
      el('div', { class: 'row ulexsmall2' }, () => {
        el('div', { class: 'resholder5' }, () => {
          if (s.npcpage.number !== 1) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr1s.png', 'SMenu2', () => {
              s.npcpage.number = 1;
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/gr1s.png');
            });
          }
        });
        el('div', { class: 'resholder5' }, () => {
          if (s.npcpage.number !== 2) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr2s.png', 'SMenu2', () => {
              s.npcpage.number = 2;
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/gr2s.png');
            });
          }
        });
        el('div', { class: 'resholder5' }, () => {
          if (s.npcpage.number !== 3) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr3s.png', 'SMenu2', () => {
              s.npcpage.number = 3;
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/gr3s.png');
            });
          }
        });
        el('div', { class: 'resholder5' }, () => {
          if (s.npcpage.number !== 4) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr4s.png', 'SMenu2', () => {
              s.npcpage.number = 4;
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/gr4s.png');
            });
          }
        });
      });
      el('div', { class: 'row ulexsmall2' }, () => {
        el('div', { class: 'resholder6' }, () => {
          if (s.npcpage.number !== 5) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr5s.png', 'SMenu2', () => {
              s.npcpage.number = 5;
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/gr5s.png');
            });
          }
        });
        el('div', { class: 'resholder6' }, () => {
          if (s.npcpage.number !== 6) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr6s.png', 'SMenu2', () => {
              s.npcpage.number = 6;
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/gr6s.png');
            });
          }
        });
        el('div', { class: 'resholder6' }, () => {
          if (s.npcpage.number !== 7) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr7s.png', 'SMenu2', () => {
              s.npcpage.number = 7;
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/gr7s.png');
            });
          }
        });
        el('div', { class: 'resholder6' }, () => {
          if (s.npcpage.number !== 8) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr8s.png', 'SMenu2', () => {
              s.npcpage.number = 8;
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/gr8s.png');
            });
          }
        });
      });
    });
    el('div', { class: 'resholderbig padd40right' }, () => {
      el('div', { class: 'signvendor' }, () => {
        link(
          () => show(t.pagename, '_pagename'),
          'SMenu2',
          () => {
            s.inputname = true;
          },
        );
      });
    });
    el('div', { class: 'resholdermed2 padd20right' }, () => {
      el('div', { class: 'row ulexsmall2' }, () => {
        el('div', { class: 'resholder5' }, () => {
          if (s.npcpage.number !== 9 && s.bigdorms === true) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr9s.png', 'SMenu2', () => {
              s.npcpage.number = 9;
            });
            text(' ');
          } else {
            text(' ');
            if (s.bigdorms !== true) {
              text(' ');
              hovertip('Upgrade dorms!', () => {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr9s.png');
                });
              });
              text(' ');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/gr9s.png');
              });
            }
            text(' ');
          }
        });
        el('div', { class: 'resholder5' }, () => {
          if (s.npcpage.number !== 10 && s.bigdorms === true) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr10s.png', 'SMenu2', () => {
              s.npcpage.number = 10;
            });
            text(' ');
          } else {
            text(' ');
            if (s.bigdorms !== true) {
              text(' ');
              hovertip('Upgrade dorms!', () => {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr10s.png');
                });
              });
              text(' ');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/gr10s.png');
              });
            }
            text(' ');
          }
        });
        el('div', { class: 'resholder5' }, () => {
          if (s.npcpage.number !== 11 && s.exhouse === true) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr11s.png', 'SMenu2', () => {
              s.npcpage.number = 11;
            });
            text(' ');
          } else {
            text(' ');
            if (s.exhouse !== true) {
              text(' ');
              hovertip('Upgrade dorms!', () => {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr11s.png');
                });
              });
              text(' ');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/gr11s.png');
              });
            }
            text(' ');
          }
        });
        el('div', { class: 'resholder5' }, () => {
          if (s.npcpage.number !== 12 && s.exhouse === true) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr12s.png', 'SMenu2', () => {
              s.npcpage.number = 12;
            });
            text(' ');
          } else {
            text(' ');
            if (s.exhouse !== true) {
              text(' ');
              hovertip('Upgrade dorms!', () => {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr12s.png');
                });
              });
              text(' ');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/gr12s.png');
              });
            }
            text(' ');
          }
        });
      });
      el('div', { class: 'row ulexsmall2' }, () => {
        el('div', { class: 'resholder6' }, () => {
          if (s.npcpage.number !== 13 && s.ownannex2 === true) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr13s.png', 'SMenu2', () => {
              s.npcpage.number = 13;
            });
            text(' ');
          } else {
            text(' ');
            if (s.ownannex2 !== true) {
              text(' ');
              hovertip('Build the annex!', () => {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr13s.png');
                });
              });
              text(' ');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/gr13s.png');
              });
            }
            text(' ');
          }
        });
        el('div', { class: 'resholder6' }, () => {
          if (s.npcpage.number !== 14 && s.ownannex2 === true) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr14s.png', 'SMenu2', () => {
              s.npcpage.number = 14;
            });
            text(' ');
          } else {
            text(' ');
            if (s.ownannex2 !== true) {
              text(' ');
              hovertip('Build the annex!', () => {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr14s.png');
                });
              });
              text(' ');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/gr14s.png');
              });
            }
            text(' ');
          }
        });
        el('div', { class: 'resholder6' }, () => {
          if (s.npcpage.number !== 15 && s.ownannex2 === true) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr15s.png', 'SMenu2', () => {
              s.npcpage.number = 15;
            });
            text(' ');
          } else {
            text(' ');
            if (s.ownannex2 !== true) {
              text(' ');
              hovertip('Build the annex!', () => {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr15s.png');
                });
              });
              text(' ');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/gr15s.png');
              });
            }
            text(' ');
          }
        });
        el('div', { class: 'resholder6' }, () => {
          if (s.npcpage.number !== 16 && s.ownannex2 === true) {
            text(' ');
            imageLink(s.imgpath + 'Butt/gr16s.png', 'SMenu2', () => {
              s.npcpage.number = 16;
            });
            text(' ');
          } else {
            text(' ');
            if (s.ownannex2 !== true) {
              text(' ');
              hovertip('Build the annex!', () => {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr16s.png');
                });
              });
              text(' ');
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/gr16s.png');
              });
            }
            text(' ');
          }
        });
      });
    });
    include('RaanaManhunterInit');
    text(' ');
    if (s.manout.built === 1) {
      el('div', { class: 'raana-mh-group-jump center' }, () => {
        if (s.npcpage.number !== 17) {
          hovertip('Manhunters', () => {
            imageLink('Mods/HouseWars/Man.out/Mh.png', 'SMenu2', () => {
              s.npcpage.number = 17;
            });
          });
        } else {
          html('<div class="opac"><img src="Mods/HouseWars/Man.out/Mh.png"></div>');
        }
      });
    }
    text('  ');
    if (setup.raanaGarrisonDormLevelV1645() >= 1) {
      el('div', { class: 'raana-garrison-pages ulsmall center' }, () => {
        action('Garrison I', () => {
          s.npcpage.number = 18;
          goto('SMenu2');
        });
        text(' ');
        if (setup.raanaGarrisonDormLevelV1645() >= 2) {
          text('  ');
          action('Garrison II', () => {
            s.npcpage.number = 19;
            goto('SMenu2');
          });
        }
        text(' ');
        if (setup.raanaGarrisonDormLevelV1645() >= 3) {
          text('  ');
          action('Garrison III', () => {
            s.npcpage.number = 20;
            goto('SMenu2');
          });
        }
      });
    }
  });
}
