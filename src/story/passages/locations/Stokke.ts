// Migrated from Twine passage "Stokke" (tags: gray).
import { el, goto, hovertip, html, image, imageLink, include, random, s, setup, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Stokke', tags: ['gray'] };

export default function p_Stokke() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          if (s.stokkechar === undefined) {
            s.stokkechar = 1;
          }
          if (s.faction.ikaanos.control <= 4) {
            t.ranexplo2 = random(1, 4);
          }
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
          delete s.mercsay;
          text(' ');
          include('GirlCheck');
          text(' ');
          s.pic = 0;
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
          s.wopos = 70;
          text(' ');
          delete s.defevent;
          text(' ');
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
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
          include('ResetAllValues');
          text(' ');
          if (s.aimstore !== undefined) {
            text(' ');
            if (s.aimstore[0] >= 1 && s.aimstore[1] === 0) {
              text(' ');
              goto('Scaving');
              text(' ');
              s.scaving = 51;
              text(' ');
              s.adpos = 0;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/stokke.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/stokke_night.jpg');
            text(' ');
          }
          text(' ');
          if (setup.raanaExpandedEnabledV1677('manhunter')) {
            text('  ');
            include('RaanaManhunterInit');
            el('div', { class: 'lighthover', style: 'position:absolute; left:120px; top:100px; z-index:10;' }, () => {
              if (s.manout.built === 1) {
                text(' ');
                hovertip('Manhunter Outpost', () => {
                  text(' ');
                  el('span', { class: 'raana-mh-mapicon' }, () => {
                    text(' ');
                    image(s.imgpath + 'Maps/buildsmall.png');
                    text(' ');
                    el('span', { class: 'raana-mh-mapicon-art' }, () => {
                      imageLink('Mods/HouseWars/Man.out/Manhunter_outpost.map.png', 'ManhunterOutpost');
                    });
                    text(' ');
                  });
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                hovertip('Empty lot', () => {
                  imageLink(s.imgpath + 'Maps/buildsmall.png', 'TestLotStokke');
                });
                text(' ');
              }
            });
          }
          text(' ');
          if (s.quest_smr !== 55) {
            text(' ');
            if (s.stokkeband1 >= 1) {
              el('div', { class: 'enpos6 lighthover' }, () => {
                if (s.stokkeband5 === undefined) {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 70;
                  });
                  text(' ');
                } else {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Maps/enemy.png');
                  });
                }
              });
            }
            text(' ');
            if (s.stokkeband2 >= 1) {
              el('div', { class: 'enpos7new lighthover' }, () => {
                if (s.stokkeband5 === undefined) {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 71;
                  });
                  text(' ');
                } else {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Maps/enemy.png');
                  });
                }
              });
            }
            text(' ');
            if (s.stokkeband3 >= 1) {
              el('div', { class: 'enpos8 lighthover' }, () => {
                if (s.stokkeband5 === undefined) {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                    s.combat = 72;
                  });
                  text(' ');
                } else {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Maps/enemy.png');
                  });
                }
              });
            }
            text(' ');
            if (s.stokkeband4 >= 1) {
              el('div', { class: 'enpos9 lighthover' }, () => {
                if (s.stokkeband5 === undefined) {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemyboss.png', 'CombatRoom', () => {
                    s.combat = 73;
                  });
                  text(' ');
                } else {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Maps/enemyboss.png');
                  });
                }
              });
            }
            text(' ');
            if (s.stokkeband5 >= 1) {
              el('div', { class: 'stokkewall lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemywall.png', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 52;
                });
              });
            }
            text(' ');
          } else {
            text('  ');
            if (s.smrfinal1 >= 1) {
              el('div', { class: 'enpos8 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 11;
                });
              });
            }
            text(' ');
            if (s.smrfinal2 >= 1) {
              el('div', { class: 'enpos9 lighthover' }, () => {
                if (s.smrfinal1 >= 1) {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Maps/enemybossah.png');
                  });
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/enemybossah.png', 'CombatRoom', () => {
                    s.combat = 199;
                    s.neen = 12;
                  });
                  text(' ');
                }
              });
            }
            text(' ');
          }
          text(' ');
          if (s.stokkeen1 >= 1) {
            el('div', { class: 'enpos10 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 74;
              });
            });
          }
          text(' ');
          if (s.owntext2 === 2 && s.stokkeen2 === undefined) {
            el('div', { class: 'cyberc scale70' }, () => {
              hovertip('The three masters', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/opacimg.png', 'MScaving', () => {
                  s.mscaving = 30;
                  s.adpos = 0;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.stokkeen2 >= 1) {
            el('div', { class: 'enpos11 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 75;
              });
            });
          }
          text(' ');
          if (s.weatherroll >= 3 && s.weatherroll <= 7 && s.daycount >= 60 && s.daycount <= 220) {
            text(' ');
            if (s.stokkeen3 >= 1) {
              el('div', { class: 'enpos12 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 76;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.stokkeen4 >= 1) {
            el('div', { class: 'enpos13 lighthover' }, () => {
              if (s.stokkeen4 === 2) {
                text(' ');
                hovertip("Invested (Felton's Gang)", () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/investicon.png', 'CombatRoom', () => {
                    s.combat = 77;
                  });
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 77;
                });
                text(' ');
              }
            });
          }
          text(' ');
          if (s.weatherroll >= 3 && s.weatherroll <= 7 && s.daycount >= 60 && s.daycount <= 220) {
            text(' ');
            if (s.stokkeen5 >= 1) {
              el('div', { class: 'enpos14 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 78;
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.weatherroll >= 3 && s.weatherroll <= 7) {
            text(' ');
            if (s.stokkeen6 <= 1) {
              el('div', { class: 'enpos15 lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 79;
                });
              });
            }
            text(' ');
          }
          el('div', { class: 'stokkespec2 lighthover' }, () => {
            hovertip('drainage pipe', () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                s.scaving = 99;
              });
              text(' ');
            });
          });
          if (s.knowunder === true) {
            el('div', { class: 'underworld lighthover' }, () => {
              hovertip('The underworld', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                  s.scaving = 72;
                  s.adpos = 0;
                  s.music = 5;
                  s.break = true;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.quest_bro >= 3) {
            el('div', { class: 'broplace lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/brothers.png', 'Scaving', () => {
                s.scaving = 4;
                s.adpos = 0;
              });
            });
          }
          text(' ');
          if (s.stokkescav === 1 && s.stokkespec4 <= 5) {
            el('div', { class: 'stokkespec1 lighthover' }, () => {
              hovertip('abandoned house', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/poiicon.png', 'Scaving', () => {
                  s.scaving = 2;
                  s.adpos = 1;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.quest_ai === 7 && s.daycount >= 200) {
            el('div', { class: 'amir3 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/amir3.png', 'MScaving', () => {
                s.mscaving = 18;
                s.adpos = 0;
                s.adpos2 = 0;
                s.music = 5;
                s.break = true;
              });
            });
          }
          text(' ');
          if (s.quest_rosita === 2) {
            el('div', { class: 'kaseyen9 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/goonies.png', 'MScaving', () => {
                s.mscaving = 27;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.gooniesremain === true) {
            el('div', { class: 'kaseyen9 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/goonies.png', 'CombatRoom', () => {
                s.combat = 161;
              });
            });
          }
          text(' ');
          if (s.quest_swg >= 4 && s.quest_swg <= 5 && (s.ownswg === undefined || s.techbook5 === 0)) {
            el('div', { class: 'swg lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/swg.png', 'M2Scaving', () => {
                s.m2scaving = 18;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.mcrel.faith >= 2 && s.mcrel.faith <= 8 && s.mcrel.faith !== 6 && t.okpreach === true) {
            el('div', { class: 'kaseyen8 lighthover' }, () => {
              hovertip('preach!', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/preach.png', 'M3Scaving', () => {
                  s.m3scaving = 58;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.quest_aim === 3) {
            el('div', { class: 'assembly lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/dakraid.png', 'Scaving', () => {
                s.scaving = 55;
                s.adpos = 0;
                s.adpos2 = 0;
                s.music = 15;
                s.break = true;
              });
            });
          }
          text(' ');
          if (s.banditgirl === undefined) {
            s.banditgirl = 0;
          }
          text(' ');
          if (s.stokkespec3 <= 2) {
            el('div', { class: 'stokkespec3 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/juno.png', 'Scaving', () => {
                s.scaving = 2;
                s.adpos = 1;
                s.adpos2 = 5;
                s.stokkespec3 = 2;
                s.lookjune = true;
              });
            });
          }
          text(' ');
          if (s.ver >= 10830 && s.ownjuno >= 1) {
            text(' ');
            if (s.npc.av4.state === 0 && s.npc.av4.age <= 65 && s.npc.av4.masterlove >= 20) {
              el('div', { class: 'stokkespec3 lighthover' }, () => {
                hovertip('Juno', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av4';
                    s.pic = 1;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.quest_catho5 === 1) {
            el('div', { class: 'furrys' }, () => {
              html('<br><br><br><br><br>');
              el('div', { class: 'nudge40right' }, () => {
                if ((s.stokkeen6 <= 1 && s.weatherroll >= 3 && s.weatherroll <= 7) || s.banditgirl <= 0) {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Maps/bunker.png');
                  });
                } else {
                  el('div', { class: 'lighthover' }, () => {
                    imageLink(s.imgpath + 'Maps/bunker.png', 'M3Scaving', () => {
                      s.m3scaving = 60;
                      s.adpos = 0;
                      s.adpos2 = 0;
                      s.break = true;
                      s.music = 5;
                    });
                  });
                }
              });
            });
          }
          text(' ');
          if (s.banditgirl <= 0) {
            el('div', { class: 'enpos4 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 137;
              });
            });
          }
          text(' ');
          if (s.anders === 2) {
            el('div', { class: 'kaseyen6 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 110;
              });
            });
          }
          text(' ');
          if (s.quest_tut >= 8 && t.anselhere === true) {
            t.tutok = true;
          }
          text(' ');
          if (s.quest_tut !== 99) {
            text(' ');
            if (s.quest_tut >= 9 || t.tutok === true) {
              el('div', { class: 'belial lighthover' }, () => {
                imageLink(s.imgpath + 'Maps/belial.png', 'Scaving', () => {
                  s.scaving = 40;
                  s.adpos = 0;
                  s.bell = true;
                  s.noclick = true;
                  s.inside = true;
                  s.wopos = 71;
                });
              });
            }
            text(' ');
          }
          el('div', { class: 'upmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_marstonup.png', 'Marston');
          });
          el('div', { class: 'rightup lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_ishirright.png', 'Maps', () => {
              s.break = true;
              s.music = 13;
              s.wopos = 29;
            });
          });
          if (s.quest_aim !== 99) {
            text(' ');
            if (s.days >= 3 || s.state === 0 || s.invhold >= 50) {
              text(' ');
              if (s.quest_aim !== 4) {
                el('div', { class: 'aig lighthover' }, () => {
                  if (s.aimstore !== undefined) {
                    if (s.aimstore[4] >= 2) {
                      el('div', { class: 'fachead' }, () => {
                        image(s.imgpath + 'Maps/iown.png');
                      });
                    }
                  }
                  text(' ');
                  imageLink(s.imgpath + 'Maps/butt_ai.png', 'Aig', () => {
                    s.bell = true;
                    s.noclick = true;
                  });
                });
              } else {
                el('div', { class: 'aig lighthover' }, () => {
                  if (s.aimstore !== undefined) {
                    if (s.aimstore[4] >= 2) {
                      el('div', { class: 'fachead' }, () => {
                        image(s.imgpath + 'Maps/iown.png');
                      });
                    }
                  }
                  text(' ');
                  imageLink(s.imgpath + 'Maps/butt_ai.png', 'Scaving', () => {
                    s.bell = true;
                    s.scaving = 55;
                    s.adpos = 8;
                  });
                });
              }
              text(' ');
            }
            text(' ');
          }
          el('div', { class: 'downmiddleleft lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_kaseydown.png', 'Kasey');
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            include('Ranamb');
            if (s.faction.ikaanos.control <= 4 && t.ranamb <= 5 && s.ambinc === undefined) {
              text(' ');
              s.combat = 138;
              text(' ');
              s.ambcity = true;
              text(' ');
              goto('CombatRoom');
              text(' ');
              delete s.ambinc;
              text(' ');
            }
            if (
              s.faction.ikaanos.control <= 19 &&
              t.ranamb <= 5 &&
              s.ambinc === undefined &&
              s.diff >= 3 &&
              s.followers <= 0
            ) {
              text(' ');
              s.combat = 138;
              text(' ');
              s.ambcity = true;
              text(' ');
              goto('CombatRoom');
              text(' ');
              delete s.ambinc;
              text(' ');
            }
            if (s.faction.ikaanos.control <= 74 && s.ambinc === 1 && t.ranamb <= 10) {
              text(' ');
              s.combat = 138;
              text(' ');
              s.ambcity = true;
              text(' ');
              goto('CombatRoom');
              text(' ');
            }
            html(
              '<div class="utforskar_rubrik">STOKKE HILLS <div class="tex5px"><hr color="black"></div></div><br>' +
                '<br>',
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
        delete s.justgotamb;
      });
    });
  });
}
