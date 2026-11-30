// Migrated from Twine passage "NewCombatSimulator" (tags: gray no-transition).
import {
  action,
  audio,
  button,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  popup,
  previous,
  s,
  show,
  t,
  text,
  timed,
  values,
} from '../../api';

export const meta = { name: 'NewCombatSimulator', tags: ['gray', 'no-transition'] };

export default function p_NewCombatSimulator() {
  text(' ');
  if (s.combat === 49) {
    text(' ');
    s.cslot1 = -1;
    s.cslot2 = -1;
    s.cslot3 = -1;
    s.cslot4 = -1;
    text(' ');
    s.cs1_pos = 0;
    s.cs2_pos = 0;
    s.cs3_pos = 0;
    s.cs4_pos = 0;
    text(' ');
    s.cs1_state = 0;
    s.cs2_state = 0;
    s.cs3_state = 0;
    s.cs4_state = 0;
    text(' ');
    if (s.round >= 2 && s.round <= 5) {
      s.round = 6;
    }
    text(' ');
  }
  text(' ');
  if (s.worldstart >= 1 && s.faction.ikaanos.prosp <= 9) {
    t.noammopack = true;
  }
  text('  ');
  include('CapCheck');
  text('  ');
  if (s.combat === 199 && s.neen === 51) {
    text(' ');
    t.retreat = true;
    text(' ');
  }
  text('  ');
  if (s.combat === 199 && s.neen === 51) {
    text(' ');
    delete s.marspro;
    text(' ');
  }
  text('  ');
  if (s.newweapons === true) {
    s.wheel = 0;
  }
  text(' ');
  t.incombat = true;
  text('  ');
  if (s.round === 1 && s.stimmed !== true && s.medcalc !== 1) {
    text(' ');
    s.meduse = 0;
    text(' ');
    s.medcalc = 1;
    text(' ');
    if (s.medicine >= 60) {
      s.meduse += 1;
    }
    text(' ');
    if (s.medicine >= 100) {
      s.meduse += 1;
    }
    text(' ');
    for (t.medc of values(s.npc)) {
      text(' ');
      if (t.medc.dayblock === 999) {
        text(' ');
        if (t.medc.med >= 60) {
          text(' ');
          s.meduse += 1;
          text(' ');
        }
        text(' ');
        if (t.medc.med >= 100) {
          text(' ');
          s.meduse += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  if (s.stimmed === true) {
    text(' ');
    audio('stimmed', 'play');
    text(' ');
    delete s.stimmed;
    text(' ');
  }
  if (s.cs1_girlid === 353 && s.cs1_health >= 1) {
    text(' ');
    t.undead = true;
    text(' ');
  }
  if (s.cs2_girlid === 353 && s.cs2_health >= 1) {
    text(' ');
    t.undead = true;
    text(' ');
  }
  if (s.cs3_girlid === 353 && s.cs3_health >= 1) {
    text(' ');
    t.undead = true;
    text(' ');
  }
  if (s.cs4_girlid === 353 && s.cs4_health >= 1) {
    text(' ');
    t.undead = true;
    text(' ');
  }
  if (s.cydikar === true) {
    text(' ');
    if (s.masterhealth > s.mastermaxhealth) {
      s.masterhealth = s.mastermaxhealth;
    }
    text(' ');
  }
  if (s.fav === true) {
    text(' ');
    t.ownfists = s.ownfists2;
    text(' ');
    t.ownwhipstick = s.ownwhipstick2;
    text(' ');
    t.ownknife = s.ownknife2;
    text(' ');
    t.ownsword = s.ownsword2;
    text(' ');
    t.ownstaff = s.ownstaff2;
    text(' ');
    t.ownsledge = s.ownsledge2;
    text(' ');
    t.owncrossbow = s.owncrossbow2;
    text(' ');
    t.ownpistol = s.ownpistol2;
    text(' ');
    t.ownrifle = s.ownrifle2;
    text(' ');
    t.ownshotgun = s.ownshotgun2;
    text(' ');
    t.ownautorifle = s.ownautorifle2;
    text(' ');
    t.ownrevolver = s.ownrevolver2;
    text(' ');
    t.ownplasma = s.ownplasma2;
    text(' ');
    t.owncoil = s.owncoil2;
    text(' ');
    t.ownpowerkatana = s.ownpowerkatana2;
    text(' ');
    t.owngsword = s.owngsword2;
    text(' ');
    t.ownprifle = s.ownprifle2;
    text(' ');
    t.own50c = s.own50c2;
    text(' ');
    t.ownwaki = s.ownwaki2;
    text(' ');
    t.ownspear = s.ownspear2;
    text(' ');
    t.owngl = s.owngl2;
    text(' ');
    t.owncyber = s.owncyber2;
    text(' ');
    t.ownminigun = s.ownminigun2;
    text(' ');
    t.ownmal = s.ownmal2;
    text(' ');
    t.ownneme = s.ownneme2;
    text(' ');
    t.owniceblade = s.owniceblade2;
    text(' ');
    t.owngaxe = s.owngaxe2;
    text(' ');
    t.ownazuk = s.ownazuk2;
    text(' ');
    t.ownr55 = s.ownr552;
    text(' ');
  } else {
    text(' ');
    t.ownfists = 1;
    text(' ');
    t.ownwhipstick = s.ownwhipstick;
    text(' ');
    t.ownknife = s.ownknife;
    text(' ');
    t.ownsword = s.ownsword;
    text(' ');
    t.ownstaff = s.ownstaff;
    text(' ');
    t.ownsledge = s.ownsledge;
    text(' ');
    t.owncrossbow = s.owncrossbow;
    text(' ');
    t.ownpistol = s.ownpistol;
    text(' ');
    t.ownrifle = s.ownrifle;
    text(' ');
    t.ownshotgun = s.ownshotgun;
    text(' ');
    t.ownautorifle = s.ownautorifle;
    text(' ');
    t.ownrevolver = s.ownrevolver;
    text(' ');
    t.ownplasma = s.ownplasma;
    text(' ');
    t.owncoil = s.owncoil;
    text(' ');
    t.ownpowerkatana = s.ownpowerkatana;
    text(' ');
    t.owngsword = s.owngsword;
    text(' ');
    t.ownprifle = s.ownprifle;
    text(' ');
    t.own50c = s.own50c;
    text(' ');
    t.ownwaki = s.ownwaki;
    text(' ');
    t.ownspear = s.ownspear;
    text(' ');
    t.owngl = s.owngl;
    text(' ');
    t.owncyber = s.owncyber;
    text(' ');
    t.ownminigun = s.ownminigun;
    text(' ');
    t.ownmal = s.ownmal;
    text(' ');
    t.ownneme = s.ownneme;
    text(' ');
    t.owniceblade = s.owniceblade;
    text(' ');
    t.owngaxe = s.owngaxe;
    text(' ');
    t.ownazuk = s.ownazuk;
    text(' ');
    t.ownr55 = s.ownr55;
    text(' ');
  }
  el('div', { id: 'borderwrapcom' }, () => {
    el('div', { id: 'combatwrapper' }, () => {
      s.isincomb = true;
      if (s.round === 1) {
        t.cs_se = s.mc_se;
      }
      if (s.round === 2) {
        t.cs_se = s.cs1_se;
      }
      if (s.round === 3) {
        t.cs_se = s.cs2_se;
      }
      if (s.round === 4) {
        t.cs_se = s.cs3_se;
      }
      if (s.round === 5) {
        t.cs_se = s.cs4_se;
      }
      el('div', { class: 'combatbackground2' }, () => {
        if (
          s.wopos !== 999 &&
          (s.wopos === 55 ||
            s.wopos === 58 ||
            s.wopos === 59 ||
            s.wopos >= 100 ||
            s.combat === 75 ||
            s.combat === 186 ||
            s.wopos === 29)
        ) {
          text(' ');
          t.nature = true;
          text(' ');
        }
        if (s.wopos === 999) {
          text(' ');
          delete t.nature;
          text(' ');
        }
        if (s.combat === 188 && s.watchfinal === true) {
          text(' ');
          t.droom = true;
          text(' ');
          delete t.nature;
          text(' ');
        }
        if (s.combat === 159) {
          text(' ');
          t.droom = true;
          text(' ');
          delete t.nature;
          text(' ');
        }
        if (s.combat === 199 && (s.neen === 1 || s.neen === 2 || s.neen === 4 || s.neen === 16 || s.neen === 23)) {
          text(' ');
          t.droom = true;
          text(' ');
          delete t.nature;
          text(' ');
        }
        if (s.combat === 189) {
          text(' ');
          t.droom2 = true;
          text(' ');
          delete t.nature;
          text(' ');
        }
        if (s.combat === 191 && (s.newen === 4 || s.newen === 5)) {
          text(' ');
          t.droom2 = true;
          text(' ');
          delete t.nature;
          text(' ');
        }
        if (s.combat === 199 && (s.neen === 17 || s.neen === 22 || s.neen === 36 || s.neen === 57)) {
          text(' ');
          t.droom2 = true;
          text(' ');
          delete t.nature;
          text(' ');
        }
        if (s.combat === 199 && s.neen === 999) {
          text(' ');
          t.tar = true;
          text(' ');
          delete t.nature;
          text(' ');
        }
        if (s.combat === 199 && s.neen === 51) {
          text(' ');
          t.fort = true;
          text(' ');
          delete t.nature;
          text(' ');
        }
        if (s.combat === 65 || s.combat === 66 || s.combat === 67) {
          text(' ');
          t.marstonfort = true;
          text(' ');
          delete t.nature;
          text(' ');
          t.stopallb = true;
          text(' ');
        }
        if (s.combat === 199 && s.neen === 52) {
          text(' ');
          t.fort2 = true;
          text(' ');
          t.stokkefort = true;
          text(' ');
          delete t.nature;
          text(' ');
          t.stopallb = true;
          text(' ');
        }
        if (s.combat === 190) {
          text(' ');
          t.nature = true;
          text(' ');
        }
        if (s.combat === 191 && s.newen === 3) {
          text(' ');
          t.nature = true;
          text(' ');
        }
        if (s.wopos === 105 || s.wopos === 100 || s.wopos === 110) {
          text(' ');
          t.swamps = true;
          text(' ');
          delete t.nature;
          text(' ');
        }
        if (s.wopos === 55 || s.wopos === 59) {
          text(' ');
          t.marswamps = true;
          text(' ');
          delete t.nature;
          text(' ');
        }
        if (s.combat === 135 || s.combat === 194) {
          text(' ');
          t.dilap = true;
          text(' ');
          delete t.nature;
          text(' ');
          delete t.swamps;
          text(' ');
        }
        if (s.combat === 197 || (s.combat === 199 && s.neen === 53)) {
          text(' ');
          t.pirate = true;
          text(' ');
          delete t.nature;
          text(' ');
          delete t.swamps;
          text(' ');
        }
        if (s.combat === 199 && s.neen >= 27 && s.neen <= 30) {
          text(' ');
          t.village = true;
          text(' ');
          delete t.nature;
          text(' ');
          delete t.swamps;
          text(' ');
        }
        if (
          s.wopos <= 99 &&
          s.inarena !== true &&
          t.nature !== true &&
          t.droom !== true &&
          t.droom2 !== true &&
          t.swamps !== true &&
          t.dilap !== true &&
          t.pirate !== true &&
          t.marswamps !== true &&
          t.tar !== true &&
          t.village !== true &&
          t.fort !== true &&
          t.stopallb === undefined
        ) {
          text(' ');
          if (s.wopos === 70 || s.wopos === 75) {
            text(' ');
            image(s.imgpath + 'Combat/back1b.jpg');
            text(' ');
          } else if (s.combat === 58 || s.combat === 105 || s.combat === 113) {
            text(' ');
            image(s.imgpath + 'Combat/backlair2.jpg');
            text(' ');
          } else if (s.wopos === 10) {
            text(' ');
            image(s.imgpath + 'Combat/back1g.jpg');
            text(' ');
          } else if (s.wopos === 60) {
            text(' ');
            image(s.imgpath + 'Combat/back1c.jpg');
            text(' ');
          } else if (s.wopos === 65) {
            text(' ');
            if (s.daycount >= 70 && s.daycount <= 190) {
              text(' ');
              image(s.imgpath + 'Combat/back1d.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Combat/back1d_night.jpg');
              text(' ');
            }
            text(' ');
          } else if (s.wopos === 50) {
            text(' ');
            if (s.daycount >= 70 && s.daycount <= 190) {
              text(' ');
              image(s.imgpath + 'Combat/back1h.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Combat/back1h_night.jpg');
              text(' ');
            }
            text(' ');
          } else if (s.wopos === 80) {
            text(' ');
            if (s.daycount >= 70 && s.daycount <= 190) {
              text(' ');
              image(s.imgpath + 'Combat/back1i.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Combat/back1i_night.jpg');
              text(' ');
            }
            text(' ');
          } else if (s.wopos === 3) {
            text(' ');
            if (s.daycount >= 70 && s.daycount <= 190) {
              text(' ');
              image(s.imgpath + 'Combat/back1j.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Combat/back1j_night.jpg');
              text(' ');
            }
            text(' ');
          } else if (s.wopos === 96) {
            text(' ');
            image(s.imgpath + 'Combat/back1e.jpg');
            text(' ');
          } else if (s.wopos === 999) {
            text(' ');
            image(s.imgpath + 'Combat/back1f.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Combat/back1.jpg');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.nature === true && s.inarena !== true) {
          text(' ');
          if (s.daycount <= 200 && s.daycount >= 50) {
            text(' ');
            if (s.weatherroll <= 4) {
              text(' ');
              image(s.imgpath + 'Combat/back2.jpg');
              text(' ');
            } else if (s.weatherroll === 5) {
              text(' ');
              image(s.imgpath + 'Combat/back2b.jpg');
              text(' ');
            } else if (s.weatherroll === 6) {
              text(' ');
              image(s.imgpath + 'Combat/back2c.jpg');
              text(' ');
            } else if (s.weatherroll >= 7) {
              text(' ');
              image(s.imgpath + 'Combat/back2d.jpg');
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Combat/back2n.jpg');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.inarena === true) {
          text(' ');
          image(s.imgpath + 'Combat/back3.jpg');
          text(' ');
        }
        text(' ');
        if (s.wopos === 999 || t.droom === true) {
          text(' ');
          image(s.imgpath + 'Combat/back1f.jpg');
          text(' ');
        }
        text(' ');
        if (t.droom2 === true) {
          text(' ');
          image(s.imgpath + 'Combat/backlair2.jpg');
          text(' ');
        }
        text(' ');
        if (t.swamps === true && t.droom2 !== true && t.droom !== true) {
          text(' ');
          if (s.daycount >= 200 || s.daycount <= 59) {
            text(' ');
            image(s.imgpath + 'Combat/backswampsn.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Combat/backswamps.jpg');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.dilap === true) {
          text(' ');
          if (s.daycount >= 200 || s.daycount <= 59) {
            text(' ');
            image(s.imgpath + 'Combat/backdilapn.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Combat/backdilap.jpg');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.tar === true) {
          text(' ');
          if (s.daycount >= 200 || s.daycount <= 59) {
            text(' ');
            image(s.imgpath + 'Combat/backtarn.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Combat/backtar.jpg');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.village === true) {
          text(' ');
          image(s.imgpath + 'Combat/backvillage.jpg');
          text(' ');
        }
        text(' ');
        if (t.fort === true) {
          text(' ');
          image(s.imgpath + 'Combat/fort.jpg');
          text(' ');
        }
        text(' ');
        if (t.fort2 === true) {
          text(' ');
          image(s.imgpath + 'Combat/fort2.jpg');
          text(' ');
        }
        text(' ');
        if (t.marstonfort === true) {
          text(' ');
          image(s.imgpath + 'Combat/back1b.jpg');
          text(' ');
        }
        text(' ');
        if (t.marswamps === true) {
          text(' ');
          if (s.daycount >= 200 || s.daycount <= 59) {
            text(' ');
            image(s.imgpath + 'Combat/backmarswampsn.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Combat/backmarswamps.jpg');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.pirate === true) {
          text(' ');
          if (s.daycount >= 60 && s.daycount <= 200) {
            text(' ');
            if (s.weatherroll <= 2) {
              text(' ');
              image(s.imgpath + 'Combat/backpirate1.jpg');
              text(' ');
            } else if (s.weatherroll <= 4) {
              text(' ');
              image(s.imgpath + 'Combat/backpirate2.jpg');
              text(' ');
            } else if (s.weatherroll <= 6) {
              text(' ');
              image(s.imgpath + 'Combat/backpirate3.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Combat/backpirate4.jpg');
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.weatherroll <= 2) {
              text(' ');
              image(s.imgpath + 'Combat/backpirate1night.jpg');
              text(' ');
            } else if (s.weatherroll <= 4) {
              text(' ');
              image(s.imgpath + 'Combat/backpirate2night.jpg');
              text(' ');
            } else if (s.weatherroll <= 6) {
              text(' ');
              image(s.imgpath + 'Combat/backpirate3night.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Combat/backpirate4night.jpg');
              text(' ');
            }
          }
          text(' ');
        }
      });
      if (s.round === 2) {
        t.csnow = s.cs1_id;
      }
      if (s.round === 3) {
        t.csnow = s.cs2_id;
      }
      if (s.round === 4) {
        t.csnow = s.cs3_id;
      }
      if (s.round === 5) {
        t.csnow = s.cs4_id;
      }
      include('AutoTarget');
      text(' ');
      include('CombatWep2');
      if (s.inarena === true && s.stoparena === undefined) {
        text(' ');
        s.arenacrowd = true;
        text(' ');
        s.stoparena = 1;
        text(' ');
      }
      el('div', { class: 'row' }, () => {
        el('div', { class: 'combatcenter' }, () => {
          el('center', {}, () => {
            el('div', { class: 'white' }, () => {
              el('div', { class: 'tex16px padd10' }, () => {
                include('CombatEngine');
              });
            });
          });
        });
      });
      if (s.comesfromenga === true) {
        text(' ');
        if (s.comcho === 2) {
          s.pos = 3;
        }
        text(' ');
        delete s.comesfromenga;
        text(' ');
      }
      el('div', { class: 'combatfield' }, () => {
        el('div', { class: 'row' }, () => {
          html('<div class="cover"> </div>');
          el('div', { class: 'ready' }, () => {
            el('div', { class: 'slot1' }, () => {
              if (s.pos === 1) {
                text(' ');
                if (s.mctraitmountain >= 100) {
                  el('div', { class: 'mountain' }, () => {
                    include('PlayerSlot');
                  });
                } else {
                  text(' ');
                  include('PlayerSlot');
                  text(' ');
                }
                text(' ');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot2' }, () => {
              if (s.cs1_pos === 1) {
                text(' ');
                include('SlaveSlot1');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot3' }, () => {
              if (s.cs2_pos === 1) {
                text(' ');
                include('SlaveSlot2');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot4' }, () => {
              if (s.cs3_pos === 1) {
                text(' ');
                include('Merc1');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot5' }, () => {
              if (s.cs4_pos === 1) {
                text(' ');
                include('Merc2');
              } else {
                html('<br>');
              }
            });
          });
          el('div', { class: 'ranged' }, () => {
            el('div', { class: 'slot1' }, () => {
              if (s.pos === 2) {
                text(' ');
                if (s.mctraitmountain >= 100) {
                  el('div', { class: 'mountain' }, () => {
                    include('PlayerSlot');
                  });
                } else {
                  text(' ');
                  include('PlayerSlot');
                  text(' ');
                }
                text(' ');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot2' }, () => {
              if (s.cs1_pos === 2) {
                text(' ');
                include('SlaveSlot1');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot3' }, () => {
              if (s.cs2_pos === 2) {
                text(' ');
                include('SlaveSlot2');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot4' }, () => {
              if (s.cs3_pos === 2) {
                text(' ');
                include('Merc1');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot5' }, () => {
              if (s.cs4_pos === 2) {
                text(' ');
                include('Merc2');
              } else {
                html('<br>');
              }
            });
          });
          el('div', { class: 'melee' }, () => {
            el('div', { class: 'meleeslot1' }, () => {
              if (s.pos === 3) {
                text(' ');
                if (s.mctraitmountain >= 100) {
                  el('div', { class: 'mountain' }, () => {
                    include('PlayerSlot');
                  });
                } else {
                  text(' ');
                  include('PlayerSlot');
                  text(' ');
                }
                text(' ');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'meleeslot2' }, () => {
              if (s.cs1_pos === 3) {
                text(' ');
                include('SlaveSlot1');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'meleeslot3' }, () => {
              if (s.cs2_pos === 3) {
                text(' ');
                include('SlaveSlot2');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'meleeslot4' }, () => {
              if (s.cs3_pos === 3) {
                text(' ');
                include('Merc1');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'meleeslot5' }, () => {
              if (s.cs4_pos === 3) {
                text(' ');
                include('Merc2');
              } else {
                html('<br>');
              }
            });
          });
          el('div', { class: 'melee' }, () => {
            el('div', { class: 'meleeslot1' }, () => {
              if (s.enemy1_pos === 3) {
                text(' ');
                include('Enemy1');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'meleeslot2' }, () => {
              if (s.enemy2_pos === 3) {
                text(' ');
                include('Enemy2');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'meleeslot3' }, () => {
              if (s.enemy3_pos === 3) {
                text(' ');
                include('Enemy3');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'meleeslot4' }, () => {
              if (s.enemy4_pos === 3) {
                text(' ');
                include('Enemy4');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'meleeslot5' }, () => {
              if (s.enemy5_pos === 3) {
                text(' ');
                include('Enemy5');
              } else {
                html('<br>');
              }
            });
          });
          el('div', { class: 'ranged' }, () => {
            el('div', { class: 'slot1' }, () => {
              if (s.enemy1_pos === 2) {
                text(' ');
                include('Enemy1');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot2' }, () => {
              if (s.enemy2_pos === 2) {
                text(' ');
                include('Enemy2');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot3' }, () => {
              if (s.enemy3_pos === 2) {
                text(' ');
                include('Enemy3');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot4' }, () => {
              if (s.enemy4_pos === 2) {
                text(' ');
                include('Enemy4');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot5' }, () => {
              if (s.enemy5_pos === 2) {
                text(' ');
                include('Enemy5');
              } else {
                html('<br>');
              }
            });
          });
          el('div', { class: 'ready' }, () => {
            el('div', { class: 'slot1' }, () => {
              if (s.enemy1_pos === 1) {
                text(' ');
                include('Enemy1');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot2' }, () => {
              if (s.enemy2_pos === 1) {
                text(' ');
                include('Enemy2');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot3' }, () => {
              if (s.enemy3_pos === 1) {
                text(' ');
                include('Enemy3');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot4' }, () => {
              if (s.enemy4_pos === 1) {
                text(' ');
                include('Enemy4');
              } else {
                html('<br>');
              }
            });
            el('div', { class: 'slot5' }, () => {
              if (s.enemy5_pos === 1) {
                text(' ');
                include('Enemy5');
              } else {
                html('<br>');
              }
            });
          });
        });
        if (
          t.gatefight === true &&
          s.enemy1_state <= 0 &&
          s.enemy2_state <= 0 &&
          s.enemy3_state <= 0 &&
          s.enemy4_state <= 0 &&
          s.enemy5_state <= 0
        ) {
          text(' ');
          s.enemy6_state = 0;
          text(' ');
          s.enemy6_health = 0;
          text(' ');
        }
        if (s.enemy6_state >= 0) {
          text(' ');
          if (s.action === 1 && s.enemy6_state >= 1) {
            el('div', { class: 'targetholdergate' }, () => {
              imageLink(s.imgpath + 'Combat/targetholdergate.png', 'NewCombatSimulator', () => {
                s.calc = 6;
                s.action = 2;
                s.hits = true;
                s.rem = 6;
              });
            });
          }
          el('div', { class: 'combatgate' }, () => {
            if (s.wopos === 65) {
              text(' ');
              if (s.enemy6_health >= 800) {
                text(' ');
                image(s.imgpath + 'Combat/gate1.png');
                text(' ');
              } else if (s.enemy6_health >= 1) {
                text(' ');
                image(s.imgpath + 'Combat/gate2.png');
                text(' ');
              } else if (s.enemy6_health <= 0) {
                text(' ');
                image(s.imgpath + 'Combat/gate3.png');
                text(' ');
              }
              text(' ');
            } else {
              text('  ');
              if (s.enemy6_health >= 500) {
                text(' ');
                image(s.imgpath + 'Combat/pal1.png');
                text(' ');
              } else if (s.enemy6_health >= 1) {
                text(' ');
                image(s.imgpath + 'Combat/pal2.png');
                text(' ');
              } else if (s.enemy6_health <= 0) {
                text(' ');
                image(s.imgpath + 'Combat/pal3.png');
                text(' ');
              }
              text(' ');
            }
          });
        }
        text('   ');
        if (t.critdisplay === true || t.headshotdisplay === true) {
          html('<br>');
          el('div', { class: 'critholder white' }, () => {
            if (t.headshotdisplay === true) {
              html(' <strong>HEADSHOT!</strong><br>');
            }
            text(' ');
            if (t.critdisplay === true) {
              html(' <strong>CRITICAL HIT!</strong> ');
            }
          });
        }
      });
      if (s.round === 1 && s.mctraitpac >= 75) {
        t.paci = true;
      }
      el('div', { class: 'combatbottom' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'combatside' }, () => {
            if (s.round === 1 && t.paci === true) {
              text(' ');
              image(s.imgpath + 'Weapons/paci.png');
              text(' ');
            } else {
              text(' ');
              include('CombatWep');
              text(' ');
            }
          });
          el('div', { class: 'row' }, () => {
            el('div', { class: 'combatacts' }, () => {
              html(
                '<div class="vsmalltex"><br></div><center><b>MAIN OPTIONS</b></center><div class="smalltex"><br>' +
                  '</div>',
              );
              if (s.action === 0) {
                text(' ');
                if (s.round === 1 && t.paci === undefined) {
                  text(' ');
                  if (s.mctraitpac === undefined || s.mctraitpac <= 49) {
                  } else {
                    t.paci = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'crossbow' && s.bolts <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'crossbow' && s.bolts >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'pistol' && s.a9mm <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'pistol' && s.a9mm >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'revolver' && s.a45 <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'revolver' && s.a45 >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'rifle' && s.a306 <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'rifle' && s.a306 >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'automaticrifle' && s.a556 <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'automaticrifle' && s.a556 >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'shotgun' && s.a12g <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'shotgun' && s.a12g >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'neme' && s.a50srr >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'neme' && s.a50srr <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'prifle' && s.a9mm <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'prifle' && s.a9mm >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'rifle50' && s.a50 <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'rifle50' && s.a50 >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'coil' && s.acoil <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'coil' && s.acoil >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'plasma' && s.aenergy <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'plasma' && s.aenergy >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'gl' && s.agl <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'gl' && s.agl >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'cybercannon' && s.awega <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'cybercannon' && s.awega >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'minigun' && s.a556 <= 5) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'minigun' && s.a556 >= 6) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.activeweapon === 'r55' && s.a50 <= 0) {
                    s.noammo = true;
                  }
                  text(' ');
                  if (s.activeweapon === 'r55' && s.a50 >= 1) {
                    s.noammo = false;
                  }
                  text(' ');
                  if (s.noammo === false && t.paci === undefined && s.retreatrounds === undefined) {
                    text(' ');
                    if (s.rangedequip === true && s.pos <= 2) {
                      link('Fire at enemy', 'NewCombatSimulator', () => {
                        s.action = 1;
                        s.curpos = 2;
                        s.pos = 2;
                      });
                    }
                    text(' ');
                    if (s.rangedequip === true && s.pos === 3) {
                      link('Fire at enemy', 'NewCombatSimulator', () => {
                        s.action = 1;
                        s.curpos = 2;
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.noammo === true && s.rangedequip === true) {
                    html('<p class="combatno">No ammo left!</p>');
                  }
                  text(' ');
                  if (s.pos <= 2 && s.meleeequip === true) {
                    html('<p class="combatno">Too far away</p>');
                  }
                  text(' ');
                  if (s.pos === 3 && s.meleeequip === true && s.retreatrounds === undefined) {
                    link('Strike enemy', 'NewCombatSimulator', () => {
                      s.action = 1;
                      s.curpos = 3;
                    });
                  }
                  text(' ');
                  if (s.round === 1 && t.retreat === true) {
                    text(' ');
                    if (s.retreatrounds === undefined) {
                      text(' ');
                      link('initiate Retreat!', 'NewCombatSimulator', () => {
                        s.round = 6;
                        s.retreatrounds = 1;
                      });
                      text(' ');
                    } else {
                      text(' ');
                      link('End combat', 'LootRoom', () => {
                        s.comestopost = true;
                        s.action = 100;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text('   ');
                if (s.round === 2) {
                  t.rangedw = s.cs1_rweapon;
                }
                text(' ');
                if (s.round === 3) {
                  t.rangedw = s.cs2_rweapon;
                }
                text(' ');
                if (s.round === 4) {
                  t.rangedw = s.cs3_rweapon;
                }
                text(' ');
                if (s.round === 5) {
                  t.rangedw = s.cs4_rweapon;
                }
                text('  ');
                if (s.round <= 5 && t.combatid === 30 && t.aff >= 60 && t.rangedw !== 'cybercannon') {
                  text(' ');
                  delete t.noammopack;
                  text(' ');
                  s.budok = true;
                  text(' ');
                }
                text(' ');
                if (t.rangedw === 'cybercannon') {
                  t.noammopack = true;
                }
                text(' ');
                if (t.csam <= 0 || t.noammopack === true) {
                  text(' ');
                  if (t.rangedw === 'crossbow' && s.bolts <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'pistol' && s.a9mm <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'revolver' && s.a45 <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'rifle' && s.a306 <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'automaticrifle' && s.a556 <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'shotgun' && s.a12g <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'coil' && s.acoil <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'plasma' && s.aenergy <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'rifle50' && s.a50 <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'prifle' && s.a9mm <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'gl' && s.agl <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'cybercannon' && s.awega <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'neme' && s.a50srr <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'minigun' && s.a556 <= 5) {
                    t.ammoout = true;
                  }
                  text(' ');
                  if (t.rangedw === 'minigun' && s.a556 >= 6) {
                    t.ammoout = false;
                  }
                  text(' ');
                  if (t.rangedw === 'r55' && s.a50 <= 0) {
                    t.ammoout = true;
                  }
                  text(' ');
                }
                text(' ');
                if (s.round === 2) {
                  text(' ');
                  if (
                    s.cs1_pos <= 2 &&
                    s.cs1_rweapon !== 'none' &&
                    t.ammoout !== true &&
                    s.retreatrounds === undefined
                  ) {
                    link('Fire at enemy', 'NewCombatSimulator', () => {
                      s.action = 1;
                      s.cs1_pos = 2;
                      s.curpos = 2;
                    });
                  }
                  text(' ');
                  if (s.cs1_pos <= 2 && s.cs1_rweapon === 'none') {
                    html('<p class="combatno">No ranged weapon equipped!</p>');
                  }
                  text(' ');
                  if (t.ammoout === true && s.cs1_rweapon !== 'none') {
                    html('<p class="combatno">No ammo left!</p>');
                  }
                  text(' ');
                  if (s.cs1_pos === 3 && s.retreatrounds === undefined) {
                    text(' ');
                    if (s.cs1_rweapon !== 'none' && t.ammoout !== true) {
                      link('Fire at enemy', 'NewCombatSimulator', () => {
                        s.action = 1;
                        s.curpos = 2;
                      });
                    }
                    text(' ');
                    link('Strike enemy', 'NewCombatSimulator', () => {
                      s.action = 1;
                      s.curpos = 3;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.round === 3) {
                  text(' ');
                  if (
                    s.cs2_pos <= 2 &&
                    s.cs2_rweapon !== 'none' &&
                    t.ammoout !== true &&
                    s.retreatrounds === undefined
                  ) {
                    link('Fire at enemy', 'NewCombatSimulator', () => {
                      s.action = 1;
                      s.cs2_pos = 2;
                      s.curpos = 2;
                    });
                  }
                  text(' ');
                  if (s.cs2_pos <= 2 && s.cs2_rweapon === 'none') {
                    html('<p class="combatno">No ranged weapon equipped!</p>');
                  }
                  text(' ');
                  if (t.ammoout === true && s.cs2_rweapon !== 'none') {
                    html('<p class="combatno">No ammo left!</p>');
                  }
                  text(' ');
                  if (s.cs2_pos === 3 && s.retreatrounds === undefined) {
                    text(' ');
                    if (s.cs2_rweapon !== 'none' && t.ammoout !== true) {
                      link('Fire at enemy', 'NewCombatSimulator', () => {
                        s.action = 1;
                        s.curpos = 2;
                      });
                    }
                    text(' ');
                    link('Strike enemy', 'NewCombatSimulator', () => {
                      s.action = 1;
                      s.curpos = 3;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.round === 4) {
                  text(' ');
                  if (
                    s.cs3_pos <= 2 &&
                    s.cs3_rweapon !== 'none' &&
                    t.ammoout !== true &&
                    s.retreatrounds === undefined
                  ) {
                    link('Fire at enemy', 'NewCombatSimulator', () => {
                      s.action = 1;
                      s.cs3_pos = 2;
                      s.curpos = 2;
                    });
                  }
                  text(' ');
                  if (s.cs3_pos <= 2 && s.cs3_rweapon === 'none') {
                    html('<p class="combatno">No ranged weapon equipped!</p>');
                  }
                  text(' ');
                  if (t.ammoout === true && s.cs3_rweapon !== 'none') {
                    html('<p class="combatno">No ammo left!</p>');
                  }
                  text(' ');
                  if (s.cs3_pos === 3 && s.retreatrounds === undefined) {
                    text(' ');
                    if (s.cs3_rweapon !== 'none' && t.ammoout !== true) {
                      link('Fire at enemy', 'NewCombatSimulator', () => {
                        s.action = 1;
                        s.curpos = 2;
                      });
                    }
                    text(' ');
                    link('Strike enemy', 'NewCombatSimulator', () => {
                      s.action = 1;
                      s.curpos = 3;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.round === 5) {
                  text(' ');
                  if (
                    s.cs4_pos <= 2 &&
                    s.cs4_rweapon !== 'none' &&
                    t.ammoout !== true &&
                    s.retreatrounds === undefined
                  ) {
                    link('Fire at enemy', 'NewCombatSimulator', () => {
                      s.action = 1;
                      s.cs4_pos = 2;
                      s.curpos = 2;
                    });
                  }
                  text(' ');
                  if (s.cs4_pos <= 2 && s.cs4_rweapon === 'none') {
                    html('<p class="combatno">No ranged weapon equipped!</p>');
                  }
                  text(' ');
                  if (t.ammoout === true && s.cs4_rweapon !== 'none') {
                    html('<p class="combatno">No ammo left!</p>');
                  }
                  text(' ');
                  if (s.cs4_pos === 3 && s.retreatrounds === undefined) {
                    text(' ');
                    if (s.cs4_rweapon !== 'none' && t.ammoout !== true) {
                      link('Fire at enemy', 'NewCombatSimulator', () => {
                        s.action = 1;
                        s.curpos = 2;
                      });
                    }
                    text(' ');
                    link('Strike enemy', 'NewCombatSimulator', () => {
                      s.action = 1;
                      s.curpos = 3;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text('  ');
                if (s.retreatrounds >= 1 && s.round >= 2 && s.masterhealth <= 0) {
                  text(' ');
                  link('End combat', 'LootRoom', () => {
                    s.comestopost = true;
                    s.action = 100;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action <= 98) {
                text(' ');
                if (s.action >= 2 && s.round <= 5) {
                  text(' ');
                  if (s.compause === undefined) {
                    text(' ');
                    timed('1s', () => {
                      text(' ');
                      s.action = 0;
                      text(' ');
                      s.round += 1;
                      text(' ');
                      s.move = false;
                      text(' ');
                      s.curpos = 0;
                      text(' ');
                      goto('NewCombatSimulator');
                      text(' ');
                      s.noclick = true;
                      text(' ');
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Continue', 'NewCombatSimulator', () => {
                      s.round += 1;
                      s.action = 0;
                      s.move = false;
                      s.curpos = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.round === 6) {
                  text(' ');
                  link('Ready', 'NewCombatSimulator', () => {
                    s.round = 7;
                    s.calc = 0;
                    s.enemyhits = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.action >= 2 && s.round >= 7) {
                  text('  ');
                  timed('1s', () => {
                    text(' ');
                    s.action = 0;
                    text(' ');
                    s.round += 1;
                    text(' ');
                    s.noclick = true;
                    text(' ');
                    goto('NewCombatSimulator');
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.round === 12) {
                  text(' ');
                  link('Next turn', 'NewCombatSimulator', () => {
                    s.round = 1;
                    s.action = 0;
                    s.medcalc = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
            });
            if (s.round === 1) {
              t.cs_se = s.mc_se;
            }
            if (s.round === 2) {
              t.cs_se = s.cs1_se;
            }
            if (s.round === 3) {
              t.cs_se = s.cs2_se;
            }
            if (s.round === 4) {
              t.cs_se = s.cs3_se;
            }
            if (s.round === 5) {
              t.cs_se = s.cs4_se;
            }
            el('div', { class: 'combatacts' }, () => {
              html('<div class="vsmalltex"><br></div><center><b>MOVEMENT</b></center><div class="smalltex"><br></div>');
              if (s.action === 0) {
                text(' ');
                if (s.round === 1 && t.paci === undefined && s.retreatrounds === undefined) {
                  text(' ');
                  if (s.pos === 3) {
                    link('Pull back', 'NewCombatSimulator', () => {
                      s.pos = 1;
                      s.action = 4;
                      s.move = true;
                    });
                  }
                  text(' ');
                  if (s.pos !== 3) {
                    link('Charge!', 'NewCombatSimulator', () => {
                      s.pos = 3;
                      s.action = 3;
                      s.move = true;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.round === 2) {
                  text(' ');
                  if (s.cs1_pos === 3) {
                    link('Pull back', 'NewCombatSimulator', () => {
                      s.cs1_pos = 1;
                      s.action = 4;
                      s.move = true;
                    });
                  }
                  text(' ');
                  if (s.cs1_pos !== 3) {
                    link('Charge!', 'NewCombatSimulator', () => {
                      s.cs1_pos = 3;
                      s.action = 3;
                      s.move = true;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.round === 3) {
                  text(' ');
                  if (s.cs2_pos === 3) {
                    link('Pull back', 'NewCombatSimulator', () => {
                      s.cs2_pos = 1;
                      s.action = 4;
                      s.move = true;
                    });
                  }
                  text(' ');
                  if (s.cs2_pos !== 3) {
                    link('Charge!', 'NewCombatSimulator', () => {
                      s.cs2_pos = 3;
                      s.action = 3;
                      s.move = true;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.round === 4) {
                  text(' ');
                  if (s.cs3_pos === 3) {
                    link('Pull back', 'NewCombatSimulator', () => {
                      s.cs3_pos = 1;
                      s.action = 4;
                      s.move = true;
                    });
                  }
                  text(' ');
                  if (s.cs3_pos !== 3) {
                    link('Charge!', 'NewCombatSimulator', () => {
                      s.cs3_pos = 3;
                      s.action = 3;
                      s.move = true;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.round === 5) {
                  text(' ');
                  if (s.cs4_pos === 3) {
                    link('Pull back', 'NewCombatSimulator', () => {
                      s.cs4_pos = 1;
                      s.action = 4;
                      s.move = true;
                    });
                  }
                  text(' ');
                  if (s.cs4_pos !== 3) {
                    link('Charge!', 'NewCombatSimulator', () => {
                      s.cs4_pos = 3;
                      s.action = 3;
                      s.move = true;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.round <= 5 && s.retreatrounds === undefined) {
                  text(' ');
                  link('Hold position', 'NewCombatSimulator', () => {
                    s.round += 1;
                  });
                  text(' ');
                  action('combat hotkeys', () => {
                    text(' ');
                    s.tutorial = 225;
                    text('      ');
                    popup('QuestTexts');
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action >= 99 && (s.retreatrounds === undefined || s.masterhealth <= 0)) {
                text(' ');
                link('End combat', 'LootRoom', () => {
                  s.comestopost = true;
                });
                text(' ');
              }
            });
            if (s.retreatrounds === undefined) {
              text(' ');
              include('KeyComb');
              text(' ');
            }
            el('div', { class: 'sattackholder' }, () => {
              html(
                '<div class="vsmalltex"><br></div><center><b>SPECIAL ATTACKS</b></center><div class="smalltex"><br>' +
                  '</div>',
              );
              el('div', { class: 'row' }, () => {
                if (s.round <= 5 && s.action === 0 && s.retreatrounds === undefined) {
                  el('div', { class: 'resholdersmall' }, () => {
                    if (t.cs_se.aim === 0 && s.action <= 0 && t.paci === undefined) {
                      text(' ');
                      if (t.cs_se.pattack === 0) {
                        text(' ');
                        hovertip('aim', () => {
                          text(' ');
                          imageLink(s.imgpath + 'Butt/aim.png', 'NewCombatSimulator', () => {
                            t.cs_se.aim = 1;
                            s.round += 1;
                            t.cs_se.pattack = 0;
                          });
                          text(' ');
                        });
                        text(' ');
                      } else {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/aim.png');
                        });
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (t.cs_se.aim === 1) {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/aim.png');
                        });
                      } else {
                        text(' ');
                      }
                      text(' ');
                    }
                  });
                  el('div', { class: 'resholdersmall' }, () => {
                    if (t.cs_se.pattack === 0 && t.pos === 3 && s.action === 0 && s.retreatrounds === undefined) {
                      text(' ');
                      hovertip('power strike', () => {
                        text(' ');
                        imageLink(s.imgpath + 'Butt/powerstrike.png', 'NewCombatSimulator', () => {
                          t.cs_se.pattack = 1;
                          t.cs_se.aim = 0;
                        });
                        text(' ');
                      });
                      text(' ');
                    } else {
                      text(' ');
                      t.lasty = true;
                      text(' ');
                    }
                    text(' ');
                    if (t.cs_se.pattack === 1 && t.pos === 3 && t.lasty !== true) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/powerstrike.png');
                      });
                    }
                    text(' ');
                    if (t.lasty === true) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/powerstrike.png');
                      });
                    }
                  });
                }
                text('  ');
                if (s.round === 1) {
                  if (s.masterhealth < s.mastermaxhealth && s.mctraitstima === undefined) {
                    t.healthlow = true;
                  }
                }
                text(' ');
                if (s.round === 2) {
                  if (s.cs1_health < s.cs1_maxhealth && t.traitstima !== 100) {
                    t.healthlow = true;
                  }
                }
                text(' ');
                if (s.round === 3) {
                  if (s.cs2_health < s.cs2_maxhealth && t.traitstima !== 100) {
                    t.healthlow = true;
                  }
                }
                text(' ');
                if (s.round === 4) {
                  if (s.cs3_health < s.cs3_maxhealth && t.traitstima !== 100) {
                    t.healthlow = true;
                  }
                }
                text(' ');
                if (s.round === 5) {
                  if (s.cs4_health < s.cs4_maxhealth && t.traitstima !== 100) {
                    t.healthlow = true;
                  }
                }
                text(' ');
                if (s.round <= 5 && s.action === 0 && s.retreatrounds === undefined) {
                  el('div', { class: 'resholdersmall' }, () => {
                    if (s.ownstima >= 1 && t.healthlow === true && s.meduse >= 1) {
                      text(' ');
                      hovertip(
                        () => {
                          text('tendstim (uses: ');
                          show(s.meduse, '$meduse');
                          text(')');
                        },
                        () => {
                          text(' ');
                          action(
                            () => {
                              image(s.imgpath + 'Butt/tendstimacomb.png');
                            },
                            () => {
                              text(' ');
                              goto('NewCombatSimulator');
                              text(' ');
                              if (s.round === 1 && s.mctraitstima !== 100) {
                                s.masterhealth += 20;
                              }
                              text(' ');
                              if (s.round === 2) {
                                s.cs1_health += 20;
                              }
                              text(' ');
                              if (s.round === 3) {
                                s.cs2_health += 20;
                              }
                              text(' ');
                              if (s.round === 4) {
                                s.cs3_health += 20;
                              }
                              text(' ');
                              if (s.round === 5) {
                                s.cs4_health += 20;
                              }
                              text(' ');
                              if (s.masterhealth >= s.mastermaxhealth) {
                                s.masterhealth = s.mastermaxhealth;
                              }
                              text(' ');
                              if (s.cs1_health > s.cs1_maxhealth) {
                                s.cs1_health = s.cs1_maxhealth;
                              }
                              text(' ');
                              if (s.cs2_health > s.cs2_maxhealth) {
                                s.cs2_health = s.cs2_maxhealth;
                              }
                              text(' ');
                              if (s.cs3_health > s.cs3_maxhealth) {
                                s.cs3_health = s.cs3_maxhealth;
                              }
                              text(' ');
                              if (s.cs4_health > s.cs4_maxhealth) {
                                s.cs4_health = s.cs4_maxhealth;
                              }
                              text(' ');
                              s.ownstima -= 1;
                              text(' ');
                              s.meduse -= 1;
                              text(' ');
                              s.stimmed = true;
                              text(' ');
                            },
                          );
                          text(' ');
                        },
                      );
                      text(' ');
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/tendstimacomb.png');
                      });
                    }
                  });
                  el('div', { class: 'resholdersmall' }, () => {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1.png');
                    });
                  });
                }
                text(' ');
                if (s.round >= 6 || s.action >= 1 || s.retreatrounds >= 1) {
                  el('div', { class: 'resholdersmall opac' }, () => {
                    image(s.imgpath + 'Butt/aim.png');
                  });
                  el('div', { class: 'resholdersmall opac' }, () => {
                    image(s.imgpath + 'Butt/powerstrike.png');
                  });
                  el('div', { class: 'resholdersmall opac' }, () => {
                    image(s.imgpath + 'Butt/tendstimacomb.png');
                  });
                  el('div', { class: 'resholdersmall opac' }, () => {
                    image(s.imgpath + 'Butt/slbutt1.png');
                  });
                }
              });
              if (s.round <= 5) {
                html('<br>');
                el('div', { class: 'higher' }, () => {
                  el('div', { class: 'row' }, () => {
                    t.combaty = true;
                    include('OccultSkill');
                    el('div', { class: 'resholdersmall' }, () => {
                      if (
                        s.occult4 >= 100 &&
                        s.masterwill >= 5 &&
                        s.round === 1 &&
                        s.masterhealth < s.mastermaxhealth
                      ) {
                        text(' ');
                        hovertip(
                          () => {
                            text("Cydikar's Touch (+");
                            show(t.mchp, '_mchp');
                            text(' HP, -');
                            show(t.hpcost, '_hpcost');
                            text(' WILL)');
                          },
                          () => {
                            text(' ');
                            imageLink(s.imgpath + 'Butt/cydikar.png', 'NewCombatSimulator', () => {
                              s.masterhealth += t.mchp;
                              s.masterwill -= t.hpcost;
                              s.cydikar = true;
                            });
                            text(' ');
                          },
                        );
                        text(' ');
                      } else {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/slbutt1.png');
                        });
                      }
                    });
                    el('div', { class: 'resholdersmall' }, () => {
                      if (s.occult5 >= 100 && s.masterwill >= 5 && s.round === 1 && s.action !== 99) {
                        text(' ');
                        hovertip(
                          () => {
                            text('Voice of Adem (125 HP HIT, -');
                            show(t.hpcost, '_hpcost');
                            text(' WILL)');
                          },
                          () => {
                            text(' ');
                            imageLink(s.imgpath + 'Butt/slbutt44.png', 'NewCombatSimulator', () => {
                              s.equipped = 'psi';
                              s.action = 1;
                              s.curpos = 2;
                              s.pos = 2;
                              s.masterwill -= t.hpcost;
                            });
                            text(' ');
                          },
                        );
                        text(' ');
                      } else {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/slbutt1.png');
                        });
                      }
                    });
                    el('div', { class: 'resholdersmall' }, () => {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/slbutt1.png');
                      });
                    });
                    el('div', { class: 'resholdersmall' }, () => {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/slbutt1.png');
                      });
                    });
                  });
                });
              } else {
                html('<br>');
                el('div', { class: 'higher' }, () => {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'resholdersmall opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1.png');
                    });
                    el('div', { class: 'resholdersmall opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1.png');
                    });
                    el('div', { class: 'resholdersmall opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1.png');
                    });
                    el('div', { class: 'resholdersmall opac' }, () => {
                      image(s.imgpath + 'Butt/slbutt1.png');
                    });
                  });
                });
              }
            });
          });
          el('div', { class: 'combatside2' }, () => {
            html('<div class="vsmalltex"><br></div>');
            if (s.combatcheck === undefined) {
              el('center', {}, () => {
                button('OOPS! TAKE ME BACK!', () => {}, previous());
              });
            }
            text(' ');
            if (s.round >= 7 && s.round <= 11) {
              el('center', {}, () => {
                el('b', {}, () => {
                  text(' ');
                  if (s.round === 7) {
                    show(s.enemy1, '$enemy1');
                  }
                  text(' ');
                  if (s.round === 8) {
                    show(s.enemy2, '$enemy2');
                  }
                  text(' ');
                  if (s.round === 9) {
                    show(s.enemy3, '$enemy3');
                  }
                  text(' ');
                  if (s.round === 10) {
                    show(s.enemy4, '$enemy4');
                  }
                  text(' ');
                  if (s.round === 11) {
                    show(s.enemy5, '$enemy5');
                  }
                  text(' ');
                });
              });
              el('em', {}, () => {
                el('strong', {}, () => {
                  text(' ');
                  if (s.action !== 3) {
                    el('center', {}, () => {
                      if (s.equipped === 'crossbow') {
                        text(' (Steel Crossbow) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          if (s.state === 0) {
                            html('<img src="Pics/Weapons/crossbow2.png">');
                          }
                          text(' ');
                          if (s.state === 1) {
                            html('<img src="Pics/Weapons/crossbow2.png">');
                          }
                        });
                      }
                      text(' ');
                      if (s.equipped === 'automaticrifle') {
                        text(' (Automatic Rifle) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/autorifle2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'shotgun') {
                        text(' (Pump-action shotgun) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          if (s.state === 0) {
                            html('<img src="Pics/Weapons/shotgun2.png">');
                          }
                          text(' ');
                          if (s.state === 1) {
                            html('<img src="Pics/Weapons/shotgun2.png">');
                          }
                        });
                      }
                      text(' ');
                      if (s.equipped === 'revolver') {
                        text(' (.45 Revolver) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/revolver2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'coil') {
                        text(' (Coilgun) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/coil2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'plasma') {
                        text(' (Plasma Rifle) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/plasma2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'powerkatana') {
                        text(' (Power Katana) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/katana2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'rifle') {
                        text(' (.30-06 900 Remington) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          if (s.state === 0) {
                            html('<img src="Pics/Weapons/rifle2.png">');
                          }
                          text(' ');
                          if (s.state === 1) {
                            html('<img src="Pics/Weapons/rifle2.png">');
                          }
                        });
                      }
                      text(' ');
                      if (s.equipped === 'pistol') {
                        text(' (9mm Westside automatic) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          if (s.state === 0) {
                            html('<img src="Pics/Weapons/pistol2.png">');
                          }
                          text(' ');
                          if (s.state === 1) {
                            html('<img src="Pics/Weapons/pistol2.png">');
                          }
                        });
                      }
                      text(' ');
                      if (s.equipped === 'sword') {
                        text(' (Sword) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          if (s.state === 0) {
                            html('<img src="Pics/Weapons/swordcurved.png">');
                          }
                          text(' ');
                          if (s.state === 1) {
                            html('<img src="Pics/Weapons/swordcurved.png">');
                          }
                        });
                      }
                      text(' ');
                      if (s.equipped === 'knife') {
                        text(' (Combat dagger) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          if (s.state === 0) {
                            html('<img src="Pics/Weapons/knife2.png">');
                          }
                          text(' ');
                          if (s.state === 1) {
                            html('<img src="Pics/Weapons/knife2.png">');
                          }
                        });
                      }
                      text(' ');
                      if (s.equipped === 'staff') {
                        text(' (Combat staff) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          if (s.state === 0) {
                            html('<img src="Pics/Weapons/staff2.png">');
                          }
                          text(' ');
                          if (s.state === 1) {
                            html('<img src="Pics/Weapons/staff2.png">');
                          }
                        });
                      }
                      text(' ');
                      if (s.equipped === 'sledge') {
                        text(' (Sledgehammer) ');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          if (s.state === 0) {
                            html('<img src="Pics/Weapons/sledge2.png">');
                          }
                          text(' ');
                          if (s.state === 1) {
                            html('<img src="Pics/Weapons/sledge2.png">');
                          }
                        });
                      }
                      text(' ');
                      if (s.equipped === 'fists') {
                        html('<center>(Unarmed)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          if (s.state === 0) {
                            html('<img src="Pics/Weapons/unarmed.png">');
                          }
                          text(' ');
                          if (s.state === 1) {
                            html('<img src="Pics/Weapons/unarmed.png">');
                          }
                        });
                      }
                      text(' ');
                      if (s.equipped === 'natural') {
                        html('<center>(Natural)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          if (s.state === 0) {
                            html('<img src="Pics/Weapons/unarmed.png">');
                          }
                          text(' ');
                          if (s.state === 1) {
                            html('<img src="Pics/Weapons/unarmed.png">');
                          }
                        });
                      }
                      text(' ');
                      if (s.equipped === 'prifle') {
                        html('<center>(Pipe Gun)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/prifle2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'rifle50') {
                        html('<center>(.50 cal Rifle)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/50c2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'gsword') {
                        html('<center>(Great Sword)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/gsword2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'waki') {
                        html('<center>(Wakizashi)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/waki2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'spear') {
                        html('<center>(Spear)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/spear2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'gl') {
                        html('<center>(Grenade Launcher)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/gl2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'cybercannon') {
                        html('<center>(Cyber Cannon)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/cybercannon2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'minigun') {
                        html('<center>(Minigun)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/minigun2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'mal') {
                        html('<center>(Sacred Mallet)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/mal2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'gaxe') {
                        html('<center>(Great axe)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/gaxe2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'azuk') {
                        html('<center>(Sword of Azuk)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/azuk.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'r55') {
                        html('<center>(R-55 Revolver)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/r552.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'hal') {
                        html('<center>(Halberd)</center>');
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/hal2.png');
                        });
                      }
                      text(' ');
                      if (s.equipped === 'psi') {
                        el('center', {}, () => {
                          if (s.occult >= 15) {
                            text('(Incantation of Adum)');
                          } else {
                            text('(Unknown device)');
                          }
                        });
                        el('div', { class: 'combatsidesmallpistol' }, () => {
                          image(s.imgpath + 'Weapons/star.png');
                        });
                      }
                    });
                  }
                  text(' ');
                });
              });
              text(' ');
            }
          });
        });
      });
    });
  });
  include('ComSounds');
  text('  ');
  if (s.round === 6) {
    text(' ');
    if (s.masterhealth < s.mastermaxhealth && s.armorwear === 'wega' && s.masterhealth >= 1) {
      text(' ');
      s.masterhealth += 5;
      text(' ');
      if (s.masterhealth > s.mastermaxhealth) {
        s.masterhealth = s.mastermaxhealth;
      }
      text(' ');
    }
    text(' ');
    if (
      s.cslot1 >= 0 &&
      s.cs1_health < s.cs1_maxhealth &&
      s.cs1_health >= 1 &&
      (s.cs1_armor === 'wega' || s.cs1_traitheal >= 1)
    ) {
      text(' ');
      if (s.cs1_armor === 'wega') {
        s.cs1_health += 5;
      }
      text(' ');
      if (s.cs1_traitheal >= 1) {
        s.cs1_health += 4;
      }
      text(' ');
      if (s.cs1_health > s.cs1_maxhealth) {
        s.cs1_health = s.cs1_maxhealth;
      }
      text(' ');
    }
    text(' ');
    if (
      s.cslot2 >= 0 &&
      s.cs2_health < s.cs2_maxhealth &&
      s.cs2_health >= 1 &&
      (s.cs2_armor === 'wega' || s.cs2_traitheal >= 1)
    ) {
      text(' ');
      if (s.cs2_armor === 'wega') {
        s.cs2_health += 5;
      }
      text(' ');
      if (s.cs2_traitheal >= 1) {
        s.cs2_health += 4;
      }
      text(' ');
      if (s.cs2_health > s.cs2_maxhealth) {
        s.cs2_health = s.cs2_maxhealth;
      }
      text(' ');
    }
    text(' ');
    if (
      s.cslot3 >= 0 &&
      s.cs3_health < s.cs3_maxhealth &&
      s.cs3_health >= 1 &&
      (s.cs3_armor === 'wega' || s.cs3_traitheal >= 1)
    ) {
      text(' ');
      if (s.cs3_armor === 'wega') {
        s.cs3_health += 5;
      }
      text(' ');
      if (s.cs3_traitheal >= 1) {
        s.cs3_health += 4;
      }
      text(' ');
      if (s.cs3_health > s.cs3_maxhealth) {
        s.cs3_health = s.cs3_maxhealth;
      }
      text(' ');
    }
    text(' ');
    if (
      s.cslot4 >= 0 &&
      s.cs4_health < s.cs4_maxhealth &&
      s.cs4_health >= 1 &&
      (s.cs4_armor === 'wega' || s.cs4_traitheal >= 1)
    ) {
      text(' ');
      if (s.cs4_armor === 'wega') {
        s.cs4_health += 5;
      }
      text(' ');
      if (s.cs4_traitheal >= 1) {
        s.cs4_health += 4;
      }
      text(' ');
      if (s.cs4_health > s.cs4_maxhealth) {
        s.cs4_health = s.cs4_maxhealth;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
}
