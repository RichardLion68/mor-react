// Migrated from Twine passage "FoPic".
import { el, html, image, s, setup, t, text } from '../../api';

export const meta = { name: 'FoPic', tags: [] };

export default function p_FoPic() {
  if (t.sloty >= -10) {
    text(' ');
    t.dir = 'av' + t.girlid;
    text(' ');
    if (t.ko === true) {
      t.dir = 'av' + t.girlid + 'ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 100) {
    text(' ');
    t.dir = 'av100';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av100ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid >= 101) {
    text(' ');
    t.dir = 'av101';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av101ko';
    }
    text('  ');
  }
  text('  ');
  if (t.girlid === 132) {
    text(' ');
    t.dir = 'av132';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av132ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 179) {
    text(' ');
    t.dir = 'av179';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av179ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 202) {
    text(' ');
    t.dir = 'av202';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av202ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 203) {
    text(' ');
    t.dir = 'av203';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av203ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 207) {
    text(' ');
    t.dir = 'av207';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av207ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 211) {
    text(' ');
    t.dir = 'av211';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av211ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 213) {
    text(' ');
    t.dir = 'av213';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av213ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid >= 300) {
    text(' ');
    t.dir = 'av300';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av300ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 350) {
    text(' ');
    t.dir = 'av350';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av350ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 354) {
    text(' ');
    t.dir = 'av354';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av354ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 356) {
    text(' ');
    t.dir = 'av356';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av356ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 353 || t.trans >= 1) {
    text(' ');
    t.dir = 'av353';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av353ko';
    }
    text('  ');
  }
  text(' ');
  if (t.girlid === 359) {
    text(' ');
    t.dir = 'av359';
    text(' ');
    if (t.ko === true) {
      t.dir = 'av359ko';
    }
    text('  ');
  }
  text('  ');
  if (t.show1 === 'dualpowerkatana') {
    text(' ');
    if (t.ko === true) {
      text(' ');
      if (t.sex === 0) {
        text(' ');
        if (t.show3 === 'weave' || t.show3 === 'stealth') {
          html('<img src="Mods/HouseWars/Dualkatana3_girl.png">');
        } else {
          html('<img src="Mods/HouseWars/Dualkatana2_girl.png">');
        }
        text(' ');
      } else {
        text(' ');
        if (t.show3 === 'weave' || t.show3 === 'stealth') {
          html('<img src="Mods/HouseWars/Dualkatana3_male.png">');
        } else {
          html('<img src="Mods/HouseWars/Dualkatana2_male.png">');
        }
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (t.sex === 0) {
        text(' ');
        if (t.show3 === 'weave' || t.show3 === 'stealth') {
          html('<img src="Mods/HouseWars/Dualkatana1_girl.png">');
        } else {
          html('<img src="Mods/HouseWars/Dualkatana0_girl.png">');
        }
        text(' ');
      } else {
        text(' ');
        if (t.show3 === 'weave' || t.show3 === 'stealth') {
          html('<img src="Mods/HouseWars/Dualkatana1_male.png">');
        } else {
          html('<img src="Mods/HouseWars/Dualkatana0_male.png">');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  } else {
    text(' ');
    if (t.ko !== true && (t.show3 === 'hulc' || t.show3 === 'wega')) {
      text(' ');
      if (t.show3 === 'wega') {
        text(' ');
        if (t.girlid === 27) {
          text(' ');
          image(s.imgpath + 'Combat/av27.png');
          text(' ');
        } else {
          text(' ');
          image(
            setup.raanaInheritedCombatSpriteV16171(
              s.imgpath + 'Combat/wega' + t.cposi + '.png',
              t.cposi,
              t.sloty,
              t.girlid,
              t.age,
              t.sex,
              t.trans,
              t.ko,
              t.show3,
            ),
          );
          text(' ');
        }
        text(' ');
      } else if (t.show3 === 'hulc') {
        text(' ');
        image(s.imgpath + 'Combat/hulc' + t.cposi + '.png');
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (t.curhp <= -20 && s.ironman >= 1) {
        el('div', { class: 'baw' }, () => {
          image(
            setup.raanaInheritedCombatSpriteV16171(
              s.imgpath + 'Combat/' + t.dir + '.png',
              t.cposi,
              t.sloty,
              t.girlid,
              t.age,
              t.sex,
              t.trans,
              t.ko,
              t.show3,
            ),
          );
        });
      } else {
        text(' ');
        image(
          setup.raanaInheritedCombatSpriteV16171(
            s.imgpath + 'Combat/' + t.dir + '.png',
            t.cposi,
            t.sloty,
            t.girlid,
            t.age,
            t.sex,
            t.trans,
            t.ko,
            t.show3,
          ),
        );
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
