// Migrated from Twine passage "Armor".
import { el, hovertip, html, image, imageLink, s, t, text } from '../../api';

export const meta = { name: 'Armor', tags: [] };

export default function p_Armor() {
  el('div', { class: 'row padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      if (s.ownpadded !== true) {
        text(' ');
        if (t.nocraft !== true && s.artisan >= 20) {
          el('div', { class: 'lighthover' }, () => {
            hovertip('Padded armor', () => {
              text(' ');
              imageLink(s.imgpath + 'Stuff/paddedbutt.png', 'CraftingStation', () => {
                s.addcommand = 26;
              });
              text(' ');
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/paddedbutt.png');
          });
        }
        text(' ');
      } else {
        text(' ');
        if (t.nocraft !== true && s.artisan >= 20 && s.paddedsoak <= 2) {
          el('div', { class: 'lighthover' }, () => {
            imageLink(s.imgpath + '/Stuff/paddedbuttr.png', 'CraftingStation', () => {
              s.what = 26;
              s.crafta = 4;
              s.pro4 = 0;
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/paddedbuttr.png');
          });
        }
        text(' ');
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (s.ownleather !== true) {
        text(' ');
        if (t.nocraft !== true && s.artisan >= 35) {
          el('div', { class: 'lighthover' }, () => {
            hovertip('Leather armor', () => {
              text(' ');
              imageLink(s.imgpath + 'Stuff/leatherbutt.png', 'CraftingStation', () => {
                s.addcommand = 27;
              });
              text(' ');
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/leatherbutt.png');
          });
        }
        text(' ');
      } else {
        text(' ');
        if (t.nocraft !== true && s.artisan >= 20 && s.leathersoak <= 8) {
          el('div', { class: 'lighthover' }, () => {
            imageLink(s.imgpath + '/Stuff/leatherbuttr.png', 'CraftingStation', () => {
              s.what = 27;
              s.crafta = 4;
              s.pro4 = 0;
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/leatherbuttr.png');
          });
        }
        text(' ');
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (s.ownhleather !== true) {
        text(' ');
        if (t.nocraft !== true && s.artisan >= 40 && s.blacksmith >= 25) {
          el('div', { class: 'lighthover' }, () => {
            hovertip('H. leather armor', () => {
              text(' ');
              imageLink(s.imgpath + 'Stuff/hleatherbutt.png', 'CraftingStation', () => {
                s.addcommand = 28;
              });
              text(' ');
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/hleatherbutt.png');
          });
        }
        text(' ');
      } else {
        text(' ');
        if (t.nocraft !== true && s.artisan >= 20 && s.hleathersoak <= 13) {
          el('div', { class: 'lighthover' }, () => {
            imageLink(s.imgpath + '/Stuff/hleatherbuttr.png', 'CraftingStation', () => {
              s.what = 28;
              s.crafta = 4;
              s.pro4 = 0;
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/hleatherbuttr.png');
          });
        }
        text(' ');
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (s.owncombat !== true) {
        text(' ');
        if (t.nocraft !== true && s.artisan >= 50 && s.blacksmith >= 60 && s.ownsmith >= 1 && s.wopos === 1) {
          el('div', { class: 'lighthover' }, () => {
            hovertip('Combat armor', () => {
              text(' ');
              imageLink(s.imgpath + 'Stuff/combatbutt.png', 'CraftingStation', () => {
                s.addcommand = 29;
              });
              text(' ');
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/combatbutt.png');
          });
        }
        text(' ');
      } else {
        text(' ');
        if (
          t.nocraft !== true &&
          s.artisan >= 20 &&
          s.combatsoak <= 20 &&
          s.blacksmith >= 50 &&
          s.ownsmith >= 1 &&
          s.wopos === 1
        ) {
          el('div', { class: 'lighthover' }, () => {
            imageLink(s.imgpath + '/Stuff/combatbuttr.png', 'CraftingStation', () => {
              s.what = 29;
              s.crafta = 4;
              s.pro4 = 0;
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/combatbuttr.png');
          });
        }
        text(' ');
      }
    });
  });
  html('<br>');
  el('div', { class: 'row padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      if (s.ownduraplate !== true) {
        text(' ');
        if (
          t.nocraft !== true &&
          s.artisan >= 50 &&
          s.blacksmith >= 85 &&
          s.ownlab >= 1 &&
          s.ownsmith >= 1 &&
          s.tech >= 40 &&
          s.wopos === 1
        ) {
          el('div', { class: 'lighthover' }, () => {
            hovertip('Duraplate armor', () => {
              text(' ');
              imageLink(s.imgpath + 'Stuff/durabutt.png', 'CraftingStation', () => {
                s.addcommand = 30;
              });
              text(' ');
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/durabutt.png');
          });
        }
        text(' ');
      } else {
        text(' ');
        if (
          t.nocraft !== true &&
          s.artisan >= 20 &&
          s.durasoak <= 34 &&
          s.blacksmith >= 75 &&
          s.ownsmith >= 1 &&
          s.wopos === 1
        ) {
          el('div', { class: 'lighthover' }, () => {
            imageLink(s.imgpath + '/Stuff/durabuttr.png', 'CraftingStation', () => {
              s.what = 30;
              s.crafta = 4;
              s.pro4 = 0;
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/durabuttr.png');
          });
        }
        text(' ');
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (s.ownhulc !== true) {
        text(' ');
        if (t.nocraft !== true && s.artisan >= 50 && s.tech >= 80) {
          el('div', { class: 'lighthover' }, () => {
            hovertip('H.U.L.C. armor', () => {
              text(' ');
              imageLink(s.imgpath + 'Stuff/hulcbutt.png', 'CraftingStation', () => {
                s.addcommand = 31;
              });
              text(' ');
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/hulcbutt.png');
          });
        }
        text(' ');
      } else {
        text(' ');
        if (t.nocraft !== true && s.artisan >= 20 && s.tech >= 80 && s.hulcsoak < s.hulcmaxsoak) {
          el('div', { class: 'lighthover' }, () => {
            imageLink(s.imgpath + '/Stuff/hulcbuttr.png', 'CraftingStation', () => {
              s.what = 31;
              s.crafta = 4;
              s.pro4 = 0;
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/hulcbuttr.png');
          });
        }
        text(' ');
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (s.ownwega !== true) {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/hulcbutt.png');
        });
      } else {
        text(' ');
        if (t.nocraft !== true && s.tech >= 50 && s.wegasoak <= 42 && s.ownlab >= 1) {
          el('div', { class: 'lighthover' }, () => {
            imageLink(s.imgpath + '/Stuff/wegabuttr.png', 'CraftingStation', () => {
              s.what = 32;
              s.crafta = 4;
              s.pro4 = 0;
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + '/Stuff/wegabuttr.png');
          });
        }
        text(' ');
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (s.aba === true && t.nocraft !== true) {
        el('div', { class: 'lighthover' }, () => {
          imageLink(s.imgpath + '/Stuff/chocobutt.png', 'CraftingStation', () => {
            s.proc = 1;
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/buttempty.png');
        });
      }
    });
  });
  html('<br>');
  el('div', { class: 'row padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 20) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('Padded armor (Servants)', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/slpadded.png', 'CraftingStation', () => {
              s.addcommand = 33;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/slpadded.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 35) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('Leather armor (servants)', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/slleather.png', 'CraftingStation', () => {
              s.addcommand = 34;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/slleather.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 40 && s.blacksmith >= 25) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('H. Leather armor (servants)', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/slhleather.png', 'CraftingStation', () => {
              s.addcommand = 35;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/slhleather.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 50 && s.blacksmith >= 60 && s.ownsmith >= 1) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('Combat armor (servants)', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/slcombat.png', 'CraftingStation', () => {
              s.addcommand = 36;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/slcombat.png');
        });
      }
    });
  });
  html('<br>');
  el('div', { class: 'row padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      if (
        t.nocraft !== true &&
        s.artisan >= 50 &&
        s.blacksmith >= 85 &&
        s.tech >= 40 &&
        s.ownlab >= 1 &&
        s.ownsmith >= 1
      ) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('Duraplate (servants)', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/durabutt.png', 'CraftingStation', () => {
              s.addcommand = 37;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/durabutt.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 50 && s.tech >= 80) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('H.U.L.C. (servants)', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/hulcbuttsl.png', 'CraftingStation', () => {
              s.addcommand = 43;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/hulcbuttsl.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (s.aba === true && t.nocraft !== true) {
        el('div', { class: 'lighthover' }, () => {
          imageLink(s.imgpath + '/Stuff/chocobutt.png', 'CraftingStation', () => {
            s.proc = 1;
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/buttempty.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (s.aba === true && t.nocraft !== true) {
        el('div', { class: 'lighthover' }, () => {
          imageLink(s.imgpath + '/Stuff/chocobutt.png', 'CraftingStation', () => {
            s.proc = 1;
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/buttempty.png');
        });
      }
    });
  });
  html('<br>');
  el('div', { class: 'row padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 35) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('SLAVE HARNESS', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/harnessbutt.png', 'CraftingStation', () => {
              s.addcommand = 38;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/harnessbutt.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 75 && s.ownsmith >= 1) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('EMBRYL BUTT PLUG', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/aplug4butt.png', 'CraftingStation', () => {
              s.addcommand = 48;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/aplug4butt.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 350000) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('SLAVE HARNESS', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/harnessbutt.png', 'CraftingStation', () => {
              s.addcommand = 38;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/buttempty.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 350000) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('SLAVE HARNESS', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/harnessbutt.png', 'CraftingStation', () => {
              s.addcommand = 38;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/buttempty.png');
        });
      }
    });
  });
  html('<br>');
  el('div', { class: 'row padd40right' }, () => {
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 45) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('COMMON NECKLACE', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/necklace1butt.png', 'CraftingStation', () => {
              s.addcommand = 40;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/necklace1butt.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 80 && s.ownsmith >= 1) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('GOLD NECKLACE', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/necklace3butt.png', 'CraftingStation', () => {
              s.addcommand = 41;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/necklace3butt.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 85 && s.ownsmith >= 1) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('DIAMOND NECKLACE', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/necklace4butt.png', 'CraftingStation', () => {
              s.addcommand = 47;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/necklace4butt.png');
        });
      }
    });
    el('div', { class: 'resholder' }, () => {
      if (t.nocraft !== true && s.artisan >= 90 && s.ownsmith >= 1) {
        el('div', { class: 'lighthover' }, () => {
          hovertip('EMBRYL NECKLACE', () => {
            text(' ');
            imageLink(s.imgpath + '/Stuff/necklace5butt.png', 'CraftingStation', () => {
              s.addcommand = 46;
            });
            text(' ');
          });
        });
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + '/Stuff/necklace5butt.png');
        });
      }
    });
  });
  html('<br>');
}
