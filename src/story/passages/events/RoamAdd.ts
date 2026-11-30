// Migrated from Twine passage "RoamAdd" (tags: nobr no-transition gray menu).
import {
  action,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  print,
  s,
  setup,
  show,
  t,
  text,
} from '../../api';

export const meta = { name: 'RoamAdd', tags: ['nobr', 'no-transition', 'gray', 'menu'] };

export default function p_RoamAdd() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          text(' ');
          include('HealthCalc');
          text(' ');
          if (s.ownclea === 1) {
            s.ownclea = 2;
            include('Clea');
          }
          if (s.firstay === undefined && s.c_npc === 'av27') {
            s.pic = 17;
            t.talkay = true;
          }
          t.npc = s.npc[s.c_npc];
          s.npccost = 0;
          if (t.npc.girlid === 11 && s.quest_aria >= 20 && s.quest_aria <= 98) {
            t.chancellor = true;
          }
          if (t.npc.girlid === 11 && s.quest_aria >= 99) {
            t.cashblock = true;
          }
          if (t.npc.girlid === 13 && s.wopos === 10) {
            if (s.npc.av13.state === 0 || t.cathere === true) {
              t.catin = true;
            }
          }
          if (t.npc.girlid <= 19) {
            s.npccost = 0;
          }
          if (t.npc.girlid === 20) {
            s.npccost = 250;
          }
          if (t.npc.girlid === 21) {
            s.npccost = 1000;
          }
          if (t.npc.girlid === 22) {
            s.npccost = 600;
          }
          if (t.npc.girlid === 23) {
            s.npccost = 2500;
          }
          if (t.npc.girlid === 24) {
            s.npccost = 150;
          }
          if (t.npc.girlid === 25) {
            s.npccost = 1500;
          }
          if (t.npc.girlid === 26) {
            s.npccost = 150;
          }
          if (t.npc.girlid === 27) {
            s.npccost = 3000;
            text(' ');
            if (s.firstay === 3) {
              s.npccost += 500;
            }
          }
          if (t.npc.girlid === 29) {
            s.npccost = 1900;
          }
          if (t.npc.girlid === 30) {
            s.npccost = 150;
          }
          if (t.npc.girlid === 31) {
            s.npccost = 300;
          }
          if (t.npc.girlid === 32) {
            s.npccost = 500;
          }
          if (t.npc.girlid === 33) {
            s.npccost = 700;
          }
          if (t.npc.girlid === 34) {
            s.npccost = 1500;
          }
          if (t.npc.girlid === 35) {
            s.npccost = 0;
          }
          if (t.npc.girlid === 38) {
            s.npccost = 2000;
            if (s.back_sold >= 3) {
              s.npccost = 700;
              t.npc.salary = 80;
            }
          }
          if (t.npc.girlid === 39) {
            s.npccost = 2000;
          }
          if (t.npc.girlid === 40) {
            s.npccost = 500;
          }
          if (t.npc.girlid === 41) {
            s.adpos = 0;
          }
          if (t.npc.girlid === 42) {
            s.npccost = 7000;
          }
          if (t.npc.girlid === 44 && s.ionafirst === 99) {
            t.ionaspec = true;
          }
          if (t.npc.girlid === 46) {
            if (t.npc.masterlove >= 30) {
              s.npccost = 0;
            } else {
              s.npccost = 1500;
            }
          }
          if (t.npc.girlid === 47) {
            text(' ');
            if (s.quest_head === 4) {
              s.npccost = 4000;
            }
            text(' ');
            if (s.quest_head === 5) {
              s.npccost = 10000;
            }
            text(' ');
          }
          if (t.npc.girlid === 48) {
            s.npccost = 4000;
          }
          if (t.npc.girlid === 49) {
            s.npccost = 12000;
          }
          el('div', { class: 'headsign' }, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(' ');
            show(t.npc.last, '_npc.last');
          });
          if (s.addingnewfollower === true) {
            text(' ');
            t.addfoslot = t.npc.actnpc;
            text(' ');
            include('FoSlots');
            t.npc.dayblock = 999;
            el('center', {}, () => {
              el('div', { class: 'blink_me tex16px' }, () => {
                el('strong', {}, () => {
                  show(t.npc.girlname, '_npc.girlname');
                  text(' ');
                  show(t.npc.last, '_npc.last');
                  text(' has been added to your Follower group!');
                });
              });
            });
          }
          text(' ');
          if (s.hire === true) {
            el('center', {}, () => {
              el('div', { class: 'blink_me tex16px' }, () => {
                el('strong', {}, () => {
                  show(t.npc.girlname, '_npc.girlname');
                  text(' ');
                  show(t.npc.last, '_npc.last');
                  text(' has been added to your household!');
                });
              });
            });
            if (t.npc.girlid === 19) {
              s.a9mm += 5;
            }
            if (t.npc.girlid === 20) {
              s.a306 += 6;
            }
            if (t.npc.girlid === 21) {
              s.a9mm += 6;
            }
            if (t.npc.girlid === 20) {
              s.a306 += 6;
            }
            if (t.npc.girlid === 24) {
              s.a306 += 9;
            }
            if (t.npc.girlid === 33) {
              s.a45 += 9;
            }
            if (t.npc.girlid === 29) {
              s.a556 += 25;
            }
            if (t.npc.girlid === 31) {
              s.a306 += 15;
            }
            if (t.npc.girlid === 16) {
              s.a45 += 15;
            }
            if (t.npc.girlid === 32) {
              s.a12g += 15;
            }
            if (t.npc.girlid === 47 && (s.quest_head === 4 || s.quest_head === 5)) {
              text(' ');
              s.quest_head = 6;
              text(' ');
            }
            if (s.quest_tut === 2) {
              s.quest_tut = 3;
            }
            include('AddNpc');
            text(' ');
          }
          text(' ');
          if (s.hire !== true && s.addingnewfollower !== true) {
            text(' ');
            include('RoamTexts');
            text(' ');
          }
          text(' ');
          delete s.addingnewfollower;
          text('  ');
          if (s.wopos === 22 && s.hire === true) {
            text(' ');
            s.warpoints -= 75;
            text(' ');
          }
          text('  ');
          if (t.npc.girlid === 13 && s.inve.cat.sec <= 1) {
            t.nomore = true;
          }
          text(' ');
          if (t.npc.girlid === 13 && s.npc.av13.state >= 1) {
            t.noh = true;
          }
          text('  ');
          if (t.npc.girlid === 16 && t.npc.masterlove <= 29) {
            t.nomore = true;
          }
          text('  ');
          if (t.npc.girlid === 28 && s.adriage === undefined) {
            s.adriage = 17;
            s.npc.av28.age = 17;
          }
          text(' ');
          if (t.okadd !== true) {
            html(
              '<div class="storybottom tex16px"><center><strong>NOTE!<br>Maximum number of <br>' +
                'assigned NPCs has been reached!</strong></center></div>',
            );
          }
          text(' ');
          if (t.noh !== true && t.npc.girlid !== 26) {
            el('div', { class: 'wifeplace' }, () => {
              if (s.followers <= 3 && s.wopos !== 1 && t.npc.dayblock === 0 && t.npc.state === 1) {
                text(' ');
                imageLink(s.imgpath + 'Butt/slbutt31.png', 'RoamAdd', () => {
                  s.followers += 1;
                  s.noclick = true;
                  s.addingnewfollower = true;
                });
                text(' ');
              }
            });
            el('div', { class: 'bellplace' }, () => {
              el('strong', {}, () => {
                text(' Age: ');
                show(t.npc.age, '_npc.age');
                text(' (');
                if (t.npc.agedays >= 0) {
                  text('+');
                }
                show(t.npc.agedays, '_npc.agedays');
                html(' days)<br> Health: ');
                show(t.npc.health, '_npc.health');
                text('/');
                show(t.npc.toughness, '_npc.toughness');
                text(' ');
                if (s.ver >= 1) {
                  html('<br>');
                }
                text(' ');
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.pic <= 0 || s.pic === undefined) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'talktraitpic' }, () => {
                el('div', { class: 'alignleft' }, () => {
                  t.happiness = t.npc.happiness;
                  t.int = t.npc.int;
                  t.girlname = t.npc.girlname;
                  if (t.happiness <= 0) {
                    t.hap = 'Depressed';
                  }
                  if (t.happiness <= 9 && t.happiness >= 1) {
                    t.hap = 'Miserable';
                  }
                  if (t.happiness >= 10 && t.happiness <= 19) {
                    t.hap = 'Sad';
                  }
                  if (t.happiness >= 20 && t.happiness <= 34) {
                    t.hap = 'Low';
                  }
                  if (t.happiness >= 35 && t.happiness <= 59) {
                    t.hap = 'Normal';
                  }
                  if (t.happiness >= 60 && t.happiness <= 69) {
                    t.hap = 'Happy';
                  }
                  if (t.happiness >= 70 && t.happiness <= 89) {
                    t.hap = 'Amazing';
                  }
                  if (t.happiness >= 90 && t.happiness <= 110) {
                    t.hap = 'Ecstatic';
                  }
                  if (t.happiness >= 111) {
                    t.hap = 'Godly';
                  }
                  t.masterlove = t.npc.masterlove;
                  if (t.masterlove <= 4) {
                    t.aff = 'Venomous';
                  }
                  if (t.masterlove >= 5 && t.masterlove <= 9) {
                    t.aff = 'Abhorred';
                  }
                  if (t.masterlove >= 10 && t.masterlove <= 19) {
                    t.aff = 'Despising';
                  }
                  if (t.masterlove >= 20 && t.masterlove <= 29) {
                    t.aff = 'Uninterested';
                  }
                  if (t.masterlove >= 30 && t.masterlove <= 49) {
                    t.aff = 'Neutral';
                  }
                  if (t.masterlove >= 50 && t.masterlove <= 59) {
                    t.aff = 'Friendly';
                  }
                  if (t.masterlove >= 60 && t.masterlove <= 74) {
                    t.aff = 'Amiable';
                  }
                  if (t.masterlove >= 75 && t.masterlove <= 89) {
                    t.aff = 'Loving';
                  }
                  if (t.masterlove >= 90 && t.masterlove <= 109) {
                    t.aff = 'Soulmate';
                  }
                  if (t.masterlove >= 110) {
                    t.aff = 'Undying';
                  }
                  if (s.state === 0) {
                    text(' ');
                    t.path = 'C:/Telsior/Pics/Av' + t.npc.girlid;
                    text(' ');
                  }
                  if (s.state === 1) {
                    text(' ');
                    t.path = 'Pics/Av' + t.npc.girlid;
                    text(' ');
                  }
                  if (t.npc.age >= 16) {
                    text(' ');
                    if (t.chancellor === true) {
                      text(' ');
                      image(setup.raanaLaraAvAPicV1690(t.path + '/', 'inter_casual3.png', t.npc));
                      text(' ');
                    } else {
                      text(' ');
                      if (t.npc.girlid === 11 && s.smraria === true) {
                        text(' ');
                        image(setup.raanaLaraAvAPicV1690(t.path + '/', 'inter_unique.png', t.npc));
                        text(' ');
                      } else {
                        text(' ');
                        image(setup.raanaLaraAvAPicV1690(t.path + '/', 'inter_casual.png', t.npc));
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(setup.raanaLaraAvAPicV1690(t.path + '/', 'inter_casual_kid.png', t.npc));
                    text(' ');
                  }
                });
              });
              el('div', { class: 'picstats' }, () => {
                if (t.npc.state <= 0) {
                  el('div', { class: 'hireplate' }, () => {
                    html('<br>');
                    if (s.cash >= s.npccost && t.nomore !== true && t.okadd === true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Hire', 'RoamAdd', () => {
                          s.cash -= s.npccost;
                          s.hire = true;
                          t.npc.state = 1;
                          s.addnpc = t.npc.girlid;
                        });
                      });
                    } else {
                      html('<p class="ulvendorown">Hire</p>');
                    }
                    html('<div class="tex8px"><br></div>');
                    el('div', { class: 'padd80left' }, () => {
                      html('<strong>Contract:</strong> $');
                      print(setup.formatNumber(s.npccost));
                      html('<br><strong>Upkeep:</strong> $');
                      print(setup.formatNumber(t.npc.salary));
                      html('/day<br>');
                    });
                    html('<br>');
                  });
                  html('<br><br><br><br><br><br><div class="tex5px"><br></div>');
                }
                el('div', { class: 'center' }, () => {
                  if (t.npc.state >= 1) {
                    html('<div class="tex5px"><br></div>');
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'traitholder padd30left' }, () => {
                        html('<strong>HAPPINESS</strong><br>');
                        el('div', { class: 'green' }, () => {
                          if (t.happiness >= 60) {
                            if (s.shownum === true) {
                              show(t.happiness, '_happiness');
                              text('/100');
                            } else {
                              show(t.hap, '_hap');
                            }
                          }
                        });
                        if (t.happiness >= 20 && t.happiness <= 59) {
                          if (s.shownum === true) {
                            show(t.happiness, '_happiness');
                            text('/100');
                          } else {
                            show(t.hap, '_hap');
                          }
                        }
                        el('div', { class: 'red' }, () => {
                          if (t.happiness <= 19) {
                            if (s.shownum === true) {
                              show(t.happiness, '_happiness');
                              text('/100');
                            } else {
                              show(t.hap, '_hap');
                            }
                          }
                        });
                      });
                      el('div', { class: 'traitholder padd30right' }, () => {
                        html('<strong>AFFECTION </strong><br>');
                        el('div', { class: 'green' }, () => {
                          if (t.npc.masterlove >= 60) {
                            show(t.aff, '_aff');
                          }
                        });
                        if (t.npc.masterlove >= 20 && t.npc.masterlove <= 59) {
                          show(t.aff, '_aff');
                        }
                        el('div', { class: 'red' }, () => {
                          if (t.npc.masterlove <= 19) {
                            show(t.aff, '_aff');
                          }
                        });
                      });
                    });
                    html('<div class="tex5px"><br></div>');
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'traitholder padd30left' }, () => {
                        html('<strong>WILLPOWER</strong><br>');
                        show(t.npc.willpower, '_npc.willpower');
                      });
                      el('div', { class: 'traitholder padd30right' }, () => {
                        html('<strong>CORRUPTION </strong><br>');
                        show(t.npc.likesadist, '_npc.likesadist');
                      });
                    });
                    html('<div class="tex5px"><br></div>');
                  }
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'traitholder padd30left' }, () => {
                      html('<strong>INTELLIGENCE </strong><br>');
                      show(t.npc.int, '_npc.int');
                    });
                    el('div', { class: 'traitholder padd30right' }, () => {
                      html('<strong>ACADEMICS</strong><br>');
                      show(t.npc.aca, '_npc.aca');
                    });
                  });
                  html('<div class="tex8px"><br></div>');
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'traitholder padd30left' }, () => {
                      html('<strong>SURVIVAL </strong><br>');
                      show(t.npc.survival, '_npc.survival');
                    });
                    el('div', { class: 'traitholder padd30right' }, () => {
                      html('<strong>DOMESTIC </strong><br>');
                      show(t.npc.domestic, '_npc.domestic');
                    });
                  });
                  html('<div class="tex8px"><br></div>');
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'traitholder padd30left' }, () => {
                      html('<strong>RANGED SKILL</strong><br>');
                      show(t.npc.ranged, '_npc.ranged');
                    });
                    el('div', { class: 'traitholder padd30right' }, () => {
                      html('<strong>MELEE SKILL</strong><br>');
                      show(t.npc.melee, '_npc.melee');
                    });
                  });
                  html('<div class="tex5px"><br></div>');
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'traitholder padd30left' }, () => {
                      html('<strong>STRENGTH</strong><br>');
                      show(t.npc.str, '_npc.str');
                    });
                    el('div', { class: 'traitholder padd30right' }, () => {
                      html('<strong>DEXTERITY</strong><br>');
                      show(t.npc.dex, '_npc.dex');
                    });
                  });
                });
                el('div', { class: 'shownumholder lighthover' }, () => {
                  el('center', {}, () => {
                    if (t.endok === true) {
                      text(' ');
                      if (s.shownum !== true) {
                        text(' ');
                        imageLink(s.imgpath + 'Butt/changer.png', 'RoamAdd', () => {
                          s.shownum = true;
                          s.showethnu = true;
                        });
                        text(' ');
                      } else {
                        text(' ');
                        imageLink(s.imgpath + 'Butt/changer2.png', 'RoamAdd', () => {
                          s.shownum = false;
                          s.showethnu = true;
                        });
                        text(' ');
                      }
                      text(' ');
                    }
                  });
                });
              });
            });
          } else {
            text(' ');
            if (s.state === 0) {
              text(' ');
              t.path = 'C:/Telsior/Pics/Av' + t.npc.girlid;
              text(' ');
            }
            text(' ');
            if (s.state === 1) {
              text(' ');
              t.path = 'Pics/Av' + t.npc.girlid;
              text(' ');
            }
            text(' ');
            if (s.nsfw === undefined) {
              text(' ');
              if (s.pic === 1) {
                text(' ');
                image(t.path + '/roaming.jpg');
                text(' ');
              }
              text(' ');
              if (s.pic === 2) {
                text(' ');
                image(t.path + '/roaming.jpg');
                text(' ');
              }
              text(' ');
              if (s.pic === 4) {
                text(' ');
                image(t.path + '/roaming2.jpg');
                text(' ');
              }
              text(' ');
              if (s.pic === 3) {
                text(' ');
                image(t.path + '/roaming3.jpg');
                text(' ');
              }
              text('  ');
              if (s.pic === 10) {
                text(' ');
                image(s.imgpath + 'Av13/clin' + s.inve.cat.main + '.jpg');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.pic === 16) {
              text(' ');
              image(t.path + '/tut1.jpg');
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
            if (s.hire !== true) {
              text(' ');
              if (t.npc.girlid === 1) {
                text(' ');
                if (s.adpos === 0) {
                  link('How are you doing?', 'RoamAdd', () => {
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">How are you doing?</p>');
                }
                text(' ');
              }
              text(' ');
              if (t.npc.girlid === 2) {
                text(' ');
                if (s.cash >= 300) {
                  link('Give cash ($300)', 'RoamAdd', () => {
                    s.cash -= 300;
                    s.take = 1;
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">Give cash ($300)</p>');
                }
                text(' ');
              }
              text(' ');
              if (t.npc.girlid === 6) {
                text(' ');
                link('Upgrade apartment', 'MScaving', () => {
                  s.actinv = 4;
                  s.mscaving = 22;
                });
                text(' ');
                if (t.npc.masterlove >= 50 && s.hascummed !== true) {
                  link('Demand sex', 'QuestRoom', () => {
                    s.questgo = 13;
                    s.action = 4;
                    s.event = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (t.npc.girlid === 13) {
                text(' ');
                link('Upgrade clinic', 'MScaving', () => {
                  s.actinv = 5;
                  s.mscaving = 23;
                });
                text(' ');
                if (
                  t.catin === true &&
                  s.hascummed !== true &&
                  s.cumbuild >= 1 &&
                  t.npc.health >= 1 &&
                  t.npc.tempstamina >= 5 &&
                  (t.npc.likesadist >= 60 || t.npc.masterlove >= 75 || t.npc.willpower <= 4)
                ) {
                  text(' ');
                  link('demand sex', 'M3Scaving', () => {
                    s.m3scaving = 72;
                    s.adpos = 0;
                    s.adpos2 = 1;
                  });
                  text(' ');
                  link('propose sex', 'M3Scaving', () => {
                    s.m3scaving = 72;
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.clingo === true && s.rheablood === 1) {
                  text(' ');
                  if (t.catin === true) {
                    text(' ');
                    link("Study Rhea's blood", 'M3Scaving', () => {
                      s.m3scaving = 71;
                      s.adpos = 0;
                    });
                    text(' ');
                  } else {
                    html('<p class="usedpass">Blood sample (Caitlin needs to be roaming or a follower!)</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.npc.girlid === 16) {
                text(' ');
                if (t.npc.masterlove <= 69) {
                  text(' ');
                  if (s.cash >= 200) {
                    link('provide gift ($200)', 'RoamAdd', () => {
                      s.cash -= 200;
                      s.take = 1;
                      s.adpos = 1;
                    });
                  } else {
                    html('<p class="usedpass">provide gift ($200)</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (
                t.npc.girlid !== 16 &&
                t.npc.girlid <= 19 &&
                t.npc.girlid !== 13 &&
                t.npc.state !== 1 &&
                t.cashblock === undefined
              ) {
                text(' ');
                if (s.cash >= 200) {
                  link('give cash ($200)', 'RoamAdd', () => {
                    s.cash -= 200;
                    s.take = 1;
                    s.givecash = true;
                  });
                } else {
                  html('<p class="usedpass">give cash ($200)</p>');
                }
                text(' ');
              }
              text(' ');
              if (t.npc.girlid === 35) {
                text(' ');
                if (s.ownkelly === 0) {
                  text(' ');
                  if (s.adpos !== 1) {
                    link('Looking for something?', 'RoamAdd', () => {
                      s.adpos = 1;
                    });
                  }
                  text(' ');
                  if (s.adpos2 === 0 && s.adpos === 1) {
                    html('<p class="usedpass">Looking for something?</p>');
                    link('Pay for your crimes (enslave)!', 'RoamAdd', () => {
                      s.adpos2 = 1;
                    });
                    text(' ');
                    link('Absolve crimes (hire as mercenary)', 'RoamAdd', () => {
                      s.adpos2 = 2;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (t.npc.girlid === 26 && s.quest_tut >= 1) {
                text(' ');
                if (s.quest_tut === 1) {
                  text(' ');
                  link('I could use some help', 'RoamAdd', () => {
                    s.quest_tut = 2;
                    s.pic = 0;
                  });
                  text(' ');
                  action('cancel tutorial', () => {
                    text(' ');
                    goto('RoamAdd');
                    text(' ');
                    s.quest_tut = 99;
                    text(' ');
                    s.pic = 0;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.firstay === 1) {
              text(' ');
              link('Are you looking for work?', 'RoamAdd', () => {
                s.firstay = 2;
                s.pic = 0;
                s.adpos = 2;
              });
              text(' ');
              if (s.firstay !== 3) {
                link("It's an honor to meet you, Sir!", 'RoamAdd', () => {
                  s.firstay = 3;
                  s.pic = 0;
                  s.adpos = 4;
                });
              } else {
                html('<p class="usedpass"></p>');
              }
              text(' ');
            }
            text('  ');
            if (s.activeissid === 9 && s.quest_tut >= 1) {
              text(' ');
              if (s.quest_tut === 1) {
                text(' ');
                link('I could use some help', 'IssidInt', () => {
                  s.quest_tut = 2;
                  s.pic = 0;
                });
                text(' ');
                action('cancel tutorial', () => {
                  text(' ');
                  goto('IssidInt');
                  text(' ');
                  s.quest_tut = 99;
                  text(' ');
                  s.pic = 0;
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.anselask === true) {
                text(' ');
                link('Hell yeah!', 'IssidInt', () => {
                  s.quest_tut = 4;
                });
                text(' ');
                action('cancel tutorial', () => {
                  text(' ');
                  goto('IssidInt');
                  text(' ');
                  s.quest_tut = 99;
                  text(' ');
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.activeissid === 9 && s.anselround === 1) {
              text(' ');
              link('Continue', 'IssidInt', () => {
                s.anselround = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.dismisscom === 1) {
              text(' ');
              link('Continue', 'IssidInt', () => {
                s.dismisscom = 2;
              });
              text(' ');
              link('Cancel', 'IssidInt', () => {
                s.dismisscom = 0;
              });
              text(' ');
            }
            text(' ');
            if (t.slot >= 1 && t.justhired !== true && s.dismisscom !== 1 && t.stopall !== true) {
              text(' ');
              if (
                s.action1 !== true &&
                s.action2 !== true &&
                s.action4 !== true &&
                s.action6 !== true &&
                s.action7 !== true
              ) {
                text(' ');
                if (s.action !== 1 && t.noduties !== true && t.duty !== 99) {
                  link('Duties', 'IssidInt', () => {
                    s.action = 1;
                    s.pic = 0;
                  });
                } else {
                  html('<p class="usedpass">Duties</p>');
                }
                text(' ');
                if (t.noarmchange !== true && t.age >= 10) {
                  link('Change armament', 'IssidInt', () => {
                    s.action7 = true;
                    s.action = 0;
                    s.event = 0;
                  });
                }
                text(' ');
                if (t.noint !== true) {
                  link('ASk something', 'IssidInt', () => {
                    s.action1 = true;
                    s.action = 0;
                    s.pic = 0;
                  });
                } else {
                  html('<p class="usedpass">Ask something</p>');
                }
                text(' ');
                if (t.noint !== true) {
                  link('Activities', 'IssidInt', () => {
                    s.action2 = true;
                    s.action = 0;
                    s.pic = 0;
                  });
                } else {
                  html('<p class="usedpass">Activities</p>');
                }
                text(' ');
                if (s.dismisscom !== 1 && t.nodis !== true && t.duty !== 99) {
                  link('Dismiss', 'IssidInt', () => {
                    s.dismisscom = 1;
                    s.pic = 0;
                    s.action = 0;
                  });
                } else {
                  html('<p class="usedpass">Dismiss</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.action4 === true) {
                text(' ');
                if (s.issidact >= 1 && s.stampoints >= 5 && s.daycount <= 219) {
                  text(' ');
                  if (s.issidact >= 2) {
                    link('Intelligence and Education', 'IssidInt', () => {
                      s.action = 10;
                      s.issidact -= 2;
                      s.showpoints = true;
                    });
                  } else {
                    html('<p class="usedpass">Intelligence and Education</p>');
                  }
                  text(' ');
                  link('Melee skill', 'IssidInt', () => {
                    s.action = 11;
                    s.issidact -= 1;
                    s.showpoints = true;
                  });
                  text(' ');
                  link('Ranged skill', 'IssidInt', () => {
                    s.action = 12;
                    s.issidact -= 1;
                    s.showpoints = true;
                  });
                  text(' ');
                  link('Strength', 'IssidInt', () => {
                    s.action = 13;
                    s.issidact -= 1;
                    s.showpoints = true;
                  });
                  text(' ');
                  link('Dexterity', 'IssidInt', () => {
                    s.action = 14;
                    s.issidact -= 1;
                    s.showpoints = true;
                  });
                  text(' ');
                } else {
                  html(
                    '<p class="usedpass">Intelligence and education</p><p class="usedpass">Melee skill</p>' +
                      '<p class="usedpass">Ranged skill</p><p class="usedpass">Strength</p><p class="usedpass">' +
                      'Dexterity</p>',
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.action6 === true) {
                text(' ');
                if (s.action === 15 || s.action === 16) {
                  text(' ');
                  if (s.activeissid === 3) {
                    text(' ');
                    link('Continue', 'MScaving', () => {
                      s.mscaving = 11;
                      s.adpos = 0;
                      s.adpos2 = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (t.npc.girlid === 48 && s.quest_kansas === undefined && s.adpos === 0) {
              text(' ');
              link('Offer job', 'RoamAdd', () => {
                s.adpos = 1;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (t.speblock !== true) {
              text(' ');
              if (s.pic === 1 || s.pic >= 3) {
                text(' ');
                link('View stats', 'RoamAdd', () => {
                  s.pic = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.slot >= 1 && t.justhired !== true && s.dismisscom !== 1) {
              text(' ');
              if (s.action4 !== true && s.action7 !== true && s.action6 !== true && s.anselround === undefined) {
                text(' ');
                if (s.action1 === true || s.action2 === true || s.action3 === true) {
                  text(' ');
                  link('Back', 'IssidInt', () => {
                    s.action1 = false;
                    s.action2 = false;
                    s.action3 = false;
                    s.action = 0;
                    s.pic = 0;
                  });
                  text(' ');
                  t.noret = true;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.noret !== true && s.anselround === undefined) {
                text(' ');
                if (s.comesfromfollow !== true) {
                  text(' ');
                  if (s.airound !== 0) {
                    text(' ');
                    link('Return', 'Issid', () => {
                      s.action = 0;
                      s.pic = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  link('Return', 'Followers', () => {
                    s.action = 0;
                    s.pic = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (t.npc.girlid !== 6 && s.firstay !== 1 && t.noreturn !== true && t.ionaspec !== true) {
                text(' ');
                action(
                  'Return',
                  () => {
                    text(' ');
                    delete s.noclick;
                    text(' ');
                    s.event5 = false;
                    text(' ');
                  },
                  s.return,
                );
                text(' ');
              }
              text(' ');
              if (t.npc.girlid === 6) {
                text(' ');
                action('Return', () => {
                  text(' ');
                  goto('West');
                  text(' ');
                  delete s.noclick;
                  text(' ');
                  s.event5 = false;
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (t.ionaspec === true) {
                text(' ');
                action('Return', () => {
                  text(' ');
                  goto('Barrow');
                  text(' ');
                  delete s.noclick;
                  text(' ');
                  s.ionafirst = 100;
                  text(' ');
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            html('<div class="tex5px"><br></div>');
            if (s.showpoints !== true) {
              t.meleeweapon = t.npc.meleeweapon;
              t.rangedweapon = t.npc.weapon;
              t.armor = t.npc.armorwear;
              el('div', { class: 'interactbox' }, () => {
                if (t.nogear !== true && t.nost !== true) {
                  text(' ');
                  if (s.event5 !== true) {
                    el('div', { class: 'padd80left' }, () => {
                      el('div', { class: 'row' }, () => {
                        html('<strong>EQUIPPED ARMAMENT</strong>');
                        if (s.action >= 2) {
                          el('div', { class: 'opac' }, () => {
                            image(s.imgpath + 'Butt/carrowright.png');
                          });
                        } else {
                          el('div', { class: 'lighthover' }, () => {
                            imageLink(s.imgpath + 'Butt/carrowright.png', 'RoamAdd', () => {
                              s.event5 = true;
                            });
                          });
                        }
                      });
                    });
                    el('div', { class: 'padd10left' }, () => {
                      if (t.meleeweapon === 'fists') {
                        image(s.imgpath + 'Weapons/fists.png');
                      }
                      text(' ');
                      if (t.meleeweapon === 'knife') {
                        hovertip('Knife (dmg +7)', () => {
                          image(s.imgpath + 'Weapons/knife.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'sword') {
                        hovertip('Sword (dmg +13)', () => {
                          image(s.imgpath + 'Weapons/sword.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'staff') {
                        hovertip('Staff (dmg +9)', () => {
                          image(s.imgpath + 'Weapons/staff.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'powerkatana') {
                        hovertip('Power katana (dmg +26)', () => {
                          image(s.imgpath + 'Weapons/katana2.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'sledge') {
                        hovertip('Sledgehammer (dmg +15)', () => {
                          image(s.imgpath + 'Weapons/sledge.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'whipstick') {
                        hovertip('Whipping cane (dmg +5)', () => {
                          image(s.imgpath + 'Weapons/cane.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'gsword') {
                        hovertip('Great Sword (dmg +38)', () => {
                          image(s.imgpath + 'Weapons/gsword.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'waki') {
                        hovertip('Wakizashi (dmg +12)', () => {
                          image(s.imgpath + 'Weapons/waki.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'spear') {
                        hovertip('Spear (dmg +11)', () => {
                          image(s.imgpath + 'Weapons/spear.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'iceblade') {
                        hovertip('The Ice Dragon (dmg +30)', () => {
                          image(s.imgpath + 'Weapons/iceblade.png');
                        });
                      }
                      html('<br>');
                      if (t.rangedweapon === 'crossbow') {
                        hovertip('Crossbow (dmg +11/15)', () => {
                          image(s.imgpath + 'Weapons/crossbow.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'pistol') {
                        hovertip('Pistol (dmg +15/18)', () => {
                          image(s.imgpath + 'Weapons/pistol.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'revolver') {
                        hovertip('Revolver (dmg +20/32)', () => {
                          image(s.imgpath + 'Weapons/revolver.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'shotgun') {
                        hovertip('Shotgun (dmg +12/26)', () => {
                          image(s.imgpath + 'Weapons/shotgun.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'rifle') {
                        hovertip('Rifle (dmg +30/20)', () => {
                          image(s.imgpath + 'Weapons/rifle.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'automaticrifle') {
                        hovertip('Automatic rifle (dmg +38)', () => {
                          image(s.imgpath + 'Weapons/autorifle.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'coil') {
                        hovertip('Coilgun (dmg +45)', () => {
                          image(s.imgpath + 'Weapons/coil.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'plasma') {
                        hovertip('Plasma rifle (dmg +60)', () => {
                          image(s.imgpath + 'Weapons/plasma.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'prifle') {
                        hovertip('Pipe gun (dmg +25/15)', () => {
                          image(s.imgpath + 'Weapons/prifle.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'rifle50') {
                        hovertip('.50 hunting rifle (dmg +45/30)', () => {
                          image(s.imgpath + 'Weapons/50c.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'gl') {
                        hovertip('Grenade Launcher (dmg +62)', () => {
                          image(s.imgpath + 'Weapons/gl.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'cybercannon') {
                        hovertip('Cyber Cannon (dmg +96)', () => {
                          image(s.imgpath + 'Weapons/cybercannonsmall.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'neme') {
                        hovertip('Nemesis SR-C (dmg +63)', () => {
                          image(s.imgpath + 'Weapons/neme.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'r55') {
                        hovertip('R55 Revolver (dmg +35/45)', () => {
                          image(s.imgpath + 'Weapons/r55.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'gaxe') {
                        hovertip('Great Axe (dmg +40)', () => {
                          image(s.imgpath + 'Weapons/gaxe.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'azuk') {
                        hovertip('Sword of Azuk (dmg +50)', () => {
                          image(s.imgpath + 'Weapons/azuk.png');
                        });
                      }
                      text(' ');
                      if (t.meleeweapon === 'mal') {
                        hovertip(
                          () => {
                            text('Sacred Mallet (dmg +');
                            if (t.npc.traitrel === 5) {
                              text('50');
                            } else {
                              text('30');
                            }
                            text(')');
                          },
                          () => {
                            image(s.imgpath + 'Weapons/mal.png');
                          },
                        );
                      }
                      text(' ');
                      if (t.rangedweapon === 'minigun') {
                        hovertip('Minigun (dmg +85)', () => {
                          image(s.imgpath + 'Weapons/minigun.png');
                        });
                      }
                      text(' ');
                      if (t.rangedweapon === 'machine40') {
                        hovertip('40 mm machine gun (dmg +130)', () => {
                          image(s.imgpath + 'Weapons/machine40.png');
                        });
                      }
                    });
                  } else {
                    el('div', { class: 'padd80left' }, () => {
                      el('div', { class: 'row' }, () => {
                        html('<strong>EQUIPPED ARMAMENT</strong>');
                        if (s.action >= 2) {
                          el('div', { class: 'opac' }, () => {
                            image(s.imgpath + 'Butt/carrowright.png');
                          });
                        } else {
                          el('div', { class: 'lighthover' }, () => {
                            imageLink(s.imgpath + 'Butt/carrowright.png', 'RoamAdd', () => {
                              s.event5 = false;
                            });
                          });
                        }
                      });
                    });
                    el('div', { class: 'padd10left' }, () => {
                      html('<br>');
                      if (t.armor === 'none') {
                        image(s.imgpath + 'Stuff/smallnone2.png');
                        html('<strong>(No armor)</strong>');
                      }
                      text(' ');
                      if (t.armor === 'leather') {
                        hovertip('Leather armor (Soak 10)', () => {
                          image(s.imgpath + 'Stuff/smallleather.png');
                        });
                      }
                      text(' ');
                      if (t.armor === 'padded') {
                        hovertip('Padded armor (Soak 5)', () => {
                          image(s.imgpath + 'Stuff/smallnone1.png');
                        });
                      }
                      text(' ');
                      if (t.armor === 'hleather') {
                        hovertip('Heavy Leather armor (Soak 14)', () => {
                          image(s.imgpath + 'Stuff/smallhleather.png');
                        });
                      }
                      text(' ');
                      if (t.armor === 'combat') {
                        hovertip('Combat armor (Soak 22)', () => {
                          image(s.imgpath + 'Stuff/smallcombat.png');
                        });
                      }
                      text(' ');
                      if (t.armor === 'weave') {
                        hovertip('Combat weave (Soak 23)', () => {
                          image(s.imgpath + 'Stuff/smallweave.png');
                        });
                      }
                      text(' ');
                      if (t.armor === 'duraplate') {
                        hovertip('DuraPlate (Soak 35)', () => {
                          image(s.imgpath + 'Stuff/smalldura.png');
                        });
                      }
                      text(' ');
                      if (t.armor === 'stealth') {
                        hovertip('Stealth (Soak 17)', () => {
                          image(s.imgpath + 'Stuff/smallstealth.png');
                        });
                      }
                      text(' ');
                      if (t.armor === 'hulc') {
                        hovertip('Akron H.U.L.C. armor (Soak 50)', () => {
                          image(s.imgpath + 'Stuff/smallhulc.png');
                        });
                      }
                      text(' ');
                      if (t.armor === 'wega') {
                        hovertip('Rostov W.E.G.A. armor (Soak 43)', () => {
                          image(s.imgpath + 'Stuff/smallwega.png');
                        });
                      }
                      text(' ');
                      if (t.armor === 'aet') {
                        hovertip('Aetheria Armor (Soak 25)', () => {
                          image(s.imgpath + 'Stuff/smallaet.png');
                        });
                      }
                    });
                  }
                  text('  ');
                }
              });
            }
            text(' ');
            if (s.showpoints === true) {
              el('div', { class: 'interactbox' }, () => {
                t.max = 4;
                if (s.masterwill >= 100) {
                  t.max += 1;
                }
                el('center', {}, () => {
                  html('<br><strong>REMAINING SERVANT ACTIONS</strong><br><br>');
                  el('div', { class: 'tex18px future' }, () => {
                    if (s.issidact >= 1) {
                      el('div', { class: 'green' }, () => {
                        show(s.issidact, '$issidact');
                        text('/');
                        show(t.max, '_max');
                      });
                    } else {
                      el('div', { class: 'red' }, () => {
                        show(s.issidact, '$issidact');
                        text('/');
                        show(t.max, '_max');
                      });
                    }
                  });
                });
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
          include('LockedPark');
        });
        if (t.npc.girlid === 16) {
          s.pic = 0;
        }
        delete s.hire;
      });
    });
  });
}
