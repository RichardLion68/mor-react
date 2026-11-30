// Migrated from Twine passage "Camp" (tags: no-transition menu gray).
import { action, el, html, image, include, link, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Camp', tags: ['no-transition', 'menu', 'gray'] };

export default function p_Camp() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          if (s.wopos === 170 && (s.quest_bro === 40 || s.quest_bro === 41)) {
            text(' ');
            t.baltak = true;
            text(' ');
          }
          if (s.wopos !== 170) {
            text(' ');
            if (s.quest_bro === 43 || s.quest_bro === 44) {
              text(' ');
              t.justcon = true;
              text(' ');
              t.baltak2 = true;
              text(' ');
            }
            text(' ');
          }
          t.campchecker = true;
          t.nogo = true;
          html('<div class="headsign">MY CAMP</div>');
          include('WeatherTimeEffect');
          text(' ');
          if (s.comesfromcamp === true) {
            text(' ');
            include('Checker');
            text(' ');
            include('ResetAllValues');
            text(' ');
            include('TellCrew');
            text(' ');
            if (s.boosting === true) {
              include('BoostParam');
            }
            text(' ');
            s.checkbusy = true;
            text(' ');
            include('BusyEngine');
            text(' ');
            delete s.checkbusy;
            text(' ');
          }
          text(' ');
          if (s.comesfromcamp === true) {
            text(' ');
            s.action1 = true;
            text(' ');
            include('CampText');
            text(' ');
          } else {
            text(' ');
            if (s.action2 === true) {
              text(' ');
              include('CampText');
              text(' ');
              addmins(18);
              text(' ');
              s.daycount += 3;
              text(' ');
            }
            text(' ');
            if (s.action3 === true) {
              text(' ');
              include('CampText');
              text(' ');
              addmins(30);
              text(' ');
              s.daycount += 5;
              text(' ');
            }
            text(' ');
          }
          el('center', {}, () => {
            if (s.resmanage === 1) {
              text(' ');
              if (s.meat <= 9) {
                text(' ');
                t.meathold = s.meat * 2;
                text(' ');
                addmins(12);
                s.daycount += 2;
                if (s.stampoints >= 2) {
                  s.stampoints -= 1;
                }
                html('<br><br><br>');
                el('strong', {}, () => {
                  text(' ');
                  show(s.meat, '$meat');
                  text(' units of meat converted into ');
                  show(t.meathold, '_meathold');
                  text(' food rations! ');
                });
                text(' ');
                s.foodstuff += s.meat * 2;
                text(' ');
                s.meat = 0;
                text(' ');
              }
              text(' ');
              if (s.meat >= 10) {
                text(' ');
                addmins(12);
                s.daycount += 2;
                if (s.stampoints >= 2) {
                  s.stampoints -= 1;
                }
                html('<br><br><br><strong> 10 units of meat converted into 20 food rations! </strong> ');
                s.foodstuff += 20;
                text(' ');
                s.meat -= 10;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.resmanage === 2) {
              text(' ');
              if (s.skins <= 9) {
                text(' ');
                addmins(12);
                s.daycount += 2;
                if (s.stampoints >= 3) {
                  s.stampoints -= 2;
                }
                t.skinhold = s.skins;
                html('<br><br><br>');
                el('strong', {}, () => {
                  text(' ');
                  show(s.skins, '$skins');
                  text(' units of skins converted into ');
                  show(t.skinhold, '_skinhold');
                  text(' leather sheets! ');
                });
                text(' ');
                s.leather += s.skins;
                text(' ');
                s.skins = 0;
                text(' ');
              }
              text(' ');
              if (s.skins >= 10) {
                text(' ');
                addmins(12);
                s.daycount += 2;
                if (s.stampoints >= 3) {
                  s.stampoints -= 2;
                }
                html('<br><br><br><strong> 10 units of skins converted into 10 leather sheets! </strong> ');
                s.leather += 10;
                text(' ');
                s.skins -= 10;
                text(' ');
              }
              text(' ');
            }
          });
          delete s.resmanage;
        });
        el('div', { class: 'pic' }, () => {
          if (s.action4 !== true) {
            text(' ');
            if (t.baltak !== true && t.baltak2 !== true) {
              text(' ');
              if (s.comesfromcamp !== true) {
                text(' ');
                image(s.imgpath + 'Exterior/camp.jpg');
                text(' ');
              }
              text(' ');
              if (s.comesfromcamp === true) {
                text(' ');
                image(s.imgpath + 'Exterior/camp2.jpg');
                text(' ');
              }
              text(' ');
            } else if (t.baltak === true) {
              text(' ');
              if (t.dunhamhere === true) {
                text(' ');
                image(s.imgpath + 'qpics/bro62dunham.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/bro62.jpg');
                text(' ');
              }
              text(' ');
            } else if (t.baltak2 === true) {
              text(' ');
              image(s.imgpath + 'qpics/bro98.jpg');
              text(' ');
            }
            text(' ');
          } else {
            html('<br>');
            el('div', { class: 'row' }, () => {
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
                image(s.imgpath + 'Stuff/Materials/leather.png');
                el('div', { class: 'tex12px future' }, () => {
                  el('center', {}, () => {
                    html('<strong>LEATHER</strong><br>');
                    show(s.leather, '$leather');
                    text(' units ');
                  });
                });
              });
            });
            if (s.survival <= 34) {
              html(
                '<br><br><br><br><center><div class="red">You need a Survival skill of 35+ to prepare skins! </div>' +
                  '</center>',
              );
            }
            text(' ');
            if (s.stampoints >= 3 && t.baltak === undefined) {
              html('<br><br><br>');
              el('div', { class: 'lowbottom2' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorleft' }, () => {
                    if (s.meat >= 1) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Prepare meat', 'Camp', () => {
                          s.resmanage = 1;
                          s.noclick = true;
                        });
                      });
                    } else {
                      html('<p class="ulvendorown">Prepare meat</p>');
                    }
                  });
                  el('div', { class: 'vendorleft' }, () => {
                    if (s.skins >= 1 && s.survival >= 35) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Prepare skins', 'Camp', () => {
                          s.resmanage = 2;
                          s.noclick = true;
                        });
                      });
                    } else {
                      html('<p class="ulvendorown">Prepare skins</p>');
                    }
                  });
                });
              });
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
            t.campchecker = true;
            text(' ');
            include('Conclude');
            text(' ');
            if (t.baltak !== true && t.justcon !== true) {
              text(' ');
              if (s.action3 !== true) {
                link('Relax', 'Camp', () => {
                  s.action3 = true;
                  s.action4 = false;
                });
              } else {
                html('<p class="usedpass">Relax</p>');
              }
              text(' ');
              if (s.action4 !== true) {
                link('Prepare materials', 'Camp', () => {
                  s.action4 = true;
                });
              } else {
                html('<p class="usedpass">Prepare food</p>');
              }
              text(' ');
              if (s.camp >= 2) {
                link('Crafting', 'CraftingStation', () => {
                  s.comesfromcamp2 = true;
                  s.action4 = false;
                });
              } else {
                html('<p class="usedpass">Crafting (N/A)</p>');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (t.justcon !== true) {
              text(' ');
              if (t.baltak !== true && s.silkleafchecker === undefined) {
                text(' ');
                action(
                  'Break camp',
                  () => {
                    delete s.noclick;
                  },
                  s.return,
                );
                text(' ');
              }
              text(' ');
              if (s.quest_bro === 41 && t.baltak === true) {
                text(' ');
                link('break camp', 'M4Scaving', () => {
                  s.m4scaving = 20;
                  s.adpos = 9;
                });
                text(' ');
              }
              text(' ');
              if (s.silkleafchecker === true) {
                text(' ');
                link('break camp', 'M4Scaving', () => {
                  s.m4scaving = 38;
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.quest_bro === 44 && s.wopos === 180) {
              text(' ');
              link("return to gritter's cove", 'Maps', () => {
                s.wopos = 170;
                s.backfromgc = true;
              });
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
        delete s.comesfromcamp2;
        delete s.comesfromcamp;
        delete s.comesfromdream;
        s.action2 = false;
        s.action1 = false;
      });
    });
  });
}
