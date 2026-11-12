// Migrated from Twine passage "ScavOut" (tags: out no-transition).
import { el, html, image, include, link, s, t, text } from '../../api';

export const meta = { name: 'ScavOut', tags: ['out', 'no-transition'] };

export default function p_ScavOut() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          el('div', { class: 'headsign' }, () => {
            if (s.scaving === 10) {
              text('ABANDONED HOUSE');
            }
            text(' ');
            if (s.scaving >= 22 && s.scaving <= 24) {
              text('Corazon gorge');
            }
            text(' ');
            if (s.scaving === 26 || s.scaving === 29 || s.scaving === 33) {
              text('Hamah Bay');
            }
            text(' ');
            if (s.scaving === 27) {
              text('Hamah Market');
            }
            text(' ');
            if (s.scaving === 28) {
              text('Hamah Jungles');
            }
            text(' ');
            if (s.scaving === 35) {
              text('THE GLADE');
            }
            text(' ');
            if (s.scaving === 36) {
              text("Raider's camp");
            }
            text(' ');
            if (s.scaving === 38) {
              text('ASHBURY ESTATE');
            }
            text(' ');
            if (s.scaving === 49) {
              text('WEST OF IKAANOS');
            }
            text(' ');
            if (s.scaving === 75) {
              text('KAHILL OUTPOST');
            }
            text(' ');
            if (s.scaving === 76) {
              text("the goat's toe");
            }
            text(' ');
            if (s.scaving === 77) {
              text("LUKE'S Empire");
            }
            text(' ');
            if (s.scaving === 78) {
              text("sewo's bend");
            }
            text(' ');
            if (s.scaving === 81) {
              text("Tancred's stone");
            }
            text(' ');
            if (s.scaving === 83) {
              text('Wreden Gorge');
            }
            text(' ');
            if (s.scaving === 84) {
              text('crash site');
            }
            text(' ');
            if (s.scaving === 85) {
              text('abandoned camp');
            }
            text(' ');
            if (s.scaving === 172) {
              text("Gritter's Market");
            }
          });
          if (s.scaving === 172) {
            text(' ');
            include('M4ScavingTexts');
            text(' ');
          } else {
            text(' ');
            include('ScavEngineTexts');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.scaving === 10) {
            text(' ');
            if (s.adpos !== 1) {
              text(' ');
              image(s.imgpath + 'Exterior/swamphouse.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/swamphouse2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 22) {
            text(' ');
            image(s.imgpath + 'qpics/dragon.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 23) {
            text(' ');
            if (s.coraloot2 <= 3) {
              text(' ');
              if (s.coraloot2 !== 2) {
                text(' ');
                image(s.imgpath + 'qpics/corahouse.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/dragon2.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.coraloot2 === 4 && s.adpos >= 2) {
              image(s.imgpath + 'qpics/corahouse2.jpg');
            }
            text(' ');
            if (s.coraloot2 === undefined && s.adpos >= 1) {
              image(s.imgpath + 'qpics/corahouse2.jpg');
              text(' ');
            }
            text(' ');
            if (s.coraloot2 === undefined && s.adpos <= 0) {
              image(s.imgpath + 'qpics/corahouse.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 24) {
            text(' ');
            if (s.adpos <= 1) {
              text(' ');
              image(s.imgpath + 'qpics/cora1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2) {
              text(' ');
              image(s.imgpath + 'qpics/cora2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 26) {
            text(' ');
            image(s.imgpath + 'Exterior/hamah.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 27) {
            text(' ');
            if (s.event <= 0) {
              text(' ');
              image(s.imgpath + 'Exterior/hamah1.jpg');
              text(' ');
            } else {
              text(' ');
              t.ham = true;
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                include('GenSell');
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                include('GenBuy');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 29) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/ham1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 || s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/ham2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/ham3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 35) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/reb1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 && t.disa !== true) {
              text(' ');
              image(s.imgpath + 'qpics/reb2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2 && t.disa !== true) {
              text(' ');
              image(s.imgpath + 'qpics/reb3.jpg');
              text(' ');
            }
            text(' ');
            if (t.disa === true) {
              text(' ');
              image(s.imgpath + 'qpics/reb4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 36) {
            text(' ');
            image(s.imgpath + 'qpics/reb5.jpg');
            text(' ');
          }
          text('  ');
          if (s.pic === 1) {
            text(' ');
            image(s.imgpath + 'qpics/cat1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 2) {
            text(' ');
            image(s.imgpath + 'qpics/cat2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 7) {
            text(' ');
            image(s.imgpath + 'Exterior/hamah.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 8) {
            text(' ');
            image(s.imgpath + 'Exterior/hamah.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 9) {
            text(' ');
            image(s.imgpath + 'qpics/catbeast.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 10) {
            text(' ');
            image(s.imgpath + 'qpics/amel1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 11) {
            text('  ');
            image(s.imgpath + 'qpics/amel2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 12) {
            text(' ');
            image(s.imgpath + 'qpics/amel3.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 13) {
            text(' ');
            image(s.imgpath + 'qpics/amel4.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 14) {
            text('  ');
            image(s.imgpath + 'qpics/amel5.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 15) {
            text('  ');
            image(s.imgpath + 'qpics/amel6.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 16) {
            text('  ');
            image(s.imgpath + 'qpics/amel7.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 17) {
            text('  ');
            image(s.imgpath + 'qpics/amel8.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 18) {
            text('  ');
            image(s.imgpath + 'qpics/amel9.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 19) {
            text('  ');
            image(s.imgpath + 'qpics/amel10.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 20) {
            text('  ');
            image(s.imgpath + 'qpics/amel11.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 21) {
            text('  ');
            image(s.imgpath + 'qpics/amel12.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 22) {
            text('  ');
            image(s.imgpath + 'qpics/amel13.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 23) {
            text('  ');
            image(s.imgpath + 'qpics/eli1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 24) {
            text('  ');
            image(s.imgpath + 'qpics/eli2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 25) {
            text('  ');
            image(s.imgpath + 'qpics/eli3.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 26 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/eli4.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 27 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/eli5.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 28) {
            text('  ');
            image(s.imgpath + 'Exterior/kahill.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 29) {
            text('  ');
            if (t.mag === true) {
              text(' ');
              image(s.imgpath + 'Interiors/kahtav2.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/kahtav.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.pic === 30) {
            text('  ');
            if (s.event <= 0) {
              text(' ');
              image(s.imgpath + 'Interiors/kahstore.jpg');
              text(' ');
            }
            text(' ');
            if (s.action === 3 && s.event >= 1) {
              text(' ');
              include('GenSell');
              text(' ');
            }
            text(' ');
            if (s.action === 5 && s.event >= 1) {
              text(' ');
              include('GenBuy');
              text(' ');
            }
            text(' ');
            s.removebutt = false;
            text(' ');
          }
          text(' ');
          if (s.scaving === 78 && s.adpos === 3) {
            text(' ');
            include('KeyPad4');
            text(' ');
            t.stoppic = true;
            text(' ');
          }
          text(' ');
          if (s.pic === 31 && t.stoppic !== true) {
            text('  ');
            image(s.imgpath + 'qpics/aisha14.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 32 && t.stoppic !== true) {
            text('  ');
            image(s.imgpath + 'qpics/aisha15.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 33 && t.stoppic !== true) {
            text('  ');
            image(s.imgpath + 'qpics/aisha16.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 34 && t.stoppic !== true) {
            text('  ');
            image(s.imgpath + 'qpics/aisha17.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 35) {
            text('  ');
            image(s.imgpath + 'qpics/aisha18.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 36) {
            text('  ');
            image(s.imgpath + 'qpics/aisha19.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 37) {
            text('  ');
            image(s.imgpath + 'qpics/aisha20.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 38) {
            text('  ');
            image(s.imgpath + 'qpics/aisha21.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 39) {
            text('  ');
            image(s.imgpath + 'qpics/aisha22.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 40) {
            text('  ');
            image(s.imgpath + 'qpics/aisha23.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 41) {
            text('  ');
            image(s.imgpath + 'qpics/aisha24.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 42) {
            text('  ');
            image(s.imgpath + 'qpics/aisha25.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 43) {
            text('  ');
            image(s.imgpath + 'qpics/aisha26.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 81) {
            text(' ');
            image(s.imgpath + 'Exterior/tancred.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 83) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_8.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_8b.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 84) {
            text(' ');
            if (s.oldonedata !== 1 && s.adpos <= 1) {
              text(' ');
              if (s.oldone4 >= 14 || s.adpos === 1) {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_9b.jpg');
                text(' ');
              }
              text(' ');
              if (s.oldone4 <= 13 && s.adpos <= 0) {
                text(' ');
                if (t.nichere === true) {
                  text(' ');
                  image(s.imgpath + 'qpics/oldone4_9nic.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/oldone4_9.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_9c.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 85) {
            text(' ');
            image(s.imgpath + 'qpics/oldone4_9d.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 172) {
            text(' ');
            image(s.imgpath + 'qpics/gmarket.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.scaving === 172) {
              text(' ');
              if (s.adpos !== 1) {
                text(' ');
                link('purchase goods', 'ScavOut', () => {
                  s.adpos = 1;
                });
                text(' ');
              } else {
                text(' ');
                link('view trades', 'ScavOut', () => {
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 10) {
              text(' ');
              if (s.adpos !== 1) {
                link('Search house', 'ScavOut', () => {
                  s.adpos = 1;
                  s.adpos2 = 1;
                  s.dooropen1 = true;
                });
                text(' ');
                if (t.okadd === true && s.quest_ms === 5 && s.owneli !== 1) {
                  link('Add Eliana to household', 'ScavOut', () => {
                    s.adpos = 1;
                    s.scaving = 49;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 1 && s.shouseclear === undefined) {
                link('Take loot', 'ScavOut', () => {
                  s.shouseclear = true;
                  s.adpos2 = 2;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.coraloot1 === 1 && s.scaving === 22) {
              text(' ');
              link('Take loot', 'ScavOut', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 23) {
              text(' ');
              if (s.adpos === 0 && s.coraloot2 <= 2) {
                text(' ');
                link('Enter', 'ScavOut', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 0) {
                text(' ');
                if (s.coraloot2 === 2) {
                  text(' ');
                  link('Fight!', 'CombatRoom', () => {
                    s.combat = 115;
                  });
                  text(' ');
                  link('Flee', 'Corazon');
                  text(' ');
                  t.beast = true;
                  text(' ');
                }
                text(' ');
                if (s.coraloot2 >= 3 && s.adpos <= 1) {
                  text(' ');
                  link('Enter', 'ScavOut', () => {
                    s.adpos = 2;
                    s.break = true;
                    s.music = 5;
                    s.coraloot2 = 4;
                  });
                  text(' ');
                }
                text(' ');
                if (s.coraloot2 >= 4 && s.adpos >= 2) {
                  text(' ');
                  link('Take loot', 'ScavOut', () => {
                    s.adpos = 3;
                    s.coraloot2 = 5;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 24) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Help Aria', 'ScavOut', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('No way!', 'ScavOut', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1 && s.adpos <= 2) {
                text(' ');
                link('Continue', 'ScavOut', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                if (s.cash >= 2000) {
                  link('Give $2,000', 'ScavOut', () => {
                    s.adpos = 4;
                  });
                }
                text(' ');
                if (s.cash >= 5000) {
                  link('Give $5,000', 'ScavOut', () => {
                    s.adpos = 5;
                  });
                }
                text(' ');
                link('Continue', 'ScavOut', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4 || s.adpos === 5) {
                text(' ');
                link('Continue', 'ScavOut', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('Leave', 'Corazon');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 27) {
              text(' ');
              if (s.adpos !== 1) {
                link('Sell items', 'ScavOut', () => {
                  s.adpos = 1;
                  s.event = 0;
                });
              } else {
                html('<p class="usedpass">sell items</p>');
              }
              text(' ');
              if (s.adpos !== 2) {
                link('Buy items', 'ScavOut', () => {
                  s.adpos = 2;
                  s.event = 0;
                });
              } else {
                html('<p class="usedpass">buy items</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 28) {
              text(' ');
              if (t.beastfight === true) {
                link('Attack!', 'CombatRoom', () => {
                  s.combat = 124;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 29) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Enter house', 'ScavOut', () => {
                  s.adpos = 1;
                  s.adpos2 = 0;
                  s.dooropen1 = true;
                  s.break = true;
                  s.music = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                if (s.hamloot === undefined) {
                  link('Take loot', 'ScavOut', () => {
                    s.adpos = 3;
                    s.adpos2 = 0;
                    s.take = 1;
                  });
                }
                text(' ');
                if (s.adpos !== 2) {
                  link('Look at painting', 'ScavOut', () => {
                    s.adpos = 2;
                  });
                } else {
                  link('Return', 'ScavOut', () => {
                    s.adpos = 1;
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 33) {
              text(' ');
              if (s.adpos === 0) {
                link('Spend time', 'ScavOut', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 35) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Search camp', 'ScavOut', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('We should attack', 'ScavOut', () => {
                  s.adpos = 2;
                });
                text(' ');
                if (s.action2 !== true) {
                  link("I'm disappointed, Rebecca", 'ScavOut', () => {
                    s.action2 = true;
                  });
                } else {
                  html('<p class="usedpass">I\'m disappointed, Rebecca</p>');
                }
                text(' ');
                link('Not our business', 'ScavOut', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 36) {
              text(' ');
              if (s.quest_reb <= 4) {
                link('Take loot', 'ScavOut', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 38) {
              text(' ');
              t.cluead = 38;
              text(' ');
              if (s.ashfix === undefined) {
                link('Continue', 'Maps', () => {
                  s.wopos = 125;
                  s.action = 1;
                  s.ashfix = 1;
                });
              }
              text(' ');
              if (s.event === 1 && s.action1 !== true) {
                text(' ');
                link('Enter mansion', 'ScavOut', () => {
                  s.action1 = true;
                  s.clueshow = 1;
                  s.break = true;
                  s.music = 15;
                  s.dooropen1 = true;
                  s.noclick = true;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 1 && s.action1 === true) {
                text('  ');
                if (s.adpos === 0) {
                  text(' ');
                  link('Investigate library', 'ScavOut', () => {
                    s.adpos = 1;
                    s.stairs = true;
                  });
                  text(' ');
                  link('Investigate bedroom', 'ScavOut', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                  link('Investigate great hall', 'ScavOut', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 1) {
                  text('  ');
                  if (s.amloot1 === 1) {
                    link('Take papers and book', 'ScavOut', () => {
                      s.take = 1;
                      s.amloot1 = 2;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos === 2) {
                  text('  ');
                  if (s.amloot2 === 1) {
                    link('Take loot', 'ScavOut', () => {
                      s.take = 1;
                      s.amloot2 = 2;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos === 3) {
                  text('  ');
                  if (s.quest_amel === 4) {
                    link('Check cigar chamber', 'ScavOut', () => {
                      s.adpos2 = 1;
                    });
                  }
                  text(' ');
                }
                text('  ');
              }
              text(' ');
              if (s.event === 3) {
                text(' ');
                if (s.amloot4 === 1) {
                  link('Take loot', 'ScavOut', () => {
                    s.amloot4 = 2;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.event === 4) {
                text('  ');
                if (s.adpos === 0) {
                  text(' ');
                  if (s.amelattack !== true) {
                    link("We're looking for something", 'ScavOut', () => {
                      s.adpos = 1;
                    });
                  }
                  text(' ');
                  link('Attack!', 'CombatRoom', () => {
                    s.combat = 127;
                    s.amelattack = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 1) {
                  text(' ');
                  if (t.rebhere !== true && s.action10 !== true) {
                    text(' ');
                    if (s.action1 !== true) {
                      link("Hand em' over!", 'ScavOut', () => {
                        s.action1 = true;
                        s.adpos2 = 1;
                      });
                    } else {
                      html('<p class="usedpass">Hand em\' over!</p>');
                    }
                    text(' ');
                    if (s.action3 !== true && s.cash >= 500) {
                      link("I'll give you $500", 'ScavOut', () => {
                        s.action3 = true;
                        s.adpos2 = 2;
                      });
                    } else {
                      html('<p class="usedpass">I\'ll give you $500</p>');
                    }
                    text(' ');
                    if (s.action2 !== true && s.cash >= 1000) {
                      link('Pay (-$1000)', 'ScavOut', () => {
                        s.action2 = true;
                        s.cash -= 1000;
                        s.adpos2 = 3;
                      });
                    } else {
                      html('<p class="usedpass">Pay (-$1000)</p>');
                    }
                    text(' ');
                    link('Attack!', 'CombatRoom', () => {
                      s.combat = 127;
                      s.amelattack = true;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    if (s.action4 !== true) {
                      link('Take loot', 'ScavOut', () => {
                        s.action4 = true;
                        s.adpos2 = 4;
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.event === 5) {
                text(' ');
                if (s.ownholicron >= 1 && s.adpos === 0) {
                  link('Use holicron key', 'ScavOut', () => {
                    s.adpos = 1;
                    s.gateopen = true;
                    s.break = true;
                    s.music = 7;
                  });
                }
                text(' ');
                if (s.adpos === 1) {
                  t.incraft = true;
                  if (s.tech >= 30) {
                    link('Use crafting station', 'CraftingStation', () => {
                      s.crafta = 4;
                      s.what = 101;
                      s.pro4 = 0;
                    });
                  } else {
                    html('<p class="usedpass">Use crafting station</p>');
                  }
                }
                text(' ');
              }
              text(' ');
              if (t.seeraid === true) {
                link('Continue', 'Maps');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 49) {
              text(' ');
              if (s.quest_ms === 3) {
                text(' ');
                if (s.adpos === 0) {
                  link('Wait', 'ScavOut', () => {
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">Wait</p>');
                }
                text(' ');
                if (s.adpos === 1) {
                  text(' ');
                  t.okcancel = true;
                  text(' ');
                  link('Threaten!', 'ScavOut', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                  link('Attack!', 'CombatRoom', () => {
                    s.combat = 134;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 2) {
                  text(' ');
                  if (s.chance >= 1) {
                    text(' ');
                    link('Open carriage', 'ScavOut', () => {
                      s.adpos = 1;
                      s.quest_ms = 4;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Attack!', 'CombatRoom', () => {
                      s.combat = 134;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.quest_ms === 4) {
                text(' ');
                if (s.adpos === 0) {
                  link('Open carriage', 'ScavOut', () => {
                    s.adpos = 1;
                  });
                }
                text(' ');
                if (s.adpos === 1) {
                  text(' ');
                  link('Sounds terrible', 'ScavOut', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                  link("That's a whore's life", 'ScavOut', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos >= 2) {
                  text(' ');
                  if (t.okadd === true) {
                    link('Add to household', 'ScavOut', () => {
                      s.adpos = 4;
                    });
                  } else {
                    html('<p class="usedpass">Add to household</p>');
                  }
                  text(' ');
                  link('Wait and see', 'ScavOut', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.quest_ms === 5) {
                text(' ');
                if (s.adpos === 0 && t.okadd === true) {
                  link('Add to household', 'ScavOut', () => {
                    s.adpos = 1;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 75) {
              text(' ');
              link('Continue', 'Maps', () => {
                s.wopos = 130;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 76) {
              text(' ');
              if (s.action !== 3) {
                text(' ');
                if (s.cash >= 5 && s.masterhunger <= 90) {
                  link('Drink! ($5)', 'ScavOut', () => {
                    s.action = 5;
                    s.cash -= 5;
                    s.take = 1;
                  });
                } else {
                  html('<p class="usedpass">Drink! ($5)</p>');
                }
                text(' ');
                if (s.cash >= 10 && s.masterhunger <= 90) {
                  link('Eat ($10)', 'ScavOut', () => {
                    s.action = 6;
                    s.cash -= 10;
                    s.eat = true;
                    s.masterhunger += 40;
                  });
                } else {
                  html('<p class="usedpass">Eat ($10)</p>');
                }
                text(' ');
                if (s.action !== 2) {
                  link('Ask about Kahill', 'ScavOut', () => {
                    s.action = 2;
                  });
                } else {
                  html('<p class="usedpass">Ask about Kahill</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 77) {
              text(' ');
              if (s.action !== 5) {
                link('Browse wares', 'ScavOut', () => {
                  s.action = 5;
                  s.event = 0;
                });
              } else {
                html('<p class="usedpass">Browse wares</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 78) {
              text(' ');
              if (s.quest_ai === 10) {
                link('Search building', 'ScavOut', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos <= 2) {
                text(' ');
                if (s.quest_ai === 11) {
                  link('Approach door', 'ScavOut', () => {
                    s.adpos = 3;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3 && s.adpos2 === 0) {
                text(' ');
                if (s.complevel >= 1 && s.open !== true) {
                  link('Attempt hacking', 'HackEngine', () => {
                    s.termlevel = 5;
                    s.hacking = 0;
                    s.string1b = 2;
                    s.string2b = 4;
                    s.string3b = 7;
                    s.string4b = 1;
                    s.returnpas = 2;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.open === true && s.adpos === 3) {
                text(' ');
                link('Enter', 'ScavOut', () => {
                  s.adpos = 4;
                  s.adpos2 = 0;
                  s.dooropen2 = true;
                  s.music = 7;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Continue', 'ScavOut', () => {
                  s.adpos = 6;
                });
                text(' ');
                link('Enter room', 'ScavOut', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5 && s.amirloot === 0) {
                text(' ');
                link('Take loot', 'ScavOut', () => {
                  s.amirloot = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                html('<p class="usedpass">Continue</p>');
                link('Enter door', 'ScavOut', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                html('<p class="usedpass">Enter door</p>');
                link('Fight!', 'CombatRoom', () => {
                  s.combat = 158;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text(' ');
                link('Continue', 'ScavOut', () => {
                  s.adpos = 9;
                });
                text(' ');
                if (s.amirloot2 === 0) {
                  link('Take loot', 'ScavOut', () => {
                    s.amirloot2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                html('<p class="usedpass">Continue</p>');
                link('Explain yourself!', 'ScavOut', () => {
                  s.adpos = 10;
                });
                text(' ');
                link('Execute Amir', 'ScavOut', () => {
                  s.adpos = 12;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 10) {
                html('<p class="usedpass">Continue</p><p class="usedpass">Explain yourself!</p>');
                link('Execute Amir', 'ScavOut', () => {
                  s.adpos = 12;
                });
                text(' ');
                link('Side with Amir', 'ScavOut', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos3 === 0 && s.adpos >= 11) {
                text(' ');
                link('Collect evidence', 'ScavOut', () => {
                  s.adpos3 = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 11 && s.adpos <= 12 && s.adpos3 !== 0) {
                text(' ');
                link('open gate', 'ScavOut', () => {
                  s.adpos = 13;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 13) {
                html('<p class="usedpass">open gate</p>');
                link('Attack creature!', 'CombatRoom', () => {
                  s.combat = 159;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 81) {
              text(' ');
              if (s.tancwor === undefined && s.mcrel.faith === 6) {
                text(' ');
                link('Worship (Elder)', 'ScavOut', () => {
                  s.tancwor = 1;
                });
                text(' ');
              } else {
                html('<p class="usedpass">Worship (Elder)</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 83) {
              text(' ');
              if (s.wreden === undefined) {
                s.wreden = 1;
              }
              text(' ');
              if (s.wreden === 1) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link('Continue', 'ScavOut', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 1) {
                  html('<p class="usedpass">Continue</p>');
                  link('Fight!', 'CombatRoom', () => {
                    s.combat = 181;
                    s.wreden = 2;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.wreden === 2) {
                text(' ');
                link('Continue to Eryn Hill', 'Maps', () => {
                  s.wopos = 150;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 84) {
              text(' ');
              if (s.adpos === 0 && s.oldone4 <= 13) {
                text(' ');
                link('Look closer', 'ScavOut', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('investigate hatch', 'ScavOut', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 85) {
              text(' ');
              s.clueshow = true;
              text(' ');
              if (s.adpos === 1) {
                t.clue2 = 3;
              }
              text(' ');
              if (s.adpos === 0) {
                link('take loot', 'ScavOut', () => {
                  s.adpos = 1;
                });
              } else {
                html('<p class="usedpass">take loot</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 172 && s.grittermsold === undefined && t.sellok === true) {
              text(' ');
              link('sell goods', 'ScavOut', () => {
                s.grittermsold = 1;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.scaving === 9 || s.scaving === 10 || t.justeli === true) {
              text(' ');
              link('Return', 'Pond');
              text(' ');
            }
            text(' ');
            if (s.scaving === 22 || s.scaving === 23) {
              text(' ');
              if (t.beast !== true) {
                link('Leave', 'Corazon', () => {
                  s.break = true;
                  s.music = 13;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 26) {
              text(' ');
              link('Exit boat', 'Maps', () => {
                s.wopos = 112;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 27) {
              text(' ');
              link('Leave', 'Maps', () => {
                s.wopos = 112;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 28 && s.quest_cat <= 3 && t.beastfight !== true) {
              text(' ');
              link('Leave', 'Maps', () => {
                s.wopos = 112;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 28 && s.quest_cat <= 3 && t.beastfight === true) {
              text(' ');
              link('Leave', 'Maps', () => {
                s.wopos = 115;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 28 && s.quest_cat >= 4 && t.beastfight !== true) {
              text(' ');
              link('Leave', 'Maps', () => {
                s.wopos = 115;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 29) {
              text(' ');
              link('Leave', 'Maps', () => {
                s.wopos = 112;
                s.break = true;
                s.music = 13;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 33 && s.adpos === 1) {
              text(' ');
              link('Return', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.scaving === 35 && s.adpos >= 2) {
              text(' ');
              link('Leave', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.scaving === 36) {
              text(' ');
              link('Leave', 'Maps', () => {
                s.wopos = 120;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 38) {
              text(' ');
              if (s.event === 1 && s.adpos >= 1) {
                link('Exit to hallway', 'ScavOut', () => {
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              }
              text(' ');
              if (s.event === 1 && s.adpos <= 0) {
                text(' ');
                if (s.quest_amel !== 5) {
                  text(' ');
                  link('Exit', 'Maps', () => {
                    s.break = true;
                    s.music = 13;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Exit mansion', 'ScavOut', () => {
                    s.break = true;
                    s.music = 13;
                    s.event = 99;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (
                s.event >= 2 &&
                t.seeraid !== true &&
                s.adpos2 !== 2 &&
                s.adpos2 !== 3 &&
                s.adpos2 !== 1 &&
                s.pic !== 10 &&
                t.incraft !== true
              ) {
                link('Leave', 'Maps');
              }
              text(' ');
              if (t.incraft === true) {
                link('Leave', 'Maps', () => {
                  s.break = true;
                  s.music = 13;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 49 && s.adpos >= 4 && s.quest_ms >= 4) {
              text(' ');
              link('Leave', 'Darkmere');
              text(' ');
            }
            text(' ');
            if (t.okcancel === true) {
              text(' ');
              link('Withdraw', 'Darkmere', () => {
                s.quest_ms = 9;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 76) {
              text(' ');
              if (s.action !== 3) {
                text(' ');
                if (s.action2 >= 1) {
                  include('Conclude');
                } else {
                  link('Rent bedroom', 'ScavOut', () => {
                    s.action = 7;
                  });
                }
                text(' ');
                link('Look for jobs', 'ScavOut', () => {
                  s.action = 3;
                  s.event = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.action === 3) {
                text(' ');
                link('Back', 'ScavOut', () => {
                  s.action = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 77) {
              text(' ');
              if (s.action !== 2) {
                link('Buy ammo', 'ScavOut', () => {
                  s.action = 2;
                  s.event = 0;
                });
              } else {
                html('<p class="usedpass">Buy ammo</p>');
              }
              text(' ');
              if (s.action !== 3) {
                link('Sell items', 'ScavOut', () => {
                  s.action = 3;
                });
              } else {
                html('<p class="usedpass">Sell items</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 78 && s.adpos <= 1) {
              text(' ');
              link('Leave', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.scaving === 78 && s.adpos === 3) {
              text(' ');
              link('Back', 'ScavOut', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 78 && s.adpos >= 11 && s.adpos3 >= 1) {
              text(' ');
              link('Leave', 'Maps', () => {
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 78 && s.adpos === 5) {
              text(' ');
              link('Return', 'ScavOut', () => {
                s.adpos = 4;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 81) {
              text(' ');
              link('Leave', 'Pond');
              text(' ');
            }
            text(' ');
            if (s.scaving === 84) {
              text(' ');
              if (s.complevel >= 1 && s.oldonedata === undefined && s.oldone4 >= 14) {
                link('Extract data', 'ScavOut', () => {
                  s.oldonedata = 0;
                });
              }
              text(' ');
              if (s.oldone4 >= 14) {
                link('Leave', 'Maps');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 85 && s.oldone4 === 15) {
              text(' ');
              link('Leave', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.scaving === 172) {
              text(' ');
              link('Leave', 'Maps');
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (s.clueshow === undefined) {
              text(' ');
              include('InteractStart');
              text(' ');
            } else {
              text(' ');
              include('Clues');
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
