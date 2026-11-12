// Migrated from Twine passage "Res".
import { $, StateApi, el, html, image, legacy, s, show, t, text } from '../../api';
import { addhours, addmins, time12hr, time24hr } from '../../widgets';

export const meta = { name: 'Res', tags: [] };

export default function p_Res() {
  text(' ');
  if (s.ammocraftgo === true) {
    text(' ');
    s.stampoints -= 1;
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.ammoamount === 50) {
      text(' ');
      s.stampoints -= 1;
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
    }
    text(' ');
    if (s.ammoamount === 100) {
      text(' ');
      s.stampoints -= 2;
      text(' ');
      addmins(24);
      text(' ');
      s.daycount += 4;
      text(' ');
    }
    text(' ');
    if (s.ammoamount === 250) {
      text(' ');
      s.stampoints -= 4;
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.crafta >= 1 || s.newammocraft === true) {
    html('<div class="paddstory2"> <div class="headsign">AVAILABLE RESOURCES</div> </div>');
  }
  text(' ');
  if (t.first !== true) {
    el('center', {}, () => {
      if (s.clock === 2) {
        text(' ');
        el('strong', {}, () => {
          time12hr();
        });
        text(' ');
      } else {
        text(' ');
        el('strong', {}, () => {
          time24hr();
        });
        text(' ');
      }
    });
    html('<div class="tex6px"><br></div>');
    if (t.nostam !== true) {
      el('center', {}, () => {
        html(
          '<div id="shorizontalhealthbarbkg" class="shzbarbkg scale70">' +
            '<div id="shorizontalhealthbar" class="shzbar"></div></div>',
        );
        // Legacy SugarCube script kept as-is (modernise when convenient):
        legacy(() => {
          $(document).one(':passagerender', function (ev) {
            Stamina(
              StateApi.variables.stampoints,
              StateApi.variables.masterstamina,
              'shorizontalhealthbar',
              true,
              ev.content,
            );
          });
        });
      });
    }
    text(' ');
  }
  html('<br>');
  el('div', { class: 'row' }, () => {
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/durasteel.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>DURASTEEL</strong><br>');
          show(s.durasteel, '$durasteel');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/swag.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>MERCHANDISE</strong><br>');
          show(s.swag, '$swag');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/pelt.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>PELTS</strong><br>');
          show(s.pelts, '$pelts');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/foodration.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>FOOD RATIONS</strong><br>');
          show(s.foodstuff, '$foodstuff');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/meat.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>RAW MEAT</strong><br>');
          show(s.meat, '$meat');
          text(' units ');
        });
      });
    });
  });
  html('<br><br>');
  el('div', { class: 'row' }, () => {
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/steel.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>STEEL</strong><br>');
          show(s.steel, '$steel');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/scrap.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>SCRAP METAL</strong><br>');
          show(s.scrap, '$scrap');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/wood.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>WOOD</strong><br>');
          show(s.wood, '$wood');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/leather.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>LEATHER</strong><br>');
          show(s.leather, '$leather');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/skins.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>SKINS</strong><br>');
          show(s.skins, '$skins');
          text(' units ');
        });
      });
    });
  });
  html('<br><br>');
  el('div', { class: 'row' }, () => {
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/gold.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>GOLD</strong><br>');
          show(s.gold, '$gold');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/cboards.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>C-BOARDS</strong><br>');
          show(s.cboards, '$cboards');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/textile.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>TEXTILES</strong><br>');
          show(s.textile, '$textile');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/cloth.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>SCRAP CLOTH</strong><br>');
          show(s.cloth, '$cloth');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/connect.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>FASTENERS</strong><br>');
          show(s.connect, '$connect');
          text(' units ');
        });
      });
    });
  });
  html('<br><br>');
  el('div', { class: 'row' }, () => {
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/aenergy.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>ENERGY CELLS</strong><br>');
          show(s.aenergy, '$aenergy');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/gpow.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>GUNPOWDER</strong><br>');
          show(s.gpow, '$gpow');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/nanites.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>NANITES</strong><br>');
          show(s.nanites, '$nanites');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/injectors.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>INJECTORS</strong><br>');
          show(s.injectors, '$injectors');
          text(' units ');
        });
      });
    });
    el('div', { class: 'resholder' }, () => {
      image(s.imgpath + 'Stuff/Materials/pcores.png');
      el('div', { class: 'tex12px future' }, () => {
        el('center', {}, () => {
          html('<strong>POWER CORES</strong><br>');
          show(s.pcores, '$pcores');
          text(' units ');
        });
      });
    });
  });
  if (t.expandres === true) {
    html('<br><br>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/bane.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DUNG</strong><br>');
            show(s.ownbanedung, '$ownbanedung');
            text(' units ');
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/hulcparts.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>HULC PARTS</strong><br>');
            show(s.ownhulcparts, '$ownhulcparts');
            text(' units ');
          });
        });
      });
      html('<div class="resholder"> </div><div class="resholder"> </div><div class="resholder"> </div>');
    });
  }
}
