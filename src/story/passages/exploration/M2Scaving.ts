// Migrated from Twine passage "M2Scaving" (tags: nobr menu no-transition gray).
import { action, either, el, goto, html, image, include, link, print, random, s, setup, t, text } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'M2Scaving', tags: ['nobr', 'menu', 'no-transition', 'gray'] };

export default function p_M2Scaving() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          if (t.ariahere === true && s.quest_aria >= 30 && s.quest_aria <= 98) {
            text(' ');
            t.ariach = true;
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            t.nogo = true;
            t.nomenu = true;
            t.nointer = true;
            if (s.m2scaving === 1) {
              text('virax springs');
            }
            text(' ');
            if (
              s.m2scaving === 2 ||
              s.m2scaving === 8 ||
              s.m2scaving === 13 ||
              s.m2scaving === 19 ||
              s.m2scaving === 24 ||
              s.m2scaving === 31
            ) {
              text('town hall ');
              if (s.m2scaving === 19) {
                html('<div class="tex6px"><br></div>');
                el('div', { class: 'tex13px' }, () => {
                  html('<strong>CURRENT SOLDIERS:</strong> ');
                  print(setup.formatNumber(s.faction.ikaanos.men));
                });
              }
            }
            text(' ');
            if (s.m2scaving === 3 || s.m2scaving === 15 || s.m2scaving === 32) {
              text('the yard');
            }
            text(' ');
            if (s.m2scaving === 4) {
              text('the academy');
            }
            text(' ');
            if (s.m2scaving === 5) {
              include('NewLoad');
              text('interrogation');
              t.secret = true;
            }
            text(' ');
            if (s.m2scaving === 6) {
              text('darkmere woods');
            }
            text(' ');
            if (s.m2scaving === 7) {
              text("Imogen's barrow");
            }
            text(' ');
            if (s.m2scaving === 9) {
              text('Westside Smelter');
            }
            text(' ');
            if (s.m2scaving === 10 || s.m2scaving === 11) {
              text('redhaven');
            }
            text(' ');
            if (s.m2scaving === 12) {
              text('the orient');
            }
            text(' ');
            if (s.m2scaving === 14) {
              text('templin house');
            }
            text(' ');
            if (s.m2scaving === 16) {
              if (s.quest_guard >= 5) {
                text('Guard tower I (Sera)');
              } else {
                text('old watchtower');
              }
            }
            text(' ');
            if (s.m2scaving === 17) {
              text('Lamar Brooks');
            }
            text(' ');
            if (s.m2scaving === 18) {
              text('stokke hills');
            }
            text(' ');
            if (s.m2scaving === 20) {
              text('Westside downs');
            }
            text(' ');
            if (s.m2scaving === 21 || s.m2scaving === 22) {
              text('whitehaven');
            }
            text(' ');
            if (s.m2scaving === 23) {
              text('the secret garden');
            }
            text(' ');
            if (s.m2scaving === 25 || s.m2scaving === 28 || s.m2scaving === 41) {
              text('The magistrate');
            }
            text(' ');
            if (s.m2scaving === 26) {
              text('The uwlak monument');
            }
            text(' ');
            if (s.m2scaving === 27 || s.m2scaving === 29) {
              text('The cave');
            }
            text(' ');
            if (s.m2scaving === 30) {
              text('House McClung');
            }
            text(' ');
            if (s.m2scaving === 33) {
              text('the office');
            }
            text(' ');
            if (s.m2scaving === 34 || s.m2scaving === 36) {
              text('relic hunting');
            }
            text(' ');
            if (s.m2scaving === 35) {
              text('process relic');
            }
            text(' ');
            if (s.m2scaving === 37) {
              text('hamah market');
            }
            text(' ');
            if (s.m2scaving === 38) {
              text("hunter's oasis");
            }
            text(' ');
            if (s.m2scaving === 39) {
              text('Kenji Gardens');
            }
            text(' ');
            if (s.m2scaving === 40) {
              text("Raider's den");
            }
            text(' ');
            if (s.m2scaving === 42 || s.m2scaving === 43 || s.m2scaving === 44) {
              text('General store');
            }
            text(' ');
            if (s.m2scaving === 45) {
              text("Headkiller's HQ");
            }
            text(' ');
            if (s.m2scaving === 46) {
              text('Fälth Brothers');
            }
            text(' ');
            if (s.m2scaving === 47) {
              text('The office');
            }
            text(' ');
            if (s.m2scaving === 48 || s.m2scaving === 51) {
              text('The bank of Ikaanos');
            }
            text(' ');
            if (s.m2scaving === 49) {
              text('Rumors at the tavern');
            }
            text(' ');
            if (s.m2scaving === 50) {
              text('Red River Basin');
            }
          });
          include('M2ScavingTexts');
        });
        el('div', { class: 'pic' }, () => {
          if (s.m2scaving === 1) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              if (s.npc.av1.wear === 'naked' && s.npc.av1.armorwear === 'none') {
                text(' ');
                image(s.imgpath + 'Av42/torilov_nude.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Av42/torilov.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'Av42/torilov2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'Interiors/virax_greet.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 2 && s.adpos === 0 && t.okask !== true) {
            text(' ');
            image(s.imgpath + 'Interiors/townmagistrate.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 2) {
            text(' ');
            if (s.adpos >= 1 || t.okask === true) {
              text(' ');
              image(s.imgpath + 'qpics/tori.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 3) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/tori2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/tori3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2) {
              text(' ');
              image(s.imgpath + 'qpics/tori4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 4) {
            text(' ');
            image(s.imgpath + 'qpics/seve.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 5) {
            text(' ');
            include('Actives');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 6) {
            text(' ');
            image(s.imgpath + 'qpics/interro1.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 7) {
            text(' ');
            image(s.imgpath + 'qpics/interro2.jpg');
            text(' ');
          }
          text(' ');
          if (
            s.m2scaving === 8 ||
            s.m2scaving === 13 ||
            s.m2scaving === 19 ||
            s.m2scaving === 24 ||
            s.m2scaving === 31
          ) {
            text(' ');
            image(s.imgpath + 'Interiors/townmagistrate.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 9) {
            text(' ');
            include('GenSell');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 10) {
            text(' ');
            image(s.imgpath + 'qpics/clea1.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 11) {
            text(' ');
            image(s.imgpath + 'qpics/clea2.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 12) {
            text(' ');
            image(s.imgpath + 'qpics/clea3.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 14) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/black1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1 && s.adpos <= 4) {
              text(' ');
              image(s.imgpath + 'qpics/black2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 5) {
              text(' ');
              image(s.imgpath + 'qpics/black3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 15) {
            text(' ');
            if (s.adpos !== 1) {
              text(' ');
              image(s.imgpath + 'qpics/black4.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/black5.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 16) {
            text(' ');
            if (s.adpos === 0) {
              text('  ');
              image(s.imgpath + 'qpics/wetto1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/watch1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/watch2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/watch3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/watch4.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/watch5.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6 || s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/watchdoor.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/watchdoor2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text(' ');
              image(s.imgpath + 'qpics/watch9.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 10 || s.adpos === 14) {
              text(' ');
              if (s.quest_guard === 1) {
                text(' ');
                image(s.imgpath + 'qpics/watch10.jpg');
                text(' ');
              } else if (s.quest_guard >= 2 && t.watchgirl === 1) {
                text(' ');
                image(s.imgpath + 'qpics/watch10b.jpg');
                text(' ');
              } else if (s.quest_guard >= 2 && t.watchgirl === 2) {
                text(' ');
                image(s.imgpath + 'qpics/watch10d.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/watch10c.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 66) {
              text(' ');
              image(s.imgpath + 'qpics/watch10d.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 80 || s.adpos === 81) {
              text(' ');
              image(s.imgpath + 'qpics/watch80.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 11) {
              text(' ');
              image(s.imgpath + 'qpics/watch11.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 12) {
              text(' ');
              image(s.imgpath + 'qpics/watch12.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 13) {
              text(' ');
              image(s.imgpath + 'qpics/watch13.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 20) {
              text(' ');
              image(s.imgpath + 'qpics/watch20.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 21) {
              text(' ');
              image(s.imgpath + 'qpics/watch21.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 22) {
              text(' ');
              image(s.imgpath + 'qpics/watch22.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 23) {
              text(' ');
              image(s.imgpath + 'qpics/watch23.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 24) {
              text(' ');
              image(s.imgpath + 'qpics/watch24.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 25) {
              text(' ');
              image(s.imgpath + 'qpics/watch25.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 26) {
              text(' ');
              image(s.imgpath + 'qpics/watch26.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 27) {
              text(' ');
              image(s.imgpath + 'qpics/watch27.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 28) {
              text(' ');
              if (t.postcave2 === true) {
                text(' ');
                image(s.imgpath + 'qpics/watch28b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/watch28.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 29) {
              text(' ');
              image(s.imgpath + 'qpics/watch29.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 77) {
              text(' ');
              image(s.imgpath + 'qpics/watch1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 88 || s.adpos === 78) {
              text(' ');
              image(s.imgpath + 'qpics/watch88.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 17) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/swg.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/swg2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 18) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              if (s.swgbull >= 1) {
                text(' ');
                image(s.imgpath + 'qpics/swg3.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/swg4.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.adpos >= 1 && s.adpos <= 4) {
              text(' ');
              image(s.imgpath + 'qpics/swg5.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text('  ');
              image(s.imgpath + 'qpics/swg6.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              include('KeyPadAll');
              text(' ');
            }
            text(' ');
            if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/swg8.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text('  ');
              image(s.imgpath + 'qpics/swg9.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 10) {
              text('  ');
              image(s.imgpath + 'qpics/swg10.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 11) {
              text('  ');
              image(s.imgpath + 'qpics/swg11.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 12) {
              text('  ');
              image(s.imgpath + 'qpics/swg12.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 13) {
              text('  ');
              image(s.imgpath + 'qpics/swg13.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 20) {
            text(' ');
            if (s.adpos === 0) {
              text('  ');
              image(s.imgpath + 'qpics/book1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2 || s.adpos === 1) {
              text('  ');
              image(s.imgpath + 'qpics/book2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3 || s.adpos === 4) {
              text('  ');
              if (s.adpos2 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/book3.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 1) {
                text(' ');
                image(s.imgpath + 'qpics/book4.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text('  ');
              image(s.imgpath + 'qpics/book5.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text('  ');
              image(s.imgpath + 'qpics/book5.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text('  ');
              image(s.imgpath + 'qpics/book6.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text('  ');
              image(s.imgpath + 'qpics/book7.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 10) {
              text('  ');
              image(s.imgpath + 'qpics/book8.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 21) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/book9.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/book10.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text(' ');
              image(s.imgpath + 'qpics/book11.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 22) {
            text(' ');
            if (s.action12 === true) {
              text(' ');
              image(s.imgpath + 'qpics/book13.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/book12.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 23) {
            text(' ');
            image(s.imgpath + 'Interiors/book2.jpg');
            text(' ');
          }
          text('  ');
          if (s.m2scaving === 25 || s.m2scaving === 28) {
            text(' ');
            image(s.imgpath + 'Interiors/redsmagtalk2.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 26) {
            text(' ');
            image(s.imgpath + 'Exterior/uwlak.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 27) {
            text(' ');
            image(s.imgpath + 'qpics/wrool.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 29) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/ishir1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/ishir2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/ishir3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 30) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              if (t.ariahere === true) {
                text(' ');
                image(s.imgpath + 'qpics/bro13b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/bro13.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/bro14.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro15.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 32) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro16.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 || s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/bro17.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro18.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/bro19.jpg');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.m2scaving === 33 || s.m2scaving === 35) {
            text(' ');
            if (s.npc.av45.wear === 'naked') {
              text(' ');
              image(s.imgpath + 'qpics/qstacey_naked.jpg');
              text(' ');
            } else if (s.npc.av45.wear === 'harness2') {
              text(' ');
              image(s.imgpath + 'qpics/qstacey_naked.jpg');
              text(' ');
            } else if (s.npc.av45.wear === 'undies') {
              text(' ');
              image(s.imgpath + 'qpics/qstacey_undies.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/qstacey_normal.jpg');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.m2scaving === 34) {
            text('  ');
            t.loctown = random(1, 6);
            text('  ');
            t.staceycloth = either(10, 11, 12);
            text('   ');
            if (s.npc.av45.armorwear !== 'none') {
              text(' ');
              t.staceycloth = either(10, 11, 12);
              text(' ');
            }
            text('  ');
            if (s.adpos === 0) {
              text(' ');
              if (t.lakka === true) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_loclakka.jpg');
                text(' ');
              } else if (s.quest_staceyloc === 29) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_locishir.jpg');
                text(' ');
              } else if (s.quest_staceyloc === 58) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_locswamp.jpg');
                text(' ');
              } else if (s.quest_staceyloc <= 90) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_townloc' + t.loctown + '.jpg');
                text(' ');
              } else if (s.quest_staceyloc >= 100) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_wildloc' + t.loctown + '.jpg');
                text(' ');
              }
              el('div', { class: 'staceyloc' }, () => {
                image(s.imgpath + 'Av45/cloth' + t.staceycloth + '.png');
              });
            }
            text('  ');
            if (s.takeloot !== true) {
              text('  ');
              if (s.adpos === 1 && s.adpos3 !== 6) {
                text('  ');
                if (s.adpos2 === 0) {
                  text(' ');
                  if (s.staceysec === undefined) {
                    text(' ');
                    s.staceysec = random(1, 4);
                    text(' ');
                  }
                  text(' ');
                  if (s.wopos <= 99 && s.wopos !== 29 && s.wopos !== 58) {
                    text(' ');
                    image(s.imgpath + 'qpics/qstacey_townsec' + s.staceysec + '.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'qpics/qstacey_wildsec' + s.staceysec + '.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text('  ');
                if (s.adpos2 === 2) {
                  text(' ');
                  if (s.rifleshot === true) {
                    text(' ');
                    image(s.imgpath + 'qpics/qstacey_rifleshot.jpg');
                    text(' ');
                  } else if (s.crossbowshot === true) {
                    text(' ');
                    image(s.imgpath + 'qpics/qstacey_crossbowshot.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'qpics/qstacey_trap.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos2 === 3) {
                  text(' ');
                  if (t.wrool === true) {
                    text(' ');
                    image(s.imgpath + 'qpics/qstacey_wrool.jpg');
                    text(' ');
                  } else if (t.abomi === true) {
                    text(' ');
                    image(s.imgpath + 'qpics/qstacey_abomi.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    if (s.action11 === true) {
                      text(' ');
                      image(s.imgpath + 'qpics/qstacey_genmonstercave.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'qpics/qstacey_genmonster.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos2 === 4) {
                  text('  ');
                  if (s.action11 === true) {
                    text(' ');
                    image(s.imgpath + 'qpics/qstacey_genmonstercave.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'qpics/qstacey_genmonster.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 3 && s.adpos3 !== 6) {
                text(' ');
                if (s.action11 === true) {
                  text(' ');
                  image(s.imgpath + 'qpics/qstacey_takeartcave.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/qstacey_takeart.jpg');
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 1 && s.adpos2 === 6) {
                text(' ');
                if (s.action11 === true) {
                  text(' ');
                  image(s.imgpath + 'qpics/qstacey_afterfightcave.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/qstacey_afterfight.jpg');
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (
                s.adpos3 !== 6 &&
                s.adpos >= 1 &&
                s.adpos !== 3 &&
                t.defeated === undefined &&
                (s.adpos2 === 1 || s.adpos === 2 || s.adpos2 === 5)
              ) {
                text(' ');
                t.loc2 = random(1, 3);
                text(' ');
                if (s.action11 !== true) {
                  t.loc2 = random(1, 6);
                }
                text(' ');
                if (s.action11 === true) {
                  text(' ');
                  image(s.imgpath + 'qpics/qstacey_cave' + t.loc2 + '.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/qstacey_building' + t.loc2 + '.jpg');
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
            text('   ');
            if (s.takeloot === true) {
              text(' ');
              if (s.action11 === true) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_lootcave.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_loot.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if ((t.defeated === true) === true) {
              text(' ');
              if (s.action11 === true) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_defeatcave.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_defeat.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.adpos === 10) {
              include('KeyPadAll');
            }
            text(' ');
          }
          text('   ');
          if (s.m2scaving === 36 && s.adpos4 <= 3 && s.adpos === 0) {
            text(' ');
            if (s.adpos4 === 1) {
              text(' ');
              if (t.rancomb === 11 || t.rancomb === 13 || t.rancomb === 10) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_exitcombat.jpg');
                text(' ');
              }
              text(' ');
              if (t.rancomb === 12) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_exitbuy.jpg');
                text(' ');
              }
              text(' ');
              if (t.rancomb === 14) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_exithunter.jpg');
                text(' ');
              }
              text(' ');
              if (t.rancomb === 15) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_exitwarlock.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos4 === 2) {
              text(' ');
              image(s.imgpath + 'qpics/qstacey_exitcombat.jpg');
              text('  ');
            }
            text('  ');
            if (s.adpos4 >= 3) {
              text(' ');
              if (s.daycount >= 50 && s.daycount <= 200) {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_exit.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/qstacey_exitnight.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 37) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/space1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/space2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 38) {
            text(' ');
            if (s.adpos <= 2) {
              text(' ');
              image(s.imgpath + 'qpics/space3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/space4.jpg');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.m2scaving === 39) {
            text('  ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/space5.jpg');
              text(' ');
            }
            text('  ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/space6.jpg');
              text(' ');
            }
            text('  ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/space7.jpg');
              text(' ');
            }
            text('  ');
            if (s.adpos === 3) {
              text(' ');
              if (s.adpos2 === 0) {
                text('  ');
                image(s.imgpath + 'qpics/space8.jpg');
                text(' ');
              } else {
                text('  ');
                image(s.imgpath + 'qpics/space8.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/space10.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 40) {
            text('  ');
            if (s.adpos <= 1) {
              text(' ');
              image(s.imgpath + 'qpics/space11.jpg');
              text(' ');
            }
            text('  ');
            if (s.adpos >= 2) {
              text(' ');
              image(s.imgpath + 'qpics/space12.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 41) {
            text(' ');
            image(s.imgpath + 'Interiors/townmagistrate.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 42 || s.m2scaving === 44) {
            text(' ');
            image(s.imgpath + 'qpics/head.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 43) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/head2.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/head3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 45) {
            text(' ');
            image(s.imgpath + 'qpics/head4.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 46) {
            text(' ');
            image(s.imgpath + 'qpics/falth.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 47) {
            text(' ');
            image(s.imgpath + 'qpics/armand.jpg');
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 48) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/armand2.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/armand3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 49) {
            text(' ');
            if (s.wopos === 61) {
              text(' ');
              image(s.imgpath + 'Interiors/tavask2.jpg');
              text(' ');
            } else if (s.wopos === 6) {
              text(' ');
              image(s.imgpath + 'Interiors/tavask1.jpg');
              text(' ');
            } else if (s.wopos === 51) {
              text(' ');
              image(s.imgpath + 'qpics/armand4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 50) {
            text('  ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/armand5.jpg');
              text(' ');
            }
            text('  ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/armand6.jpg');
              text(' ');
            }
            text('  ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/armand7.jpg');
              text(' ');
            }
            text('  ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/armand8.jpg');
              text(' ');
            }
            text('  ');
            if (s.adpos >= 4) {
              text(' ');
              image(s.imgpath + 'qpics/armand9.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m2scaving === 51) {
            text(' ');
            image(s.imgpath + 'qpics/armand10.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.m2scaving === 1 && s.adpos === 0) {
              link('Tell me about your skills', 'M2Scaving', () => {
                s.adpos = 1;
              });
            }
            text(' ');
            if (s.m2scaving === 2 && s.adpos === 0 && t.okask === true) {
              link('Looking for Mr. and Mrs. Helm', 'M2Scaving', () => {
                s.adpos = 1;
              });
            }
            text(' ');
            if (s.m2scaving === 2 && s.adpos === 1) {
              link('Transfer to household', 'M2Scaving', () => {
                s.adpos = 2;
              });
            }
            text(' ');
            if (s.m2scaving === 2 && t.slavego === true) {
              html('<p class="usedpass">Transfer to household</p>');
              if (s.cash >= 10000) {
                link('Start the transfer (-$10,000)', 'M2Scaving', () => {
                  s.adpos = 3;
                  s.cash -= 10000;
                });
              } else {
                html('<p class="usedpass">start the transfer (-$10,000)</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 3 && s.adpos === 0) {
              text(' ');
              link('Greet (kindly)', 'M2Scaving', () => {
                s.adpos = 1;
              });
              text(' ');
              link('Greet (dominantly)', 'M2Scaving', () => {
                s.adpos = 2;
              });
              text(' ');
              link('Greet (dominantly+)', 'M2Scaving', () => {
                s.adpos = 3;
              });
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 4) {
              text(' ');
              if (s.adpos === 0) {
                link('Let me hear it', 'M2Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Let me hear it</p>');
                if (t.okadd === true) {
                  if (s.cash >= 6530) {
                    link('I can take you in right away (-$6,530)', 'M2Scaving', () => {
                      s.adpos = 2;
                      s.cash -= 6530;
                    });
                  } else {
                    html('<p class="usedpass">insufficient funds ($6,530)!</p>');
                  }
                } else {
                  html('<p class="usedpass">House full!</p>');
                }
                text(' ');
                link("I'll have to think about it", 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 5) {
              text(' ');
              if (t.info !== true) {
                text(' ');
                if (s.stampoints >= 4) {
                  link('Persuade', 'M2Scaving', () => {
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">persuade</p>');
                }
                text(' ');
                if (s.stampoints >= 4) {
                  link('threaten', 'M2Scaving', () => {
                    s.adpos = 2;
                  });
                } else {
                  html('<p class="usedpass">threaten</p>');
                }
                text(' ');
                if (t.npc.sex === 0) {
                  text(' ');
                  if (t.npc.wear !== 'naked' && s.nakedinterro !== true) {
                    link('Strip!', 'M2Scaving', () => {
                      s.adpos = 99;
                      s.nakedinterro = true;
                    });
                  } else {
                    html('<p class="usedpass">strip!</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 6 && s.adpos === 0) {
              link('take content', 'M2Scaving', () => {
                s.adpos = 1;
              });
            }
            text(' ');
            if (s.m2scaving === 7 && s.adpos === 0) {
              link('add girl', 'M2Scaving', () => {
                s.adpos = 1;
                s.quest_interro2 = 0;
              });
            }
            text(' ');
            if (s.m2scaving === 10 && s.adpos === 0) {
              html('<p class="usedpass">Engage!</p>');
              link('Continue', 'CombatRoom');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 11) {
              text(' ');
              if (s.adpos2 === 1 && s.adpos3 === 1) {
                s.adpos = 3;
              }
              text(' ');
              if (s.adpos2 !== 1) {
                link('Who were those guys?', 'M2Scaving', () => {
                  s.adpos2 = 1;
                  s.adpos = 1;
                });
              } else {
                html('<p class="usedpass">who were those guys?</p>');
              }
              text(' ');
              if (s.adpos3 !== 1) {
                link('Who are you?', 'M2Scaving', () => {
                  s.adpos3 = 1;
                  s.adpos = 2;
                });
              } else {
                html('<p class="usedpass">who are you?</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 12) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('I believe in their cause', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('Honestly? I want more power', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 2) {
                text(' ');
                link('Reward them for servitude', 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link('Use for sex and hard labor', 'M2Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3 || s.adpos === 4) {
                text(' ');
                link('Are your services for hire?', 'M2Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 13 && s.adpos !== 1) {
              text(' ');
              link('Need to locate Mrs. Sunderland', 'M2Scaving', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 14) {
              text(' ');
              if (s.quest_black <= 2) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link('Enter household', 'M2Scaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 1) {
                  text(' ');
                  link('About the Sunderlands', 'M2Scaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.quest_black === 3) {
                text(' ');
                if (s.ownautorifle >= 30) {
                  link('Give rifles', 'M2Scaving', () => {
                    s.adpos = 4;
                    s.ownautorifle -= 30;
                    s.quest_black = 4;
                  });
                } else {
                  html('<p class="usedpass">Give rifles</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.quest_black === 4) {
                text(' ');
                if (s.adpos <= 4) {
                  text(' ');
                  link('Interact (Sunderlands)', 'M2Scaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (s.ownerica === 1 && t.okadd === true) {
                    link('Add Mrs. Sunderland', 'M2Scaving', () => {
                      s.adpos = 6;
                    });
                  }
                  text(' ');
                  if (s.ownceleste === 1 && t.okadd === true) {
                    link('Add Celeste Sunderland', 'M2Scaving', () => {
                      s.adpos = 7;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 15) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Not going to happen', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('Of course', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 16) {
              text(' ');
              if (s.quest_guard === undefined) {
                text(' ');
                s.quest_guard = 0;
                text(' ');
                s.guardloot1 = 1;
                text(' ');
                s.guardloot2 = 1;
                text(' ');
                s.guardloot3 = 1;
                text(' ');
                s.guardloot4 = 1;
                text(' ');
                s.guardloot5 = 1;
                text(' ');
                s.guardloot6 = 1;
                text(' ');
                s.guardloot7 = 1;
                text(' ');
                s.guardloot8 = 1;
                text(' ');
                s.guardloot9 = 1;
                text(' ');
                s.guardbelow = 1;
                text(' ');
                s.guardbelow2 = 1;
                text(' ');
                s.guardsay1 = 1;
                text(' ');
                s.guardsay2 = 1;
                text(' ');
                s.guardsay3 = 1;
                text(' ');
                s.guardsay4 = 1;
                text(' ');
                s.guardsay5 = 1;
                text(' ');
                s.guardsay6 = 1;
                text(' ');
                s.guardsay7 = 1;
                text(' ');
              }
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (s.quest_guard === 0) {
                  text(' ');
                  link('attack raiders!', 'CombatRoom', () => {
                    s.combat = 188;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (s.quest_guard <= 4) {
                    link('enter tower', 'M2Scaving', () => {
                      s.adpos = 1;
                      s.music = 5;
                      s.break = true;
                      s.dooropen2 = true;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 0 || s.adpos === 77) {
                text(' ');
                if (
                  s.quest_guard === 4 &&
                  s.guardbelow === undefined &&
                  s.faction.warlord1.state >= 1 &&
                  s.faction.warlord1.standing >= 100 &&
                  s.faction.warlord1.men >= 85 &&
                  s.faction.warlord1.money >= 250000
                ) {
                  text(' ');
                  if (s.adpos !== 77) {
                    text(' ');
                    link('claim tower (Fort Sera)', 'M2Scaving', () => {
                      s.adpos = 77;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('cancel', 'M2Scaving', () => {
                      s.adpos = 0;
                    });
                    text(' ');
                    link('confirm!', 'M2Scaving', () => {
                      s.adpos = 78;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('go west', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text('  ');
                link('go east', 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text('  ');
                link('climb ladder', 'M2Scaving', () => {
                  s.adpos = 80;
                  s.metalstair = true;
                });
                text('  ');
                link('enter corridor', 'M2Scaving', () => {
                  s.adpos = 4;
                });
                text('  ');
              }
              text(' ');
              if (s.adpos === 80) {
                text(' ');
                if (s.guardloot1 === 1) {
                  link('take loot', 'M2Scaving', () => {
                    s.adpos = 81;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                if (s.guardloot2 === 1) {
                  link('take loot', 'M2Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('continue east', 'M2Scaving', () => {
                  s.adpos = 5;
                });
                text('  ');
                link('investigate door', 'M2Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('search room', 'M2Scaving', () => {
                  s.adpos = 20;
                });
                text('  ');
                link('continue through corridor', 'M2Scaving', () => {
                  s.adpos = 21;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6 || s.adpos === 7) {
                text(' ');
                if (s.quest_guard >= 3 || s.watchdooro === true) {
                  text(' ');
                  link('enter door', 'M2Scaving', () => {
                    s.adpos = 9;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('door (pick lock)', 'M2Scaving', () => {
                    s.adpos = 7;
                  });
                  text(' ');
                  if (s.stampoints >= 10) {
                    link('door (use force!)', 'M2Scaving', () => {
                      s.adpos = 7;
                      s.action9 = true;
                      s.watchdooro = true;
                    });
                  } else {
                    html('<p class="usedpass">door (use force!)</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text(' ');
                link('enter', 'M2Scaving', () => {
                  s.adpos = 9;
                  s.dooropen2 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text('  ');
                link('enter private room', 'M2Scaving', () => {
                  s.adpos = 10;
                });
                text('  ');
                link('search dorms', 'M2Scaving', () => {
                  s.adpos = 11;
                });
                text('  ');
                link('search kitchen', 'M2Scaving', () => {
                  s.adpos = 12;
                });
                text('  ');
                link('search storage', 'M2Scaving', () => {
                  s.adpos = 13;
                });
                text('  ');
              }
              text(' ');
              if (s.adpos === 10) {
                text(' ');
                if (s.quest_guard === 1) {
                  text(' ');
                  link('fight!', 'CombatRoom', () => {
                    s.combat = 188;
                    s.watchfinal = true;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (s.quest_guard === 2) {
                    text(' ');
                    link('who are you?', 'M2Scaving', () => {
                      s.adpos = 14;
                      s.quest_guard = 3;
                    });
                    text('  ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 10 && s.quest_guard >= 3) {
                text(' ');
                if (s.guardloot5 === 1) {
                  link('take loot', 'M2Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 10 && s.quest_guard === 3) {
                text(' ');
                if (t.okadd === true) {
                  link('add slave to household', 'M2Scaving', () => {
                    s.quest_guard = 4;
                    s.adpos = 66;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 11) {
                text(' ');
                if (s.guardloot6 === 1) {
                  link('take loot', 'M2Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 12) {
                text(' ');
                if (s.guardloot9 === 1) {
                  link('take food', 'M2Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 13) {
                text(' ');
                if (s.guardloot7 === 1) {
                  link('take loot', 'M2Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 20) {
                text(' ');
                if (s.guardloot3 === 1 && s.tech >= 50) {
                  link('take power cores', 'M2Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 23) {
                text(' ');
                if (s.guardloot4 === 1) {
                  link('take loot', 'M2Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 24) {
                text(' ');
                if (s.guardloot8 === 1 && s.ranged <= 59) {
                  link('study posters', 'M2Scaving', () => {
                    s.guardloot8 = 2;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 21) {
                text(' ');
                link('continue', 'M2Scaving', () => {
                  s.adpos = 22;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 22) {
                text(' ');
                link('search garbage room', 'M2Scaving', () => {
                  s.adpos = 23;
                });
                text('  ');
                link('search room (left)', 'M2Scaving', () => {
                  s.adpos = 24;
                });
                text('  ');
                link('search room (right)', 'M2Scaving', () => {
                  s.adpos = 25;
                });
                text('  ');
              }
              text(' ');
              if (s.adpos === 25) {
                text(' ');
                link('open door', 'M2Scaving', () => {
                  s.adpos = 26;
                  s.dooropen2 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 26) {
                text(' ');
                if (s.ownrope >= 2) {
                  link('climb down shaft', 'M2Scaving', () => {
                    s.adpos = 27;
                    s.music = 6;
                    s.break = true;
                  });
                } else {
                  html('<p class="usedpass">climb down shaft</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 27) {
                html('<p class="usedpass">climb down shaft</p>');
                link('continue', 'M2Scaving', () => {
                  s.adpos = 28;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 28) {
                text(' ');
                if (s.guardbelow2 === undefined) {
                  text(' ');
                  link('return to surface!', 'Swamps', () => {
                    s.break = true;
                    s.music = 1;
                    s.wopos = 59;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('attack!', 'CombatRoom', () => {
                    s.combat = 189;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 29) {
                text(' ');
                delete s.guardbelow2;
                text(' ');
                link('return to surface!', 'Swamps', () => {
                  s.break = true;
                  s.music = 1;
                  s.wopos = 59;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_guard >= 5 && s.adpos === 0) {
                text(' ');
                link('manage tower', 'M2Scaving', () => {
                  s.adpos = 88;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_guard >= 5 && s.adpos === 88) {
                text(' ');
                link('leave', 'Swamps');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.m2scaving === 17) {
              text(' ');
              if (s.adpos === 0) {
                link('knock door', 'M2Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">knock door</p>');
                link('present yourself', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('about the SWG investigations', 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 3) {
                text(' ');
                if (s.chance >= 1 || s.adpos2 === 1) {
                  text(' ');
                  link('Thank you! (exit)', 'West');
                  text(' ');
                } else {
                  text(' ');
                  if (s.adpos2 === 0 && s.cash >= 100) {
                    link('bribe (-$200)', 'M2Scaving', () => {
                      s.adpos = 4;
                      s.adpos2 = 1;
                    });
                  } else {
                    html('<p class="usedpass">bribe -$200)</p>');
                  }
                  text(' ');
                  if (s.adpos3 === 0) {
                    link('threaten (manipulate)', 'M2Scaving', () => {
                      s.adpos = 5;
                      s.adpos3 = 1;
                    });
                  } else {
                    html('<p class="usedpass">threaten (manipulate)</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 18) {
              text(' ');
              if (s.adpos <= 1 && s.swgbull >= 1 && t.totalis >= 1000) {
                link('remove machine', 'M2Scaving', () => {
                  s.adpos = 2;
                  s.noclick = true;
                  s.action4 = true;
                  s.swgbull = 0;
                  s.quest_swg = 5;
                  s.missiontake = true;
                });
              }
              text(' ');
              if (s.adpos <= 1 && s.swgbull >= 1) {
                link('scrap machine', 'M2Scaving', () => {
                  s.adpos2 = 1;
                  s.noclick = true;
                  s.action4 = true;
                });
              }
              text(' ');
              if (s.quest_swg >= 5) {
                text(' ');
                if (s.adpos <= 2) {
                  text(' ');
                  if (s.action4 === true) {
                    html('<p class="usedpass">scrap machine</p>');
                  }
                  text(' ');
                  link('Inspect door', 'M2Scaving', () => {
                    s.adpos = 6;
                    s.metalstair = true;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 6) {
                text(' ');
                link('Use keypad', 'M2Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
                if (s.complevel >= 1) {
                  link('Attempt hacking', 'HackEngine', () => {
                    s.termlevel = 5;
                    s.hacking = 0;
                    s.string1b = 8;
                    s.string2b = 6;
                    s.string3b = 4;
                    s.string4b = 4;
                    s.returnpas = 6;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 7 && s.open === true) {
                text(' ');
                link('open door', 'M2Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                html('<p class="usedpass">open door</p>');
                link('enter laboratory', 'M2Scaving', () => {
                  s.adpos = 9;
                  s.break = true;
                  s.music = 23;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                link('continue', 'M2Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 10) {
                text(' ');
                link('go forward', 'M2Scaving', () => {
                  s.adpos = 11;
                  s.dooropen2 = true;
                });
                text(' ');
                link('go left', 'M2Scaving', () => {
                  s.adpos = 12;
                });
                text(' ');
                link('go right', 'M2Scaving', () => {
                  s.adpos = 13;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 11 && s.swgloot3 === 1 && s.tech >= 70) {
                text(' ');
                link('take computer', 'M2Scaving', () => {
                  s.swgloot3 = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 12 && s.swgloot1 === 1) {
                text(' ');
                link('take loot', 'M2Scaving', () => {
                  s.swgloot1 = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 13 && s.swgloot2 === 1) {
                text(' ');
                link('take loot', 'M2Scaving', () => {
                  s.swgloot2 = 2;
                });
                text(' ');
              }
              text(' ');
              s.action4 = false;
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 20) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('knock on door', 'M2Scaving', () => {
                  s.adpos = 1;
                  s.knock = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Elsa Wender?', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">elsa wender?</p>');
                if (s.adpos2 === 0) {
                  link('What can you tell me about her?', 'M2Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">what can you tell me about her?</p>');
                }
                text(' ');
                link('Show me the way', 'M2Scaving', () => {
                  s.adpos = 3;
                  s.adpos2 = 0;
                  s.break = true;
                  s.music = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('present yourself', 'M2Scaving', () => {
                  s.adpos = 4;
                  s.adpos3 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                html('<p class="usedpass">present yourself</p>');
                if (s.adpos2 !== 1) {
                  link('about secret garden assignment', 'M2Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">about secret garden assignment</p>');
                }
                text(' ');
                if (s.adpos2 === 1) {
                  text(' ');
                  link('see anything suspicious?', 'M2Scaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 5 || s.adpos === 6) {
                text(' ');
                if (s.adpos4 !== 1) {
                  text(' ');
                  if (s.adpos3 !== 1) {
                    link("I know something's going on (Persuade)", 'M2Scaving', () => {
                      s.adpos = 6;
                      s.adpos3 = 1;
                    });
                  } else {
                    html('<p class="usedpass">I know something\'s going on (Persuade)</p>');
                  }
                  text(' ');
                  link('Talk or else! (Threaten)', 'M2Scaving', () => {
                    s.adpos = 7;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos4 === 1 && s.action5 !== true) {
                text(' ');
                link('take potion', 'M2Scaving', () => {
                  s.adpos = 9;
                  s.action5 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 10) {
                text(' ');
                link('cute girl you have here', 'M2Scaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 11) {
                html('<p class="usedpass">cute girl you got here</p>');
                link('you know mrs. Bouchard?', 'M2Scaving', () => {
                  s.adpos = 12;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 12) {
                text(' ');
                link('Does Mrs. Bouchard allow... any privileges with Miss Wender?', 'M2Scaving', () => {
                  s.adpos = 13;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 21) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Follow woman', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos !== 9) {
                link('confront!', 'M2Scaving', () => {
                  s.adpos = 9;
                });
              }
              text(' ');
              if (s.adpos === 9) {
                html('<p class="usedpass">confront!</p>');
                link('fight!', 'CombatRoom', () => {
                  s.combat = 191;
                  s.newen = 2;
                  s.passae = 'Whitehaven';
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 22) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('present yourself', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 23) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('go on', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 25) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Continue', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">confront!</p>');
                link('Let me hear it', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('Got it', 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 26 && s.uwlakstudy === undefined && t.occ === true) {
              text(' ');
              link('Study stones', 'M2Scaving', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 27) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Continue', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('Fight!', 'CombatRoom', () => {
                  s.adpos = 1;
                  s.combat = 191;
                  s.newen = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 29) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('enter cave', 'M2Scaving', () => {
                  s.adpos = 1;
                  s.break = true;
                  s.music = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">enter cave</p>');
                link('search inner room', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                if (s.ishirloot1 === 1 && t.looto === true) {
                  link('take loot', 'M2Scaving', () => {
                    s.ishirloot1 = 2;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('return to outer room', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                if (s.ishirloot2 === 1) {
                  link('investigate room', 'M2Scaving', () => {
                    s.ishirloot2 = 2;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 30) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('knock again', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">knock again</p>');
                link('What?', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('Noticed anything strange lately?', 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 31) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('About Stacey McClung', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 32) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('What happens now?', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('You stay as a slave', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link("I'll free you right away", 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 2 && s.adpos <= 3) {
                text(' ');
                link('Hey, we got this under control!', 'M2Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 33) {
              text(' ');
            }
            text('  ');
            if (s.m2scaving === 34) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                t.ranm = either(5, 14, 15, 23);
                text(' ');
                if (s.action11 === true) {
                  t.ranm = either(5, 6, 6);
                }
                text(' ');
                link('Continue', 'M2Scaving', () => {
                  s.adpos = 1;
                  s.break = true;
                  s.music = t.ranm;
                });
                text(' ');
              }
              text('  ');
              if (s.adpos === 1) {
                text('  ');
                if (s.adpos2 === 0) {
                  text(' ');
                  link('Use keypad', 'M2Scaving', () => {
                    s.adpos = 10;
                  });
                  text(' ');
                  if (s.complevel >= 1) {
                    link('Attempt hacking', 'HackEngine', () => {
                      s.termlevel = 5;
                      s.hacking = 0;
                      s.string1b = s.staceykey1;
                      s.string2b = s.staceykey2;
                      s.string3b = s.staceykey3;
                      s.string4b = s.staceykey4;
                      s.returnpas = 6;
                    });
                  }
                  text(' ');
                }
                text('  ');
                if (s.adpos2 === 1) {
                  html('<p class="usedpass">continue</p>');
                  link('Investigate area', 'M2Scaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                }
                text('  ');
                if (s.adpos2 === 2) {
                  html('<p class="usedpass">continue</p>');
                  link('Investigate area', 'M2Scaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                }
                text('  ');
                if (s.adpos2 === 3) {
                  html('<p class="usedpass">continue</p>');
                  link('Fight!', 'CombatRoom', () => {
                    s.combat = 191;
                    s.newen = 4;
                    s.rempass = s.return;
                  });
                  text(' ');
                }
                text('  ');
                if (s.adpos2 === 4) {
                  html('<p class="usedpass">continue</p>');
                  link('Fight!', 'CombatRoom', () => {
                    s.combat = 191;
                    s.newen = 5;
                    s.rempass = s.return;
                  });
                  text(' ');
                }
                text('  ');
                if (s.adpos2 === 5) {
                  html('<p class="usedpass">continue</p>');
                  link('Investigate clues', 'M2Scaving', () => {
                    s.adpos = 4;
                  });
                  text(' ');
                }
                text('  ');
                if (s.adpos2 === 6) {
                  html('<p class="usedpass">continue</p>');
                  if (s.action7 === 1) {
                    text(' ');
                    link('Investigate area', 'M2Scaving', () => {
                      s.adpos2 = 5;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Investigate area', 'M2Scaving', () => {
                      s.adpos = 2;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 2) {
                text(' ');
                if (s.quest_stacey === 200) {
                  link('take relic', 'M2Scaving', () => {
                    s.adpos = 3;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos >= 2 && s.adpos3 >= 3 && s.adpos <= 9) {
                text(' ');
                if (s.adpos3 <= 5) {
                  link('take loot', 'M2Scaving', () => {
                    s.adpos3 = 6;
                    s.takeloot = true;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.open === true && s.adpos === 10) {
                link('Continue', 'M2Scaving', () => {
                  s.adpos2 = random(1, 5);
                  s.adpos = 1;
                  s.enterdoor = true;
                });
              }
              text(' ');
            }
            text('   ');
            if (s.m2scaving === 36) {
              text(' ');
              if (s.adpos4 <= 2) {
                text(' ');
                if (t.rancomb !== 12) {
                  link('Fight!', 'CombatRoom', () => {
                    s.combat = 191;
                    s.newen = t.rancomb;
                    s.rempass = s.return;
                  });
                }
                text(' ');
                if (t.rancomb === 11) {
                  if (s.cash >= t.pay) {
                    link('pay', 'RanEngine', () => {
                      s.cash -= t.pay;
                      s.removebutt = true;
                    });
                  } else {
                    html('<p class="usedpass">no cash!</p>');
                  }
                }
                text(' ');
                if (t.rancomb === 12) {
                  link('accept', 'RanEngine', () => {
                    s.cash += t.off;
                    s.removebutt = true;
                    s.killstacey = true;
                  });
                }
                text(' ');
                if (t.rancomb === 14 || t.rancomb === 15) {
                  link('alright, here, take it', 'RanEngine', () => {
                    s.removebutt = true;
                    s.killstacey = true;
                    s.lostcombat = true;
                  });
                }
                text(' ');
              }
              text(' ');
              if (t.rand <= 4 && s.event === 0 && s.adpos4 === 3) {
                link('take loot', 'M2Scaving', () => {
                  s.event = t.rand;
                  s.take = 1;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 37 && s.adpos === 0) {
              text(' ');
              link('confront merchant', 'M2Scaving', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 38) {
              text(' ');
              if (s.quest_space === 2) {
                text(' ');
                if (s.action1 !== true && s.action2 !== true) {
                  link('ask about helmet', 'M2Scaving', () => {
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">ask about helmet</p>');
                }
                text(' ');
                if (s.action2 !== true) {
                  link('threaten', 'M2Scaving', () => {
                    s.adpos = 2;
                  });
                } else {
                  html('<p class="usedpass">threaten</p>');
                }
                text(' ');
                link('give Samuel free hands', 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 39) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M2Scaving', () => {
                  s.adpos = 1;
                  s.spaceloot1 = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('The path', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('Follow creek', 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('continue', 'M2Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text('  ');
              if (s.adpos === 3) {
                text(' ');
                link('continue', 'M2Scaving', () => {
                  s.adpos = 4;
                  s.spaceloot1 = 1;
                });
                text(' ');
                if (s.adpos === 3 && s.spaceloot1 === 1) {
                  link('forage tobacco', 'M2Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('attack!', 'CombatRoom', () => {
                  s.combat = 192;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 40) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('search camp', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('free captain', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">search camp</p>');
              }
              text(' ');
              if (s.adpos2 === 0 && s.spaceloot2 === 1 && s.adpos >= 1) {
                link('take loot', 'M2Scaving', () => {
                  s.adpos2 = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 41) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Reinstate Spartan Company', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 42) {
              text(' ');
              if (s.adpos === 0) {
                html('<p class="usedpass">About missing sister</p>');
                link('You know where she is?', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('I need to know (Manipulate)', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 && s.chance >= 1) {
                text(' ');
                link('Go on. Tell me more about the girl', 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">Go on. Tell me more about the girl</p>');
                link('Where is she now?', 'M2Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 43) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Greet girl', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1 && s.adpos <= 3) {
                text(' ');
                if (s.adpos2 !== 1) {
                  link('Did Abbot Roo take you?', 'M2Scaving', () => {
                    s.adpos = 2;
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">did Abbot Roo take you?</p>');
                }
                text(' ');
                if (s.adpos3 !== 1) {
                  link('Are you a Headkiller?', 'M2Scaving', () => {
                    s.adpos = 3;
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">Are you a Headkiller?</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 1 && s.adpos3 === 1 && s.adpos !== 4) {
                text(' ');
                link('Maybe I could save you?', 'M2Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 45) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link("She's with me now", 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">She\'s with me now</p>');
                link('attack!', 'CombatRoom', () => {
                  s.combat = 41;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 46) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (s.cash >= 1200) {
                  link('Pay ($1,200)', 'M2Scaving', () => {
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">Pay ($1,200)</p>');
                }
                text(' ');
                link('Cancel business venture', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 47) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Go on', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">go on</p>');
                link('what was stolen?', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">go on</p>');
                link("i'll help", 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link('not interested', 'M2Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 48) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('enter vault', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_armand <= 9 && s.stampoints >= 5 && s.adpos >= 1) {
                text(' ');
                link('search for clues', 'M2Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 50) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('the gorge', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('the forest-covered hill', 'M2Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              } else if (s.adpos >= 1 && s.adpos <= 2) {
                html('<p class="usedpass">the gorge</p><p class="usedpass">the forest-covered hill</p>');
                link('approach camp', 'M2Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('looking for Mr. Masters', 'M2Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                html('<p class="usedpass">looking for mr. masters</p>');
                link('hand over what you stole', 'M2Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('threaten', 'M2Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6 && s.mcpower >= 1000) {
                t.blockattack = true;
              }
              text(' ');
              if (s.adpos >= 5 && t.blockattack !== true) {
                text(' ');
                link('attack!', 'CombatRoom', () => {
                  s.combat = 193;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 51) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (s.cash >= 53500 && s.gold >= 167) {
                  link('everything', 'M2Scaving', () => {
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">everything</p>');
                }
                text(' ');
                if (s.cash >= 53500) {
                  link('everything except the gold', 'M2Scaving', () => {
                    s.adpos = 2;
                  });
                } else {
                  html('<p class="usedpass">everything except the gold</p>');
                }
                text(' ');
                if (s.gold >= 167) {
                  link('everything except the money', 'M2Scaving', () => {
                    s.adpos = 3;
                  });
                } else {
                  html('<p class="usedpass">everything except the money</p>');
                }
                text(' ');
                link('only the raxior stone', 'M2Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.m2scaving === 16) {
              text(' ');
              if (s.adpos === 80 || s.adpos === 81) {
                text(' ');
                link('climb down', 'M2Scaving', () => {
                  s.adpos = 1;
                  s.metalstair = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos <= 1 || s.adpos === 78) {
                text(' ');
                link('leave tower', 'Swamps', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('return upstairs', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                link('back', 'M2Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 || s.adpos === 3) {
                text(' ');
                link('back', 'M2Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 11 || s.adpos === 12 || s.adpos === 13) {
                text(' ');
                link('back', 'M2Scaving', () => {
                  s.adpos = 9;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 14 && s.quest_guard >= 3) {
                text(' ');
                link('back', 'M2Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 66) {
                text(' ');
                link('back', 'M2Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 10 && s.quest_guard >= 3) {
                text(' ');
                link('back', 'M2Scaving', () => {
                  s.adpos = 9;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 20) {
                text(' ');
                link('back', 'M2Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 22) {
                text(' ');
                link('return', 'M2Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 23 && s.adpos <= 26) {
                text(' ');
                link('back', 'M2Scaving', () => {
                  s.adpos = 22;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 1) {
              link('Return', 'Virax');
            }
            text(' ');
            if (
              s.m2scaving === 2 ||
              s.m2scaving === 8 ||
              s.m2scaving === 13 ||
              s.m2scaving === 24 ||
              s.m2scaving === 31
            ) {
              link('Return', 'TownHall');
            }
            text(' ');
            if (s.m2scaving === 3 && s.adpos >= 1) {
              link('Leave', 'Home');
            }
            text(' ');
            if (s.m2scaving === 4 && s.adpos >= 2) {
              link('Leave', 'Academy');
            }
            text(' ');
            if (s.m2scaving === 5) {
              link('Back', 'Interact', () => {
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
            }
            text(' ');
            if (s.m2scaving === 6 && s.adpos >= 1) {
              link('Back', 'Darkmere');
            }
            text(' ');
            if (s.m2scaving === 7 && s.adpos >= 1) {
              link('Back', 'Barrow');
            }
            text(' ');
            if (s.m2scaving === 9) {
              link('Back', 'ThePlant');
            }
            text(' ');
            if (s.m2scaving === 11 && s.adpos >= 3) {
              link('Exit', 'Red');
            }
            text(' ');
            if (s.m2scaving === 12 && s.adpos >= 5) {
              link('Exit', 'Orient');
            }
            text(' ');
            if (s.m2scaving === 14) {
              link('Back', 'Crystal');
            }
            text(' ');
            if (s.m2scaving === 15 && s.adpos >= 1) {
              link('Return', 'Home');
            }
            text(' ');
            if (s.m2scaving === 18 && s.adpos <= 8) {
              link('Leave', 'Stokke');
            }
            text(' ');
            if (s.m2scaving === 18 && s.adpos === 9) {
              link('Leave', 'M2Scaving', () => {
                s.adpos = 0;
                s.break = true;
                s.music = 1;
              });
            }
            text(' ');
            if (s.m2scaving === 18 && s.adpos === 10) {
              link('Back', 'M2Scaving', () => {
                s.adpos = 9;
              });
            }
            text(' ');
            if (s.m2scaving === 18 && s.adpos >= 11) {
              link('Back', 'M2Scaving', () => {
                s.adpos = 10;
              });
            }
            text(' ');
            if (s.m2scaving === 19) {
              text(' ');
              link('Return', 'TownHall', () => {
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 20) {
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                link('leave', 'M2Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 10) {
                html('<p class="usedpass">leave</p>');
                link('Exit', 'West', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 22 && s.adpos >= 1) {
              text(' ');
              link('leave', 'Whitehaven');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 23 && s.adpos >= 1) {
              text(' ');
              link('leave', 'Whitehaven');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 25 && s.adpos >= 3) {
              text(' ');
              link('leave', 'Reds');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 26 || s.m2scaving === 29) {
              text(' ');
              link('leave', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 28) {
              text(' ');
              link('leave', 'Reds');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 30 && s.adpos >= 2) {
              text(' ');
              link('leave', 'Crows');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 32 && s.adpos >= 2) {
              text(' ');
              link('return', 'Home');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 33) {
              text(' ');
              link("Let's go!", 'Home', () => {
                s.quest_stacey = 200;
              });
              text(' ');
            }
            text('  ');
            if (s.m2scaving === 34 && s.adpos >= 3 && s.adpos !== 10) {
              text(' ');
              if (s.adpos4 <= 3) {
                text('  ');
                link('Return', 'M2Scaving', () => {
                  s.m2scaving = 36;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.music = 1;
                  s.break = true;
                });
                text(' ');
              } else {
                text(' ');
                link('Return', 'RanEngine', () => {
                  s.music = 1;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 34 && s.adpos === 10) {
              text(' ');
              link('Return', 'M2Scaving', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 35) {
              text(' ');
              link('Return', 'Interact');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 36 && s.adpos4 >= 3) {
              html('<p class="usedpass">Back</p>');
              link('Return', 'RanEngine');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 36 && t.okgo === true) {
              text(' ');
              link('Return', 'RanEngine');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 37 && s.adpos === 1) {
              text(' ');
              link('leave', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 38 && s.quest_space === 3) {
              text(' ');
              link('leave', 'Oasis');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2 && s.m2scaving === 40) {
              html('<p class="usedpass">search camp</p>');
              action("return to Bela's marsh", () => {
                text(' ');
                goto('Maps');
                text(' ');
                addhours(3);
                text(' ');
                s.daycount += 30;
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 41) {
              text(' ');
              link('leave', 'TownHall');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 42) {
              text(' ');
              if (s.adpos >= 4 || (s.adpos === 2 && s.chance <= 0)) {
                text(' ');
                action('leave', () => {
                  text(' ');
                  goto('Roos');
                  text(' ');
                  delete s.adpos;
                  text(' ');
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 43 && s.adpos >= 4) {
              text(' ');
              link('leave', 'Roos', () => {
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 44) {
              text(' ');
              link('leave', 'Roos', () => {
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 45 && s.adpos >= 1 && s.mcpower >= 75) {
              text(' ');
              link('leave', 'West', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 46 && s.adpos >= 1) {
              text(' ');
              link('leave', 'Red');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 47 && s.adpos >= 2) {
              text(' ');
              link('leave', 'Home');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 48) {
              text(' ');
              link('leave', 'Heights');
              text(' ');
            }
            text(' ');
            if (s.m2scaving === 49) {
              text(' ');
              if (s.wopos === 6) {
                text(' ');
                link('back', 'Furrys');
                text(' ');
              }
              text(' ');
              if (s.wopos === 51) {
                text(' ');
                link('back', 'Dockgrave');
                text(' ');
              }
              text(' ');
              if (s.wopos === 61) {
                text(' ');
                link('back', 'Juices');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos >= 6 && s.mcpower >= 1000 && s.m2scaving === 50) {
              text(' ');
              link('return to Hamah Bay', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1 && s.m2scaving === 51) {
              text(' ');
              link('return', 'Scaving');
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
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
  delete s.takeloot;
}
