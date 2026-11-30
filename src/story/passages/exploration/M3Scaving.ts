// Migrated from Twine passage "M3Scaving" (tags: gray menu nobr no-transition).
import { action, el, goto, html, image, include, link, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'M3Scaving', tags: ['gray', 'menu', 'nobr', 'no-transition'] };

export default function p_M3Scaving() {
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
          if (s.m3scaving >= 23) {
            t.nogo = true;
          }
          el('div', { class: 'headsign' }, () => {
            if (s.m3scaving === 1) {
              text('the yard');
            }
            text(' ');
            if (s.m3scaving === 2) {
              text('upper deck');
            }
            text(' ');
            if (s.m3scaving === 3) {
              text('republic library');
            }
            text(' ');
            if (s.m3scaving === 4) {
              text('war supplies');
            }
            text(' ');
            if (s.m3scaving === 5) {
              text('The Eagle Seat');
            }
            text(' ');
            if (s.m3scaving === 6) {
              text('The envoy');
            }
            text(' ');
            if (s.m3scaving === 7) {
              text('The Eagle Seat');
            }
            text(' ');
            if (s.m3scaving === 8) {
              text('Bellemme Estate');
            }
            text(' ');
            if (s.m3scaving === 9) {
              text('SG Police department');
            }
            text(' ');
            if (s.m3scaving === 10) {
              text('Kymanto Hall');
              t.nogo = true;
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 11) {
              text('The living room');
              t.nogo = true;
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 12) {
              text('Mordecai adler');
              t.nogo = true;
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 13 || s.m3scaving === 16 || s.m3scaving === 25) {
              text('republic gardens');
              t.nogo = true;
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 14) {
              text('historical society');
              t.nogo = true;
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 15) {
              if (s.adpos <= 2) {
                text('Jungles of Celior');
              } else {
                text('Edaren Temple');
              }
              t.nogo = true;
              text(' ');
            }
            text(' ');
            if (s.m3scaving >= 17 && s.m3scaving <= 22) {
              text('The Arizona Tour');
              t.nogo = true;
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 23) {
              text('The Golden dragon');
            }
            text(' ');
            if (s.m3scaving === 24) {
              text("Blackwell's apartment");
            }
            text(' ');
            if (s.m3scaving === 26) {
              text('The Office ');
            }
            text(' ');
            if (s.m3scaving === 27) {
              text("Kasey's crack");
            }
            text(' ');
            if (s.m3scaving === 28) {
              text('house weber');
            }
            text(' ');
            if (s.m3scaving === 29) {
              text('Republic Palace');
            }
            text(' ');
            if (s.m3scaving === 30) {
              text('the Palace district');
            }
            text(' ');
            if (s.m3scaving === 31) {
              text('the living room');
            }
            text(' ');
            if (s.m3scaving === 32) {
              text('teresto lab');
            }
            text(' ');
            if (s.m3scaving === 33) {
              text('the living room');
            }
            text(' ');
            if (s.m3scaving === 34) {
              text('ohio adler');
            }
            text(' ');
            if (s.m3scaving === 35) {
              text('the envoy');
            }
            text(' ');
            if (s.m3scaving === 36) {
              text('uss seneca');
            }
            text(' ');
            if (s.m3scaving === 37) {
              text('the secret');
              t.nointer = true;
              t.nomenu = true;
            }
            text(' ');
            if (s.m3scaving === 38) {
              text('Arizona Adler');
            }
            text(' ');
            if (s.m3scaving === 39) {
              text('the ball');
            }
            text(' ');
            if (s.m3scaving === 40) {
              text('convay house');
            }
            text(' ');
            if (s.m3scaving === 41) {
              text('the coup');
            }
            text(' ');
            if (s.m3scaving === 42) {
              text('fort stokke');
            }
            text(' ');
            if (s.m3scaving === 43) {
              text('the red hall');
            }
            text(' ');
            if (s.m3scaving === 44) {
              text('the palace');
            }
            text(' ');
            if (s.m3scaving === 45) {
              text("mayor's office");
            }
            text(' ');
            if (s.m3scaving === 46) {
              text('hawaii adler');
            }
            text(' ');
            if (s.m3scaving === 47) {
              text('the office');
            }
            text(' ');
            if (s.m3scaving === 50) {
              text('emperor road');
            }
            text(' ');
            if (s.m3scaving === 51 || s.m3scaving === 52) {
              text("preacher's hall");
            }
            text(' ');
            if (
              s.m3scaving === 48 ||
              s.m3scaving === 49 ||
              s.m3scaving === 53 ||
              s.m3scaving === 54 ||
              s.m3scaving === 57
            ) {
              text('the catholic church');
            }
            text(' ');
            if (s.m3scaving === 55) {
              text('the mosque');
            }
            text(' ');
            if (s.m3scaving === 56) {
              text('the oasis');
            }
            text(' ');
            if (s.m3scaving === 58) {
              text('preaching');
            }
            text(' ');
            if (s.m3scaving === 59) {
              text("ken's place");
            }
            text(' ');
            if (s.m3scaving === 60) {
              text('bunker');
            }
            text(' ');
            if (s.m3scaving === 61) {
              text('arvannis');
            }
            text(' ');
            if (s.m3scaving === 62) {
              text('white residence');
            }
            text(' ');
            if (s.m3scaving === 63) {
              text('arvannis cave');
            }
            text(' ');
            if (s.m3scaving === 64 || s.m3scaving === 65 || s.m3scaving === 66 || s.m3scaving === 67) {
              text('the iron chapel');
            }
            text(' ');
            if (s.m3scaving === 68) {
              text('catholic church');
            }
            text(' ');
            if (s.m3scaving === 69) {
              text('westside-marston');
            }
            text(' ');
            if (s.m3scaving === 70) {
              text('the waning moon');
            }
            text(' ');
            if (s.m3scaving === 71) {
              text('the lab');
            }
            text(' ');
            if (s.m3scaving === 72) {
              text('clinic');
            }
            text(' ');
            if (s.m3scaving === 73) {
              text("Bela's cave");
            }
            text(' ');
            if (s.m3scaving === 74 || s.m3scaving === 75) {
              html('Apostolic Council<br><div class="tex6px"><br></div>');
              el('div', { class: 'tex15px' }, () => {
                html('<strong>Standing:</strong> ');
                show(s.faction.christian.standing, '$faction.christian.standing');
              });
            }
            text(' ');
            if (s.m3scaving === 76) {
              text('the courtyard');
            }
            text(' ');
            if (s.m3scaving === 77) {
              text('the catacombs');
            }
            text(' ');
            if (s.m3scaving === 78) {
              text("rhea's room");
            }
            text(' ');
            if (s.m3scaving === 79) {
              text('Fort sera');
            }
            text(' ');
            if (s.m3scaving === 80) {
              text('arvannis');
            }
            text(' ');
            if (s.m3scaving === 81) {
              text('the holy virgin');
            }
          });
          include('M3ScavingTexts');
        });
        el('div', { class: 'pic' }, () => {
          if (s.m3scaving === 1) {
            text(' ');
            image(s.imgpath + 'qpics/smr1.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 2) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr4.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr5.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/smr6.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/smr7.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 6) {
              text(' ');
              image(s.imgpath + 'qpics/smr8.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 3) {
            text(' ');
            if (s.event >= 1) {
              text(' ');
              include('GenBuy');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/rlibrary.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 4) {
            text(' ');
            image(s.imgpath + 'Interiors/townmagistrate.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 5) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'Interiors/mcsenate1.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/mcsenate2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 6) {
            text(' ');
            image(s.imgpath + 'Interiors/mcsenate3.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 7) {
            text(' ');
            image(s.imgpath + 'Interiors/mcsenate4.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 8) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'Av50/roaming.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Av50/roaming2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 9) {
            text(' ');
            image(s.imgpath + 'qpics/ellen1.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 10) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/ellen2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/ellen3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2) {
              text(' ');
              image(s.imgpath + 'qpics/ellen4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 11) {
            text(' ');
            image(s.imgpath + 'qpics/ellen5.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 12) {
            text(' ');
            if (s.adpos <= 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr9.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/smr10.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/smr11.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 13) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr12.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr13.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr13b.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 14) {
            text(' ');
            image(s.imgpath + 'qpics/smr14.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 15) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              if (t.staceyhere === true) {
                text(' ');
                image(s.imgpath + 'qpics/smr15b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr15.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              if (t.staceyhere === true) {
                text(' ');
                if (t.staceybath === true) {
                  text(' ');
                  image(s.imgpath + 'qpics/smr16c.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/smr16b.jpg');
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr16.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.adpos === 2 || s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/smr17.jpg');
              text(' ');
            }
            text('  ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr18.jpg');
              text(' ');
            }
            text('  ');
            if (s.adpos >= 5) {
              text(' ');
              if (t.showsword === true) {
                text(' ');
                image(s.imgpath + 'qpics/smr19c.jpg');
                text(' ');
              } else if (t.staceyhere === true) {
                text(' ');
                image(s.imgpath + 'qpics/smr19b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr19.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 16) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr20.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr21.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr22.jpg');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.m3scaving === 17) {
            text(' ');
            if (s.quest_smr === 16) {
              text(' ');
              image(s.imgpath + 'qpics/smr23.jpg');
              text(' ');
            }
            text('  ');
            if (s.quest_smr === 17) {
              text(' ');
              if (t.showcafe === true) {
                text(' ');
                image(s.imgpath + 'qpics/smr24b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr24.jpg');
                text(' ');
              }
              text(' ');
            }
            text('   ');
            if (s.quest_smr === 18) {
              text(' ');
              if (t.showtalk === true) {
                text(' ');
                image(s.imgpath + 'qpics/smr25b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr25.jpg');
                text(' ');
              }
              text(' ');
            }
            text('   ');
            if (s.quest_smr === 19) {
              text(' ');
              if (s.adpos === 3 || t.blockbelow === true) {
                text(' ');
                image(s.imgpath + 'qpics/smr26c.jpg');
                text(' ');
              } else if (s.adpos === 0) {
                text(' ');
                image(s.imgpath + 'qpics/smr26.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr26b.jpg');
                text(' ');
              }
              text(' ');
            }
            text('   ');
            if (s.quest_smr === 20) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                image(s.imgpath + 'qpics/smr27.jpg');
                text(' ');
              } else if (s.adpos === 1) {
                text(' ');
                if (t.kansashere === true) {
                  text(' ');
                  image(s.imgpath + 'qpics/smr27b.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/smr27b.jpg');
                  text(' ');
                }
                text(' ');
              } else if (s.adpos === 2) {
                text(' ');
                image(s.imgpath + 'qpics/smr27c.jpg');
                text(' ');
              } else if (s.adpos === 3) {
                text(' ');
                image(s.imgpath + 'qpics/smr27weapon.jpg');
                text(' ');
              } else if (s.adpos <= 4) {
                text(' ');
                image(s.imgpath + 'qpics/smr27d.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr27e.jpg');
                text(' ');
              }
              text(' ');
            }
            text('   ');
            if (s.quest_smr >= 21) {
              text(' ');
              image(s.imgpath + 'qpics/smr28.jpg');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.m3scaving === 23) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr29.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr30.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2 || s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr31.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/smr32.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              if (s.arizonasay >= 10) {
                text(' ');
                image(s.imgpath + 'qpics/smr33.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr32.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 24) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr34.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr35.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr36.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr37.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 25) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr39.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr40.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2 || s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr41.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/smr42.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/smr43.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/smr44.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/smr45.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 8) {
              text(' ');
              if (s.adpos2 === 0 && s.adpos3 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/smr45.jpg');
                text(' ');
              } else {
                text(' ');
                if (t.ass === true) {
                  text(' ');
                  image(s.imgpath + 'qpics/smr47.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/smr46.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text(' ');
              image(s.imgpath + 'qpics/smr48.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 10 || s.adpos === 11) {
              text(' ');
              image(s.imgpath + 'qpics/smr49.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 12) {
              text(' ');
              image(s.imgpath + 'qpics/smr50.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 13) {
              text(' ');
              image(s.imgpath + 'qpics/smr51.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 26) {
            text(' ');
            image(s.imgpath + 'qpics/smr38.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 27) {
            text(' ');
            image(s.imgpath + 'Exterior/crack.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 28) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr52.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr53.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              if (s.adpos2 >= 1) {
                text(' ');
                image(s.imgpath + 'qpics/smr54b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr54.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos >= 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr55.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 29) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr56.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr57.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr58.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 3 && s.adpos <= 5) {
              text(' ');
              image(s.imgpath + 'qpics/smr59.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 6) {
              text(' ');
              image(s.imgpath + 'qpics/smr59b.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 30) {
            text(' ');
            if (s.adpos === 0 && s.adpos2 === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr60.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 0 && s.adpos2 >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr61.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr62.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 31) {
            text(' ');
            image(s.imgpath + 'qpics/smr63.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 32) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/qstacey_townsec2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              include('KeyPadAll');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2 || s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr66.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/smr67.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/smr68.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/smr69.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/smr70.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 8) {
              text('  ');
              image(s.imgpath + 'qpics/smr71.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text('  ');
              image(s.imgpath + 'qpics/smr72.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 10) {
              text('  ');
              image(s.imgpath + 'qpics/smr73.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 11) {
              text(' ');
              image(s.imgpath + 'qpics/smr74.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 12) {
              text(' ');
              image(s.imgpath + 'qpics/smr75.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 33) {
            text(' ');
            image(s.imgpath + 'qpics/smr63.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 34) {
            text(' ');
            image(s.imgpath + 'qpics/smr76.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 35) {
            text(' ');
            image(s.imgpath + 'qpics/smr1.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 36) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr77.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr78.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr79.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr80.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 37) {
            text(' ');
            if (s.adpos !== 1) {
              text(' ');
              image(s.imgpath + 'qpics/lui1.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/lui2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 38) {
            text(' ');
            if (s.adpos === -1) {
              text(' ');
              image(s.imgpath + 'qpics/smr81b.jpg');
              text(' ');
            } else if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr81.jpg');
              text(' ');
            } else if (s.adpos === 1 || s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr82.jpg');
              text(' ');
            } else if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr83.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/smr84.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 39) {
            text(' ');
            if (t.showarizona === true) {
              text(' ');
              image(s.imgpath + 'qpics/smr86.jpg');
              text(' ');
            }
            text(' ');
            if (t.showohio === true) {
              text(' ');
              if (s.faction.ikaanos.corruption >= 75 && s.nsfw === undefined) {
                text(' ');
                image(s.imgpath + 'qpics/smr87b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr87.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos <= 1 && t.blockbelow !== true) {
              text(' ');
              if (t.leiahere === true && t.aishahere === true) {
                text(' ');
                image(s.imgpath + 'qpics/smr85.jpg');
                text(' ');
              } else if (t.luihere === true) {
                text(' ');
                image(s.imgpath + 'qpics/smr85b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr85c.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.adpos === 2) {
              text(' ');
              if (s.adpos4 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/smr88.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr88b.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.adpos === 3) {
              text(' ');
              if (t.showfuck === 1) {
                text(' ');
                image(s.imgpath + 'qpics/smr91c.jpg');
                text(' ');
              } else if (t.showfuck === 2) {
                text(' ');
                image(s.imgpath + 'qpics/smr91d.jpg');
                text(' ');
              } else if (t.showcum === true) {
                text(' ');
                image(s.imgpath + 'qpics/smr91e.jpg');
                text(' ');
              } else {
                text(' ');
                if (s.adpos4 === 0) {
                  text(' ');
                  image(s.imgpath + 'qpics/smr91.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/smr91b.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.adpos === 4) {
              text(' ');
              if (s.adpos4 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/smr92.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr92b.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.adpos === 5) {
              text(' ');
              if (s.adpos4 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/smr90.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/smr90b.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.adpos === 6) {
              text(' ');
              if (t.showdress === true) {
                text(' ');
                image(s.imgpath + 'qpics/smr89c.jpg');
                text(' ');
              } else {
                text(' ');
                if (s.adpos4 === 0) {
                  text(' ');
                  image(s.imgpath + 'qpics/smr89.jpg');
                  text(' ');
                } else if (s.adpos4 === 2) {
                  text(' ');
                  image(s.imgpath + 'qpics/smr89d.jpg');
                  text(' ');
                } else if (s.adpos4 === 3) {
                  text(' ');
                  image(s.imgpath + 'qpics/smr89e.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/smr89b.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 12 && s.nsfw === undefined) {
              text(' ');
              image(s.imgpath + 'qpics/smr93.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 40) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr94.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr94b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr94c.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr95.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/smr96.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 5) {
              text(' ');
              image(s.imgpath + 'qpics/smr97.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 41) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr98.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr99.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr99b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr100.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/smr101.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 42) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr102.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 || s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr103.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr104.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/smr105.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5 || s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/smr106.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 43) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr107.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr108.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2 || s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr109.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/smr110.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/smr111.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 44) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr112.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr113.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr114.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/smr115.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/smr116.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/smr117.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/smr118.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/smr119.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/smr120.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text(' ');
              image(s.imgpath + 'qpics/smr121.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 10) {
              text(' ');
              image(s.imgpath + 'qpics/smr122.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 11) {
              text(' ');
              image(s.imgpath + 'qpics/smr123.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 12) {
              text(' ');
              image(s.imgpath + 'qpics/smr124.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 45) {
            text(' ');
            if (s.adpos === 0 || s.adpos === 1) {
              text(' ');
              if (s.npc.av52.likesadist >= 90) {
                text(' ');
                image(s.imgpath + 'Av52/mayor1b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Av52/mayor1.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 2 && s.nsfw === undefined) {
              text(' ');
              image(s.imgpath + 'Av52/mayorsex.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 46) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr125.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr126.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 47) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/smr127.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/smr128.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/smr129.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 48) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 49) {
            text(' ');
            image(s.imgpath + 'qpics/cath3.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 50) {
            text(' ');
            image(s.imgpath + 'qpics/cath4.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 51 && s.nsfw === undefined) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath5.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath6.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/cath7.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 52 && s.nsfw === undefined) {
            text(' ');
            image(s.imgpath + 'qpics/cath7.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 53) {
            text(' ');
            if (s.adpos === 0 || s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/cath8.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath9.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/cath10.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/cath11.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 54) {
            text(' ');
            if (t.flint === true) {
              text(' ');
              image(s.imgpath + 'qpics/cath12.jpg');
              text(' ');
            } else if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath13.jpg');
              text(' ');
            } else if (s.adpos >= 3) {
              text(' ');
              image(s.imgpath + 'qpics/cath14.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/cath13.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 55) {
            text(' ');
            image(s.imgpath + 'qpics/cath15.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 56) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath16.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1 && s.adpos <= 5) {
              text(' ');
              if (s.action11 === true) {
                text(' ');
                image(s.imgpath + 'qpics/cath17b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/cath17.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/cath18.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 57) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath19.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath20.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 58) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aapreach.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/aapreach2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 59 && s.nsfw === undefined) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath21.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath22.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 60) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath24.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text('  ');
              image(s.imgpath + 'qpics/cath25.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text('  ');
              image(s.imgpath + 'qpics/cath26.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/cath27.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/cath28.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/cath29.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6 || s.adpos === 7) {
              text('  ');
              image(s.imgpath + 'qpics/cath27.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 61) {
            text(' ');
            if (s.adpos <= 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath30.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text('  ');
              image(s.imgpath + 'qpics/cath31.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 3) {
              text('  ');
              image(s.imgpath + 'qpics/cath32.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 62) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath33.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 || s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/cath34.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 3) {
              text(' ');
              image(s.imgpath + 'qpics/cath35.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 63) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/4y1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/4y2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/4y3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 3) {
              text(' ');
              image(s.imgpath + 'qpics/4y4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 64) {
            text(' ');
            if (s.adpos <= 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath36.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2) {
              text(' ');
              image(s.imgpath + 'qpics/cath37.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 65) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath38.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath39.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2) {
              text(' ');
              image(s.imgpath + 'qpics/cath40.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 66 || s.m3scaving === 67) {
            text(' ');
            image(s.imgpath + 'qpics/cath41.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 68) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath42.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath43.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/cath44.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/cath45.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/cath46.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/cath47.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 69) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath48.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath49.jpg');
              text(' ');
            }
            text('  ');
            if (s.adpos === 2) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/cath50.jpg');
                text(' ');
              } else if (s.adpos2 <= 2 || s.adpos2 === 5) {
                text(' ');
                image(s.imgpath + 'qpics/cath51.jpg');
                text(' ');
              } else if (s.adpos2 === 3 || s.adpos2 === 4) {
                text(' ');
                image(s.imgpath + 'qpics/cath52.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/cath53.jpg');
                text(' ');
              } else if (s.adpos2 === 1 || s.adpos2 === 3) {
                text(' ');
                image(s.imgpath + 'qpics/cath54.jpg');
                text(' ');
              } else if (s.adpos2 === 2) {
                text(' ');
                image(s.imgpath + 'qpics/cath55.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 70) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath56.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath57.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text('  ');
              image(s.imgpath + 'qpics/cath58.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/cath59.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text('  ');
              image(s.imgpath + 'qpics/cath60.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text('  ');
              image(s.imgpath + 'qpics/cath61.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text('  ');
              image(s.imgpath + 'qpics/cath62.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/cath63.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 8) {
              text(' ');
              image(s.imgpath + 'qpics/cath64.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 71) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath65.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath66.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/cath67.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 72) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'Av13/clinsex1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'Av13/clinsex1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'Av13/clinsex2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'Av13/clinsex3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 73) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/4y5.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1) {
              text(' ');
              if (t.kansashere === true) {
                text(' ');
                image(s.imgpath + 'qpics/4y6b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/4y6.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 74) {
            text(' ');
            if (s.apodays <= 0 || s.action === 3) {
              text(' ');
              if (s.mctrait_cathleader >= 100) {
                text(' ');
                image(s.imgpath + 'qpics/cath69.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/cath68.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/facmain12.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 75) {
            text(' ');
            image(s.imgpath + 'qpics/cath70.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 76) {
            text(' ');
            image(s.imgpath + 'qpics/cath71.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 77) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              if (t.lorenhere === true) {
                text(' ');
                image(s.imgpath + 'qpics/cath72b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/cath72.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              if (s.chance >= 1) {
                text(' ');
                image(s.imgpath + 'qpics/cath73.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/cath73b.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/cath74.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/cath75.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 4 && s.adpos <= 6) {
              text(' ');
              if (t.lorenhere === true) {
                text(' ');
                image(s.imgpath + 'qpics/cath76b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/cath76.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/cath77.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/cath78.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text(' ');
              image(s.imgpath + 'qpics/cath79.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 10) {
              text(' ');
              if (s.chance >= 1) {
                text(' ');
                image(s.imgpath + 'qpics/cath79.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/cath79b.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 11) {
              text(' ');
              image(s.imgpath + 'qpics/cath80.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 12) {
              text(' ');
              image(s.imgpath + 'qpics/cath81.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 13) {
              text(' ');
              image(s.imgpath + 'qpics/cath82.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 14) {
              text(' ');
              image(s.imgpath + 'qpics/cath83.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 15) {
              text('  ');
              image(s.imgpath + 'qpics/cath84.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 16) {
              text('  ');
              image(s.imgpath + 'qpics/cath85.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 17) {
              text('  ');
              image(s.imgpath + 'qpics/cath86.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 78) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath87.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath88.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/cath89.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/cath90.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              if (s.event <= 4) {
                text(' ');
                image(s.imgpath + 'qpics/cath91.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/cath91b.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 6 && s.event <= 9) {
              text(' ');
              image(s.imgpath + 'qpics/cath92.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6 && s.event >= 10) {
              text(' ');
              image(s.imgpath + 'qpics/cath91b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/cath93.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 79) {
            text(' ');
            image(s.imgpath + 'Exterior/cera5.jpg');
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 80) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath94.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath95.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/cath96.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/cath97.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/cath98.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m3scaving === 81) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/cath99.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/cath100.jpg');
              text(' ');
            }
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.m3scaving === 1) {
              text(' ');
              if (s.adpos <= 0) {
                text(' ');
                link('What does the chancellor want with me?', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 2) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Oh, a scribe?', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 2) {
                text(' ');
                if (s.adpos2 !== 1) {
                  link('35 years?', 'M3Scaving', () => {
                    s.adpos = 2;
                    s.adpos2 = 1;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">35 years?</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos >= 0 && s.adpos <= 2) {
                text(' ');
                link('Wait for the chancellor', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Wait for the chancellor', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('it was pleasant', 'M3Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
                link("i've had better rides", 'M3Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6 || s.adpos === 7 || s.adpos === 8) {
                text(' ');
                if (s.adpos2 === 0) {
                  link('Where is Aria now?', 'M3Scaving', () => {
                    s.adpos = 8;
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">where is aria now?</p>');
                }
                text(' ');
                if (s.adpos3 === 0) {
                  link('Why are you barefoot?', 'M3Scaving', () => {
                    s.adpos = 8;
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">why are you barefoot?</p>');
                }
                text(' ');
                if (s.adpos4 === 0) {
                  link('I am your humble servant', 'M3Scaving', () => {
                    s.adpos = 8;
                    s.adpos4 = 1;
                    s.action11 = true;
                  });
                } else {
                  html('<p class="usedpass">I am your humble servant</p>');
                }
                text(' ');
                if (s.adpos4 === 0) {
                  link('You need more help?', 'M3Scaving', () => {
                    s.adpos = 8;
                    s.adpos4 = 1;
                  });
                } else {
                  html('<p class="usedpass">You need more help?</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 5) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('assume throne', 'M3Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 && s.adpos2 === 0) {
                text(' ');
                link('promise wealth', 'M3Scaving', () => {
                  s.adpos2 = 1;
                });
                text(' ');
                link('promise control', 'M3Scaving', () => {
                  s.adpos2 = 2;
                });
                text(' ');
                link('promise decadence', 'M3Scaving', () => {
                  s.adpos2 = 3;
                });
                text(' ');
                link('promise feudalism', 'M3Scaving', () => {
                  s.adpos2 = 4;
                });
                text(' ');
                link('generic speech (no focus)', 'M3Scaving', () => {
                  s.adpos2 = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 8) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('What was that about?', 'M3Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">what was that about</p>');
                link('Who am I talking to?', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('Need a place to stay?', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 9 && s.adpos === 0) {
              html('<p class="usedpass">regarding forgers</p>');
              link("She's under my protection", 'M3Scaving', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 10) {
              text(' ');
              if (s.adpos === 0) {
                html('<p class="usedpass">regarding forgers</p>');
                link('Continue', 'M3Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('present case', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('got it!', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 11) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Of course!', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link("We'll have to see about SGPD", 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('Hardships await', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 12) {
              text(' ');
              if (s.quest_smr === 10) {
                text(' ');
                link('I enjoyed it!', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('Interesting experience', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1 && s.adpos <= 2) {
                text(' ');
                link('what happens to aria?', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">what happens to Aria?</p>');
                link('Of course', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
                link('not right now', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 13) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('present yourself', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">present yourself</p>');
                link('A gentleman', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('A scholar', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link('An adventurer', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 2 && s.adpos <= 4) {
                text(' ');
                link("I'm ready", 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 14) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('present case', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 15) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                if (s.adpos2 !== 1) {
                  link('harvest tobacco', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">harvest tobacco</p>');
                }
                text(' ');
                if (t.staceyhere === true) {
                  text(' ');
                  if (s.action11 !== true) {
                    link('join stacey', 'M3Scaving', () => {
                      s.action11 = true;
                    });
                    text(' ');
                  } else {
                    html('<p class="usedpass">join stacey</p>');
                  }
                  text(' ');
                }
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 2;
                  s.break = true;
                  s.music = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('attack!', 'CombatRoom', () => {
                  s.combat = 195;
                });
                text(' ');
                link('Try to communicate', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                if (s.occult >= 35 || s.mctraitmountain >= 100 || s.mctraitwild >= 100) {
                  text(' ');
                  link('continue', 'M3Scaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('defend yourselves!', 'CombatRoom', () => {
                    s.combat = 195;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                if (s.adpos3 === undefined) {
                  link('open tomb', 'M3Scaving', () => {
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">open tomb</p>');
                }
                text(' ');
                if (s.adpos4 === undefined) {
                  link('study engravings', 'M3Scaving', () => {
                    s.adpos4 = 1;
                  });
                } else {
                  html('<p class="usedpass">study engravings</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 16) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('mission accomplished', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">mission accomplished</p>');
                link('go on', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.m3scaving === 17) {
              text('  ');
              if (s.quest_smr === 16) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link("you'll blend right in", 'M3Scaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                  link("ehm, it's... quite unique", 'M3Scaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos >= 1 && s.adpos <= 2) {
                  text(' ');
                  link('so, where do you want to go?', 'M3Scaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (s.quest_smr === 17) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link('where to next?', 'M3Scaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (s.quest_smr === 18) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link('I agree', 'M3Scaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                  link('I disagree', 'M3Scaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos >= 1 && s.adpos <= 2) {
                  text(' ');
                  link('where to next?', 'M3Scaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (s.quest_smr === 19) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link('Give cash ($20)', 'M3Scaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                  link('refuse', 'M3Scaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos >= 1 && s.adpos <= 2) {
                  html('<p class="usedpass">give cash</p><p class="usedpass">refuse</p>');
                  link('Ready for Marston Avenue?', 'M3Scaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (s.quest_smr === 20) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link('continue', 'M3Scaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 1) {
                  html('<p class="usedpass">continue</p>');
                  link('Hail men', 'M3Scaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 2) {
                  text(' ');
                  link('Fight!', 'CombatRoom', () => {
                    s.combat = 196;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 3) {
                  text(' ');
                  link('Everyone alright?', 'M3Scaving', () => {
                    s.adpos = 4;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 4 && t.bro === true) {
                  text(' ');
                  link('It was indeed!', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (s.quest_smr >= 21) {
                text(' ');
                link('Return', 'Heights');
                text(' ');
              }
              text('  ');
            }
            text('  ');
            if (s.m3scaving === 23) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Bring in food', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">bring in food</p>');
                link('Continue', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 && s.adpos2 >= 3 && s.adpos3 >= 1 && s.adpos4 >= 1 && s.adpos5 >= 1) {
                text(' ');
                link('Continue', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 2) {
                text(' ');
                link("you're still a virgin?", 'M3Scaving', () => {
                  s.adpos2 = 3;
                });
                text(' ');
                link('sounds terrible', 'M3Scaving', () => {
                  s.adpos2 = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">continue</p>');
                link('get up', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4 && s.arizonasay >= 10) {
                text(' ');
                link('embrace arizona', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 24) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('knock', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">knock</p>');
                link('present weapon', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                if (t.takeamir === true && s.adpos2 === undefined) {
                  link('steal paper (Stealth)', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">continue</p>');
                link('leave', 'Whitehaven');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 25) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('follow arizona', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('take fruit', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('ignore fruit', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 || s.adpos === 3) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                html('<p class="usedpass">continue</p>');
                link("can't wait", 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('greet aria', 'M3Scaving', () => {
                  s.adpos = 6;
                  s.adpos3 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                html('<p class="usedpass">continue</p>');
                link('Start!', 'M3Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text(' ');
                if (s.adpos2 === 0) {
                  link('fuck ARia vaginally', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">fuck aria vaginally</p>');
                }
                text(' ');
                if (s.adpos3 === 0) {
                  link('fuck ARia anally', 'M3Scaving', () => {
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">fuck aria anally</p>');
                }
                text(' ');
                if (s.adpos2 === 2 && s.adpos3 === 2) {
                  link('cum!', 'M3Scaving', () => {
                    s.adpos = 9;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 10) {
                text(' ');
                link('I could do that', 'M3Scaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 11) {
                html('<p class="usedpass">I could do that</p>');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 12;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 12) {
                text(' ');
                link('exit with aria', 'M3Scaving', () => {
                  s.adpos = 13;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 13) {
                text(' ');
                link('I will train you hard', 'M3Scaving', () => {
                  s.adpos = 14;
                });
                text(' ');
                link("I've missed you", 'M3Scaving', () => {
                  s.adpos = 15;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 28) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('present rifle', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                if (s.adpos2 === 0) {
                  link('shame mr. weber', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">shame mr. weber</p>');
                }
                text(' ');
                link('leave', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('tell me more about Louisiana', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 29) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('greet Ohio Adler', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">continue</p>');
                link('I agree', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link('Fighting is necessary', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3 || s.adpos === 4) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5 && s.adpos2 === 0) {
                html('<p class="usedpass">continue</p>');
                link('And the reward for all this?', 'M3Scaving', () => {
                  s.adpos2 = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('I can protect Arizona', 'M3Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
                link('Of course, my lady', 'M3Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 30) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                link("So you're mordecai's sister?", 'M3Scaving', () => {
                  s.adpos2 = 1;
                });
              } else {
                html('<p class="usedpass">So you\'re mordecai\'s sister?</p>');
              }
              text(' ');
              if (s.adpos === 0 && s.adpos2 >= 1) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 31) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('we have to be careful', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link("yeah, let's attack the place", 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 32) {
              text(' ');
              if (s.adpos === 0 && s.open !== true) {
                text(' ');
                link('Use keypad', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                if (s.complevel >= 1) {
                  link('Attempt hacking', 'HackEngine', () => {
                    s.termlevel = 7;
                    s.hacking = 0;
                    s.string1b = 1;
                    s.string2b = 4;
                    s.string3b = 5;
                    s.string4b = 3;
                    s.returnpas = 7;
                  });
                }
                text(' ');
                link('leave', 'Watery');
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 && s.open === true) {
                text(' ');
                link('enter door', 'M3Scaving', () => {
                  s.adpos = 2;
                  s.music = 15;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 || s.adpos === 3) {
                text(' ');
                if (s.chance <= 0) {
                  text(' ');
                  link('search room', 'M3Scaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">search room</p>');
                  link('enter corridor', 'M3Scaving', () => {
                    s.adpos = 4;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                html('<p class="usedpass">continue</p>');
                link('confront', 'M3Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('fight!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 1;
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('go!', 'M3Scaving', () => {
                  s.adpos = 8;
                  s.break = true;
                  s.music = 22;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                html('<p class="usedpass">go!</p>');
                link('This ends now!', 'M3Scaving', () => {
                  s.adpos = 9;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                link('fight!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 2;
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 10) {
                text(' ');
                link('Investigate laboratory', 'M3Scaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 11) {
                html('<p class="usedpass">investigate laboratory</p>');
                link('take cylinder', 'M3Scaving', () => {
                  s.adpos = 12;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 12) {
                text(' ');
                if (s.adpos2 === 0) {
                  link('take loot', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 36) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('take glass', 'M3Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 1;
                });
                text(' ');
                link('no thanks', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 37) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('remove stone', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('take content', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 38) {
              text(' ');
              if (s.adpos === -1) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('greet virginia', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">greet virginia</p>');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('start!', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">start</p>');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 39) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (s.adpos2 === 0) {
                  link('greet arizona', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">greet arizona</p>');
                }
                text(' ');
                if (s.adpos3 === 0) {
                  link('greet ohio', 'M3Scaving', () => {
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">greet ohio</p>');
                }
                text(' ');
                if (s.adpos3 >= 1 && s.adpos2 >= 1) {
                  link('continue', 'M3Scaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 2) {
                text(' ');
                if (s.adpos4 === 0) {
                  text(' ');
                  link('dance', 'M3Scaving', () => {
                    s.adpos4 = 1;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 3) {
                text(' ');
                if (s.adpos4 === 0) {
                  text(' ');
                  link('dance', 'M3Scaving', () => {
                    s.adpos4 = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos5 === 0 && s.adpos4 === 1) {
                  text(' ');
                  link("let's go", 'M3Scaving', () => {
                    s.adpos5 = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos5 === 1) {
                  text(' ');
                  link('fuck', 'M3Scaving', () => {
                    s.adpos5 = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos5 === 2) {
                  text(' ');
                  link('cum', 'M3Scaving', () => {
                    s.adpos5 = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 4) {
                text(' ');
                if (s.adpos4 === 0) {
                  text(' ');
                  link('dance', 'M3Scaving', () => {
                    s.adpos4 = 1;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 5) {
                text(' ');
                if (s.adpos4 === 0) {
                  text(' ');
                  link('dance', 'M3Scaving', () => {
                    s.adpos4 = 1;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 6) {
                text(' ');
                if (s.adpos4 === 0) {
                  text(' ');
                  link('dance', 'M3Scaving', () => {
                    s.adpos4 = 1;
                  });
                  text(' ');
                  if (s.action11 !== true) {
                    link('study dress', 'M3Scaving', () => {
                      s.action11 = true;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (t.next === true) {
                  link('continue', 'M3Scaving', () => {
                    s.adpos4 = 2;
                  });
                }
                text(' ');
                if (t.next2 === true) {
                  html('<p class="usedpass">continue</p>');
                  link('continue', 'M3Scaving', () => {
                    s.adpos4 = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 12) {
                text(' ');
                link('Leave', 'Rpalace');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 40) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('approach men', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 0 || s.adpos === 1) {
                text(' ');
                link('attack!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('enter facility', 'M3Scaving', () => {
                  s.adpos = 3;
                  s.music = 5;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">continue</p>');
                link('attack!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 4;
                });
                text(' ');
              }
              text(' ');
              if (t.gocomp !== true && (s.adpos === 4 || s.adpos === 5)) {
                text(' ');
                link('hack computer', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5 && t.gocomp === true) {
                html('<p class="usedpass">hack computer</p>');
                link('read orders', 'M3Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 41) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('fight!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 10;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('go to red hall', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 42) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('search fortress', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">search fortress</p>');
                link('kill', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('capture', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 || s.adpos === 3) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('take loot', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
                link('leave loot', 'M3Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 43) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('follow mordecai', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">continue</p>');
                link('leave', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 44) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('read vows', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('address the crowd', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">address the crowd</p>');
                link('start party', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('go upstairs', 'M3Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('undress', 'M3Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text(' ');
                link('fuck arizona', 'M3Scaving', () => {
                  s.adpos = 9;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                html('<p class="usedpass">fuck arizona</p>');
                link('fuck arizona (anally)', 'M3Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 10) {
                text(' ');
                link('cum', 'M3Scaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 11) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 12;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 45) {
              text(' ');
              if (
                s.mayorsex === undefined &&
                (s.npc.av52.masterlove >= 90 || s.npc.av52.likesadist >= 80 || s.npc.av52.willpower <= 14)
              ) {
                link('fuck', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              } else {
                html('<p class="usedpass">fuck</p>');
              }
              text(' ');
              if (s.mayorint === undefined) {
                link('interact', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              } else {
                html('<p class="usedpass">interact</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 46) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('what about them?', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">what about them?</p>');
                link('is this a second coup?', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 || s.adpos === 3) {
                text(' ');
                link('I accept!', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
                link('I have to think about it (leave)', 'Court', () => {
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 47) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link("we'll recover", 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link("there's nothing we can do", 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 48) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('how are things with the holy church?', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">how are things with the holy church?</p>');
                link('maybe I can help?', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('the three wise?', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 49) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('about the three wise', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 50) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('approach man', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('where is it now?', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 51) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 53) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3 && s.ranged >= 50) {
                text(' ');
                link('can I train the militia?', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 54) {
              text(' ');
              if (s.cathtrain <= 1) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link('Situation update', 'M3Scaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 1) {
                  text(' ');
                  link('continue', 'M3Scaving', () => {
                    s.adpos = 0;
                    s.cathtrain = 2;
                  });
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.adpos === 0 && t.timeok === true && s.stampoints >= 5 && s.cathtrained === undefined) {
                  text(' ');
                  link('train militia', 'M3Scaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.cathdona1 === undefined && s.ownautorifle >= 100) {
                  text(' ');
                  link('donate 100 As. rifles', 'M3Scaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
                if (s.cathdona2 === undefined && s.ownsword >= 100) {
                  text(' ');
                  link('donate 100 swords', 'M3Scaving', () => {
                    s.adpos = 4;
                  });
                  text(' ');
                }
                text(' ');
                if (s.cathdona3 === undefined && s.ownslcombat >= 100) {
                  text(' ');
                  link('donate 100 c. armors', 'M3Scaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 55) {
              text(' ');
              if (s.stampoints >= 10 && s.quest_catho9 <= 1) {
                text(' ');
                link('Convince the vizier', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 56) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('sit at table', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('drink', 'M3Scaving', () => {
                  s.adpos = 2;
                  s.action11 = true;
                });
                text(' ');
                link("don't drink", 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 || s.adpos === 3 || s.adpos === 4) {
                text(' ');
                if (s.quest_catho4 === 1) {
                  text(' ');
                  link('i heard about your son', 'M3Scaving', () => {
                    s.adpos = 4;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('return to the church?', 'M3Scaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                if (s.chance >= 1) {
                  html('<p class="usedpass">return to the church</p>');
                  link('excellent!', 'M3Scaving', () => {
                    s.adpos = 6;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (s.action5 !== 5) {
                    text(' ');
                    link('persuade again', 'M3Scaving', () => {
                      s.adpos = 5;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 57) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 58) {
              text(' ');
              if (t.preachblock !== true) {
                text(' ');
                if (s.daycount >= 70 && s.daycount <= 200) {
                  text(' ');
                  link('preach!', 'M3Scaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">too late!</p>');
                }
                text(' ');
              } else {
                html('<p class="usedpass">preach!</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 59) {
              text(' ');
              if (s.mctraitpin >= 100) {
                t.pr = 3000;
              } else {
                t.pr = 50000;
              }
              text(' ');
              if (s.quest_catho4 === 3) {
                text(' ');
                if (s.cash >= t.pr) {
                  text(' ');
                  link('buy ring', 'M3Scaving', () => {
                    s.adpos = 5;
                    s.cash -= t.pr;
                  });
                  text(' ');
                } else {
                  el('p', { class: 'usedpass' }, () => {
                    text('buy ring ($');
                    show(t.pr, '_pr');
                    text(')');
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 0 && s.quest_catho4 <= 2) {
                text(' ');
                link("about jasper's ring", 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1 && s.quest_catho4 <= 3) {
                text(' ');
                if (s.adpos2 !== 1) {
                  link('persuade', 'M3Scaving', () => {
                    s.adpos = 2;
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">persuade</p>');
                }
                text(' ');
                if (s.quest_catho4 <= 2) {
                  text(' ');
                  if (s.adpos3 !== 1) {
                    link('buy ring', 'M3Scaving', () => {
                      s.adpos = 3;
                      s.adpos3 = 1;
                    });
                  } else {
                    html('<p class="usedpass">buy ring</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                link('attack!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 15;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 60) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                if (s.gpow >= 500) {
                  link('blast door!', 'M3Scaving', () => {
                    s.adpos = 2;
                    s.gpow -= 500;
                  });
                } else {
                  html('<p class="usedpass">blast door!</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('enter', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                if (s.catho5loot1 === 1) {
                  link('take loot', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">take loot</p>');
                }
                text(' ');
                if (s.quest_catho5 === 1) {
                  link('take seeds', 'M3Scaving', () => {
                    s.adpos2 = 3;
                  });
                } else {
                  html('<p class="usedpass">take seeds</p>');
                }
                text(' ');
                if (s.quest_catho5 === 2) {
                  link('investigate door', 'M3Scaving', () => {
                    s.adpos = 4;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('open door', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('defend yourselves!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 16;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('read note', 'M3Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 61) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('how are things at Arvannis?', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('approach girl', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 62) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('sure, some food would be nice', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link("i'm fine", 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 63) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('enter cave', 'M3Scaving', () => {
                  s.adpos = 1;
                  s.music = 5;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 2) {
                text(' ');
                if (s.quest_4y1 === undefined) {
                  link('who are you?', 'M3Scaving', () => {
                    s.adpos = 2;
                    s.quest_4y1 = 1;
                  });
                }
                text(' ');
                link('attack!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 17;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                if (s.adpos2 !== 1) {
                  link('take loot', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 64) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('need any assistance?', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('can I join the order?', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">can i join the order?</p>');
                link("i'm interested", 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link('not interested', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 65) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link("I'm ready", 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">i\'m ready</p>');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 66) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 68) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('lead the way', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('alright', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">alright</p>');
                link('I think I know you', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 69) {
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                if (s.adpos2 !== 1) {
                  link("you're a holy virgin?", 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 2) {
                text(' ');
                if (s.adpos2 === 0) {
                  text(' ');
                  link('knock', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                  text(' ');
                } else if (s.adpos2 === 1) {
                  text(' ');
                  link('investigate missing husband', 'M3Scaving', () => {
                    s.adpos2 = 2;
                  });
                  text(' ');
                } else if (s.adpos2 === 2) {
                  html('<p class="usedpass">investigate missing husband</p>');
                  link('tell me more', 'M3Scaving', () => {
                    s.adpos2 = 3;
                  });
                  text(' ');
                } else if (s.adpos2 === 3) {
                  text(' ');
                  link("how's living here?", 'M3Scaving', () => {
                    s.adpos2 = 4;
                  });
                  text(' ');
                } else if (s.adpos2 === 4) {
                  text(' ');
                  if (s.cash >= 300) {
                    link('give gold (-$300)', 'M3Scaving', () => {
                      s.adpos2 = 5;
                    });
                  } else {
                    html('<p class="usedpass">give gold (Insufficient funds!)</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 3) {
                text(' ');
                if (s.adpos2 === 0) {
                  text(' ');
                  if (s.cash >= 200) {
                    link('give gold ($200)', 'M3Scaving', () => {
                      s.adpos2 = 1;
                    });
                  } else {
                    html('<p class="usedpass">give gold (Insufficient funds!)</p>');
                  }
                  text(' ');
                  link('dance, rhea', 'M3Scaving', () => {
                    s.adpos2 = 2;
                  });
                  text(' ');
                } else if (s.adpos2 >= 1 && s.adpos2 <= 2) {
                  text(' ');
                  link('continue', 'M3Scaving', () => {
                    s.adpos2 = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 70) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('continue into main chamber', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('wait!', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">wait!</p>');
                link('enter room', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('engage!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 21;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('Are you okay?', 'M3Scaving', () => {
                  s.adpos = 6;
                  s.adpos2 = 0;
                });
                text(' ');
                if (s.rheablood !== 1 && (s.medicine >= 40 || t.cathere === true)) {
                  link("Sample rhea's blood", 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('Search temple', 'M3Scaving', () => {
                  s.adpos = 7;
                  s.adpos2 = 0;
                });
                text(' ');
                if (s.rheablood !== 1 && (s.medicine >= 40 || t.cathere === true)) {
                  link("Sample rhea's blood", 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                html('<p class="usedpass">search temple</p>');
                link('study book', 'M3Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text(' ');
                link('take loot', 'M3Scaving', () => {
                  s.adpos = 9;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 71) {
              text(' ');
              if (s.adpos === 0) {
                link('wait for sample', 'M3Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                link('continue', 'M3Scaving', () => {
                  s.adpos = 2;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 72) {
              text(' ');
              if (s.adpos <= 1) {
                link('start!', 'M3Scaving', () => {
                  s.adpos = 2;
                });
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">start</p>');
                link('cum', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 73) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('enter cave', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 22;
                  s.quest_centi = 1;
                  s.music = 5;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                link('take loot', 'M3Scaving', () => {
                  s.adpos = 2;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 74) {
              text(' ');
              if (s.action === 0 && s.apodays === 0 && s.daycount >= 150 && s.daycount <= 172) {
                text(' ');
                link('participate', 'M3Scaving', () => {
                  s.action = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 75) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('accept', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('decline', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 76) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('how to proceed?', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 77) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('enter graveyard (stealth)', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 && s.chance >= 1) {
                text(' ');
                link('pick lock', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                if (t.open === true) {
                  text(' ');
                  link('enter', 'M3Scaving', () => {
                    s.adpos = 3;
                    s.break = true;
                    s.music = 15;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('try again', 'M3Scaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('enter catacombs', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                html('<p class="usedpass">enter catacombs</p>');
                if (s.adpos2 !== 1) {
                  link('take rifle', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">take rifle</p>');
                }
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('Go left', 'M3Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
                link('Go right', 'M3Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                if (s.adpos3 !== 1) {
                  link('open crate', 'M3Scaving', () => {
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">open crate</p>');
                }
                text(' ');
                link('turn back', 'M3Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text(' ');
                link('enter room', 'M3Scaving', () => {
                  s.adpos = 9;
                  s.music = 23;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                link('sneak (Stealth)', 'M3Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 10) {
                text(' ');
                if (s.chance >= 1) {
                  text(' ');
                  link('continue', 'M3Scaving', () => {
                    s.adpos = 11;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('defend yourself!', 'CombatRoom', () => {
                    s.combat = 199;
                    s.neen = 23;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 11) {
                text(' ');
                if (s.quest_catho11 <= 6) {
                  text(' ');
                  link('open holding cells', 'M3Scaving', () => {
                    s.adpos = 14;
                  });
                  text(' ');
                }
                text(' ');
                if (s.quest_catho11 >= 7) {
                  link('investigate computer', 'M3Scaving', () => {
                    s.adpos = 12;
                    s.action10 = true;
                  });
                }
                text(' ');
                link('investigate light', 'M3Scaving', () => {
                  s.adpos = 13;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 15) {
                text(' ');
                link('inspire rhea (charm)', 'M3Scaving', () => {
                  s.adpos = 17;
                });
                text(' ');
                link('let me guide you (corruption)', 'M3Scaving', () => {
                  s.adpos = 16;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 78) {
              text(' ');
              if (s.rheatype === 2) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link('are you alright?', 'M3Scaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.rheatype === 1) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link("it's time", 'M3Scaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">it\'s time</p>');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('prepare Rhea', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5 && s.rheatype <= 2) {
                text(' ');
                link('strike!', 'M3Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6 && s.rheatype >= 3) {
                text(' ');
                link('finish', 'M3Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6 && s.rheatype <= 2) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 80) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('investigate voice', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">investigate voice</p>');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">continue</p>');
                link("I'm ready!", 'Arvannis', () => {
                  s.music = 1;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 81) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link("She's more than welcome", 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('I cannot', 'M3Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.m3scaving === 81 && s.adpos >= 2) {
              text(' ');
              link('leave', 'West');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 80 && s.adpos === 4) {
              text(' ');
              link('leave', 'Arvannis');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 79) {
              text(' ');
              link('leave', 'Swamps', () => {
                s.wopos = 55;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 78) {
              text(' ');
              if (s.rheatype >= 3 && (s.adpos === 7 || s.adpos === 1)) {
                text(' ');
                link('leave', 'West');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 77) {
              text(' ');
              if (s.adpos === 12 || s.adpos === 13 || s.adpos === 14) {
                text(' ');
                link('back', 'M3Scaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_catho11 >= 7 && s.adpos === 11 && s.action10 === true) {
                text(' ');
                link('leave facility', 'M3Scaving', () => {
                  s.adpos = 15;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 16) {
                text(' ');
                link('leave', 'Crystal', () => {
                  s.music = 1;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 77) {
              text(' ');
              if (s.adpos === 1 && s.chance <= 0) {
                text(' ');
                link('leave', 'Crystal');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 76 && s.adpos >= 1) {
              text(' ');
              link('leave', 'Red');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 75 && s.adpos >= 1) {
              text(' ');
              link('leave', 'West', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 74) {
              text(' ');
              if (s.faction.christian.standing >= 75 && s.mctrait_cathleader === undefined) {
                text(' ');
                link('leave', 'M3Scaving', () => {
                  s.m3scaving = 75;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              } else {
                text(' ');
                link('leave', 'Church', () => {
                  s.action = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 73) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('return', 'Maps');
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1) {
                html('<p class="usedpass">continue</p>');
                link('leave', 'Maps', () => {
                  s.break = true;
                  s.music = 13;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 72 && s.adpos >= 2) {
              text(' ');
              link('leave', 'RoamAdd', () => {
                s.clinsex = true;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 71 && s.adpos >= 2) {
              text(' ');
              link('leave', 'West');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 70 && s.adpos >= 7) {
              text(' ');
              link('leave', 'Kasey', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 69) {
              text(' ');
              if (s.adpos === 0) {
                link('continue', 'M3Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                link('continue', 'M3Scaving', () => {
                  s.adpos = 2;
                  s.adpos2 = 0;
                });
              }
              text(' ');
              if (s.adpos === 2 && s.adpos2 >= 3) {
                link('continue', 'M3Scaving', () => {
                  s.adpos = 3;
                  s.adpos2 = 0;
                });
              }
              text(' ');
              if (s.adpos === 3 && s.adpos2 >= 3) {
                link('continue', 'Marston');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 68 && s.adpos >= 5) {
              text(' ');
              link('leave', 'Church');
              text(' ');
            }
            text(' ');
            if ((s.m3scaving === 66 && s.adpos >= 1) || s.m3scaving === 67) {
              text(' ');
              link('leave', 'Church');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 65 && s.adpos >= 2) {
              text(' ');
              link('leave', 'Church');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 64 && s.adpos >= 3) {
              text(' ');
              link('leave', 'Church');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 63) {
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">continue</p>');
              }
              text(' ');
              link('leave', 'Arvannis', () => {
                s.break = true;
                s.music = 13;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 62) {
              text(' ');
              if (s.adpos >= 2) {
                text(' ');
                link('leave', 'West');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 61) {
              text(' ');
              if (s.adpos <= 1) {
                text(' ');
                link('return', 'M3Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 2) {
                text(' ');
                if (s.adpos !== 3) {
                  html('<p class="usedpass">return</p>');
                }
                text(' ');
                link('leave', 'Arvannis', () => {
                  s.music = 13;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 60 && s.adpos !== 5) {
              text(' ');
              if (s.adpos <= 1 || s.quest_catho5 === 2) {
                text(' ');
                if (s.adpos >= 6) {
                  html('<p class="usedpass">continue</p>');
                }
                text(' ');
                link('leave', 'Stokke', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 59) {
              text(' ');
              if ((s.adpos2 >= 1 && s.adpos3 >= 1) || s.quest_catho4 >= 4) {
                text(' ');
                link('leave', 'Docks');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 1) {
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                link('Leave', 'Red');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 2) {
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('enter bridge', 'M3Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8 && s.adpos2 === 2 && s.adpos4 === 2) {
                text(' ');
                link('Leave', 'MSmap');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 3) {
              text(' ');
              link('Leave', 'Rpalace');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 4) {
              text(' ');
              link('Leave', 'TownHall');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 5 && s.adpos2 >= 1) {
              text(' ');
              link('Leave', 'Court', () => {
                s.adpos2 = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 6) {
              text(' ');
              link('Leave', 'Red');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 7) {
              html('<br>');
              link('Leave', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 8 && s.adpos >= 3) {
              text(' ');
              link('Leave', 'Hamilton');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 9 && s.adpos >= 1) {
              text(' ');
              link('Leave', 'Hamilton');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 10 && s.adpos >= 3) {
              text(' ');
              link('Leave', 'Hamilton', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 11 && s.adpos >= 1) {
              text(' ');
              link('return', 'Home');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 12 && s.adpos >= 4) {
              text(' ');
              link('return', 'MSmap');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 13 && s.adpos >= 5) {
              text(' ');
              link('return', 'Rpalace');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 14 && s.adpos >= 1) {
              text(' ');
              link('return', 'Whitehaven');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 15 && s.adpos >= 5 && s.adpos3 >= 1) {
              text(' ');
              action('return to Sewos Bend', () => {
                text(' ');
                goto('Maps');
                text(' ');
                addmins(60);
                text(' ');
                s.daycount += 10;
                text(' ');
                s.break = true;
                text(' ');
                s.music = 13;
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 16 && s.adpos >= 2) {
              text(' ');
              link('return', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 17) {
              text(' ');
              if (s.quest_smr === 16 && s.adpos >= 3) {
                text(' ');
                link('go!', 'M3Scaving', () => {
                  s.quest_smr = 17;
                  s.adpos = 0;
                });
                text(' ');
              }
              text('  ');
              if (s.quest_smr === 17) {
                text(' ');
                if (s.adpos2 === undefined) {
                  link('buy coffee', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">buy coffee</p>');
                }
                text(' ');
                if (s.adpos3 === undefined) {
                  link('charm', 'M3Scaving', () => {
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">charm</p>');
                }
                text(' ');
                if (s.adpos >= 3) {
                  text(' ');
                  link('go!', 'M3Scaving', () => {
                    s.quest_smr = 18;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (s.quest_smr === 18) {
                text(' ');
                if (s.adpos >= 1) {
                  text(' ');
                  if (s.adpos2 === undefined) {
                    link('talk about whitehaven', 'M3Scaving', () => {
                      s.adpos2 = 1;
                    });
                  } else {
                    html('<p class="usedpass">talk about whitehaven</p>');
                  }
                  text(' ');
                  if (s.adpos3 === undefined) {
                    link('charm', 'M3Scaving', () => {
                      s.adpos3 = 1;
                    });
                  } else {
                    html('<p class="usedpass">charm</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos >= 3) {
                  text(' ');
                  link('go!', 'M3Scaving', () => {
                    s.quest_smr = 19;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (s.quest_smr === 19) {
                text(' ');
                if (s.adpos >= 1) {
                  text(' ');
                  if (s.adpos3 === undefined) {
                    link('charm', 'M3Scaving', () => {
                      s.adpos3 = 1;
                    });
                  } else {
                    html('<p class="usedpass">charm</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos >= 3) {
                  text(' ');
                  link('go!', 'M3Scaving', () => {
                    s.quest_smr = 20;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (s.quest_smr === 20) {
                text(' ');
                if (s.adpos >= 4) {
                  text(' ');
                  link('Return to Crystal Heights', 'M3Scaving', () => {
                    s.quest_smr = 21;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('   ');
            }
            text(' ');
            if (s.m3scaving === 23) {
              text(' ');
              if (s.adpos === 2 && s.adpos2 !== 2) {
                text(' ');
                if (s.adpos2 === undefined) {
                  link('ask about relationships', 'M3Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">ask about relationships</p>');
                }
                text(' ');
                if (s.adpos3 === undefined) {
                  link('ask about chima', 'M3Scaving', () => {
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">ask about chima</p>');
                }
                text(' ');
                if (s.adpos4 === undefined) {
                  link('ask about aria', 'M3Scaving', () => {
                    s.adpos4 = 1;
                  });
                } else {
                  html('<p class="usedpass">ask about aria</p>');
                }
                text(' ');
                if (s.adpos5 === undefined) {
                  link('ask about childhood', 'M3Scaving', () => {
                    s.adpos5 = 1;
                  });
                } else {
                  html('<p class="usedpass">ask about childhood</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos >= 4) {
                text(' ');
                link('End dinner', 'Crystal', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 25 && s.adpos >= 13) {
              text(' ');
              link('Back', 'Rpalace');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 26) {
              text(' ');
              link('Back', 'Interact');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 27) {
              text(' ');
              link('Back', 'Barrow');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 28 && s.adpos >= 3) {
              text(' ');
              link('Leave', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 29 && s.adpos === 5) {
              text(' ');
              link('Leave', 'M3Scaving', () => {
                s.adpos = 6;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 29 && s.adpos >= 7) {
              text(' ');
              link('Leave', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 30 && s.adpos >= 1) {
              text(' ');
              link('Leave', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 31 && s.adpos >= 1) {
              text(' ');
              link('Return', 'Home');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 32 && s.adpos === 1 && s.open !== true) {
              text(' ');
              link('Return', 'M3Scaving', () => {
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 32 && s.adpos >= 12) {
              text(' ');
              link('Return', 'Watery');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 33) {
              text(' ');
              link('Return', 'Home');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 34) {
              text(' ');
              link('Leave', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 35) {
              text(' ');
              link('Leave', 'Home');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 36) {
              text(' ');
              if (s.adpos === 2) {
                link('Return', 'M3Scaving', () => {
                  s.adpos = 3;
                });
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">return</p>');
                link('Leave', 'MSmap');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 37 && s.adpos >= 2) {
              text(' ');
              link('Leave', 'House2');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 38 && s.adpos >= 4) {
              text(' ');
              link('Leave', 'Rpalace');
              text(' ');
            }
            text(' ');
            if (t.interact !== true && s.adpos !== 12) {
              text(' ');
              if (s.m3scaving === 39 && s.adpos >= 1) {
                text(' ');
                if (s.action2 !== true) {
                  link('interact (Virginia)', 'M3Scaving', () => {
                    s.adpos = 2;
                    s.action2 = true;
                    s.adpos4 = 0;
                  });
                } else {
                  html('<p class="usedpass">interact (Virginia)</p>');
                }
                text(' ');
                if (t.leiahere === true) {
                  text(' ');
                  if (s.action3 !== true) {
                    link('interact (Leia)', 'M3Scaving', () => {
                      s.adpos = 3;
                      s.action3 = true;
                      s.adpos4 = 0;
                    });
                  } else {
                    html('<p class="usedpass">interact (leia)</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (t.aihere === true) {
                  text(' ');
                  if (s.action4 !== true) {
                    link('interact (aisha)', 'M3Scaving', () => {
                      s.adpos = 4;
                      s.action4 = true;
                      s.adpos4 = 0;
                    });
                  } else {
                    html('<p class="usedpass">interact (aisha)</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (t.luihere === true) {
                  text(' ');
                  if (s.action5 !== true) {
                    link('interact (louisiana)', 'M3Scaving', () => {
                      s.adpos = 5;
                      s.action5 = true;
                      s.adpos4 = 0;
                    });
                  } else {
                    html('<p class="usedpass">interact (lou.)</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.action6 !== true) {
                  link('interact (Arizona)', 'M3Scaving', () => {
                    s.adpos = 6;
                    s.action6 = true;
                    s.adpos4 = 0;
                  });
                } else {
                  html('<p class="usedpass">interact (arizona)</p>');
                }
                text(' ');
                if (s.action2 === true && s.action6 === true) {
                  text(' ');
                  link('end ball', 'M3Scaving', () => {
                    s.adpos = 12;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.m3scaving === 40 && s.adpos >= 6) {
              text(' ');
              link('leave', 'Watery', () => {
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 41 && s.adpos >= 4) {
              text(' ');
              link('leave', 'Palace', () => {
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 42 && s.adpos >= 5) {
              text(' ');
              link('leave', 'Stokke');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 43 && s.adpos >= 5) {
              text(' ');
              link('leave', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 44 && s.adpos >= 12) {
              text(' ');
              link('leave', 'Rpalace');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 45) {
              text(' ');
              link('leave', 'TownHall');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 46 && s.adpos === 4) {
              text(' ');
              link('leave', 'Court');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 47 && s.adpos >= 1) {
              text(' ');
              link('leave', 'Home');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 48 && s.adpos >= 3) {
              text(' ');
              link('leave', 'Church');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 49 && s.adpos >= 0) {
              text(' ');
              link('leave', 'West', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 50 && s.adpos >= 2) {
              text(' ');
              link('leave', 'Heights');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 52 || (s.m3scaving === 51 && s.adpos >= 2)) {
              text(' ');
              link('leave', 'Pond');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 53 && s.adpos >= 3) {
              text(' ');
              link('leave', 'FactionNew');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 54) {
              text(' ');
              link('leave', 'Church');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 55) {
              text(' ');
              link('leave', 'Mos');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 56) {
              text(' ');
              if (s.adpos === 6 || (s.adpos === 5 && s.chance <= 0)) {
                text(' ');
                link('leave', 'Oasis');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 57 && s.adpos >= 1) {
              text(' ');
              link('leave', 'Church');
              text(' ');
            }
            text(' ');
            if (s.m3scaving === 58) {
              text(' ');
              if (s.wopos === 20) {
                link('return', 'Hamilton');
              }
              text(' ');
              if (s.wopos === 50) {
                text(' ');
                link('return', 'Docks');
              }
              text(' ');
              if (s.wopos === 25) {
                link('return', 'Reds');
              }
              text(' ');
              if (s.wopos === 70) {
                link('return', 'Stokke');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (s.m3scaving === 2 && s.adpos >= 5) {
              el('div', { class: 'interactbox' }, () => {
                el('center', {}, () => {
                  html('<strong>AFFECTION (Mordecai Adler)</strong><br>');
                  el('progress', { value: String(s.disp_mord), max: '20' });
                });
              });
            } else if ((s.m3scaving >= 16 && s.m3scaving <= 23) || s.m3scaving === 25) {
              el('div', { class: 'interactbox' }, () => {
                el('center', {}, () => {
                  html('<strong>AFFECTION (Arizona Adler)</strong><br>');
                  el('progress', { value: String(s.arizonasay), max: '50' });
                });
              });
            } else if (s.m3scaving === 54) {
              el('div', { class: 'interactbox' }, () => {
                el('center', {}, () => {
                  html('<strong>MILITIA EXPERIENCE</strong><br>');
                  el('progress', { value: String(s.cathmilxp), max: '75' });
                });
              });
            } else {
              text(' ');
              include('InteractStart');
              text(' ');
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
