// Migrated from Twine passage "QuestRoom" (tags: no-transition gray).
import { el, html, image, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'QuestRoom', tags: ['no-transition', 'gray'] };

export default function p_QuestRoom() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          text(' ');
          t.headline = 'Somewhere on Raana';
          text(' ');
          if (s.questgo === 1) {
            if (s.disp_kym !== 7) {
              t.headline = 'GRANDWELL HOUSE';
            } else {
              t.headline = 'KYMANTO HALL';
            }
          }
          text(' ');
          if (s.questgo === 2) {
            t.headline = 'OLD WAREHOUSE';
          }
          text(' ');
          if (s.questgo === 3 || s.questgo === 10) {
            t.headline = 'KYMANTO HALL';
          }
          text(' ');
          if (s.questgo === 4) {
            text(' ');
            if (s.disp_walton === 26 || s.disp_walton === 27) {
              t.headline = 'AMBER MALL';
            }
            text(' ');
            if (s.disp_walton >= 30 && s.disp_walton <= 35) {
              t.headline = "OLD COONEY'S HOUSE";
            }
            text(' ');
            if (s.disp_walton >= 36 && s.disp_walton <= 38) {
              t.headline = 'THE LAUNDRY';
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 5) {
            t.headline = "OLD COONEY'S HOUSE";
          }
          text(' ');
          if (s.questgo === 6) {
            text(' ');
            if (s.action1 === true) {
              t.headline = "WORKER'S BARRACKS";
            }
            text(' ');
            if (s.action2 === true) {
              if (s.action <= 2) {
                t.headline = 'WESTSIDE FUSION PLANT';
              } else {
                t.headline = 'CAMORRAH TUNNELS';
              }
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 7) {
            text(' ');
            if (s.quest_oldone === 5 || s.quest_oldone === 90 || s.action === 5) {
              t.headline = "ATTICUS' HOUSE";
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 8) {
            text(' ');
            if (s.quest_nic !== 7 && s.quest_nic !== 8) {
              text(' ');
              t.headline = 'DONWAC APARTMENTS';
              text(' ');
            } else {
              text(' ');
              t.headline = "JEFF'S GENERAL STORE";
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 9) {
            t.headline = 'THE WAREHOUSE';
          }
          text(' ');
          if (s.questgo === 11) {
            text(' ');
            if (s.disp_nika === 7) {
              text(' ');
              t.headline = "MR BELOV'S APARTMENT";
              text(' ');
            }
            text(' ');
            if (s.disp_nika >= 8) {
              text(' ');
              if (s.action2 === true) {
                text(' ');
                t.headline = 'THE TUNNEL';
                text(' ');
              } else {
                text(' ');
                t.headline = "CYKER'S SHIPPING HOLD";
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 12) {
            t.headline = "PROF. GELLER'S HOUSE";
          }
          text(' ');
          if (s.questgo === 13) {
            t.headline = "MICHELLE'S APARTMENT";
          }
          text(' ');
          if (s.questgo === 14) {
            t.headline = 'THE RAANIC BEAN';
          }
          text(' ');
          if (s.questgo === 15) {
            t.headline = 'WINTON HOUSE';
          }
          text(' ');
          if (s.questgo === 16 || s.questgo === 17) {
            t.headline = 'AVONMORE ISLAND';
          }
          text(' ');
          if (s.questgo === 18) {
            t.headline = 'HAMILTON SQUARE';
          }
          text(' ');
          if (s.questgo === 19) {
            t.headline = 'marriage ($girlname)';
            include('NewLoad');
          }
          if (s.questgo === 20) {
            t.headline = 'Birth event';
          }
          if (s.questgo === 21) {
            t.headline = 'Erenor projects';
          }
          if (s.questgo === 22) {
            t.headline = "Crow's End";
          }
          if (s.questgo === 23) {
            t.headline = 'My office';
          }
          if (s.questgo >= 24 && s.questgo <= 28) {
            t.headline = 'Marston Swamps';
          }
          el('div', { class: 'headsign' }, () => {
            show(t.headline, '_headline');
          });
          include('QuestEngine');
        });
        el('div', { class: 'pic' }, () => {
          if (s.questgo === 1) {
            text(' ');
            if (s.disp_kym === 3 || s.disp_kym === 6) {
              text(' ');
              image(s.imgpath + 'Exterior/kymanto.jpg');
              text(' ');
            }
            text(' ');
            if (
              s.action3 === false &&
              s.adpos2 !== 0 &&
              s.adpos2 !== 1 &&
              s.adpos2 !== 2 &&
              s.pic !== 8 &&
              s.pic !== 9
            ) {
              text(' ');
              if (s.disp_kym === 4 || s.disp_kym === 5) {
                text(' ');
                if (t.door !== true) {
                  text(' ');
                  if (s.state === 0) {
                    html('<img src="Pics/Interiors/kymanto2.jpg">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Interiors/kymanto2.jpg">');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.soldiers !== true && t.open !== true) {
                    text(' ');
                    image(s.imgpath + 'Interiors/kymanto4.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    if (t.soldiers === true) {
                      text(' ');
                      image(s.imgpath + 'Interiors/kymanto6.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Interiors/kymanto5.jpg');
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
            text(' ');
            if (s.adpos2 >= 0 && s.disp_kym <= 4) {
              text(' ');
              image(s.imgpath + 'Interiors/kymanto7.jpg');
              text(' ');
            }
            text(' ');
            if (s.disp_kym === 5 && s.action3 === true) {
              text(' ');
              if (s.state === 0) {
                html('<img src="Pics/Interiors/kymanto3.jpg">');
              }
              text(' ');
              if (s.state === 1) {
                html('<img src="Pics/Interiors/kymanto3.jpg">');
              }
              text(' ');
            }
            text(' ');
            if (s.disp_kym === 8) {
              text(' ');
              if (s.action2 === false) {
                text(' ');
                if (s.intalk === true) {
                  text(' ');
                  image(s.imgpath + 'Interiors/mrderwin2.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Interiors/kymanto.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pic === 8) {
              text(' ');
              image(s.imgpath + 'Interiors/kymanto8.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 9) {
              text(' ');
              image(s.imgpath + 'Interiors/kymanto9.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 2) {
            text(' ');
            if (s.quest1 <= 3) {
              text(' ');
              image(s.imgpath + 'Exterior/quest1_1.jpg');
              text(' ');
            } else {
              text(' ');
              if (t.piccy === undefined) {
                text(' ');
                image(s.imgpath + 'Exterior/quest1_2.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Exterior/quest1_2b.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 3 || s.questgo === 10) {
            text(' ');
            if (t.isinbig !== true) {
              text(' ');
              if (s.woman !== true && s.derwin !== true) {
                text(' ');
                image(s.imgpath + 'Interiors/kymanto.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (t.soldiers === true) {
                text(' ');
                image(s.imgpath + 'qpics/kymsold2.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.woman === true) {
              text(' ');
              image(s.imgpath + 'Interiors/kymwoman.jpg');
              text(' ');
            }
            text(' ');
            if (s.derwin === true) {
              text(' ');
              image(s.imgpath + 'Interiors/mrderwin2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 4) {
            text(' ');
            if (s.disp_walton <= 29) {
              text(' ');
              if (s.action1 === true) {
                text(' ');
                image(s.imgpath + 'qpics/jack.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/walton1.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.disp_walton >= 30 && s.disp_walton <= 35) {
              text(' ');
              if (t.nopic !== true && s.disp_walton <= 30) {
                text(' ');
                image(s.imgpath + 'qpics/walton2.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.nopic === true && s.disp_walton <= 30) {
              text(' ');
              image(s.imgpath + 'qpics/walton2.jpg');
              text(' ');
            }
            text(' ');
            if (s.disp_walton >= 31 && s.disp_walton <= 35) {
              text(' ');
              image(s.imgpath + 'qpics/walton2b.jpg');
              text(' ');
            }
            text(' ');
            if (s.disp_walton >= 36) {
              text(' ');
              if (s.disp_walton === 36 && s.action <= 2) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/walton3.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/walton3.jpg">');
                }
                text(' ');
              } else {
                text(' ');
                if (s.action <= 3 && s.action5b !== true) {
                  text(' ');
                  image(s.imgpath + 'qpics/walton4.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action >= 4 && s.action5b !== true) {
                text(' ');
                image(s.imgpath + 'qpics/walton4b.jpg');
                text(' ');
              }
              text(' ');
              if (s.action5b === true) {
                text(' ');
                image(s.imgpath + 'qpics/walton4c.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 5) {
            text(' ');
            if (t.michpic === 1) {
              text(' ');
              image(s.imgpath + 'qpics/michpic.jpg');
              text(' ');
            }
            text(' ');
            if (t.michpic === 2) {
              text(' ');
              image(s.imgpath + 'qpics/michpic2.jpg');
              text(' ');
            }
            text(' ');
            if (t.michpic === 3) {
              text(' ');
              image(s.imgpath + 'qpics/michpic3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 6) {
            text(' ');
            if (s.action1 === true) {
              text(' ');
              if (s.state === 0) {
                html('<img src="Pics/qpics/shroombar.jpg">');
              }
              text(' ');
              if (s.state === 1) {
                html('<img src="Pics/qpics/shroombar.jpg">');
              }
              text(' ');
            }
            text(' ');
            if (s.action2 === true) {
              text(' ');
              if (s.action <= 2) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/camorrah0.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/camorrah0.jpg">');
                }
                text(' ');
              } else {
                text(' ');
                if (t.showdoor !== true) {
                  text(' ');
                  if (s.state === 0) {
                    html('<img src="Pics/qpics/camorrah.jpg">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/qpics/camorrah.jpg">');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.state === 0) {
                    html('<img src="Pics/qpics/stokke1_2.jpg">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/qpics/stokke1_2.jpg">');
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
          if (s.questgo === 7) {
            text(' ');
            if (s.action === 1) {
              text(' ');
              if (s.event3 !== true) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/oldone1.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/oldone1.jpg">');
                }
                text(' ');
              }
              text(' ');
              if (s.event3 === true) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/oldone3.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/oldone3.jpg">');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 2) {
              text(' ');
              if (s.action3 !== true) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/oldone4.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/oldone4.jpg">');
                }
                text(' ');
              } else {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/oldone5.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/oldone5.jpg">');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 3 || s.action === 4) {
              text(' ');
              if (s.action !== 4) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/oldone6.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/oldone6.jpg">');
                }
                text(' ');
              } else {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/oldone7.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/oldone7.jpg">');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 5) {
              text(' ');
              if (s.state === 0) {
                html('<img src="Pics/qpics/oldone6.jpg">');
              }
              text(' ');
              if (s.state === 1) {
                html('<img src="Pics/qpics/oldone6.jpg">');
              }
              text(' ');
            }
            text(' ');
            if (s.quest_oldone === 90) {
              text(' ');
              if (s.state === 0) {
                html('<img src="Pics/qpics/oldone7.jpg">');
              }
              text(' ');
              if (s.state === 1) {
                html('<img src="Pics/qpics/oldone7.jpg">');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 8) {
            text(' ');
            if (t.pica === 1) {
              image(s.imgpath + 'qpics/apart.jpg');
            }
            text(' ');
            if (t.pica === 2) {
              image(s.imgpath + 'qpics/apart2.jpg');
            }
            text(' ');
            if (t.pica === 3) {
              image(s.imgpath + 'qpics/apart3.jpg');
            }
            text(' ');
            if (t.pica === 4) {
              image(s.imgpath + 'qpics/apart4.jpg');
            }
            text(' ');
            if (s.quest_nic >= 7 && s.quest_nic !== 9) {
              text(' ');
              if (s.action === 0) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/nic1.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/nic1.jpg">');
                }
                text(' ');
              } else {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/nic2.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/nic2.jpg">');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 9) {
            text(' ');
            if (s.action === 1 && s.insideware !== true) {
              text(' ');
              if (s.state === 0) {
                html('<img src="Pics/qpics/door2.jpg">');
              }
              text(' ');
              if (s.state === 1) {
                html('<img src="Pics/qpics/door2.jpg">');
              }
            }
            text(' ');
            if (s.action === 11 && s.insideware !== true) {
              text(' ');
              include('KeyPad2');
              text(' ');
            }
            text(' ');
            if (s.insideware !== true) {
              text(' ');
              if (s.action !== 1 && s.action !== 3 && s.action !== 11) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/kym1.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/kym1.jpg">');
                }
                text(' ');
              }
              text(' ');
              if (t.fighttime === true) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/kymsold.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/kymsold.jpg">');
                }
                text(' ');
              }
              text(' ');
              if (s.action === 2) {
                el('div', { class: 'vendorplace' }, () => {
                  if (s.state === 0) {
                    html('<img src="Pics/qpics/char/cykerguard.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/qpics/char/cykerguard.png">');
                  }
                });
              }
              text(' ');
            }
            text(' ');
            if (s.insideware === true) {
              text(' ');
              if (t.notyet === true) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/kym1.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/kym1.jpg">');
                }
                text(' ');
              }
              text(' ');
              if (s.action <= 5 && t.notyet !== true) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/kym2.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/kym2.jpg">');
                }
                text(' ');
              }
              text(' ');
              if (s.action === 6) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/kym3.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/kym3.jpg">');
                }
                text(' ');
              }
              text(' ');
              if (s.action === 7) {
                text(' ');
                if (s.event !== 100) {
                  text(' ');
                  if (t.door === 0) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/qpics/kym5.jpg">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/qpics/kym5.jpg">');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/qpics/kym6.jpg">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/qpics/kym6.jpg">');
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.state === 0) {
                    html('<img src="Pics/qpics/kym7.jpg">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/qpics/kym7.jpg">');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action === 8) {
                text(' ');
                if (s.state === 0) {
                  html('<img src="Pics/qpics/kym4.jpg">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/kym4.jpg">');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.questgo === 11) {
            text(' ');
            if (s.disp_nika === 7) {
              text(' ');
              if (s.action === 0) {
                text(' ');
                image(s.imgpath + 'qpics/nika0.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/nika1.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.disp_nika === 8) {
              text(' ');
              if (s.action2 === true) {
                text(' ');
                if (t.tunnelroom !== true) {
                  text(' ');
                  if (s.tunnelhealth >= 1) {
                    text(' ');
                    image(s.imgpath + 'qpics/nika2.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'qpics/nika3.jpg');
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/nika4.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action1 === true) {
                text(' ');
                if (t.ent === true) {
                  text(' ');
                  image(s.imgpath + 'qpics/nika6.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action3 === true) {
                text(' ');
                image(s.imgpath + 'qpics/nika5.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.disp_nika === 9) {
              text(' ');
              image(s.imgpath + 'qpics/nika5.jpg');
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.questgo === 12) {
            text(' ');
            image(s.imgpath + 'qpics/geller.jpg');
            text(' ');
          }
          text(' ');
          if (s.questgo === 13) {
            text(' ');
            if (s.action !== 5 && s.action !== 6) {
              text(' ');
              if (t.showbed === true) {
                text(' ');
                image(s.imgpath + 'Av6/apart1.jpg');
                text(' ');
              } else {
                text(' ');
                if (s.michlive === 1) {
                  text(' ');
                  image(s.imgpath + 'Av6/apartbad.jpg');
                  text(' ');
                }
                text(' ');
                if (s.michlive === 2) {
                  text(' ');
                  image(s.imgpath + 'Av6/apartgood.jpg');
                  text(' ');
                }
                text(' ');
                if (s.michlive === 3) {
                  text(' ');
                  image(s.imgpath + 'Av6/apartnice.jpg');
                  text(' ');
                }
                text(' ');
                if (s.michlive >= 4) {
                  text(' ');
                  image(s.imgpath + 'Av6/apartgreat.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.action === 5) {
                text(' ');
                if (t.showbed === true) {
                  text(' ');
                  image(s.imgpath + 'Av6/apart1.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Av6/apart2.jpg');
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Av6/apart3.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 14) {
            text(' ');
            if (t.showwait !== 1 && t.showwait !== 2) {
              text(' ');
              image(s.imgpath + 'Exterior/raanicbean.jpg');
              text(' ');
            }
            text(' ');
            if (t.showwait === 1 && s.nsfw === undefined) {
              text(' ');
              image(s.imgpath + 'Exterior/raanicbean2.jpg');
              text(' ');
            }
            text(' ');
            if (t.showwait === 2 && s.nsfw === undefined) {
              text(' ');
              image(s.imgpath + 'Exterior/raanicbean3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 15) {
            text(' ');
            if (t.bropic === true) {
              el('div', { class: 'storybottom' }, () => {
                image(s.imgpath + 'qpics/stuff/bropic.jpg');
              });
            }
            text(' ');
            if (s.adpos === 0 && s.adpos2 === 0 && t.wintsex !== true) {
              text(' ');
              image(s.imgpath + 'qpics/winton1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 0 && s.adpos2 === 1 && t.wintsex !== true) {
              text(' ');
              image(s.imgpath + 'qpics/winton3.jpg');
              text(' ');
            }
            text(' ');
            if (t.wintsex === true) {
              text(' ');
              image(s.imgpath + 'qpics/winton66.jpg');
              text(' ');
            }
            text(' ');
            if (t.wintsex !== true) {
              text(' ');
              if (s.adpos === 1 || s.adpos === 99) {
                text(' ');
                image(s.imgpath + 'qpics/winton2.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 3 || s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/winton3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/winton4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 16) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/winton5.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 || s.adpos === 2) {
              text('  ');
              image(s.imgpath + 'qpics/winton6.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text('  ');
              image(s.imgpath + 'qpics/winton7.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text('  ');
              image(s.imgpath + 'qpics/winton8.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text('  ');
              image(s.imgpath + 'qpics/winton9.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 99 && t.keying !== true) {
              text('  ');
              if (s.open !== true) {
                text(' ');
                image(s.imgpath + 'qpics/winton9b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/winton9c.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text('  ');
              image(s.imgpath + 'qpics/winton10.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 8) {
              text('  ');
              image(s.imgpath + 'qpics/winton11.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text('  ');
              if (s.adpos3 !== 2) {
                text(' ');
                image(s.imgpath + 'qpics/winton12.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/winton13.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos2 === 2) {
              text(' ');
              include('KeyPad2');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 17) {
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/winton14.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/oldone2_1.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 18) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/winton15.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text('  ');
              image(s.imgpath + 'qpics/winton16.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text('  ');
              image(s.imgpath + 'qpics/winton16.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3 || s.adpos === 4) {
              text('  ');
              if (s.prowkill === undefined) {
                text(' ');
                if (s.adpos === 3) {
                  text(' ');
                  image(s.imgpath + 'qpics/winton18.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/winton18b.jpg');
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/winton18.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 19) {
            text(' ');
            if (s.adpos <= 2) {
              text(' ');
              image(s.imgpath + 'Interiors/wed1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text('  ');
              image(s.imgpath + 'Interiors/wed2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text('  ');
              if (s.mcrel.faith <= 3) {
                text(' ');
                if (s.state === 0) {
                  text(' ');
                  t.path = 'C:/Telsior/Pics/Av' + s.girlid;
                  text(' ');
                }
                text(' ');
                if (s.state === 1) {
                  text(' ');
                  t.path = 'Pics/Av' + s.girlid;
                  text(' ');
                }
                text(' ');
                image(t.path + '/mar.jpg');
                text(' ');
              }
              text(' ');
              if (s.mcrel.faith === 4) {
                text(' ');
                image(s.imgpath + 'Interiors/cer4.jpg');
                text(' ');
              }
              text(' ');
              if (s.mcrel.faith === 5) {
                text(' ');
                image(s.imgpath + 'Interiors/cer5.jpg');
                text(' ');
              }
              text(' ');
              if (s.mcrel.faith === 6) {
                text(' ');
                image(s.imgpath + 'Interiors/cer6.jpg');
                text(' ');
              }
              text(' ');
              if (s.mcrel.faith === 8) {
                text(' ');
                image(s.imgpath + 'Interiors/cer8.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text('  ');
              if (s.marfeast <= 2) {
                text(' ');
                image(s.imgpath + 'Interiors/wed4.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/wed3.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text('  ');
              image(s.imgpath + 'Interiors/wed4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 20) {
            text(' ');
            image(s.imgpath + 'AvGen/birth.jpg');
            text(' ');
          }
          text(' ');
          if (s.questgo === 21) {
            text(' ');
            if (s.pic === 1) {
              text(' ');
              image(s.imgpath + 'qpics/lov1.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 2) {
              text(' ');
              image(s.imgpath + 'qpics/lov2.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 3) {
              text(' ');
              image(s.imgpath + 'qpics/lov3.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 4) {
              text(' ');
              image(s.imgpath + 'qpics/lov4.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 5) {
              text(' ');
              image(s.imgpath + 'qpics/lov5.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 6) {
              text(' ');
              image(s.imgpath + 'qpics/lov6.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 7) {
              text(' ');
              image(s.imgpath + 'qpics/lov7.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 71) {
              text(' ');
              if (t.torihere === true) {
                text(' ');
                image(s.imgpath + 'qpics/lov7b_tori.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/lov7b.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pic === 72) {
              text(' ');
              image(s.imgpath + 'qpics/lov7c.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 73) {
              text(' ');
              image(s.imgpath + 'qpics/lov7d.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 74) {
              text(' ');
              image(s.imgpath + 'qpics/lov7e.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 75) {
              text(' ');
              image(s.imgpath + 'qpics/lov7f.png');
              text(' ');
            }
            text(' ');
            if (s.pic === 76) {
              text(' ');
              image(s.imgpath + 'qpics/lov7g.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 8) {
              text(' ');
              image(s.imgpath + 'qpics/lov8.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 9) {
              text(' ');
              image(s.imgpath + 'qpics/lov9.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 10) {
              text(' ');
              image(s.imgpath + 'qpics/lov10.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 11) {
              text(' ');
              image(s.imgpath + 'qpics/lov11.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 12) {
              text(' ');
              image(s.imgpath + 'qpics/lov12.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 13) {
              text(' ');
              image(s.imgpath + 'qpics/lov13.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 14) {
              text(' ');
              image(s.imgpath + 'qpics/lov14.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 15) {
              text(' ');
              image(s.imgpath + 'qpics/lov15.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 16) {
              text(' ');
              if (t.torihere === true) {
                text(' ');
                image(s.imgpath + 'qpics/lov16_tori.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/lov16.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pic === 17) {
              text(' ');
              image(s.imgpath + 'qpics/lov17.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 99) {
              text(' ');
              include('KeyTest');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 22) {
            text(' ');
            if (s.pic === 1) {
              text(' ');
              image(s.imgpath + 'qpics/tier4.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 2) {
              text(' ');
              image(s.imgpath + 'qpics/tier4b.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 3) {
              text(' ');
              image(s.imgpath + 'qpics/tier4c.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 99) {
              text(' ');
              include('KeyTest');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 23) {
            text(' ');
            if (s.quest_bro === 6) {
              text(' ');
              image(s.imgpath + 'qpics/bro8.jpg');
              text(' ');
            }
            text(' ');
            if (s.quest_bro === 7) {
              text(' ');
              image(s.imgpath + 'qpics/bro9.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 24) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'Exterior/cera1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 && s.action1 !== true) {
              text(' ');
              image(s.imgpath + 'Exterior/cera2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 && s.action1 === true) {
              text(' ');
              image(s.imgpath + 'Exterior/cera3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2 && s.adpos <= 4) {
              text(' ');
              image(s.imgpath + 'Exterior/cera4.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5 || s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'Exterior/cera5.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'Exterior/cera6b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'Exterior/cera8b.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 25) {
            text(' ');
            if (s.adpos === 0) {
              image(s.imgpath + 'Exterior/cera6.jpg');
            }
            text(' ');
            if (s.adpos === 1 || s.adpos === 2) {
              image(s.imgpath + 'Exterior/cera7.jpg');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 26) {
            text(' ');
            if (s.adpos === 0) {
              image(s.imgpath + 'Exterior/cera8.jpg');
            }
            text(' ');
            if (s.adpos === 1) {
              image(s.imgpath + 'Exterior/cera9.jpg');
            }
            text(' ');
            if (s.adpos === 2) {
              image(s.imgpath + 'Exterior/cera10.jpg');
            }
            text(' ');
          }
          text(' ');
          if (s.questgo === 27 || s.questgo === 28) {
            text(' ');
            if (s.pic === 1) {
              image(s.imgpath + 'qpics/cera101.jpg');
            }
            text(' ');
            if (s.pic === 2) {
              image(s.imgpath + 'qpics/cera102.jpg');
            }
            text(' ');
            if (s.pic === 3) {
              image(s.imgpath + 'qpics/cera103.jpg');
            }
            text(' ');
            if (s.pic === 4) {
              image(s.imgpath + 'qpics/cera104.jpg');
            }
            text(' ');
            if (s.pic === 5) {
              image(s.imgpath + 'qpics/cera105.jpg');
            }
            text(' ');
            if (s.pic === 6) {
              image(s.imgpath + 'qpics/cera106.jpg');
            }
            text(' ');
            if (s.pic === 7) {
              image(s.imgpath + 'qpics/cera107.jpg');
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
            include('QuestCho');
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.questgo === 1 && s.disp_kym === 3) {
              link('Leave', 'Whitehaven');
            }
            text(' ');
            if (s.questgo === 15) {
              text('  ');
              if (s.oldone2 <= 8) {
                text(' ');
                if (t.helpy === true || s.adpos >= 5) {
                  text(' ');
                  link('Leave', 'Crows');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.oldone2 >= 10 && s.adpos2 === 0) {
                text(' ');
                link('LEave', 'Crows');
                text(' ');
              }
              text(' ');
              if (t.nomerc === true) {
                text(' ');
                link('LEave', 'Crows');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.questgo === 16) {
              text(' ');
              if (s.adpos2 <= 0 && s.action11 === false) {
                link('Leave', 'Maps', () => {
                  s.break = true;
                  s.music = 13;
                });
              }
              text(' ');
              if (s.adpos === 5 && s.isloot2 === undefined) {
                link('Take loot', 'QuestRoom', () => {
                  s.isloot2 = 1;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.questgo === 18) {
              text(' ');
              if (s.oldone3 === 5 && s.adpos === 1) {
                link('Leave', 'Hamilton', () => {
                  s.music = 1;
                  s.break = true;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.questgo === 21) {
              text(' ');
              if (s.talk1 === true || s.talk2 === true) {
                text(' ');
                if (s.quest_lovi >= 14) {
                  text(' ');
                  link('Return', 'Docks', () => {
                    s.quest_lovi = 15;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.questgo === 22) {
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('Back', 'QuestRoom', () => {
                  s.adpos = 1;
                  s.pic = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 3) {
                text(' ');
                if (t.lastroom === true) {
                  text(' ');
                  link('End quest', 'Crows', () => {
                    s.enstart = 6;
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Leave building', 'Crows', () => {
                    s.music = 1;
                    s.break = true;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.questgo === 23) {
              text(' ');
              if (s.action3 === true) {
                text(' ');
                if (s.wasinw === true) {
                  text(' ');
                  link('Return', 'WInt', () => {
                    s.action8 = false;
                    s.event = 0;
                    s.action = 0;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Return', 'Interact', () => {
                    s.action8 = false;
                    s.event = 0;
                    s.action = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.questgo === 28) {
              text(' ');
              if (s.adpos === 5 || s.adpos === 6) {
                text(' ');
                link('Leave', 'Swamps', () => {
                  s.wopos = 55;
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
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
          include('LockedPark');
        });
      });
    });
  });
}
