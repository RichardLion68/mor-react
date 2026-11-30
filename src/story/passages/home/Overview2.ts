// Migrated from Twine passage "Overview2" (tags: nobr).
import {
  action,
  audio,
  el,
  goto,
  hovertip,
  html,
  image,
  include,
  link,
  print,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';

export const meta = { name: 'Overview2', tags: ['nobr'] };

export default function p_Overview2() {
  if (s.invhold <= 5) {
    delete s.debug;
  }
  if (s.debug === true) {
    text(' ');
    t.brun = true;
    text(' ');
    include('InHold');
    text('  ');
  } else {
    el('div', { class: 'headsign' }, () => {
      el('div', { class: 'uppernocut' }, () => {
        show(t.girlname, '_girlname');
        text(' ');
        if (t.npc.status === 10) {
          show(s.pcLastName, '$pcLastName');
        } else {
          show(t.npc.last, '_npc.last');
        }
      });
    });
    if (s.wives === undefined) {
      s.wives = 0;
    }
    if (s.inve.cat !== undefined) {
      text(' ');
      if (s.inve.cat.main >= 0 && t.npc.girlid === 13) {
        t.caitclin = true;
      }
      text(' ');
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft' }, () => {
        if (s.favo === true) {
          text(' ');
          if (s.favbox[0] === -1) {
            s.favbox[0] = t.npc.actnpc;
            s.favbox[0] += 1;
            s.favbox[1] = t.npc.girlid;
            s.favbox[2] = t.npc.girlname;
            s.favbox[12] = t.npc.age;
            t.stopfav = true;
          }
          text(' ');
          if (s.favbox[3] === -1 && t.stopfav !== true) {
            s.favbox[3] = t.npc.actnpc;
            s.favbox[3] += 1;
            s.favbox[4] = t.npc.girlid;
            s.favbox[5] = t.npc.girlname;
            s.favbox[13] = t.npc.age;
            t.stopfav = true;
          }
          text(' ');
          if (s.favbox[6] === -1 && t.stopfav !== true) {
            s.favbox[6] = t.npc.actnpc;
            s.favbox[6] += 1;
            s.favbox[7] = t.npc.girlid;
            s.favbox[8] = t.npc.girlname;
            s.favbox[14] = t.npc.age;
            t.stopfav = true;
          }
          text(' ');
          delete s.favo;
          text(' ');
        }
        if (s.favodel === true) {
          text(' ');
          t.delcoma = t.npc.actnpc;
          text(' ');
          t.delcoma += 1;
          text(' ');
          if (s.favbox[0] === t.delcoma) {
            s.favbox[0] = -1;
            s.favbox[1] = 0;
            s.favbox[2] = 'Empty';
          }
          text(' ');
          if (s.favbox[3] === t.delcoma) {
            s.favbox[3] = -1;
            s.favbox[4] = 0;
            s.favbox[5] = 'Empty';
          }
          text(' ');
          if (s.favbox[6] === t.delcoma) {
            s.favbox[6] = -1;
            s.favbox[7] = 0;
            s.favbox[8] = 'Empty';
          }
          text(' ');
          if (s.favbox[9] === t.delcoma) {
            s.favbox[9] = -1;
            s.favbox[10] = 0;
            s.favbox[11] = 'Empty';
          }
          text(' ');
          delete s.favodel;
          text(' ');
        }
        if (s.favbox[0] !== -1 && s.favbox[3] !== -1 && s.favbox[6] !== -1) {
          t.favfull = true;
        }
        if (s.debug !== true) {
          html('<div class="signvendor">tasks &amp; locations</div>');
          el('div', { class: 'ulsmall' }, () => {
            t.tasksok = true;
            if (t.npc.busy >= 1) {
              delete t.tasksok;
            }
            if (t.npc.bondage >= 1) {
              delete t.tasksok;
            }
            if (t.npc.dayblock === 999 && t.npc.bondage === 0) {
              t.tasksok = true;
            }
            if (t.npc.dayblock === 25 || t.npc.dayblock === 26) {
              delete t.tasksok;
            }
            if (t.catbusy === true) {
              delete t.tasksok;
            }
            if (setup.raanaModuleEnabledV16146('sendoff')) {
              text(' ');
              if (t.npc.mychild === true && t.npc.status === 9 && t.npc.age >= 10 && t.npc.age < 18) {
                html('<div class="tex3px"><br></div>');
                link('Send off (House)', 'RaanaChildFactionSendoff', () => {
                  s.raanaSendoffNpc = t.npc.actnpc;
                  s.raanaSendoffDest = null;
                  s.raanaSendoffDone = false;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.tasksok === true) {
              text(' ');
              if (s.facen.e9 >= 1 && s.faction.ikaanos.control <= 19) {
                text(' ');
                t.nikaclosed = true;
                text(' ');
              }
              text(' ');
              if (s.daycount >= 190 || s.daycount <= 70) {
                text(' ');
                t.genclosed = true;
                text(' ');
              }
              text(' ');
              if (t.npc.status <= 2 || t.npc.willpower <= 4) {
                text(' ');
                t.statusok = true;
                text(' ');
                if (t.npc.status >= 3 && t.npc.status <= 8) {
                  delete t.statusok;
                }
                text('  ');
                if (t.npc.ostatus === 5 && t.npc.willpower >= 1 && t.npc.status >= 3) {
                  delete t.statusok;
                }
                text('  ');
                if (t.npc.status === 9) {
                  t.statusokdau = true;
                }
                text(' ');
              }
              text('  ');
              if (s.faction.ikaanos.control <= 4) {
                t.req = 10000;
              } else {
                t.req = 1500;
              }
              text(' ');
              if (s.mcrel.faith === 2 && s.mcrel.devotion >= 60) {
                t.req = 0;
              }
              text(' ');
              if (
                s.sawnikas >= 1 &&
                t.nikaclosed !== true &&
                t.blocksex !== true &&
                t.machine !== true &&
                t.genclosed !== true
              ) {
                text(' ');
                link("Nika's", 'Nikas', () => {
                  s.gonnapir = true;
                });
                text(' ');
              } else {
                html('<p class="ulsmallused">Nika\'s</p>');
              }
              text(' ');
              if (t.npc.status <= 3 || t.npc.status >= 9 || t.npc.masterlove >= 75 || t.npc.willpower <= 5) {
                t.docok = true;
              }
              text(' ');
              if (s.daycount >= 180 || s.daycount <= 70) {
                t.docok = false;
                t.docclose = true;
              }
              text('  ');
              if (t.machine === true) {
                t.docok = false;
              }
              text(' ');
              if (s.sawdoctor >= 1 && t.docok === true && t.npc.bondage <= 0 && s.credit >= t.req) {
                html('<div class="tex3px"><br></div>');
                link("Doctor's Hall", 'Doctors', () => {
                  s.gonnamedic = true;
                });
                text(' ');
              } else {
                html('<div class="tex3px"><br></div>');
                el('p', { class: 'ulsmallused' }, () => {
                  if (t.docclose === true) {
                    text('Doc. (closed!)');
                  } else {
                    text("Doctor's hall");
                  }
                });
              }
              text(' ');
              if (
                s.huntslave >= 1 &&
                t.smraria !== true &&
                t.npc.girlid !== 11 &&
                s.credit >= t.req &&
                t.chancellor !== true
              ) {
                text(' ');
                if (
                  s.huntslave >= 1 &&
                  s.huntslave <= 3 &&
                  t.npc.bondage <= 0 &&
                  t.sex === 0 &&
                  (t.statusok === true || t.statusokdau === true)
                ) {
                  html('<div class="tex3px"><br></div>');
                  link('Project erebos', 'Hunt', () => {
                    s.gonnahunt = true;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (t.npc.girlid === 353) {
                    html('<div class="tex3px"><br></div>');
                    link('Project erebos', 'Hunt', () => {
                      s.gonnahunt = true;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (
                s.dockslave >= 2 &&
                s.dockslave <= 11 &&
                t.statusok === true &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                s.faction.ikaanos.lib <= 89 &&
                t.npc.sex === 0 &&
                t.smraria !== true &&
                t.npc.girlid !== 11
              ) {
                html('<div class="tex3px"><br></div>');
                link('Full house', 'Dockgrave', () => {
                  s.gonnadock = true;
                });
                text(' ');
              }
              text(' ');
              if (
                s.furrysell >= 1 &&
                t.statusok === true &&
                t.npc.bondage <= 0 &&
                t.blocksex !== true &&
                t.npc.sex === 0 &&
                t.npc.girlid !== 353 &&
                s.faction.ikaanos.lib <= 89 &&
                t.smraria !== true &&
                t.npc.girlid !== 11
              ) {
                html('<div class="tex3px"><br></div>');
                link("Furry's Tavern", 'MScaving', () => {
                  s.mscaving = 65;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (
                t.npc.sex === 1 &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                s.quest_catho6 >= 1 &&
                t.npc.traitrel === 5 &&
                t.npc.devotion >= 80 &&
                t.npc.ranged >= 90 &&
                t.npc.melee >= 90 &&
                t.chancellor !== true
              ) {
                html('<div class="tex3px"><br></div>');
                link('iron order', 'MScaving', () => {
                  s.mscaving = 1010;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (
                s.sawwatery === true &&
                t.npc.status <= 2 &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                s.faction.ikaanos.lib <= 89 &&
                t.smraria !== true &&
                t.npc.girlid !== 11
              ) {
                html('<div class="tex3px"><br></div>');
                link('watery eyes', 'SlaveMarket', () => {
                  s.gonnasellwat = true;
                  s.wopos = 63;
                  s.event = 0;
                  s.action = 4;
                  s.round = 0;
                });
                text(' ');
              } else {
                html('<div class="tex3px"><br></div><p class="ulsmallused">Watery eyes</p>');
              }
              text(' ');
              if (
                s.sawcrystal === true &&
                s.credit >= t.req &&
                t.statusok === true &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                s.faction.ikaanos.lib <= 89 &&
                t.smraria !== true &&
                t.npc.girlid !== 11
              ) {
                html('<div class="tex3px"><br></div>');
                link('Crystal market', 'SlaveMarket', () => {
                  s.gonnasellcrystal = true;
                  s.wopos = 93;
                  s.action = 4;
                });
                text(' ');
              } else {
                html('<div class="tex3px"><br></div><p class="ulsmallused">crystal market</p>');
              }
              text('  ');
              if (
                t.npc.status <= 2 &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                s.quest_sera >= 2 &&
                t.smraria !== true &&
                t.npc.girlid !== 11
              ) {
                html('<div class="tex3px"><br></div>');
                link('Sera (donate)', 'MScaving', () => {
                  s.mscaving = 1002;
                  s.adpos = 0;
                });
                text(' ');
              }
              text('  ');
              if (
                t.npc.status <= 2 &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                s.quest_aes7 >= 1 &&
                t.smraria !== true &&
                t.npc.girlid !== 11
              ) {
                html('<div class="tex3px"><br></div>');
                link('Aesir tribe', 'MScaving', () => {
                  s.mscaving = 1003;
                  s.adpos = 0;
                });
                text(' ');
              }
              text('  ');
              if (
                t.npc.status <= 3 &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                s.quest_ave >= 3 &&
                t.smraria !== true &&
                t.npc.girlid !== 11
              ) {
                html('<div class="tex3px"><br></div>');
                if (s.mch.yardslot9.other5 <= 49) {
                  text(' ');
                  link('Move to Zapin', 'MScaving', () => {
                    s.mscaving = 1004;
                    s.adpos = 0;
                  });
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Zapin (full!)</p>');
                }
                text(' ');
              }
              text('  ');
              if (
                t.npc.status <= 3 &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                s.mch.yardslot10.type === 16 &&
                t.smraria !== true &&
                t.npc.girlid !== 11
              ) {
                html('<div class="tex3px"><br></div>');
                if (s.mch.yardslot10.other5 <= 74) {
                  text(' ');
                  link('Move to Kahill', 'MScaving', () => {
                    s.mscaving = 1005;
                    s.adpos = 0;
                  });
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Kahill (full!)</p>');
                }
                text(' ');
              }
              text('  ');
              if (
                t.npc.status <= 3 &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                s.mch.yardslot11.type === 16 &&
                s.silfen5 === undefined &&
                t.smraria !== true &&
                t.npc.girlid !== 11
              ) {
                html('<div class="tex3px"><br></div>');
                if (s.mch.yardslot11.other5 <= 74) {
                  text(' ');
                  link('Move to Silfren', 'MScaving', () => {
                    s.mscaving = 1006;
                    s.adpos = 0;
                  });
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Silfren (full!)</p>');
                }
                text(' ');
              }
              text('  ');
              if (
                t.npc.status <= 3 &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                s.mch.yardslot20.type === 17 &&
                t.smraria !== true &&
                t.npc.girlid !== 11
              ) {
                html('<div class="tex3px"><br></div>');
                if (s.mch.yardslot20.other5 <= 74) {
                  text(' ');
                  link('Move to Mill', 'MScaving', () => {
                    s.mscaving = 1007;
                    s.adpos = 0;
                  });
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Mill (full!)</p>');
                }
                text(' ');
              }
              text('  ');
              if (
                t.npc.status <= 3 &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                s.mch.yardslot20.type === 15 &&
                t.smraria !== true &&
                t.npc.girlid !== 11
              ) {
                html('<div class="tex3px"><br></div>');
                if (s.mch.yardslot20.other5 <= 49) {
                  text(' ');
                  link('Move to Dark', 'MScaving', () => {
                    s.mscaving = 1008;
                    s.adpos = 0;
                  });
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Dark. (full!)</p>');
                }
                text(' ');
              }
              text('  ');
              if (
                t.npc.status <= 2 &&
                t.npc.bondage <= 0 &&
                t.npc.girlid !== 353 &&
                t.npc.traitrel === 5 &&
                t.npc.devotion >= 30 &&
                t.smraria !== true &&
                t.npc.girlid !== 11 &&
                s.quest_catho3 === 5 &&
                t.npc.sex === 0
              ) {
                html('<div class="tex3px"><br></div>');
                link('Preacher', 'MScaving', () => {
                  s.mscaving = 1009;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.invhold >= 10 && s.permdeb !== 2) {
                text(' ');
                t.deb = true;
                text(' ');
                include('InHold');
                text(' ');
              } else {
                text(' ');
                if (t.npc.age <= 17) {
                  html('<div class="tex3px"><br></div>');
                  link('age +1', 'SMenu2', () => {
                    t.npc.age += 1;
                    t.npc.lube = true;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              el('em', {}, () => {
                el('strong', {}, () => {
                  show(t.npc.girlname, '_npc.girlname');
                  text(' is currently busy!');
                });
              });
              text(' ');
            }
          });
        } else {
          el('div', { class: 'ulsmall' }, () => {
            html('<div class="signvendor">Debug options</div>');
            link('affection +20', 'SMenu2', () => {
              t.npc.masterlove += 20;
            });
            text(' ');
            link('affection -20', 'SMenu2', () => {
              t.npc.masterlove -= 20;
            });
            text(' ');
            link('corruption +5', 'SMenu2', () => {
              t.npc.likesadist += 5;
            });
            text(' ');
            link('corruption -5', 'SMenu2', () => {
              t.npc.likesadist -= 5;
            });
            text(' ');
            link('weight +1kg', 'SMenu2', () => {
              t.npc.aw += 1;
            });
            text(' ');
            link('weight -1kg', 'SMenu2', () => {
              t.npc.aw -= 1;
            });
            text(' ');
            link('age +1', 'SMenu2', () => {
              t.npc.age += 1;
              t.npc.willpower += 5;
            });
            text(' ');
            link('age -1', 'SMenu2', () => {
              t.npc.age -= 1;
            });
            text(' ');
            if (t.sex === 0) {
              text(' ');
              link('sex xp +5', 'SMenu2', () => {
                t.npc.pussyxp += 5;
                t.npc.analxp += 5;
                t.npc.oralxp += 5;
              });
              text(' ');
              link('lesbian', 'SMenu2', () => {
                t.npc.lesbian += 15;
              });
              text(' ');
              link('make wife', 'SMenu2', () => {
                t.npc.status = 10;
                s.wives += 1;
              });
              text(' ');
              if (t.npc.sex === 0) {
                text(' ');
                link('make daughter', 'SMenu2', () => {
                  t.npc.mychild = true;
                  t.npc.status = 9;
                });
                text(' ');
              }
              text(' ');
              if (t.npc.sex === 1) {
                text(' ');
                link('make son', 'SMenu2', () => {
                  t.npc.mychild = true;
                  t.npc.status = 9;
                });
                text(' ');
              }
              text(' ');
              link('full load!', 'SMenu2', () => {
                t.npc.seload = 10;
                t.npc.lube = false;
              });
              text(' ');
              link('pregnant!', 'SMenu2', () => {
                t.npc.pregnant = 279;
              });
              text(' ');
            }
            html('<div class="tex8px"><br></div>');
            link('back', 'SMenu2', () => {
              s.debug = false;
            });
          });
        }
      });
      el('div', { class: 'vendorleft' }, () => {
        if (s.debug === true) {
          el('div', { class: 'ulsmall' }, () => {
            if (s.permdeb !== 1 && s.permdeb !== 2) {
              text(' ');
              link('willpower +2', 'SMenu2', () => {
                t.npc.willpower += 2;
              });
              text(' ');
              link('willpower -2', 'SMenu2', () => {
                t.npc.willpower -= 2;
              });
              text(' ');
              link('strength +2', 'SMenu2', () => {
                t.npc.str += 2;
              });
              text(' ');
              link('strength -2', 'SMenu2', () => {
                t.npc.str -= 2;
              });
              text(' ');
              link('discipline +2', 'SMenu2', () => {
                t.npc.discipline += 2;
              });
              text(' ');
              link('discipline -2', 'SMenu2', () => {
                t.npc.discipline -= 2;
              });
              text(' ');
              link('beauty +2', 'SMenu2', () => {
                t.npc.beauty += 2;
              });
              text(' ');
              link('beauty -2', 'SMenu2', () => {
                t.npc.beauty -= 2;
              });
              text(' ');
              link('charisma +2', 'SMenu2', () => {
                t.npc.charisma += 2;
              });
              text(' ');
              link('charisma -2', 'SMenu2', () => {
                t.npc.charisma -= 2;
              });
              text(' ');
              link('domestic +2', 'SMenu2', () => {
                t.npc.domestic += 2;
              });
              text(' ');
              if (s.state === 0) {
                link('traitsecret', 'SMenu2', () => {
                  t.npc.traitsecret = 30;
                  t.npc.tempstamina = 60;
                  t.npc.analxp = 99;
                  t.npc.oralxp = 99;
                  t.npc.pussyxp = 99;
                  t.npc.charisma = 80;
                  t.npc.willpower = 0;
                  t.npc.acro = 99;
                  t.npc.traittech = 100;
                  t.npc.traitnerd = 100;
                  t.npc.traitmental = 100;
                  t.npc.traitsub = 100;
                  t.npc.likesadist = 0;
                  t.npc.masterlove = 0;
                  t.npc.pussywear = 100;
                });
              }
              text(' ');
              link('ranged +2', 'SMenu2', () => {
                t.npc.ranged += 2;
              });
              text(' ');
              link('melee +2', 'SMenu2', () => {
                t.npc.melee += 2;
              });
              text(' ');
              link('respect +2', 'SMenu2', () => {
                t.npc.respect += 2;
              });
              text(' ');
              link('fear +2', 'SMenu2', () => {
                t.npc.afraid -= 2;
              });
              html('<div class="tex8px"><br></div>');
              link('permanently disable', 'SMenu2', () => {
                s.permdeb = 1;
              });
              text(' ');
            } else {
              html(' <strong><em>Do you want to <br>permanently disable<br>DEBUG menu?</em></strong> ');
              link('Confirm', 'SMenu2', () => {
                s.permdeb = 2;
                s.debug = false;
              });
              text(' ');
              link('Cancel', 'SMenu2', () => {
                s.permdeb = 0;
              });
              text(' ');
            }
          });
        } else {
          html('<div class="signvendor">options</div>');
          el('div', { class: 'ulsmall' }, () => {
            if (s.execommand === undefined) {
              text(' ');
              link('move', 'SMenu2', () => {
                s.menus = 77;
              });
              html('<div class="tex7px"><br></div>');
              if (t.npc.status <= 1 && t.busy !== 55 && t.busy !== 56) {
                link('clear crimes', 'SMenu2', () => {
                  s.execommand = 6;
                });
                html('<div class="tex7px"><br></div>');
                link('throw out', 'SMenu2', () => {
                  s.execommand = 2;
                });
                html('<div class="tex7px"><br></div>');
              }
              text(' ');
              if (t.npc.status >= 2) {
                text(' ');
                if (t.npc.status <= 2 && t.busy !== 55 && t.busy !== 56 && t.smraria !== true) {
                  link('free slave', 'SMenu2', () => {
                    s.execommand = 1;
                  });
                } else {
                  html('<p class="ulsmallused">free slave</p>');
                }
                html('<div class="tex7px"><br></div>');
              }
              text(' ');
              if (t.npc.status !== 10 && t.npc.status !== 1) {
                text(' ');
                if (t.npc.status >= 2 && t.busy !== 55 && t.busy !== 56 && t.npc.status !== 9) {
                  link('dismiss', 'SMenu2', () => {
                    s.execommand = 2;
                  });
                } else {
                  html('<p class="ulsmallused">dismiss</p>');
                }
                html('<div class="tex7px"><br></div>');
              }
              text(' ');
              if (t.npc.status === 9) {
                text(' ');
                if (t.npc.age >= 17) {
                  text(' ');
                  link('Send off', 'SMenu2', () => {
                    s.execommand = 5;
                  });
                  html('<div class="tex7px"><br></div>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.status !== 10 && t.ariablock !== true) {
                  text(' ');
                  if (t.npc.status <= 2 && t.npc.pregnant <= 0 && t.smraria !== true) {
                    link('execute', 'SMenu2', () => {
                      s.execommand = 3;
                    });
                  } else {
                    html('<p class="ulsmallused">execute</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (t.npc.status !== 10) {
                  html('<div class="tex7px"><br></div>');
                }
                text(' ');
              }
              text(' ');
              if (t.npc.status === 10 && t.busy !== 55 && t.busy !== 56) {
                text(' ');
                if (t.npc.status === 10 && s.firstwife === t.npc.actnpc) {
                  html('<p class="ulsmallused">divorce (x)</p>');
                } else {
                  text(' ');
                  link('divorce', 'SMenu2', () => {
                    s.execommand = 4;
                  });
                  text(' ');
                }
                html('<div class="tex7px"><br></div>');
                if (t.npc.girlid === 11 && s.quest_aria >= 9) {
                  text(' ');
                  link('send off', 'SMenu2', () => {
                    s.execommand = 2;
                  });
                  html('<div class="tex7px"><br></div>');
                }
                text(' ');
              }
              t.favoa = t.npc.actnpc;
              t.favoa += 1;
              if (s.favbox[1] === t.girlid && s.favbox[0] === t.favoa) {
                text(' ');
                t.blockfav = true;
              }
              if (s.favbox[4] === t.girlid && s.favbox[3] === t.favoa) {
                text(' ');
                t.blockfav = true;
              }
              if (s.favbox[7] === t.girlid && s.favbox[6] === t.favoa) {
                text(' ');
                t.blockfav = true;
              }
              el('div', { class: 'ulsmall' }, () => {
                if (t.blockfav !== true) {
                  text(' ');
                  if (t.favfull === undefined) {
                    text(' ');
                    link('favorite [add]', 'SMenu2', () => {
                      s.favo = true;
                    });
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">Slots full!</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  link('favorite [del]', 'SMenu2', () => {
                    s.favodel = true;
                  });
                  text(' ');
                }
                if (t.status <= 2) {
                  t.renameok = true;
                }
                if (t.willpower <= 0) {
                  t.renameok = true;
                }
                if (t.masterlove >= 120) {
                  t.renameok = true;
                }
                html('<div class="tex7px"><br></div>');
                if (
                  s.credit >= 1000 &&
                  t.renameok === true &&
                  t.npc.status <= 3 &&
                  t.npc.ostatus !== 5 &&
                  t.ariablock !== true &&
                  t.smraria !== true
                ) {
                  text(' ');
                  link('Rename', 'SMenu2', () => {
                    s.renamenpc = true;
                    s.credit -= 50;
                  });
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Rename</p>');
                }
              });
              html('<br><div class="signvendor">FOOD SETTINGS</div>');
              if (t.npc.foods !== 0) {
                link('Manual (0R)', 'SMenu2', () => {
                  t.npc.foods = 0;
                });
              } else {
                html('<p class="ulsmallselect">Manual (0R)</p>');
              }
              html('<div class="tex7px"><br></div>');
              if (t.npc.foods !== 1) {
                link('Poor (1R)', 'SMenu2', () => {
                  t.npc.foods = 1;
                });
              } else {
                html('<p class="ulsmallselect">Poor (1R)</p>');
              }
              html('<div class="tex7px"><br></div>');
              if (t.npc.foods !== 2) {
                link('Normal (3R)', 'SMenu2', () => {
                  t.npc.foods = 2;
                });
              } else {
                html('<p class="ulsmallselect">Normal (3R)</p>');
              }
              html('<div class="tex7px"><br></div>');
              if (t.npc.foods !== 3) {
                link('Hearty (5R)', 'SMenu2', () => {
                  t.npc.foods = 3;
                });
              } else {
                html('<p class="ulsmallselect">Hearty (5R)</p>');
              }
              html('<div class="tex7px"><br></div>');
              if (t.npc.body >= 8) {
                el('div', { class: 'food3' }, () => {
                  hovertip(
                    () => {
                      html('<center>Required food setting!</center>');
                    },
                    () => {
                      image(s.imgpath + 'Butt/sarrowright.png');
                    },
                  );
                });
              }
              text(' ');
            } else {
              el('center', {}, () => {
                if (s.execommand === 1) {
                  text(' ');
                  t.costing = 0;
                  text(' ');
                  if (t.npc.girlid === 11) {
                    t.costing = 5000;
                  }
                  text(' ');
                  if (t.npc.aback4 === 26) {
                    t.costing = 10000;
                  }
                  text(' ');
                  el('strong', {}, () => {
                    text(' Freeing ');
                    show(t.girlname, '_girlname');
                    html('<br>has the following effects:<br><br>');
                    el('div', { class: 'left padd80left' }, () => {
                      if (t.npc.ostatus <= 3) {
                        html('<li>Happiness (+5)</li><li>Affection (+10)</li>');
                      }
                      el('li', {}, () => {
                        text('New status: ');
                        if (t.npc.ostatus === 5) {
                          text('Paragon');
                        } else {
                          text('Servant');
                        }
                      });
                      if (t.costing >= 1) {
                        el('li', {}, () => {
                          text('Influence: (-');
                          print(setup.formatNumber(t.costing));
                          text(')');
                        });
                      }
                    });
                    html('<br>Do you wish to continue? ');
                  });
                  html('<br><br>');
                  if (s.credit >= t.costing) {
                    text(' ');
                    if (setup.raanaLaraPendingV1699(t.npc)) {
                      text('Lara refuses to discuss this before settling her own affairs.');
                    } else {
                      action('free slave!', () => {
                        text(' ');
                        goto('SMenu2');
                        text(' ');
                        delete s.execommand;
                        text(' ');
                        t.npc.status = 3;
                        text(' ');
                        if (t.npc.ostatus === 5) {
                          t.npc.status = 5;
                        }
                        text(' ');
                        if (t.npc.ostatus <= 3) {
                          text(' ');
                          t.npc.happiness += 5;
                          text(' ');
                          t.npc.masterlove += 10;
                          text(' ');
                        }
                        text(' ');
                        if (t.costing >= 1) {
                          s.credit -= t.costing;
                        }
                        text(' ');
                      });
                    }
                    text(' ');
                  } else {
                    html('<br><strong>Insufficient Influence!</strong> ');
                  }
                  text(' ');
                  action('cancel', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.execommand;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.execommand === 2) {
                  text(' ');
                  el('strong', {}, () => {
                    text(' ');
                    if (t.npc.girlid <= 99) {
                      text(' Dismissing ');
                      show(t.girlname, '_girlname');
                      text(' from ');
                      if (t.npc.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      html('<br>service will turn ');
                      if (t.npc.sex === 0) {
                        text('her');
                      } else {
                        text('him');
                      }
                      html(' into a <br> roaming NPC. ');
                    }
                    text(' ');
                    if (t.npc.girlid >= 100 && t.npc.mychild !== true) {
                      text(' Dismissing ');
                      show(t.girlname, '_girlname');
                      text(' from ');
                      if (t.npc.sex === 0) {
                        text('her');
                      } else {
                        text('his');
                      }
                      html('<br>service will remove ');
                      if (t.npc.sex === 0) {
                        text('her');
                      } else {
                        text('him');
                      }
                      html(' from the <br> game! ');
                    }
                    html('<br><br>');
                    if (t.npc.masterlove >= 75 && t.caitclin === undefined) {
                      html('<div class="left padd80left"> Effects:<br> <li>Happiness (-5)</li>  </div><br>');
                    }
                    text(' ');
                    if (t.npc.girlid === 11) {
                      el('div', { class: 'left padd80left' }, () => {
                        html(' Effects:<br>');
                        if (t.npc.status <= 2 && s.quest_aria <= 18) {
                          html('<li>Influence (-1,500)</li>');
                        }
                        text(' ');
                        if (s.quest_aria === 9 || s.quest_aria === 10) {
                          html('<li>Rebel faction boost</li>');
                        }
                        text(' ');
                        if (s.quest_aria >= 20) {
                          html('<li>Republic faction boost</li>');
                        }
                      });
                      html('<br>');
                    }
                    text(' Do you wish to continue? ');
                  });
                  html('<br><br>');
                  action('dismiss!', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.execommand;
                    text(' ');
                    t.npc.state = 0;
                    text(' ');
                    if (t.npc.masterlove >= 75 && t.caitclin === undefined) {
                      t.npc.happiness -= 5;
                    }
                    text(' ');
                    if (t.npc.girlid === 11 && t.npc.status <= 2 && s.quest_aria <= 17) {
                      s.credit -= 1500;
                    }
                    text(' ');
                    t.clearslot = t.npc.actnpc;
                    text(' ');
                    t.clearslot += 1;
                    text(' ');
                    s.menus = 0;
                    text(' ');
                    include('ClearSlot');
                    text(' ');
                    s.activeslot = 0;
                    text(' ');
                    delete s.activenpc;
                    text(' ');
                    delete s.activeslot;
                    text(' ');
                  });
                  text(' ');
                  action('cancel', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.execommand;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.execommand === 3) {
                  text(' ');
                  el('strong', {}, () => {
                    text(' Executing ');
                    show(t.npc.girlname, '_npc.girlname');
                    html(' will <br>permanently remove ');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    html('<br> from the game! <br><br>');
                    if (t.npc.girlid !== 353) {
                      el('div', { class: 'left padd80left' }, () => {
                        html(' Effects (other NPCs):<br>');
                        el('div', { class: 'tex14px' }, () => {
                          html(
                            '<li>Fear (+5) <em>for servants &amp; slaves</em></li><li>Affection (-5) <em>if not Malevolent</em>' +
                              '</li>',
                          );
                          if (t.npc.status === 2) {
                            html('<li>Influence (-1,500)</li>');
                          }
                        });
                      });
                      html('<br>');
                    }
                    text(' Do you want to continue? ');
                  });
                  html('<br><br>');
                  action('execute!', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.execommand;
                    text(' ');
                    if (s.effect === true) {
                      audio('swordhit', 'play');
                    }
                    text(' ');
                    t.npc.state = -1;
                    text(' ');
                    t.clearslot = t.npc.actnpc;
                    text(' ');
                    t.clearslot += 1;
                    text(' ');
                    if (t.npc.status === 2 && t.npc.girlname !== 353) {
                      s.credit -= 1500;
                    }
                    text('  ');
                    if (t.npc.girlid === 362 || t.npc.girlid === 214) {
                      text(' ');
                      if (s.npc.av1.state >= 0) {
                        s.npc.av1.masterlove = 0;
                        s.npc.av1.scarefactor = 30;
                      }
                      text(' ');
                      if (s.npc.av42.state >= 0) {
                        s.npc.av42.masterlove = 0;
                        s.npc.av42.scarefactor = 30;
                      }
                      text(' ');
                    }
                    text(' ');
                    s.menus = 0;
                    text(' ');
                    t.deathevent = true;
                    text(' ');
                    include('ClearSlot');
                    text(' ');
                    delete s.activenpc;
                    text(' ');
                    delete s.activeslot;
                    text(' ');
                    if (t.npc.girlid !== 353) {
                      text(' ');
                      for (t.fear of values(s.npc)) {
                        text(' ');
                        if (
                          t.fear.state >= 1 &&
                          t.fear.dayblock !== 25 &&
                          t.fear.status <= 3 &&
                          t.fear.traitpure >= 25
                        ) {
                          text(' ');
                          t.fear.afraid += 5;
                          text(' ');
                          t.fear.masterlove -= 5;
                          text(' ');
                        }
                        text(' ');
                        if (t.fear.state >= 1 && t.fear.traitrela === t.girlid) {
                          text(' ');
                          t.fear.masterlove -= 100;
                          text(' ');
                          t.fear.scarefactor += 30;
                          text(' ');
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text('  ');
                  });
                  text(' ');
                  action('cancel', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.execommand;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.execommand === 4) {
                  text(' ');
                  el('strong', {}, () => {
                    html(
                      ' WARNING!<br>Divorcing your wife will wreck<br>havoc on her Happiness and Affection! <br><br>',
                    );
                    if (t.npc.masterlove >= 75) {
                      html(
                        '<div class="left padd80left"> Effects:<br> <li>Happiness (-40)</li>  <li>Affection (-40)</li>  <li>' +
                          'Influence (-500)</li>  </div><br>',
                      );
                    }
                    text(' Do you wish to continue? ');
                  });
                  html('<br><br>');
                  action('divorce!', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.execommand;
                    text(' ');
                    t.npc.happiness -= 40;
                    text(' ');
                    t.npc.masterlove -= 40;
                    text(' ');
                    s.credit -= 500;
                    text(' ');
                    s.wives -= 1;
                    text(' ');
                    t.npc.callname = 'Sir';
                    text(' ');
                    if (t.npc.ostatus === undefined) {
                      t.npc.ostatus = 3;
                    }
                    text(' ');
                    t.npc.status = t.npc.ostatus;
                    text('  ');
                  });
                  text(' ');
                  action('cancel', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.execommand;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.execommand === 5) {
                  text(' ');
                  if (s.osbal === undefined) {
                    text(' ');
                    s.osbal = 0;
                    text(' ');
                    s.osinf = 0;
                    text(' ');
                  }
                  text(' ');
                  el('strong', {}, () => {
                    text(' Sending your ');
                    if (t.sex === 0) {
                      text('daughter');
                    } else {
                      text('son');
                    }
                    html('<br>away will permanently remove<br>');
                    if (t.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    html(' from the game! <br><br>');
                    if (t.sex === 0) {
                      text('Her');
                    } else {
                      text('His');
                    }
                    html(' adventures on Raana<br> provide your household with the <br>following results: <br><br>');
                    el('div', { class: 'left padd80left' }, () => {
                      if (s.off === undefined) {
                        text(' ');
                        s.off = {
                          work0: 0,
                          work1: 0,
                          work2: 0,
                          work3: 0,
                          work4: 0,
                          work5: 0,
                          work6: 0,
                          work7: 0,
                          work8: 0,
                          work9: 0,
                          work10: 0,
                          work11: 0,
                        };
                        text(' ');
                      }
                      t.infu = 0;
                      t.in = 0;
                      t.cost = 0;
                      t.career = 0;
                      if (t.npc.discipline <= 19) {
                        t.cost += 15;
                        t.infu -= 1;
                        t.career = 1;
                      }
                      if (t.npc.discipline <= 29) {
                        t.infu -= 1;
                        t.career = 2;
                      }
                      if (t.npc.discipline >= 60) {
                        t.in = 15;
                        t.infu += 1;
                        t.career = 3;
                      }
                      if (t.npc.traitstarlet >= 80 && t.npc.discipline >= 50) {
                        t.infu += 15;
                        t.in = 40;
                        t.career = 5;
                      }
                      if (t.npc.per >= 80) {
                        t.infu += 15;
                        t.in = 40;
                        t.career = 5;
                      }
                      if (t.npc.traitwarrior >= 80 && t.npc.discipline >= 50 && t.npc.aca <= 79) {
                        t.in = 10;
                        t.career = 6;
                        t.infu += 4;
                      }
                      if (t.npc.aca >= 80 && t.npc.discipline >= 50) {
                        t.in = 25;
                        t.career = 7;
                        t.infu += 4;
                      }
                      if (t.npc.tech >= 80 && t.npc.discipline >= 50) {
                        t.in = 35;
                        t.career = 8;
                        t.infu += 5;
                      }
                      if (t.npc.tech <= 79 && t.npc.discipline >= 30 && t.npc.aca <= 79 && t.npc.likesadist >= 80) {
                        t.in = -10;
                        t.career = 9;
                        t.infu -= 5;
                      }
                      if (t.npc.discipline >= 80) {
                        t.in += 15;
                        t.infu += 3;
                      }
                      if (t.npc.traitwork >= 80) {
                        t.in += 15;
                        t.infu += 1;
                      }
                      html('<strong>Influence:</strong> ');
                      if (t.infu >= 0) {
                        text('+');
                      }
                      show(t.infu, '_infu');
                      html('/day<br><strong>Balance:</strong> ');
                      if (t.in >= t.cost) {
                        text('+');
                      } else {
                        text('-');
                      }
                      text('$');
                      if (t.in >= t.cost) {
                        show(t.in, '_in');
                      } else {
                        show(t.cost, '_cost');
                      }
                      html('/day<br><strong>Career:</strong>  ');
                      if (t.career === 0) {
                        text('Only the Moons know');
                      }
                      text(' ');
                      if (t.career === 1) {
                        text('Slacker');
                      }
                      text(' ');
                      if (t.career === 2) {
                        text('Dilettante');
                      }
                      text(' ');
                      if (t.career === 3) {
                        text('Worker');
                      }
                      text(' ');
                      if (t.career === 4) {
                        text('Survivalist');
                      }
                      text(' ');
                      if (t.career === 5) {
                        text('Performer');
                      }
                      text(' ');
                      if (t.career === 6) {
                        text('Sell-sword');
                      }
                      text(' ');
                      if (t.career === 7) {
                        text('Professor');
                      }
                      text(' ');
                      if (t.career === 8) {
                        text('Scientist');
                      }
                      text(' ');
                      if (t.career === 9) {
                        if (t.npc.sex <= 0) {
                          text('Slut');
                        } else {
                          text('Rapist');
                        }
                      }
                      text(' ');
                      if (t.career === 11) {
                        text('Slave trainer');
                      }
                      t.in -= t.cost;
                    });
                    html('<br> Do you want to continue? ');
                  });
                  html('<br><br>');
                  action('send off!', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    if (t.in >= -1000) {
                      s.osbal += t.in;
                    }
                    text(' ');
                    s.osinf += t.infu;
                    text(' ');
                    if (t.career === 0) {
                      s.off.work0 += 1;
                    }
                    text(' ');
                    if (t.career === 1) {
                      s.off.work1 += 1;
                    }
                    text(' ');
                    if (t.career === 2) {
                      s.off.work1 += 1;
                    }
                    text(' ');
                    if (t.career === 3) {
                      s.off.work3 += 1;
                    }
                    text(' ');
                    if (t.career === 4) {
                      s.off.work4 += 1;
                    }
                    text(' ');
                    if (t.career === 5) {
                      s.off.work5 += 1;
                    }
                    text(' ');
                    if (t.career === 6) {
                      s.off.work6 += 1;
                    }
                    text(' ');
                    if (t.career === 7) {
                      s.off.work7 += 1;
                    }
                    text(' ');
                    if (t.career === 8) {
                      s.off.work8 += 1;
                    }
                    text(' ');
                    if (t.career === 9) {
                      if (t.npc.sex <= 0) {
                        s.off.work9 += 1;
                      } else {
                        s.off.work10 += 1;
                      }
                    }
                    text(' ');
                    delete s.execommand;
                    text(' ');
                    t.npc.state = -1;
                    text(' ');
                    t.clearslot = t.npc.actnpc;
                    text(' ');
                    t.clearslot += 1;
                    text(' ');
                    s.menus = 0;
                    text(' ');
                    include('ClearSlot');
                    text(' ');
                    delete s.activenpc;
                    text(' ');
                    delete s.activeslot;
                    text(' ');
                  });
                  text(' ');
                  action('cancel', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.execommand;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.execommand === 6) {
                  text(' ');
                  el('strong', {}, () => {
                    text(' ');
                    t.costing = 1000;
                    text(' ');
                    if (t.npc.aback4 === 26) {
                      t.costing = 10000;
                    }
                    text(' Clearing ');
                    show(t.girlname, '_girlname');
                    html("'s convict status <br> costs ");
                    print(setup.formatNumber(t.costing));
                    html(
                      '  Influence and has <br> the following effects:<br><br><div class="left padd80left"> <li>' +
                        'Happiness (+5)</li>  <li>Affection (+10)</li> <li>New status: Slave</li> </div><br>' +
                        'Do you wish to continue? ',
                    );
                  });
                  html('<br><br>');
                  if (s.credit >= t.costing) {
                    text(' ');
                    action('clear crimes!', () => {
                      text(' ');
                      goto('SMenu2');
                      text(' ');
                      delete s.execommand;
                      text(' ');
                      s.missiontake = true;
                      text(' ');
                      t.npc.status = 2;
                      text(' ');
                      if (t.costing >= 1) {
                        s.credit -= t.costing;
                      }
                      text(' ');
                      t.npc.happiness += 5;
                      text(' ');
                      t.npc.masterlove += 10;
                      text(' ');
                    });
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">clear crimes!</p>');
                  }
                  text(' ');
                  action('cancel', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.execommand;
                    text(' ');
                  });
                  text(' ');
                }
              });
            }
          });
        }
        html('<div class="ulsmall"> </div>');
      });
    });
  }
  delete s.execommand;
}
