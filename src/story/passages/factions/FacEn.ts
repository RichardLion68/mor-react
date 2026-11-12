// Migrated from Twine passage "FacEn" (tags: nobr).
import { el, hovertip, html, image, imageLink, passage, random, s, t, text } from '../../api';

export const meta = { name: 'FacEn', tags: ['nobr'] };

export default function p_FacEn() {
  t.faci = s.faction.ikaanos;
  if (t.faci.control <= 4) {
    t.fire = true;
  }
  s.passa = passage();
  if (s.wopos === 3) {
    text('  ');
    if (t.faci.control <= 19) {
      text(' ');
      if (s.facen.e1 >= 1) {
        el('div', { class: 'karate lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
            s.combat = 138;
            s.facfight = 1;
          });
        });
      }
      text(' ');
    }
    text(' ');
    if (t.faci.control <= 4) {
      text(' ');
      if (s.facen.e2 >= 1) {
        el('div', { class: 'enpos15 lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
            s.combat = 138;
            s.facfight = 2;
          });
        });
      }
      text(' ');
      if (s.facen.e3 >= 1) {
        el('div', { class: 'brian lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
            s.combat = 138;
            s.facfight = 3;
          });
        });
        t.roosgone = true;
      }
      text(' ');
      if (s.facen.e4 >= 1) {
        el('div', { class: 'barrowvillage lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
            s.combat = 138;
            s.facfight = 4;
          });
        });
        t.roosgone = true;
      }
      text('  ');
      if (s.facen.e5 >= 1 && t.faci.control <= 4) {
        el('div', { class: 'enpos10 lighthover' }, () => {
          el('div', { class: 'padd20left' }, () => {
            imageLink(s.imgpath + 'Maps/enemytoll.png', 'Scaving', () => {
              s.combat = 138;
              s.facfight = 5;
              s.scaving = 59;
            });
          });
        });
        t.westclosed = true;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.wopos === 10) {
    text('  ');
    if (s.facen.e7 >= 1) {
      el('div', { class: 'nudge40left' }, () => {
        el('div', { class: 'reden1 lighthover' }, () => {
          el('div', { class: 'padd20left' }, () => {
            imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
              s.combat = 138;
              s.facfight = 7;
              s.churchen = 1;
            });
          });
        });
      });
    }
    text(' ');
    if (s.facen.e8 >= 1) {
      el('div', { class: 'nudge40right' }, () => {
        el('div', { class: 'karate lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
            s.combat = 138;
            s.facfight = 8;
            s.churchen = 2;
          });
        });
      });
    }
    text(' ');
    if (s.facen.e8 >= 1 || s.facen.e7 >= 1) {
      t.virginclosed = true;
    }
    text(' ');
    if (s.facen.e9 >= 1 && t.faci.control <= 19) {
      el('div', { class: 'enpos5 lighthover' }, () => {
        imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
          s.combat = 138;
          s.facfight = 9;
        });
      });
      t.nikaclosed = true;
    }
    text('  ');
    if (s.facen.e10 >= 1 && t.faci.control <= 9) {
      el('div', { class: 'downmiddleleft lighthover' }, () => {
        el('div', { class: 'padd80left' }, () => {
          imageLink(s.imgpath + 'Maps/enemytoll.png', 'Scaving', () => {
            s.combat = 138;
            s.facfight = 10;
            s.scaving = 59;
          });
        });
      });
      t.marclosed = true;
    }
    text(' ');
  }
  text(' ');
  if (s.wopos === 30) {
    text('  ');
    if (t.faci.control <= 39 || s.credit >= 20000 || s.background === 11 || s.background === 12) {
      text(' ');
      if (s.firstmob !== 2) {
        el('div', { class: 'carozza2 lighthover' }, () => {
          el('div', { class: 'fachead' }, () => {
            image(s.imgpath + 'Maps/fachead.png');
          });
          imageLink(s.imgpath + 'Maps/butt_carozza.png', 'MScaving', () => {
            s.mscaving = 3;
            s.facfight = 11;
          });
        });
      }
      text(' ');
    }
    text(' ');
    if (s.facen.e12 >= 1 && t.faci.control <= 29) {
      el('div', { class: 'dextercolt lighthover' }, () => {
        el('div', { class: 'padd20right' }, () => {
          imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
            s.combat = 138;
            s.facfight = 12;
          });
        });
      });
    }
    text(' ');
  }
  text(' ');
  if (s.wopos === 59) {
    text(' ');
    if (s.quest_guard >= 5 && s.guardsera_cont === 1 && s.guardsera_men >= 10) {
      text(' ');
      if (s.faction.warlord1.state >= 1) {
        t.blockall_swamp = true;
      }
      text(' ');
    }
    text(' ');
    if (t.blockall_swamp === undefined) {
      text(' ');
      if (s.facen.e13 >= 1 && t.faci.control <= 29) {
        el('div', { class: 'enpos4 lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
            s.combat = 138;
            s.facfight = 13;
          });
        });
      }
      text(' ');
      if (s.facen.e14 >= 1 && t.faci.control <= 29) {
        el('div', { class: 'enpos15 lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/enemytoll.png', 'Scaving', () => {
            s.combat = 138;
            s.scaving = 59;
            s.facfight = 14;
          });
        });
        t.swampclosed = true;
      }
      text(' ');
      if (s.facen.e15 >= 1 && t.faci.control <= 29) {
        el('div', { class: 'brian lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
            s.combat = 138;
            s.facfight = 15;
          });
        });
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.anta1.loc === s.wopos && s.anta1.state >= 1) {
    text(' ');
    if (s.wopos === 3) {
      el('div', { class: 'hamfort lighthover' }, () => {
        hovertip('Urban titans', () => {
          imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
            s.combat = 165;
            s.passae = passage();
          });
          text(' ');
        });
      });
    }
    text(' ');
    if (s.wopos === 25) {
      el('div', { class: 'abandswamp lighthover' }, () => {
        hovertip('Urban titans', () => {
          imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
            s.combat = 165;
            s.passae = passage();
          });
          text(' ');
        });
      });
    }
    text(' ');
    if (s.wopos === 10) {
      el('div', { class: 'swamptribe lighthover' }, () => {
        hovertip('Urban titans', () => {
          imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
            s.combat = 165;
            s.passae = passage();
          });
          text(' ');
        });
      });
    }
    text(' ');
    if (s.wopos === 40) {
      el('div', { class: 'brian lighthover' }, () => {
        hovertip('Urban titans', () => {
          imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
            s.combat = 165;
            s.passae = passage();
          });
          text(' ');
        });
      });
    }
    text(' ');
  }
  text('  ');
  if (s.wopos === 75) {
    text(' ');
    if (s.dengi2en1 === 1) {
      el('div', { class: 'karate lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 1;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 1;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.imogenblock = true;
      t.ranexplo1 = random(1, 3);
      if (t.ranexplo1 === 2) {
        s.firerange = true;
      }
    }
    text(' ');
    if (s.dengi2en2 === 1) {
      el('div', { class: 'enpos10 lighthover' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 1;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 2;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.imogenblock = true;
      t.ranexplo1 = random(1, 3);
    }
    text(' ');
  }
  text('  ');
  if (s.wopos === 80) {
    text(' ');
    if (s.coibanen === undefined) {
      el('div', { class: 'enpos4 lighthover' }, () => {
        hovertip('The coibans', () => {
          imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
            s.combat = 191;
            s.newen = 1;
            s.passae = passage();
          });
          text(' ');
        });
      });
    }
    text('  ');
  }
  text('  ');
  if (s.wopos === 100) {
    text(' ');
    if (s.dengi2en3 === 1) {
      el('div', { class: 'enpos6 lighthover' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 3;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.preachblock = true;
      t.ranexplo2 = random(1, 3);
    }
    text(' ');
    if (s.dengi2en4 === 1) {
      el('div', { class: 'enpos10 lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 4;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.preachblock = true;
    }
    text(' ');
    if (s.dengi2en5 === 1) {
      el('div', { class: 'karate lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 1;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 5;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.preachblock = true;
    }
    text(' ');
  }
  text('  ');
  if (s.wopos === 110) {
    text(' ');
    if (s.dengi2en6 === 1) {
      el('div', { class: 'enpos10 lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 6;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.darkblock = true;
    }
    text(' ');
    if (s.dengi2en7 === 1) {
      el('div', { class: 'reden1 lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 7;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.darkblock = true;
    }
    text(' ');
    if (s.dengi2en8 === 1) {
      el('div', { class: 'barrow lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 8;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.darkblock = true;
    }
    text(' ');
  }
  text('  ');
  if (s.wopos === 112) {
    text(' ');
    if (s.dengi2en9 === 1) {
      el('div', { class: 'barrow lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 9;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.hamahblock = true;
    }
    text(' ');
    if (s.dengi2en10 === 1) {
      el('div', { class: 'reden1 lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 10;
            s.passae = passage();
          });
          text(' ');
        });
      });
    }
    text(' ');
    if (s.dengi2en11 === 1) {
      el('div', { class: 'enpos12 lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 11;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.hamahblock = true;
    }
    text(' ');
    if (s.dengi2en12 === 1) {
      el('div', { class: 'stokkespec1 lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 12;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.hamahblock = true;
    }
    text(' ');
  }
  text('  ');
  if (s.wopos === 115) {
    text(' ');
    if (s.dengi2en13 === 1) {
      el('div', { class: 'enpos12 lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 13;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.belablock = true;
      t.beast = random(1, 5);
      if (t.beast === 1) {
        s.monstergrowl = true;
      }
    }
    text(' ');
    if (s.dengi2en14 === 1) {
      el('div', { class: 'stokkespec1 lighthover higher' }, () => {
        hovertip('BEAST HORDE', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 4;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 14;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.belablock = true;
    }
    text(' ');
    if (s.dengi2en15 === 1) {
      el('div', { class: 'enpos6 lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 15;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.belablock = true;
    }
    text(' ');
  }
  text('  ');
  if (s.wopos === 120) {
    text(' ');
    if (s.dengi2en16 === 1) {
      el('div', { class: 'enpos6 lighthover higher' }, () => {
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 16;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.kingblock = true;
    }
    text(' ');
    if (s.dengi2en17 === 1) {
      el('div', { class: 'karate lighthover higher' }, () => {
        html('<br><br><br>');
        hovertip('Dengi marauder swarm', () => {
          imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
            s.combat = 190;
            s.dengidiff = 2;
            s.dengiran1 = random(1, 4);
            s.dengiran2 = random(1, 4);
            s.dengiran3 = random(1, 4);
            s.dengiran4 = random(1, 4);
            s.dengiran5 = random(1, 4);
            s.dengif = 17;
            s.passae = passage();
          });
          text(' ');
        });
      });
      t.kingblock = true;
    }
    text(' ');
    t.kingblock = false;
    text(' ');
    if (s.dengi2en99 === 1) {
      el('div', { class: 'reden1 lighthover higher' }, () => {
        html('<br><br><br><br><br>');
        if (t.kingblock === true) {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Maps/enemysuperboss.png');
          });
        } else {
          text(' ');
          hovertip('Azuk - king of the dengis', () => {
            imageLink(s.imgpath + 'Maps/enemysuperboss.png', 'CombatRoom', () => {
              s.combat = 190;
              s.dengidiff = 3;
              s.dengiran1 = random(1, 4);
              s.dengiran2 = random(1, 4);
              s.dengiran3 = random(1, 4);
              s.dengiran4 = random(1, 4);
              s.dengiran5 = random(1, 4);
              s.dengif = 99;
              s.passae = passage();
            });
            text(' ');
          });
          text(' ');
        }
      });
    }
    text(' ');
  }
  if (s.state === 0) {
    delete t.imogenblock;
    delete t.preachblock;
    delete t.darkblock;
    delete t.hamahblock;
    delete t.kingblock;
    delete t.belablock;
  }
}
