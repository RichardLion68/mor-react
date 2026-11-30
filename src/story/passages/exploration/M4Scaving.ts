// Migrated from Twine passage "M4Scaving" (tags: gray nobr no-transition menu).
import { el, hovertip, html, image, include, link, print, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'M4Scaving', tags: ['gray', 'nobr', 'no-transition', 'menu'] };

export default function p_M4Scaving() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          t.nogo = true;
          t.nospells = true;
          if (t.ariahere === true && s.quest_aria >= 30 && s.quest_aria <= 98) {
            text(' ');
            t.ariach = true;
            text(' ');
          }
          t.nomenu = true;
          el('div', { class: 'headsign' }, () => {
            if (s.m4scaving === 1) {
              text("warrior's monument");
            }
            text(' ');
            if (s.m4scaving === 2) {
              text('odensborg');
            }
            text(' ');
            if (s.m4scaving === 3) {
              text('kanji gardens');
            }
            text(' ');
            if (s.m4scaving === 4) {
              text("SLOPPY MOE'S BAR");
            }
            text(' ');
            if (s.m4scaving === 5) {
              text('wright building');
            }
            text(' ');
            if (s.m4scaving === 6) {
              text('Review of ');
              show(s.npc.av55.girlname, '$npc.av55.girlname');
            }
            text(' ');
            if (s.m4scaving === 7) {
              text('Odensborg');
            }
            text(' ');
            if (s.m4scaving === 8) {
              show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
            }
            text(' ');
            if (s.m4scaving === 9) {
              text('Marston fort');
            }
            text(' ');
            if (s.m4scaving === 10) {
              text('bondage room');
            }
            text(' ');
            if (s.m4scaving === 11) {
              text('the office');
            }
            text(' ');
            if (s.m4scaving === 12) {
              text('historical society');
            }
            text(' ');
            if (s.m4scaving === 13) {
              text('hamilton square');
            }
            text(' ');
            if (s.m4scaving === 14) {
              text('wernadskiy mansion');
            }
            text(' ');
            if (s.m4scaving === 15) {
              text('palace district');
            }
            text(' ');
            if (s.m4scaving === 16) {
              if (s.adpos <= 0) {
                text('red river');
              } else {
                text('kahill river');
              }
            }
            text(' ');
            if (s.m4scaving === 17) {
            }
            text(' ');
            if (s.m4scaving === 18) {
              text('red river basin');
            }
            text(' ');
            if (s.m4scaving === 19) {
              text("sultan's cup");
            }
            text(' ');
            if (s.m4scaving === 20) {
              text('celior forest');
            }
            text(' ');
            if (s.m4scaving === 21) {
              text('the great city');
            }
            text(' ');
            if (s.m4scaving === 22) {
              text('the gallery');
            }
            text(' ');
            if (s.m4scaving === 23) {
              text('the camp');
            }
            text(' ');
            if (s.m4scaving === 24) {
              text('the great temple');
            }
            text(' ');
            if (s.m4scaving === 25) {
              text('the camp');
            }
            text(' ');
            if (s.m4scaving === 26) {
              text("gritter's cove");
            }
            text(' ');
            if (s.m4scaving === 27) {
              text('wernadskiy mansion');
            }
            text(' ');
            if (s.m4scaving === 28) {
              text('le yard');
            }
            text(' ');
            if (s.m4scaving === 29) {
              text('the golden dragon');
            }
            text(' ');
            if (s.m4scaving === 30) {
              text('the office');
            }
            text(' ');
            if (s.m4scaving === 31 || s.m4scaving === 32 || s.m4scaving === 34) {
              text("doctor's hall");
            }
            text(' ');
            if (s.m4scaving === 35 || s.m4scaving === 36) {
              text('the catacombs');
            }
            text(' ');
            if (s.m4scaving === 37) {
              text('medicine ward');
            }
            text(' ');
            if (s.m4scaving === 38) {
              text('celior forest');
            }
          });
          include('M4ScavingTexts');
        });
        el('div', { class: 'pic' }, () => {
          if (s.m4scaving === 1) {
            text(' ');
            if (t.valkhere === true) {
              text(' ');
              if (s.npc.av55.armorwear === 'none' && s.npc.av55.wear === 'naked') {
                text(' ');
                image(s.imgpath + 'Exterior/warriorm_valknude.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Exterior/warriorm_valk.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/warriorm.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 2) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aes1.jpg');
              text(' ');
            } else if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aes1b.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/aes1c.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 3) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aes5.jpg');
              text(' ');
            } else if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aes6.jpg');
              text(' ');
            } else if (s.adpos === 2) {
              text(' ');
              if (s.adpos5 === undefined) {
                text(' ');
                if (s.adpos4 !== 1) {
                  text(' ');
                  image(s.imgpath + 'qpics/aes7.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/aes7b.jpg');
                  text(' ');
                }
                text(' ');
              } else if (s.adpos5 === 1 || t.failedcrystal === true) {
                text(' ');
                image(s.imgpath + 'qpics/aes7c.jpg');
                text(' ');
              } else if (s.adpos5 === 2 || t.savecrystal === true) {
                text(' ');
                image(s.imgpath + 'qpics/aes7d.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos === 3) {
              text(' ');
              if (s.action8 !== true) {
                text(' ');
                image(s.imgpath + 'qpics/aes8.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/aes8b.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/aes9.jpg');
              text(' ');
            } else if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/aes10.jpg');
              text(' ');
            } else if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/aes11.jpg');
              text(' ');
            } else if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/aes12.jpg');
              text(' ');
            } else if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/aes13.jpg');
              text(' ');
            } else {
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 4) {
            text(' ');
            if (s.quest_aes3 === 2) {
              text(' ');
              image(s.imgpath + 'qpics/aes15.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/moes.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 5) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aes16.jpg');
              text(' ');
            } else if (s.adpos <= 2) {
              text(' ');
              image(s.imgpath + 'qpics/aes17.jpg');
              text(' ');
            } else if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/aes17b.jpg');
              text(' ');
            } else if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/aes18.jpg');
              text(' ');
            } else if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/aes19.jpg');
              text(' ');
            } else if (s.adpos === 6) {
              text(' ');
              if (s.chance >= 1) {
                text(' ');
                image(s.imgpath + 'qpics/aes20.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/aes20b.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/aes21.jpg');
              text(' ');
            } else if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/aes22.jpg');
              text(' ');
            } else if (s.adpos === 9) {
              text(' ');
              image(s.imgpath + 'qpics/aes23.jpg');
              text(' ');
            } else if (s.adpos === 10 || s.adpos === 11) {
              text(' ');
              image(s.imgpath + 'qpics/aes24.jpg');
              text(' ');
            } else if (s.adpos === 15) {
              text(' ');
              image(s.imgpath + 'qpics/aes25.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 6) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aes26.jpg');
              text(' ');
            } else if (s.adpos === 1 || s.adpos === 2) {
              text(' ');
              if (t.valknude === true) {
                text(' ');
                image(s.imgpath + 'qpics/aes27b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/aes27.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos >= 3) {
              text(' ');
              image(s.imgpath + 'qpics/aes28.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 7) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/aes29.jpg');
                text('  ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/aes29b.jpg');
                text('  ');
              }
              text(' ');
            } else if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aes30.jpg');
              text('  ');
            } else if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/aes30b.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 8) {
            text(' ');
            if (t.dark >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/aes31b.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/aes31.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 9) {
            text(' ');
            image(s.imgpath + 'qpics/marstonf.jpg');
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 10) {
            text(' ');
            image(s.imgpath + 'qpics/connorno.jpg');
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 11) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro20.jpg');
              text(' ');
            } else if (s.adpos === 1 || s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/bro21.jpg');
              text(' ');
            } else if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro22.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 12) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              if (s.mcwear === 'suit') {
                text(' ');
                image(s.imgpath + 'qpics/bro23.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/bro23b.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos === 1) {
              text(' ');
              if (s.mcwear === 'suit') {
                text(' ');
                image(s.imgpath + 'qpics/bro24.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/bro24b.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro25.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 13) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro26.jpg');
              text(' ');
            } else if (s.adpos === 1) {
              text(' ');
              if (t.dunhamhere === true) {
                text(' ');
                image(s.imgpath + 'qpics/bro27dunham.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/bro27.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro28.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 14) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro29.jpg');
              text(' ');
            } else if (s.adpos === 1) {
              text(' ');
              if (t.dunhamhere === true) {
                text(' ');
                image(s.imgpath + 'qpics/bro30dunham.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/bro30.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro31.jpg');
              text(' ');
            } else if (s.adpos === 3 || s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/bro32.jpg');
              text(' ');
            } else if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/bro33.jpg');
              text(' ');
            } else if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/bro34.jpg');
              text(' ');
            } else if (s.adpos === 7 || s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/bro35.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/bro36.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 15 || (s.m4scaving === 27 && s.adpos >= 4)) {
            text(' ');
            if (t.dunhamhere === true) {
              text(' ');
              image(s.imgpath + 'qpics/bro37dunham.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/bro37.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 16) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'Exterior/gritters0.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'Exterior/gritters1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'Exterior/gritters2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 3) {
              text(' ');
              if (s.daycount >= 60 && s.daycount <= 200) {
                text(' ');
                image(s.imgpath + 'Exterior/gritters_town.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Exterior/gritters_townnight.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.m4scaving === 18) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro38.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/bro39.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro40.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3 || s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/bro41.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/bro42.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6 || s.adpos === 7 || s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/bro43.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text(' ');
              image(s.imgpath + 'qpics/bro44.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 10 || s.adpos === 11) {
              text(' ');
              image(s.imgpath + 'qpics/bro45.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 12) {
              text(' ');
              image(s.imgpath + 'qpics/bro46.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 13) {
              text(' ');
              image(s.imgpath + 'qpics/bro47.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 19) {
            text(' ');
            if (s.adpos <= 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro48.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/bro49.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/bro50.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 20) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro51.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/bro52.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro53.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/bro54.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              if (s.action === 0) {
                text(' ');
                image(s.imgpath + 'qpics/bro55.jpg');
                text(' ');
              } else if (s.action === 1) {
                text(' ');
                image(s.imgpath + 'qpics/bro56.jpg');
                text(' ');
              } else if (s.action === 2) {
                text(' ');
                image(s.imgpath + 'qpics/bro57.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/bro58.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/bro59.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/bro60.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/bro61.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text(' ');
              image(s.imgpath + 'qpics/bro63.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 21) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro64.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/bro65.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2 || s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/bro66.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/bro68.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/bro69.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/bro70.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              if (s.adpos3 === 2) {
                text(' ');
                image(s.imgpath + 'qpics/bro71b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/bro71.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/bro72.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text(' ');
              image(s.imgpath + 'qpics/bro73.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 10) {
              text(' ');
              image(s.imgpath + 'qpics/bro74.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 11) {
              text(' ');
              image(s.imgpath + 'qpics/bro75.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 22) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro76.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/bro77.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro78.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/bro79.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/bro80.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/bro80b.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos >= 5) {
              text(' ');
              image(s.imgpath + 'qpics/bro81.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 23) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro82.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/bro83.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro84.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 24) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro85.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/bro86.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro87.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/bro87b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/bro88.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/bro89.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/bro90.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/bro91.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/bro92.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text(' ');
              image(s.imgpath + 'qpics/bro93.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 10) {
              text(' ');
              image(s.imgpath + 'qpics/bro94.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 11) {
              text(' ');
              image(s.imgpath + 'qpics/bro95.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 12) {
              text(' ');
              image(s.imgpath + 'qpics/bro96.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 13) {
              text(' ');
              image(s.imgpath + 'qpics/bro97.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 25) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro98.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/bro99.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro100.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/bro101.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 26) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro102.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/bro103.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 27) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro104.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1 && s.adpos <= 3) {
              text(' ');
              image(s.imgpath + 'qpics/bro105.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 28) {
            text(' ');
            if (s.adpos === 0 || s.adpos === 1 || s.adpos >= 4) {
              text(' ');
              image(s.imgpath + 'qpics/bro106.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/bro107.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/bro108.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 29) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro109.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 || s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/bro110.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2 && s.adpos <= 5) {
              text(' ');
              image(s.imgpath + 'qpics/bro111.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 30) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/bro112.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/bro113.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 31) {
            text(' ');
            if (s.adpos <= 1) {
              text(' ');
              image(s.imgpath + 'qpics/doc1.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/doc2.jpg');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.m4scaving === 32) {
            text('  ');
            if (s.adpos === 0 && s.nsfw === undefined) {
              text(' ');
              if (t.shownoble === true) {
                text(' ');
                image(s.imgpath + 'qpics/docnoble.jpg');
                text(' ');
              } else {
                text(' ');
                if (s.femevent === true) {
                  text(' ');
                  if (s.lossroll <= 2) {
                    text(' ');
                    if (t.opdirect === true) {
                      text(' ');
                      image(s.imgpath + 'qpics/docfem1op.jpg');
                      text(' ');
                    } else if (t.sexoffer1 === true) {
                      text(' ');
                      if (s.event === 1) {
                        text(' ');
                        image(s.imgpath + 'qpics/docfem1sex.jpg');
                        text(' ');
                      } else if (s.event === 2) {
                        text(' ');
                        image(s.imgpath + 'qpics/docfem1sexcum.jpg');
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'qpics/docfem1.jpg');
                      text(' ');
                    }
                    text(' ');
                  } else if (s.lossroll <= 4) {
                    text(' ');
                    if (t.opdirect === true) {
                      text(' ');
                      image(s.imgpath + 'qpics/docfem2op.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'qpics/docfem2.jpg');
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.opdirect === true) {
                      text(' ');
                      image(s.imgpath + 'qpics/docfem3op.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'qpics/docfem3.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.opdirect === true) {
                    text(' ');
                    image(s.imgpath + 'qpics/docmale1op.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'qpics/docmale1.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('   ');
            if (s.adpos === 1) {
              text(' ');
              t.ranp = random(1, 3);
              text(' ');
              if (s.action <= 2 || s.action === 56) {
                text(' ');
                if (s.faction.ikaanos.corruption <= 89) {
                  text(' ');
                  image(s.imgpath + 'qpics/docsoc' + t.ranp + '.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/docsoc' + t.ranp + 'b.jpg');
                  text(' ');
                }
                text(' ');
              } else if (s.action <= 4) {
                text(' ');
                if (s.faction.ikaanos.corruption <= 89) {
                  text(' ');
                  image(s.imgpath + 'qpics/docnurse.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/docnurseb.jpg');
                  text(' ');
                }
                text(' ');
              } else if (s.action === 5) {
                text(' ');
                image(s.imgpath + 'qpics/docnurse2.jpg');
                text(' ');
              } else if (s.action === 6) {
                text(' ');
                image(s.imgpath + 'qpics/docnurse3.jpg');
                text(' ');
              }
              text(' ');
            }
            text('   ');
            if (s.adpos === 2 && s.nsfw === undefined) {
              text(' ');
              if (t.teach === true) {
                text(' ');
                image(s.imgpath + 'qpics/docteach.jpg');
                text(' ');
              } else if (t.birth === true) {
                text(' ');
                image(s.imgpath + 'qpics/docbirth.jpg');
                text(' ');
              } else {
                text(' ');
                if (t.a1 >= 1) {
                  text(' ');
                  if (s.adpos2 === 0 || s.adpos2 === 3) {
                    text(' ');
                    if (s.lossroll <= 2) {
                      text(' ');
                      image(s.imgpath + 'qpics/docexam1.jpg');
                      text(' ');
                    } else if (s.lossroll <= 4) {
                      text(' ');
                      image(s.imgpath + 'qpics/docexam2.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'qpics/docexam3.jpg');
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.lossroll <= 2) {
                      text(' ');
                      image(s.imgpath + 'qpics/docexam1b.jpg');
                      text(' ');
                    } else if (s.lossroll <= 4) {
                      text(' ');
                      image(s.imgpath + 'qpics/docexam2b.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'qpics/docexam3b.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.femevent === true) {
                    text(' ');
                    if (s.lossroll <= 2) {
                      text(' ');
                      if (t.opdirect === true) {
                        text(' ');
                        image(s.imgpath + 'qpics/docfem1bop.jpg');
                        text(' ');
                      } else {
                        text(' ');
                        image(s.imgpath + 'qpics/docfem1b.jpg');
                        text(' ');
                      }
                      text(' ');
                    } else if (s.lossroll <= 4) {
                      text(' ');
                      if (t.opdirect === true) {
                        text(' ');
                        image(s.imgpath + 'qpics/docfem2bop.jpg');
                        text(' ');
                      } else {
                        text(' ');
                        image(s.imgpath + 'qpics/docfem2b.jpg');
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (t.opdirect === true) {
                        text(' ');
                        image(s.imgpath + 'qpics/docfem3bop.jpg');
                        text(' ');
                      } else {
                        text(' ');
                        image(s.imgpath + 'qpics/docfem3b.jpg');
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.opdirect === true) {
                      text(' ');
                      image(s.imgpath + 'qpics/docmale1bop.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'qpics/docmale1b.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('   ');
            if (s.adpos === 3) {
              text(' ');
              t.ranp = random(1, 3);
              text(' ');
              if (s.adpos2 <= 1) {
                text(' ');
                image(s.imgpath + 'qpics/docres' + t.ranp + '.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/docresfin' + t.ranp + '.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.adpos === 4) {
              text(' ');
              if (t.ran2 === 98) {
                text(' ');
                image(s.imgpath + 'qpics/saf1.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/docend.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text('   ');
          if (s.m4scaving === 34) {
            text(' ');
            t.ranp = random(1, 2);
            text(' ');
            image(s.imgpath + 'qpics/doccouncil' + t.ranp + '.jpg');
            text(' ');
          }
          text('  ');
          if (s.m4scaving === 35) {
            text(' ');
            if (s.adpos <= 3) {
              text(' ');
              image(s.imgpath + 'qpics/saf2.jpg');
              text(' ');
            }
            text(' ');
            if (s.nsfw === undefined) {
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                image(s.imgpath + 'qpics/saf3.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos === 5 || s.adpos === 7) {
                text(' ');
                image(s.imgpath + 'qpics/saf4.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                image(s.imgpath + 'qpics/saf5.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
          }
          text('  ');
          if (s.m4scaving === 36) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/saf6.jpg');
              text(' ');
            }
            text(' ');
            if (s.nsfw === undefined) {
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                image(s.imgpath + 'qpics/saf7.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                image(s.imgpath + 'qpics/saf8.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/saf9.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/saf10.jpg');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.m4scaving === 37) {
            text(' ');
            if (s.adpos <= 2) {
              text(' ');
              image(s.imgpath + 'qpics/docscav1.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/docscav1b.jpg');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.m4scaving === 38) {
            text(' ');
            if (t.cave === true) {
              text(' ');
              image(s.imgpath + 'Exterior/gemstonecave.jpg');
              text(' ');
            } else if (t.raiders === true) {
              text(' ');
              image(s.imgpath + 'qpics/docscav2raiders.jpg');
              text(' ');
            } else if (t.losttown === true) {
              text(' ');
              image(s.imgpath + 'qpics/docscav2losttown.jpg');
              text(' ');
            } else if (t.outpost === true) {
              text(' ');
              image(s.imgpath + 'qpics/docscav2outpost.jpg');
              text(' ');
            } else if (t.darkness >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/docscav2dark.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/docscav2.jpg');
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
            if (s.m4scaving === 1 && s.adpos !== 1) {
              link('Read inscription', 'M4Scaving', () => {
                s.adpos = 1;
              });
            }
            text(' ');
            if (s.m4scaving === 2) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('You need any help around here?', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Alright', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 3) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 1;
                  s.music = 13;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('begin journey', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 && s.adpos4 !== 1) {
                text(' ');
                link('set up camp', 'M4Scaving', () => {
                  s.adpos = 2;
                  s.adpos4 = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 2 && s.adpos <= 4 && s.adpos4 === 1) {
                text(' ');
                if (s.adpos5 === undefined) {
                  html('<p class="usedpass">set up camp</p>');
                  link('ignore', 'M4Scaving', () => {
                    s.adpos5 = 1;
                  });
                  text(' ');
                  link('give the girl a break', 'M4Scaving', () => {
                    s.adpos5 = 2;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (s.adpos === 3 && s.action8 !== true) {
                    text(' ');
                    link('cum!', 'M4Scaving', () => {
                      s.action8 = true;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    if (s.adpos2 !== 1 && s.crystalspec === undefined) {
                      link('Crystal (fuck)', 'M4Scaving', () => {
                        s.adpos = 3;
                        s.adpos2 = 1;
                      });
                    } else {
                      html('<p class="usedpass">crystal (fuck)</p>');
                    }
                    text(' ');
                    if (s.adpos3 !== 1) {
                      link('Crystal (interact)', 'M4Scaving', () => {
                        s.adpos = 4;
                        s.adpos3 = 1;
                      });
                    } else {
                      html('<p class="usedpass">crystal (interact)</p>');
                    }
                    text(' ');
                    link('continue journey', 'M4Scaving', () => {
                      s.adpos = 5;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('approach site', 'M4Scaving', () => {
                  s.adpos = 6;
                  s.break = true;
                  s.music = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                html('<p class="usedpass">approach site</p>');
                link('fight!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 25;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('start building project', 'M4Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 4 && s.chance <= 0) {
              text(' ');
              link('ask again', 'M4Scaving');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 4 && s.quest_aes3 === 2 && s.adpos === 0) {
              html('<p class="usedpass">ask again</p>');
              if (s.cash >= 50) {
                link("Here's some coin", 'M4Scaving', () => {
                  s.adpos = 1;
                  s.cash -= 50;
                });
              } else {
                html('<p class="usedpass">Insufficient funds</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 5) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('looking for someone', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              } else if (s.adpos === 1) {
                html('<p class="usedpass">looking for someone</p>');
                link('I said I was looking for someone', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              } else if (s.adpos === 2) {
                text(' ');
                link('attack!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 26;
                });
                text(' ');
              } else if (s.adpos === 3) {
                text(' ');
                link('search building', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              } else if (s.adpos === 4) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              } else if (s.adpos === 5) {
                html('<p class="usedpass">continue</p>');
                link('overpower (STR)!', 'M4Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              } else if (s.adpos === 6) {
                text(' ');
                if (s.chance >= 1) {
                  text(' ');
                  link('leave building', 'M4Scaving', () => {
                    s.adpos = 7;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('leave', 'Marston');
                  text(' ');
                }
                text(' ');
              } else if (s.adpos === 7) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              } else if (s.adpos === 8) {
                html('<p class="usedpass">continue</p>');
                if (s.adpos2 !== 1) {
                  link('Why did you leave Odensborg?', 'M4Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">why did you leave odensborg?</p>');
                }
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 9;
                });
                text(' ');
              } else if (s.adpos === 9) {
                text(' ');
                link('I could take her in', 'M4Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
                link('Send her away', 'M4Scaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              } else if (s.adpos === 15) {
                text(' ');
                link('leave', 'Marston');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 6) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('bring the valkyria', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              } else if (s.adpos === 1) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              } else if (s.adpos === 2) {
                html('<p class="usedpass">continue</p>');
                link('end review', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 7) {
              text(' ');
              if (s.adpos2 !== 1 && t.mcmelee === true && t.mclowarm === true && s.followers <= 0) {
                text(' ');
                link('challenge!', 'M4Scaving', () => {
                  s.adpos2 = 1;
                });
                text(' ');
              }
              text(' ');
              if ((s.adpos2 !== 1 && t.mcmelee !== true) || t.mclowarm !== true) {
                text(' ');
                link('refresh armament', 'M4Scaving');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 8) {
              text(' ');
              if (s.chance <= 0) {
                text(' ');
                link('continue tracking', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 9) {
              text(' ');
              if (s.adpos === 0 && s.cash >= t.req && s.marspro === undefined) {
                link('Pay protection fee', 'M4Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 0 && s.cash < t.req) {
                html('<p class="usedpass">Insufficient funds!</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 11) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('sit', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">sit</p>');
                link('study map', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 12) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link("Okay, I'll wait", 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Okay, I\'ll wait</p>');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 13) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('sloppy work, stacey', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.m4scaving === 14) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('enter', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">enter</p>');
                link('greet girl', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('answer politely', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link('charm', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3 || s.adpos === 4) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                html('<p class="usedpass">continue</p>');
                link('how did you find out about us?', 'M4Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('what was my brother looking for?', 'M4Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                html('<p class="usedpass">what was my brother looking for?</p>');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                html('<p class="usedpass">continue</p>');
                link('might come in handy', 'M4Scaving', () => {
                  s.adpos = 9;
                });
                text(' ');
                link('no need', 'M4Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 15) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link("we'll be fine", 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('we have to be careful', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 16) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (s.cash >= t.price) {
                  link('depart!', 'M4Scaving', () => {
                    s.adpos = 1;
                    s.cash -= t.price;
                  });
                } else {
                  html('<p class="usedpass">insufficent funds!</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">depart!</p>');
                if (t.fight !== true) {
                  link('continue journey', 'M4Scaving', () => {
                    s.adpos = 2;
                  });
                }
                text(' ');
                if (t.tprice >= 1) {
                  text(' ');
                  if (s.cash >= t.tprice) {
                    link('buy goods', 'M4Scaving', () => {
                      s.btgoods = 1;
                    });
                    text(' ');
                  } else {
                    html('<p class="usedpass">Insufficient funds!</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (t.fish === true) {
                  text(' ');
                  link('fish!', 'M4Scaving', () => {
                    s.tfish = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (t.scav === true) {
                  text(' ');
                  link('scavenge wreck', 'M4Scaving', () => {
                    s.tscav = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (t.fight === true) {
                  text(' ');
                  link('Defend yourselves!', 'CombatRoom', () => {
                    s.combat = 197;
                    s.piratego = random(1, 5);
                    s.piratefight = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('continue journey', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 18) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('board ship', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('interact (Kateryna)', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">interact (kateryna)</p>');
                link('flirt (charm)', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link('talk (casual)', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3 || s.adpos === 4) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                html('<p class="usedpass">continue</p>');
                link('side with stacey', 'M4Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
                link('side with kateryna', 'M4Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
                link('remain netural', 'M4Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6 || s.adpos === 7 || s.adpos === 8 || s.adpos === 9) {
                text(' ');
                if (s.adpos !== 9) {
                  link('interact (bohdan)', 'M4Scaving', () => {
                    s.adpos = 9;
                  });
                } else {
                  html('<p class="usedpass">interact (bohdan)</p>');
                }
                text(' ');
                link('continue journey', 'M4Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 10) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 11) {
                html('<p class="usedpass">continue</p>');
                if (s.chance >= 1) {
                  link("continue to gritter's cove", 'M4Scaving', () => {
                    s.adpos = 13;
                  });
                } else {
                  link('fight', 'CombatRoom', () => {
                    s.combat = 199;
                    s.neen = 53;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 12) {
                text(' ');
                link("continue to gritter's cove", 'M4Scaving', () => {
                  s.adpos = 13;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 19) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('okay, thanks!', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                if (s.cash >= 500) {
                  link('order something expensive for the party', 'M4Scaving', () => {
                    s.adpos = 2;
                  });
                } else {
                  html('<p class="usedpass">order something extra (insufficient funds!)</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                if (s.adpos2 !== 1) {
                  link('interact (kateryna)', 'M4Scaving', () => {
                    s.adpos = 3;
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">interact (Kateryna)</p>');
                }
                text(' ');
                if (s.adpos3 !== 1) {
                  link('interact (yuriy)', 'M4Scaving', () => {
                    s.adpos = 4;
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">interact (yuriy)</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 20) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('how are we going to find the camp?', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">how are we going to find the camp?</p>');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                if (s.adpos2 !== 1) {
                  link('open', 'M4Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">open</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">open</p>');
                link('enter baltak valley', 'M4Scaving', () => {
                  s.adpos = 4;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                  s.action = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.action === 0) {
                  text(' ');
                  if (s.adpos2 !== 1) {
                    link('investigate tents', 'M4Scaving', () => {
                      s.adpos2 = 1;
                      s.action = 1;
                    });
                  } else {
                    html('<p class="usedpass">investigate tents</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.action === 1) {
                  text(' ');
                  if (s.adpos3 !== 1) {
                    link('investigate notes', 'M4Scaving', () => {
                      s.adpos3 = 1;
                      s.action = 2;
                    });
                  } else {
                    html('<p class="usedpass">investigate tents</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.quest_bro === 40 && s.action === 0) {
                  text(' ');
                  link('investigate area', 'M4Scaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('return', 'M4Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                html('<p class="usedpass">investigate tents</p>');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('fight!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 54;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text(' ');
                link('return and set up camp', 'Camp', () => {
                  s.action2 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                link('continue', 'Maps', () => {
                  s.wopos = 180;
                  s.break = true;
                  s.music = 24;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 21) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('search camp', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">search camp</p>');
                if (s.adpos2 !== 1) {
                  link('take loot', 'M4Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">take loot</p>');
                }
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">continue</p>');
                link('follow girls to river', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
                link('wait 2 hours', 'M4Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('join girls', 'M4Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
                link('leave girls and wait 2 hours', 'M4Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                if (s.adpos3 === 0) {
                  text(' ');
                  link('interact casually', 'M4Scaving', () => {
                    s.adpos3 = 1;
                  });
                  text(' ');
                  link('interact romantically', 'M4Scaving', () => {
                    s.adpos3 = 2;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text(' ');
                link('investigate sounds', 'M4Scaving', () => {
                  s.adpos = 9;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                link('fight!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 55;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 10) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 22) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('good job', 'M4Scaving', () => {
                  s.adpos = 2;
                  s.music = 5;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('investigate murals', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">investigate murals</p>');
                link('investigate strange tech', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.tech >= 80) {
                  text(' ');
                  if (s.adpos2 === 0) {
                    link('take core', 'M4Scaving', () => {
                      s.adpos2 = 1;
                    });
                    text(' ');
                  } else {
                    html('<p class="usedpass">take core</p>');
                  }
                }
                text(' ');
                link('search rest of gallery', 'M4Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                html('<p class="usedpass">search rest of gallery</p>');
                link('take loot', 'M4Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 23) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('sneak closer', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">sneak closer</p>');
                link('fight!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 56;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 24) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('head toward entrance', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">head toward entrance</p>');
                link('enter temple', 'M4Scaving', () => {
                  s.adpos = 2;
                  s.music = 5;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">continue</p>');
                link('move forward', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('we must continue (Persuade)', 'M4Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                html('<p class="usedpass">we must continue</p>');
                link('put the gun down!', 'M4Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('move forward', 'M4Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                html('<p class="usedpass">move forward</p>');
                link('who are you?', 'M4Scaving', () => {
                  s.adpos = 9;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                link('continue', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 57;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 10 || s.adpos === 11 || s.adpos === 12) {
                text(' ');
                if (s.adpos2 !== 1) {
                  link('approach monster', 'M4Scaving', () => {
                    s.adpos = 11;
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">approach monster</p>');
                }
                text(' ');
                if (s.adpos3 !== 1) {
                  link('take loot', 'M4Scaving', () => {
                    s.adpos = 12;
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">take loot</p>');
                }
                text(' ');
                if (s.adpos2 === 1 && s.adpos3 === 1) {
                  text(' ');
                  link('continue', 'M4Scaving', () => {
                    s.adpos = 13;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 25) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('respond casually', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('respond dominantly', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 2) {
                text(' ');
                link('end night', 'Camp', () => {
                  s.action2 = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 26) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 27) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('about the ambush?', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('sounds good', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link("you're a liar!", 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 || s.adpos === 3) {
                text(' ');
                link('leave', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 28) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('What is it?', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">what is it?</p>');
                link('comfort', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('life is tough, get used to it', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 2 && s.adpos <= 3) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 29) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('sit at table', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">sit at table</p>');
                link('what about Myroslav', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                html('<p class="usedpass">continue</p>');
                link('we have an agreement', 'M4Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
                link('no agreement', 'M4Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 30) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('serve water', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('serve wine', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 2) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">continue</p>');
                link('first wavers', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
                link('alien civilization', 'M4Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 31) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('begin!', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (t.suc === true) {
                html('<p class="usedpass">begin!</p>');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 32) {
              text(' ');
              if (s.adpos2 === 0 && (s.adpos === 0 || s.adpos === 2)) {
                text(' ');
                link(
                  () => show('' + t.act1, '""+_act1'),
                  'M4Scaving',
                  () => {
                    s.adpos2 = 1;
                  },
                );
                text(' ');
                if (t.act2 === 'Astrah bot' && s.doccash <= 199999) {
                  html('<p class="usedpass">astrah (treasury low!)</p>');
                } else {
                  text(' ');
                  link(
                    () => show('' + t.act2, '""+_act2'),
                    'M4Scaving',
                    () => {
                      s.adpos2 = 2;
                    },
                  );
                  text(' ');
                }
                text(' ');
                link(
                  () => show('' + t.act3, '""+_act3'),
                  'M4Scaving',
                  () => {
                    s.adpos2 = 3;
                  },
                );
                text(' ');
                if (t.change === true) {
                  link('change diagnosis', 'M4Scaving', () => {
                    s.adpos2 = 4;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                if (s.adpos2 !== 1 && s.action !== 5) {
                  link('socialize', 'M4Scaving', () => {
                    s.adpos2 = 1;
                    s.action = 1;
                  });
                } else {
                  html('<p class="usedpass">socialize</p>');
                }
                text(' ');
                if (s.adpos3 !== 1 && s.action !== 5) {
                  link('Self-promote', 'M4Scaving', () => {
                    s.adpos3 = 1;
                    s.action = 2;
                  });
                } else {
                  html('<p class="usedpass">Self-promote</p>');
                }
                text(' ');
                if (s.adpos6 !== 1 && s.action !== 5) {
                  link('drink coffee', 'M4Scaving', () => {
                    s.adpos6 = 1;
                    s.action = 56;
                  });
                } else {
                  html('<p class="usedpass">drink coffe</p>');
                }
                text(' ');
                if (s.hascummed2 !== true) {
                  text(' ');
                  if (s.adpos4 !== 1) {
                    link('nurses (interact)', 'M4Scaving', () => {
                      s.adpos4 = 1;
                      s.action = 3;
                    });
                  } else {
                    html('<p class="usedpass">nurses (interact)</p>');
                    if (s.adpos5 !== 1) {
                      link('nurses (corrupt)', 'M4Scaving', () => {
                        s.adpos5 = 1;
                        s.action = 4;
                      });
                    } else {
                      html('<p class="usedpass">nurses (corrupt)</p>');
                    }
                    text(' ');
                    if (s.action !== 5) {
                      text(' ');
                      if (s.hascummed !== true) {
                        text(' ');
                        if (s.docnursecor >= 50) {
                          link('fuck nurses', 'M4Scaving', () => {
                            s.action = 5;
                          });
                        } else {
                          html('<p class="usedpass">fuck nur. (cor 50+)</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (s.action !== 6) {
                        link('continue', 'M4Scaving', () => {
                          s.action = 6;
                        });
                      } else {
                        html('<p class="usedpass">continue</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.docresexp >= t.maxres && s.adpos === 3) {
                text(' ');
                link('present research', 'M4Scaving', () => {
                  s.adpos2 = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.doccouncil === 0) {
                  text(' ');
                  link('attend meeting', 'M4Scaving', () => {
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                    s.adpos4 = 0;
                    s.m4scaving = 34;
                  });
                  text(' ');
                } else if (t.ran2 === 98) {
                  text(' ');
                  link('sure', 'M4Scaving', () => {
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.m4scaving = 35;
                  });
                  text(' ');
                  link("I'm busy (end shift and return home)", 'Home', () => {
                    s.comesfromdoc = true;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('end shift', 'Doctors', () => {
                    s.action = 0;
                    s.endshift = true;
                  });
                  text(' ');
                  link('end shift and return home', 'Home', () => {
                    s.comesfromdoc = true;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 34) {
              text(' ');
              if (s.adpos === 0) {
                html('<p class="usedpass">attend meeting</p>');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('abstain vote', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 35) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('i enjoy it', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link("i don't like it", 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 2) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">continue</p>');
                link('enter door', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('i will help you', 'M4Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
                link('this is sick!', 'M4Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 36) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('enter room', 'M4Scaving', () => {
                  s.adpos = 1;
                  s.music = 14;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">enter room</p>');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('about the data', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">about the data</p>');
                link('talk to girl?', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 37) {
              text(' ');
              if (s.quest_docscav === undefined) {
                text(' ');
                link('accept', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 38) {
              text(' ');
              if (t.block !== true && s.docscavamount >= 1 && t.stamlow === undefined && s.adpos !== 3) {
                text(' ');
                link('collect silkleaf', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (t.block !== true && s.docscavamount <= 0 && s.adpos !== 3) {
                html('<p class="usedpass">collect silkleaf</p>');
                link("return to gritter's cove", 'Maps');
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('return', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (t.raiders === true) {
                text(' ');
                link('fight!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 60;
                });
                text(' ');
              }
              text(' ');
              if (t.block === true && t.raiders !== true && t.lost !== true) {
                html('<p class="usedpass">collect silkleaf</p>');
                link('explore and loot', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link('ignore and continue', 'M4Scaving', () => {
                  s.adpos = 1;
                  s.eventblock = true;
                });
                text(' ');
              }
              text(' ');
              if (t.lost === true) {
                html('<p class="usedpass">collect silkleaf</p>');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 1;
                  s.eventblock = true;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.m4scaving === 38) {
              text(' ');
              if (t.block === undefined && s.adpos !== 3) {
                text(' ');
                link('set up camp', 'Camp', () => {
                  s.action2 = true;
                  s.silkleafchecker = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 37) {
              text(' ');
              link('leave', 'Doctors');
              text(' ');
            }
            text(' ');
            if ((s.m4scaving === 35 && s.adpos >= 6) || (s.m4scaving === 36 && s.adpos >= 3)) {
              text(' ');
              link('leave', 'Heights', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
              link('leave and return home', 'Home', () => {
                s.comesfromdoc = true;
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 34 && s.adpos === 2) {
              text(' ');
              link('end council', 'Heights');
              text(' ');
              link('end council and return home', 'Home', () => {
                s.comesfromdoc = true;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 32) {
              text('  ');
              if (s.adpos === 0 && s.adpos2 >= 1) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 0;
                  s.action = 0;
                });
                text(' ');
              }
              text('  ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('start second shift', 'M4Scaving', () => {
                  s.adpos = 2;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text('  ');
              if (s.adpos === 2 && s.adpos2 >= 1) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 4;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text('  ');
              if (s.adpos === 3) {
                text(' ');
                if (s.docresexp >= t.maxres) {
                  text(' ');
                } else {
                  text(' ');
                  link('return', 'Doctors', () => {
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 31 && t.suc !== true) {
              text(' ');
              link('leave', 'Doctors');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 30 && s.adpos >= 4) {
              text(' ');
              link('leave', 'Home');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 29 && s.adpos >= 5) {
              text(' ');
              link('leave', 'Crystal', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 28 && s.adpos >= 4) {
              text(' ');
              link('leave', 'Red');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 27 && s.adpos >= 4) {
              text(' ');
              link('return', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 26 && s.adpos >= 1) {
              text(' ');
              link('disembark', 'Darkmere');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 24 && s.adpos >= 13) {
              text(' ');
              link('leave', 'M4Scaving', () => {
                s.m4scaving = 25;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
                s.music = 13;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 23 && s.adpos >= 2) {
              text(' ');
              link('leave', 'Maps', () => {
                s.wopos = 180;
                s.break = true;
                s.music = 24;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 22 && s.adpos >= 5) {
              text(' ');
              link('leave', 'Maps', () => {
                s.wopos = 180;
                s.break = true;
                s.music = 24;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 21 && s.adpos === 11) {
              text(' ');
              link('enter the great city', 'Maps', () => {
                s.wopos = 180;
                s.break = true;
                s.music = 24;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 21 && s.adpos === 6 && s.adpos3 >= 1) {
              text(' ');
              link('return to camp', 'M4Scaving', () => {
                s.adpos = 7;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 20 && s.action >= 2 && s.adpos === 4) {
              text(' ');
              link('back', 'M4Scaving', () => {
                s.action = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 19 && s.adpos2 === 1 && s.adpos3 === 1) {
              text(' ');
              link('end evening', 'Sultan');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 18 && s.adpos === 13) {
              text(' ');
              link('Continue', 'Maps', () => {
                s.wopos = 170;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 16 && s.adpos === 3) {
              text(' ');
              link('disembark', 'Maps', () => {
                s.wopos = 170;
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 16 && s.adpos <= 0) {
              text(' ');
              link('return', 'Travel');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 15 && s.adpos >= 1) {
              text(' ');
              link('leave', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 14 && s.adpos >= 9) {
              text(' ');
              link('leave', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 13 && s.adpos >= 1) {
              text(' ');
              link('return', 'Hamilton');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 12 && s.adpos >= 2) {
              text(' ');
              link('return', 'Whitehaven');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 11 && s.adpos >= 3) {
              text(' ');
              link('return', 'Interact', () => {
                s.returned = 23;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 10) {
              text(' ');
              link('return', 'Interact', () => {
                s.returned = 22;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 9) {
              text(' ');
              link('leave', 'Marston');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 8) {
              text(' ');
              if (s.chance >= 1) {
                text(' ');
                link('attack!', 'CombatRoom');
                text(' ');
              }
              text(' ');
              if (t.noleave !== true) {
                text(' ');
                link('Leave', 'RanEngine');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 7) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                link('leave', 'Aes');
                text(' ');
              } else {
                text(' ');
                link('continue', 'CombatRoom');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 6 && s.adpos === 3) {
              text(' ');
              link('leave', 'Home');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 5 && (s.adpos === 10 || s.adpos === 11)) {
              text(' ');
              link('leave', 'Oden');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 4) {
              text(' ');
              link('leave', 'Marston', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 3 && s.adpos >= 8) {
              link('Leave', 'Maps', () => {
                s.wopos = 120;
              });
            }
            text(' ');
            if (s.m4scaving === 2 && s.adpos >= 2) {
              link('Leave', 'Oden');
            }
            text(' ');
            if (s.m4scaving === 1) {
              link('Leave', 'Myr');
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (s.m4scaving !== 10 && s.m4scaving !== 32 && s.m4scaving !== 34) {
              text(' ');
              include('InteractStart');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 32 || s.m4scaving === 34) {
              el('div', { class: 'interactbox' }, () => {
                html('<strong>- CHH TREASURY -</strong><br>');
                el('strong', {}, () => {
                  text('$');
                  print(setup.formatNumber(s.doccash));
                });
                text(' ');
                if (s.docrep >= -100) {
                  html('<br><div class="tex10px"><br></div>');
                  if (t.titleshow !== undefined) {
                    text(' ');
                    hovertip(
                      () => {
                        html('<strong>Current title:</strong> ');
                        show(t.titleshow, '_titleshow');
                        text('.');
                      },
                      () => {
                        html('<strong>- REPUTATION -</strong>');
                      },
                    );
                    html('<br>');
                  } else {
                    html(' <strong>- REPUTATION -</strong><br>');
                  }
                  text(' ');
                  el('strong', {}, () => {
                    print(setup.formatNumber(s.docrep));
                  });
                  text(' ');
                }
                text(' ');
                if (s.docresexp >= 1 && t.maxres !== undefined) {
                  html('<br><div class="tex10px"><br></div><strong>- RESEARCH PROGRESS -</strong>');
                  el('progress', { value: String(s.docresexp), max: String(t.maxres) });
                }
              });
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
