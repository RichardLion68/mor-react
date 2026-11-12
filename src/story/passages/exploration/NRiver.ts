// Migrated from Twine passage "NRiver" (tags: out).
import { el, hovertip, html, image, imageLink, include, random, s, t, text } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'NRiver', tags: ['out'] };

export default function p_NRiver() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      include('GirlCheck');
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      delete s.ashfix;
      text(' ');
      delete s.piratehaggle;
      text(' ');
      delete s.gritterpirate;
      text(' ');
      image(s.imgpath + 'Exterior/map.jpg');
      text('   ');
      if (s.pirate1 >= 1) {
        el('div', { class: 'roos_new lighthover' }, () => {
          el('div', { class: 'nudge40left' }, () => {
            html('<br><br><br><br>');
            hovertip('Red river pirates', () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/enemypirate.png', 'CombatRoom', () => {
                s.combat = 197;
                s.piratego = random(1, 5);
                s.piratefight = 1;
              });
              text(' ');
            });
          });
        });
        t.blockhama = true;
      }
      text('  ');
      if (s.pirate2 >= 1) {
        el('div', { class: 'pirate2 lighthover' }, () => {
          hovertip('Kahill swashbucklers', () => {
            text(' ');
            imageLink(s.imgpath + 'Maps/enemypirate.png', 'CombatRoom', () => {
              s.combat = 197;
              s.piratego = random(1, 5);
              s.piratefight = 2;
            });
            text(' ');
          });
        });
        t.blockkahill = true;
      }
      text('  ');
      if (s.pirate3 >= 1) {
        el('div', { class: 'blackg1 lighthover' }, () => {
          hovertip('Red River Pirates', () => {
            text(' ');
            imageLink(s.imgpath + 'Maps/enemypirate.png', 'CombatRoom', () => {
              s.combat = 197;
              s.piratego = random(1, 5);
              s.piratefight = 3;
            });
            text(' ');
          });
        });
      }
      text('  ');
      if (s.pirate4 >= 1) {
        el('div', { class: 'enpos9 lighthover' }, () => {
          hovertip('Ivardin reavers', () => {
            text(' ');
            imageLink(s.imgpath + 'Maps/enemypirate.png', 'CombatRoom', () => {
              s.combat = 197;
              s.piratego = random(1, 5);
              s.piratefight = 4;
            });
            text(' ');
          });
        });
      }
      text(' ');
      if (s.sawne === undefined) {
        html(
          '<center> <div class="storybottom"> <div class="white"> <div class="blink_me"><strong>' +
            'New fast travel location added!</strong></div> <strong>RED RIVER (NORTH)</strong> </div> </div>' +
            ' </center>',
        );
        s.sawne = true;
      }
      text(' ');
      if (s.comesfromhouse === true) {
        text(' ');
        include('CAuto');
        text(' ');
        delete s.comesfromhouse;
        text(' ');
      }
      text(' ');
      include('Checker');
      text(' ');
      if (s.fasttravel === 5) {
        text(' ');
        if (t.travel === undefined) {
          text(' ');
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
        } else {
          text(' ');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        text(' ');
        delete s.fasttravel;
        text(' ');
      }
      text(' ');
      if (s.quest_ave <= 1 && t.avehere === true) {
        el('div', { class: 'zapin lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/ikazapin.png', 'MScaving', () => {
            s.mscaving = 66;
            s.adpos = 0;
            s.adpos2 = 0;
            s.wopos = 145;
          });
        });
      }
      text(' ');
      if (s.quest_ave === 2) {
        el('div', { class: 'zapin lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/ikazapin.png', 'Maps', () => {
            s.wopos = 145;
            s.paddle = true;
          });
        });
      }
      text(' ');
      if (s.quest_ave >= 3) {
        el('div', { class: 'zapin lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/ikazapin.png', 'Maps', () => {
            s.wopos = 145;
            s.paddle = true;
          });
        });
      }
      text(' ');
      if (t.blockhama === true) {
        el('div', { class: 'outhama opac' }, () => {
          image(s.imgpath + 'Maps/outhama.png');
        });
      } else {
        el('div', { class: 'outhama lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/outhama.png', 'ScavOut', () => {
            s.scaving = 26;
          });
        });
      }
      el('div', { class: 'ha1' }, () => {
        hovertip('Blackfang valley', () => {
          text(' ');
          image(s.imgpath + 'Maps/ikabutt.png');
          text(' ');
        });
      });
      el('div', { class: 'ha2' }, () => {
        hovertip("Bela's Marsh", () => {
          text(' ');
          image(s.imgpath + 'Maps/ikabutt.png');
          text(' ');
        });
      });
      if (s.oldone2 >= 4) {
        el('div', { class: 'outavon lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/outavon.png', 'Scaving', () => {
            s.wopos = 201;
            s.scaving = 19;
          });
        });
      }
      text(' ');
      if (s.quest_aria >= 3 && s.quest_aria <= 4 && t.ariahere === true) {
        el('div', { class: 'outcora lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/outcora.png', 'Scaving', () => {
            s.wopos = 110;
            s.scaving = 21;
          });
        });
      }
      text(' ');
      if (s.quest_aria >= 5) {
        el('div', { class: 'outcora lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/outcora.png', 'Scaving', () => {
            s.wopos = 110;
            s.scaving = 21;
          });
        });
      }
      text(' ');
      if (s.quest_amel <= 7 && t.amelhere === true) {
        t.amelok = true;
      }
      text(' ');
      if (s.quest_amel >= 8) {
        t.amelok = true;
      }
      text(' ');
      if (s.quest_amel >= 2 && t.amelok === true) {
        el('div', { class: 'outash lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/outash.png', 'ScavOut', () => {
            s.scaving = 38;
          });
        });
      }
      text(' ');
      if (t.blockkahill === true) {
        el('div', { class: 'outtrading opac' }, () => {
          image(s.imgpath + 'Maps/outkoha.png');
        });
      } else {
        el('div', { class: 'outtrading lighthover' }, () => {
          imageLink(s.imgpath + 'Maps/outkoha.png', 'ScavOut', () => {
            s.scaving = 75;
          });
        });
      }
      el('div', { class: 'post1 lighthover' }, () => {
        hovertip('Silfren woods', () => {
          text(' ');
          image(s.imgpath + 'Maps/ikabutt.png');
          text(' ');
        });
      });
      el('div', { class: 'post2 lighthover' }, () => {
        hovertip("Sewo's Bend", () => {
          text(' ');
          image(s.imgpath + 'Maps/ikabutt.png');
          text(' ');
        });
      });
      el('div', { class: 'eryn lighthover' }, () => {
        hovertip('Eryn Hill', () => {
          text(' ');
          image(s.imgpath + 'Maps/ikabutt.png');
          text(' ');
        });
      });
      el('div', { class: 'post3 opac' }, () => {
        image(s.imgpath + 'Maps/ikabutt.png');
      });
      el('div', { class: 'rightdown lighthover' }, () => {
        imageLink(s.imgpath + 'Maps/waysign_darkmereright.png', 'Darkmere');
      });
    });
  });
}
