// Migrated from Twine passage "West" (tags: gray).
import { el, hovertip, html, image, imageLink, include, random, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'West', tags: ['gray'] };

export default function p_West() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          if (s.faction.ikaanos.control <= 4) {
            t.ranexplo3 = random(1, 4);
            s.nomarsexplo = true;
          }
          delete s.piercho;
          delete s.clingo;
          if (s.wopos >= 100) {
            text(' ');
            s.break = true;
            text(' ');
            s.music = 1;
            text(' ');
            addmins(30);
            text(' ');
            s.daycount += 5;
            text(' ');
          }
          text(' ');
          if (s.action11 === true) {
            text(' ');
            delete s.banditfight;
            text(' ');
            delete s.removetag;
            text(' ');
          }
          text(' ');
          include('TellCrew');
          text(' ');
          s.interacting = false;
          text(' ');
          s.inside = false;
          text(' ');
          s.intalk = false;
          text(' ');
          s.noshow = false;
          text(' ');
          s.wopos = 10;
          text(' ');
          s.pic = 0;
          text(' ');
          include('FacEn');
          text(' ');
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          if (s.wasino !== true) {
            text(' ');
            s.daycount += 3;
            text(' ');
            addmins(18);
            text(' ');
            if (s.mctraitlimp >= 75 && t.travel === undefined) {
              s.daycount += 2;
              addmins(12);
            }
            text(' ');
          }
          text(' ');
          delete s.wasino;
          text(' ');
          if (s.furry_round === 3) {
            s.action1b = true;
          }
          text(' ');
          if (t.marclosed === true) {
            el('div', { class: 'downmiddle' }, () => {
              image(s.imgpath + 'Maps/waysigndown_blocked.png');
            });
          } else {
            el('div', { class: 'downmiddle lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/waysign_marstondown.png', 'Marston');
            });
          }
          el('div', { class: 'downright lighthover higher' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_reddown.png', 'Red');
          });
          el('div', { class: 'rightmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_hamiltonright.png', 'Hamilton');
          });
          if (s.michlive >= 1 && s.ownmich === 0) {
            text(' ');
            if (s.ver >= 10830) {
              text(' ');
              if (s.npc.av6.girlname === undefined) {
                text(' ');
                t.call = 6;
                text(' ');
                t.noshow = true;
                text(' ');
                include('IncludeSlave');
                text(' ');
                s.npc.av6.state = 0;
                text(' ');
                s.npc.av6.status = 3;
                text(' ');
                s.ownmich = 0;
                text(' ');
              }
              text(' ');
              if (s.npc.av6.state === 0 && s.npc.av6.age <= 65) {
                el('div', { class: 'michlive2 lighthover' }, () => {
                  hovertip('Michelle', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                      s.c_npc = 'av6';
                      s.pic = 1;
                    });
                    text(' ');
                  });
                });
              }
              text(' ');
            } else {
              el('div', { class: 'michlive2 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/mich.png', 'QuestRoom', () => {
                  s.questgo = 13;
                  s.inside = true;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/westside.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/westside_night.jpg');
            text(' ');
          }
          text(' ');
          if (s.days >= 50 || s.back_sold >= 3) {
            text(' ');
            if (s.npc.av38.girlname === undefined) {
              text(' ');
              include('Einar');
              text(' ');
              if (s.back_sold >= 3) {
                s.npc.av38.respect = 35;
                s.npc.av38.masterlove = 65;
              }
              text(' ');
            }
            text(' ');
            if (s.npc.av38.state === 0 && s.npc.av38.age <= 65) {
              el('div', { class: 'enpos14 lighthover' }, () => {
                hovertip('Einar Corso', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av38';
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.npc.av13.state === 0) {
            t.clinok = true;
          }
          text(' ');
          if (s.inve.cat !== undefined) {
            text(' ');
            if (s.inve.cat.sec >= 2) {
              t.clinok = true;
            }
            text(' ');
          }
          text(' ');
          if (t.clinok === true && s.quest_cat >= 20 && s.npc.av13.age <= 69) {
            el('div', { class: 'cait lighthover' }, () => {
              if (s.inve.cat !== undefined) {
                text(' ');
                if (s.inve.cat.main >= 1 && s.inve.cat.three >= 1) {
                  el('div', { class: 'fachead' }, () => {
                    image(s.imgpath + 'Maps/iown.png');
                  });
                }
                text(' ');
              }
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_cait.png', 'RoamAdd', () => {
                s.c_npc = 'av13';
                s.adpos = 0;
                s.pic = 1;
                s.clingo = true;
              });
            });
          }
          text(' ');
          if (s.npc.av3.girlname !== undefined && s.ownamel >= 1) {
            text(' ');
            if (s.npc.av3.state === 0 && s.npc.av3.masterlove >= 10 && s.npc.av3.age <= 69) {
              el('div', { class: 'amelia lighthover' }, () => {
                hovertip('Amelia', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av3';
                    s.adpos = 0;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          el('div', { class: 'assembly2 lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_assembly.png', 'ThePlant', () => {
              s.music = 10;
              s.break = true;
            });
          });
          if (s.quest_book4 === 1 && s.daycount >= 170) {
            el('div', { class: 'barrowvillage lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/elsa.png', 'M2Scaving', () => {
                s.m2scaving = 20;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.catho5letter === 2) {
            el('div', { class: 'enpos3 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/angar.png', 'M3Scaving', () => {
                s.m3scaving = 62;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.faction !== undefined) {
            text(' ');
            if (s.faction.christian.state <= 0) {
              t.virginclosed2 = true;
            }
            text(' ');
          }
          text(' ');
          if (t.virginclosed === true || t.virginclosed2 === true) {
            el('div', { class: 'holyvirgin' }, () => {
              image(s.imgpath + 'Maps/aband.png');
            });
          } else {
            el('div', { class: 'holyvirgin lighthover' }, () => {
              if (s.faction.christian.state >= 1) {
                el('div', { class: 'fachead' }, () => {
                  image(s.imgpath + 'Maps/fachead.png');
                });
              }
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_virgin.png', 'Church', () => {
                s.music = 16;
                s.break = true;
              });
            });
          }
          el('div', { class: 'abbey lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_abbey.png', 'Abbey', () => {
              s.music = 16;
              s.break = true;
            });
          });
          el('div', { class: 'armorstore2 lighthover' }, () => {
            if (s.daycount <= 200 && s.daycount >= 70) {
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_armorstore.png', 'ArmorStore', () => {
                s.bell = true;
                s.noclick = true;
              });
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            }
          });
          if (s.quest_head >= 99) {
            delete s.disp_hk;
          }
          if (s.quest1 >= 3 && s.quest1 <= 8) {
            t.showh = true;
          }
          if (s.disp_hk >= 1) {
            t.showh = true;
          }
          if (t.evhere === true && s.quest_head >= 6 && s.disp_hk >= 1 && s.quest_head <= 88) {
            delete t.showh;
            t.showh2 = true;
          }
          if (t.showh === true) {
            el('div', { class: 'headkiller lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/quest1_butt.png', 'QuestRoom', () => {
                s.questgo = 2;
                s.break = true;
                s.music = 5;
              });
            });
          }
          text(' ');
          if (t.showh2 === true) {
            el('div', { class: 'headkiller lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/quest1_butt.png', 'M2Scaving', () => {
                s.m2scaving = 45;
                s.break = true;
                s.music = 5;
                s.adpos = 0;
              });
            });
          }
          text(' ');
          if (t.nikaclosed) {
            el('div', { class: 'nikas2' }, () => {
              image(s.imgpath + 'Maps/aband.png');
            });
          } else {
            el('div', { class: 'nikas2 lighthover' }, () => {
              if (s.daycount <= 200 && s.daycount >= 70) {
                text(' ');
                imageLink(s.imgpath + 'Maps/butt_nikas.png', 'Nikas', () => {
                  s.bell = true;
                  s.noclick = true;
                });
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Maps/closed.png');
                text(' ');
              }
            });
          }
          text(' ');
          if (s.disp_walton === 30 || s.disp_walton === 34) {
            el('div', { class: 'cooney lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/walton2_butt.png', 'QuestRoom', () => {
                s.questgo = 4;
              });
            });
          }
          text('  ');
          if (s.quest_catho10 === 3 && s.daycount >= 100 && s.daycount <= 180) {
            el('div', { class: 'dextercolt lighthover' }, () => {
              el('div', { class: 'nudge40right' }, () => {
                imageLink(s.imgpath + 'Maps/rhea.png', 'M3Scaving', () => {
                  s.m3scaving = 69;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
              });
            });
          }
          text('  ');
          if (s.rheatype <= 2 && (s.quest_catho11 === 8 || s.quest_catho11 === 9)) {
            el('div', { class: 'dextercolt lighthover' }, () => {
              el('div', { class: 'nudge40right' }, () => {
                imageLink(s.imgpath + 'Maps/rhea.png', 'M3Scaving', () => {
                  s.m3scaving = 78;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
              });
            });
          }
          text('  ');
          if (s.quest_catho11 >= 14 && s.rheafixer === undefined && s.quest_catho11 <= 99) {
            text(' ');
            include('Rhea');
            text(' ');
          }
          text(' ');
          if (s.npc.av54.state === 0 && s.npc.av54.masterlove >= 10 && s.quest_catho11 <= 99) {
            el('div', { class: 'dextercolt lighthover' }, () => {
              el('div', { class: 'nudge40right' }, () => {
                hovertip('Rhea', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av54';
                    s.adpos = 0;
                  });
                  text(' ');
                });
              });
            });
          }
          text(' ');
          if (s.michelle_coon === true && t.michhere === true) {
            el('div', { class: 'cooney lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/walton2_butt.png', 'QuestRoom', () => {
                s.questgo = 5;
                s.action = 1;
              });
            });
          }
          text(' ');
          if (s.westraiders >= 1 && s.westraiders !== 999) {
            el('div', { class: 'raiders lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/westraid_butt.png', 'CombatRoom', () => {
                s.combat = 11;
              });
            });
          }
          text(' ');
          if (s.quest_swg === 3) {
            el('div', { class: 'lamar lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/lamar.png', 'M2Scaving', () => {
                s.m2scaving = 17;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
            });
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            if (t.fire === true) {
              el('div', { class: 'firemap' }, () => {
                image(s.imgpath + 'Maps/fire.png');
              });
            }
            html(
              '<div class="utforskar_rubrik">WESTSIDE HEIGHTS <div class="tex5px"><hr color="black"></div></div>' +
                '<br><br>',
            );
            include('WeatherTimeEffect');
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
