// Migrated from Twine passage "Rooms" (tags: nobr).
import { continueLoop, either, loop, random, s, setup, t, text, values } from '../../api';

export const meta = { name: 'Rooms', tags: ['nobr'] };

export default function p_Rooms() {
  t.wisroll = random(1, 100);
  t.wisroll2 = random(1, 780);
  if (t.npc.traitnerd >= 75) {
    t.wisroll = random(1, 50);
  }
  delete t.room;
  delete t.roomsexok;
  delete t.raanaMhDormRelations;
  t.raanaRelationKey = t.npc.sleep;
  if (t.npc.sleep === 1) {
    s.bedgirls += 1;
    s.bedgirlav = t.npc.girlid;
  }
  if (t.npc.sleep >= 11 && t.npc.sleep <= 19) {
    text(' ');
    t.roomsexok = true;
    text(' ');
  }
  delete t.indorms;
  if (t.npc.sleep === 0) {
    t.indorms = true;
  }
  if (t.npc.sleep === 11) {
    t.room = s.mch.room1;
  }
  if (t.npc.sleep === 12) {
    t.room = s.mch.room2;
  }
  if (t.npc.sleep === 13) {
    t.room = s.mch.room3;
  }
  if (t.npc.sleep === 14) {
    t.room = s.mch.room4;
  }
  if (t.npc.sleep === 15) {
    t.room = s.mch.room5;
  }
  if (t.npc.sleep === 16) {
    t.room = s.mch.room6;
  }
  if (t.npc.sleep === 17) {
    t.room = s.mch.room7;
  }
  if (t.npc.sleep === 18) {
    t.room = s.mch.room8;
  }
  if (t.npc.sleep === 19) {
    t.room = s.mch.room9;
  }
  if (t.npc.dayblock === 703 && s.manout !== undefined && s.manout.built === 1 && s.manout.dormrelations === 1) {
    text(' ');
    t.raanaMhDormRelations = true;
    text(' ');
    t.raanaRelationKey = 70;
    text(' ');
    t.roomsexok = true;
    text(' ');
    t.room = { setting2: 1, level: 0, furn2: 0, furn4: 0, occ: 99 };
    text(' ');
  }
  if (t.npc.status === 5 && t.npc.traitnobi >= 75 && t.indorms === true) {
    text(' ');
    if (t.npc.masterlove >= 24) {
      t.npc.masterlove -= 5;
    }
    text(' ');
    if (t.npc.scarefactor <= 14) {
      t.npc.scarefactor += 1;
    }
    text(' ');
  }
  if (t.room !== undefined && t.npc.bondage <= 0 && t.npc.state >= 1) {
    text(' ');
    if (t.raanaMhDormRelations !== true) {
      text('  ');
      if (t.npc.status === 5 && t.npc.traitnobi >= 75) {
        text(' ');
        if (t.room.level <= 1 && t.npc.masterlove >= 23) {
          text(' ');
          t.npc.masterlove -= 2;
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.diff <= 2) {
          text(' ');
          if (t.room.level >= 1) {
            t.npc.happiness += 1;
          }
          text(' ');
          if (t.room.level >= 2) {
            t.npc.happiness += 1;
          }
          text(' ');
          if (t.room.furn2 >= 1) {
            t.npc.happiness += 1;
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.happiness <= 59) {
            text(' ');
            if (t.room.level >= 1) {
              t.npc.happiness += 1;
            }
            text(' ');
            if (t.room.level >= 2) {
              t.npc.happiness += 1;
            }
            text(' ');
            if (t.room.furn2 >= 1) {
              t.npc.happiness += 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('   ');
      if (t.room.furn4 >= 1) {
        text(' ');
        if (t.room.furn4 >= 2) {
          t.wisroll /= 2;
        }
        text(' ');
        if (t.npc.traittrad >= 51) {
          t.wisroll /= 5;
        }
        text(' ');
        if (t.wisroll <= 1) {
          text(' ');
          t.eduroll = random(1, 4);
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(t.npc, 'int', t.eduroll === 1 && t.npc.int <= 99, true, t.npc.int, 100)
          ) {
            t.npc.int += 1;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(t.npc, 'aca', t.eduroll === 2 && t.npc.aca < 100, true, t.npc.aca, 100)
          ) {
            t.npc.aca += 1;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(t.npc, 'tech', t.eduroll === 3 && t.npc.tech < 100, true, t.npc.tech, 100)
          ) {
            t.npc.tech += 1;
          }
          text(' ');
          if (
            setup.raanaTeenGrowthAttemptV1608(
              t.npc,
              'admin',
              t.eduroll === 4 && t.npc.admin < 100,
              true,
              t.npc.admin,
              100,
            )
          ) {
            t.npc.admin += 1;
          }
          text(' ');
        }
        text(' ');
      }
      text('    ');
      if (
        t.room.level >= 1 &&
        t.npc.status <= 3 &&
        t.npc.masterlove <= 49 &&
        t.npc.scarefactor <= 1 &&
        t.room.occ <= 4 &&
        t.npc.ostatus !== 5 &&
        t.npc.traitnobility !== 100 &&
        t.npc.dayblock !== 25 &&
        t.npc.dayblock !== 26
      ) {
        t.npc.masterlove += 1;
      }
      text(' ');
    }
    text('   ');
    delete s.useonce;
    text(' ');
    delete t.inisex;
    text(' ');
    delete t.lesbsex;
    text(' ');
    if (t.npc.sex === 0 && t.npc.lesbian >= 50) {
      t.lesbsex = true;
    }
    text(' ');
    if (t.npc.sex === 0 && t.npc.lesbian >= 5 && t.npc.likesadist >= 80) {
      t.lesbsex = true;
    }
    text(' ');
    if (t.npc.sex === 1 || t.lesbsex === true) {
      t.inisex = true;
    }
    text(' ');
    if (t.lesbsex === true && t.npc.girlid === 2) {
      t.chhh = t.npc.girlname;
    }
    text('  ');
    if (t.room.setting2 >= 1 && t.raanaRelationKey in t.roommates) {
      text(' ');
      loop(values(t.roommates[t.raanaRelationKey]), (v) => {
        t.roomsex = v;
        text('  ');
        if (t.roomsex.girlid == t.npc.girlid) {
          text(' \t');
          continueLoop();
          text(' ');
        }
        text('  ');
        if (t.raanaMhDormRelations !== true) {
          text('  ');
          if (t.npc.girlid === 17) {
            text(' ');
            if (t.roomsex.sleep === t.npc.sleep && t.roomsex.girlid === 209) {
              text(' ');
              t.roomsex.happiness += 1;
              text(' ');
              t.npc.happiness += 1;
              text(' ');
              if (t.roomsex.masterlove > t.npc.masterlove + 20) {
                t.npc.masterlove += 1;
              }
              text(' ');
              if (t.npc.masterlove > t.roomsex.masterlove + 20) {
                t.roomsex.masterlove += 1;
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (
            t.npc.traitbrat >= 51 &&
            t.roomsex.traitbrat >= 1 &&
            t.npc.sleep === t.roomsex.sleep &&
            t.npc.actnpc !== t.roomsex.actnpc
          ) {
            text(' ');
            t.testy1 = t.npc.girlname;
            text(' ');
            t.testy2 = t.roomsex.girlname;
            text(' ');
            if (t.npc.tempstamina >= 5) {
              t.npc.tempstamina -= 2;
            }
            text(' ');
            if (t.roomsex.tempstamina >= 5) {
              t.roomsex.tempstamina -= 2;
            }
            text(' ');
          }
          text(' ');
        }
        text('  ');
        if (
          t.inisex === true &&
          t.roomsexok === true &&
          (t.raanaMhDormRelations === true || t.npc.sleep === t.roomsex.sleep) &&
          t.roomsex.sex === 0 &&
          s.useonce === undefined &&
          t.roomsex.beauty >= 30 &&
          t.room.setting2 === 1 &&
          t.npc.actnpc !== t.roomsex.actnpc &&
          t.npc.girlname !== t.roomsex.mother &&
          t.npc.age >= 18 &&
          t.roomsex.age >= 18 &&
          t.npc.mother !== t.roomsex.girlname &&
          (t.npc.traitrela <= 0 || t.npc.traitrela === undefined || t.npc.likesadist >= 80) &&
          (t.npc.likesadist >= 25 || t.roomsex.beauty >= 65 || t.npc.traitnymfo >= 51 || t.npc.traitperv >= 51)
        ) {
          text(' ');
          if (t.npc.girlid === 2) {
            t.chhh3 = t.roomsex.girlname;
          }
          text('  ');
          t.sexgo = 0;
          text(' ');
          t.goodsex = 0;
          text('  ');
          if (t.roomsex.status > t.npc.status) {
            t.sexgo -= (t.roomsex.status - t.npc.status) * 5;
          }
          text(' ');
          if (t.npc.status <= 1) {
            t.sexgo -= 3;
            t.goodsex -= 3;
          }
          text(' ');
          if (t.npc.status <= 2) {
            t.sexgo -= 3;
            t.goodsex -= 3;
          }
          text(' ');
          if (t.npc.status === 4 && t.npc.salary >= 250) {
            t.sexgo += 2;
          }
          text(' ');
          if (t.npc.status >= 5) {
            t.sexgo += 5;
          }
          text(' ');
          if (t.npc.traitdom >= 51 && t.npc.willpower > t.roomsex.willpower) {
            t.sexgo += 5;
          }
          text(' ');
          if (t.roomsex.traitsub >= 50 && t.npc.willpower > t.roomsex.willpower) {
            t.sexgo += 5;
          }
          text(' ');
          if (t.npc.warfame >= 300) {
            t.sexgo += 1;
          }
          text(' ');
          if (t.npc.warfame >= 800) {
            t.sexgo += 3;
          }
          text(' ');
          if (t.npc.prest >= 200) {
            t.sexgo += 1;
          }
          text(' ');
          if (t.npc.prest >= 500) {
            t.sexgo += 3;
          }
          text(' ');
          if (t.roomsex.willpower <= 0) {
            t.sexgo += 50;
          }
          text(' ');
          if (t.roomsex.willpower <= 9) {
            t.sexgo += 5;
          }
          text(' ');
          if (t.roomsex.willpower <= 19) {
            t.sexgo += 2;
          }
          text(' ');
          if (t.roomsex.likesadist <= 9) {
            t.sexgo -= 4;
          }
          text(' ');
          if (t.roomsex.likesadist <= 19) {
            t.sexgo -= 2;
          }
          text(' ');
          if (t.roomsex.likesadist >= 25) {
            t.sexgo += 1;
          }
          text(' ');
          if (t.roomsex.likesadist >= 40) {
            t.sexgo += 3;
            t.goodsex += 3;
          }
          text(' ');
          if (t.roomsex.likesadist >= 60) {
            t.sexgo += 4;
            t.goodsex += 3;
          }
          text(' ');
          if (t.roomsex.likesadist >= 90) {
            t.sexgo += 5;
            t.goodsex += 3;
          }
          text(' ');
          if (t.roomsex.girlid === 100) {
            t.checc2 = t.goodsex;
          }
          text('  ');
          if (t.roomsex.girlid === 138 && t.npc.girlid === 26 && t.roomsex.willpower >= 30) {
            t.checkmaians = true;
            t.sexgo -= 15;
          }
          text('  ');
          if (t.roomsex.girlid === 138 && t.npc.girlid === 26 && t.roomsex.willpower <= 29 && t.npc.kind <= 59) {
            t.checkmaians2 = true;
            t.goodsex -= 15;
          }
          text(' ');
          if (t.roomsex.age >= t.npc.age - 10 && t.roomsex.age <= t.npc.age + 10 && t.roomsex.traitdaddy <= 0) {
            t.sexgo += 3;
          }
          text(' ');
          if (t.roomsex.age <= t.npc.age - 20 && t.roomsex.traitdaddy >= 1 && t.lesbsex === undefined) {
            t.sexgo += 3;
            t.goodsex += 3;
          }
          text(' ');
          if (t.roomsex.traitrela >= 1) {
            t.sexgo -= 25;
          }
          text(' ');
          if (t.roomsex.traitpure >= 75) {
            t.sexgo -= 2;
            t.goodsex -= 2;
          }
          text(' ');
          if (t.roomsex.traitnymfo >= 51 && t.lesbsex === undefined) {
            t.sexgo += 5;
            t.goodsex += 5;
          }
          text(' ');
          if (t.roomsex.traitperv >= 51) {
            t.sexgo += 5;
            t.goodsex += 5;
          }
          text(' ');
          if (t.npc.kind <= 29) {
            t.sexgo -= 3;
            t.goodsex -= 3;
          }
          text(' ');
          if (t.roomsex.kind >= 80) {
            t.sexgo += 2;
          }
          text(' ');
          if (t.roomsex.kind >= t.npc.kind - 10 && t.roomsex.kind <= t.npc.kind + 10) {
            t.sexgo += 3;
            t.goodsex += 3;
          }
          text(' ');
          if (t.npc.likesadist >= 50 && t.roomsex.likesadist <= 39) {
            t.sexgo -= 3;
            t.goodsex -= 3;
          }
          text(' ');
          if (t.npc.traitmental >= 75) {
            t.sexgo -= 5;
            t.goodsex -= 5;
          }
          text(' ');
          if (t.npc.beauty <= 20) {
            t.sexgo -= 3;
            t.goodsex -= 3;
          }
          text(' ');
          if (t.npc.beauty <= 30) {
            t.sexgo -= 2;
            t.goodsex -= 2;
          }
          text(' ');
          if (t.npc.beauty >= 60) {
            t.sexgo += 2;
            t.goodsex += 2;
          }
          text(' ');
          if (t.npc.beauty >= 80) {
            t.sexgo += 5;
            t.goodsex += 5;
          }
          text(' ');
          if (t.npc.beauty <= 39 && t.roomsex.traitsu >= 75) {
            t.sexgo -= 5;
            t.goodsex -= 5;
          }
          text(' ');
          if (t.npc.beauty >= 70 && t.roomsex.traitsu >= 75) {
            t.sexgo += 5;
            t.goodsex += 5;
          }
          text(' ');
          if (t.npc.charisma <= 30) {
            t.sexgo -= 2;
            t.goodsex -= 2;
          }
          text(' ');
          if (t.npc.charisma >= 60) {
            t.sexgo += 2;
            t.goodsex += 2;
          }
          text(' ');
          if (t.npc.charisma >= 80) {
            t.sexgo += 2;
            t.goodsex += 2;
          }
          text(' ');
          if (t.roomsex.masterlove >= 75 && t.roomsex.likesadist <= 79) {
            t.sexgo -= 3;
            t.goodsex -= 3;
          }
          text(' ');
          if (t.roomsex.masterlove >= 110 && t.roomsex.likesadist <= 79) {
            t.sexgo -= 5;
            t.goodsex -= 5;
          }
          text('  ');
          if (t.npc.kind >= 60 && t.goodsex <= -4) {
            t.sexgo -= 60;
          }
          text('  ');
          if (t.lesbsex === true) {
            text(' ');
            if (t.roomsex.traitpure >= 75 && t.roomsex.lesbian <= 4) {
              t.sexgo -= 5;
              t.goodsex -= 5;
            }
            text(' ');
            if (t.roomsex.lesbian <= 9) {
              t.sexgo -= 10;
              t.goodsex -= 10;
            }
            text(' ');
            if (t.roomsex.lesbian <= 19) {
              t.sexgo -= 10;
              t.goodsex -= 5;
            }
            text(' ');
            if (t.roomsex.lesbian <= 29) {
              t.sexgo -= 3;
            }
            text(' ');
            if (t.roomsex.lesbian >= 40) {
              t.sexgo += 1;
              t.goodsex += 1;
            }
            text(' ');
            if (t.roomsex.lesbian >= 60) {
              t.sexgo += 5;
              t.goodsex += 5;
            }
            text(' ');
            if (t.roomsex.lesbian >= 80) {
              t.sexgo += 5;
              t.goodsex += 5;
            }
            text(' ');
            if (t.roomsex.lesbian >= 100) {
              t.sexgo += 5;
              t.goodsex += 5;
            }
            text(' ');
            if (t.roomsex.traitfem >= 1) {
              t.sexgo += 5;
            }
            text(' ');
            if (t.roomsex.traitfem >= 50) {
              t.sexgo += 5;
              t.goodsex += 5;
            }
            text(' ');
            if (t.roomsex.traitfem >= 90) {
              t.sexgo += 3;
              t.goodsex += 3;
            }
            text(' ');
          }
          text('   ');
          if (t.npc.girlid === 48 && t.roomsex.girlid === 52) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 48 && t.roomsex.girlid === 51) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 51 && t.roomsex.girlid === 52) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 52 && t.roomsex.girlid === 51) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 1 && t.roomsex.girlid === 42) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 42 && t.roomsex.girlid === 1) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 214 && (t.roomsex.girlid === 1 || t.roomsex.girlid === 42)) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.roomsex.girlid === 214 && (t.npc.girlid === 42 || t.npc.girlid === 1)) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 360 && t.roomsex.girlid === 213) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 23 && t.roomsex.girlid === 218) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 218 && t.roomsex.girlid === 23) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 19 && t.roomsex.girlid === 18) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 362 && (t.roomsex.girlid === 1 || t.roomsex.girlid === 42)) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 217 && t.roomsex.girlid === 218) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 218 && t.roomsex.girlid === 217) {
            t.sexgo -= 9999;
          }
          text('  ');
          if (setup.raanaDirectParentPairV14(t.npc, t.roomsex)) {
            t.sexgo -= 9999;
          }
          text('  ');
          if (
            t.roomsex.bondage >= 1 ||
            t.roomsex.dayblock === 25 ||
            t.roomsex.dayblock === 26 ||
            (t.roomsex.dayblock >= 300 && t.roomsex.dayblock <= 650)
          ) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (
            t.npc.bondage >= 1 ||
            t.npc.dayblock === 25 ||
            t.npc.dayblock === 26 ||
            (t.npc.dayblock >= 300 && t.npc.dayblock <= 650)
          ) {
            t.sexgo -= 9999;
          }
          text('  ');
          if (t.roomsex.relonce === true) {
            t.sexgo -= 9999;
          }
          text(' ');
          if (t.npc.girlid === 31 && t.roomsex.girlid === 212) {
            t.kylead = true;
            t.sexc = t.sexgo;
            t.sexc2 = t.roomsex.relonce;
          }
          text(' ');
          if (t.roomsex.girlid === 35) {
            t.sexc3 = t.sexgo;
            t.sexc4 = t.roomsex.relonce;
          }
          text('  ');
          if (t.sexgo >= 1) {
            text('  ');
            t.raanaVeraRoomLead = null;
            text(' ');
            t.raanaVeraRoomOther = null;
            text(' ');
            if (t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
              text('     ');
              t.raanaVeraRoomLead = t.npc;
              text('     ');
              t.raanaVeraRoomOther = t.roomsex;
              text(' ');
            } else if (t.roomsex.raanaVeraKestrel === true && t.roomsex.raanaEvilBitch === true) {
              text('     ');
              t.raanaVeraRoomLead = t.roomsex;
              text('     ');
              t.raanaVeraRoomOther = t.npc;
              text(' ');
            }
            text(' ');
            if (
              t.raanaVeraRoomLead !== null &&
              t.raanaVeraRoomOther !== null &&
              t.raanaVeraRoomLead.sleep >= 11 &&
              t.raanaVeraRoomLead.sleep <= 19 &&
              t.raanaVeraRoomOther.sleep === t.raanaVeraRoomLead.sleep
            ) {
              text('     ');
              if (
                t.raanaVeraRoomLead.age >= 18 &&
                t.raanaVeraRoomOther.age >= 18 &&
                t.raanaVeraRoomOther.willpower < t.raanaVeraRoomLead.willpower
              ) {
                text('         ');
                if (
                  t.raanaVeraRoomOther.likesadist <= 50 ||
                  !(t.raanaVeraRoomOther.traitsub >= 50 || t.raanaVeraRoomOther.traitpain >= 75)
                ) {
                  text('             ');
                  if (random(1, 100) <= 20) {
                    t.raanaVeraRoomOther.happiness = Math.max(-15, t.raanaVeraRoomOther.happiness - 1);
                  }
                  text('             ');
                  if (random(1, 100) <= 20) {
                    t.raanaVeraRoomOther.masterlove = Math.max(-15, t.raanaVeraRoomOther.masterlove - 1);
                  }
                  text('         ');
                }
                text('     ');
              }
              text(' ');
            }
            text('  ');
            t.roomsex.relonce = true;
            text('   ');
            if (t.npc.beauty <= 29) {
              t.roomsex.happiness -= 1;
            }
            text(' ');
            if (t.npc.beauty <= 39 && t.roomsex.traitsu >= 75) {
              t.roomsex.happiness -= 2;
              if (t.roomsex.likesadist <= 39) {
                t.roomsex.masterlove -= 2;
              }
            }
            text('  ');
            if (t.goodsex <= -1) {
              t.roomsex.happiness -= 2;
            }
            text(' ');
            if (t.goodsex <= -6) {
              t.roomsex.happiness -= 2;
            }
            text(' ');
            if (t.goodsex <= -15) {
              t.roomsex.happiness -= 2;
              if (t.roomsex.masterlove >= 20) {
                t.roomsex.masterlove -= 1;
              }
            }
            text('  ');
            if (t.lesbsex === undefined) {
              text(' ');
              if (t.goodsex >= 1) {
                t.roomsex.happiness += 1;
              }
              text(' ');
              if (t.goodsex >= 6) {
                t.roomsex.happiness += 1;
              }
              text(' ');
              if (t.goodsex >= 10) {
                t.roomsex.happiness += 1;
              }
              text(' ');
              if (t.goodsex >= 15) {
                t.roomsex.happiness += 2;
                if (t.roomsex.masterlove >= 90) {
                  t.roomsex.masterlove -= 1;
                }
              }
              text(' ');
            } else {
              text(' ');
              if (t.goodsex >= 1) {
                t.roomsex.happiness += either(0, 1);
              }
              text(' ');
              if (t.goodsex >= 6) {
                t.roomsex.happiness += either(0, 1);
              }
              text(' ');
              if (t.goodsex >= 10) {
                t.roomsex.happiness += either(0, 1);
              }
              text(' ');
              if (t.goodsex >= 15) {
                t.roomsex.happiness += 1;
                if (t.roomsex.masterlove >= 90) {
                  t.roomsex.masterlove -= 1;
                }
              }
              text(' ');
            }
            text('  ');
            if (t.lesbsex === true) {
              text(' ');
              if (t.lossroll <= 2 && t.goodsex >= 4 && t.roomsex.lesbian <= 69) {
                text(' ');
                t.roomsex.lesbian += 1;
              }
              text(' ');
              if (
                setup.raanaTeenGrowthAttemptV1608(
                  t.npc,
                  'lesbian',
                  t.lossroll >= 5 && t.goodsex >= 4 && t.npc.lesbian <= 69,
                  t.goodsex >= 4,
                  t.npc.lesbian,
                  70,
                )
              ) {
                t.npc.lesbian += 1;
              }
              text(' ');
              if (t.lossroll === 1 && t.goodsex >= 4 && t.roomsex.kissingxp <= 79) {
                text(' ');
                t.roomsex.kissingxp += 1;
                text(' ');
              }
              text(' ');
              if (t.lossroll === 2 && t.goodsex >= 4 && t.npc.kissingxp <= 79) {
                text(' ');
                t.npc.kissingxp += 1;
                text(' ');
              }
              text('  ');
              if (
                setup.raanaTeenGrowthAttemptV1608(
                  t.roomsex,
                  'lesbian',
                  t.lossroll <= 1 && s.weatherroll <= 1 && t.roomsex.lesbian <= 29,
                  true,
                  t.roomsex.lesbian,
                  30,
                )
              ) {
                t.roomsex.lesbian += 1;
              }
              text(' ');
            }
            text('  ');
            if (t.lesbsex === undefined) {
              text(' ');
              if (s.lossroll <= 3) {
                t.roomsex.oralwear += random(1, 14);
                if (t.roomsex.oralxp <= 79) {
                  t.roomsex.oralxp += either(0, 1);
                }
                if (t.roomsex.stamina >= 10) {
                  t.roomsex.tempstamina -= random(1, 7);
                }
              }
              text(' ');
              if (
                setup.raanaTeenGrowthAttemptV1608(
                  t.roomsex,
                  'pussyxp',
                  s.lossroll >= 4 && (t.roomsex.belted <= 0 || t.roomsex.belted === undefined),
                  t.roomsex.belted <= 0 || t.roomsex.belted === undefined,
                  t.roomsex.pussyxp,
                  1000000,
                )
              ) {
                t.roomsex.pussywear += random(1, 14);
                t.roomsex.virgin = false;
                if (t.roomsex.pussyxp <= 79) {
                  t.roomsex.pussyxp += 1;
                }
                if (t.roomsex.stamina >= 10) {
                  t.roomsex.tempstamina -= random(1, 8);
                }
              }
              text('   ');
              if (
                s.lossroll >= 4 &&
                (t.roomsex.belted <= 0 || t.roomsex.belted === undefined) &&
                t.lesbsex === undefined &&
                t.npc.sex === 1 &&
                t.roomsex.sex === 0 &&
                t.npc.age >= 18 &&
                t.roomsex.age >= 18 &&
                t.roomsex.pregnant <= 0 &&
                t.roomsex.lube !== true &&
                setup.raanaModuleEnabledV16146('npc_pregnancy')
              ) {
                text(' ');
                t.raanaConceptionChanceV16141 = setup.raanaNpcConceptionChanceV16141(t.roomsex);
                text(' ');
                if (t.raanaConceptionChanceV16141 > 0 && random(1, 10000) <= t.raanaConceptionChanceV16141 * 100) {
                  text(' ');
                  t.roomsex.raanaPregnancyFatherLockedRef = setup.raanaNpcRefV14(t.npc);
                  text(' ');
                  t.roomsex.raanaPregnancyFatherLockedName = t.npc.girlname;
                  text(' ');
                  t.roomsex.raanaPregnancyFatherLockedSnapshot = setup.raanaSnapshotParentV14(t.npc);
                  text(' ');
                  t.roomsex.raanaPregnancyFatherLockedSnapshot.raanaLineageId = t.roomsex.raanaPregnancyFatherLockedRef;
                  text(' ');
                  t.roomsex.raanaPregnancyFatherRef = undefined;
                  text(' ');
                  t.roomsex.raanaPregnancyFatherName = undefined;
                  text(' ');
                  t.roomsex.raanaPregnancyFatherSnapshot = undefined;
                  text(' ');
                  t.roomsex.pregnant = 1;
                  text(' ');
                  t.roomsex.raanaNpcConceptionDayV16141 = s.days;
                  text(' ');
                  s.childevent = t.roomsex.girlname;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.npc.traitpure <= 24 && t.roomsex.willpower < t.npc.willpower) {
                t.roomsex.health -= random(1, 10);
              }
              text(' ');
              if (t.npc.traitperv >= 51) {
                t.roomsex.health -= 4;
              }
              text(' ');
            } else {
              text('  ');
              if (s.lossroll <= 3) {
                t.roomsex.oralwear += random(1, 6);
                if (t.roomsex.oralxp <= 79) {
                  t.roomsex.oralxp += either(0, 0, 1);
                }
                if (t.roomsex.tempstamina >= 10) {
                  t.roomsex.tempstamina -= random(1, 5);
                }
              }
              text(' ');
              if (s.lossroll >= 4 && s.lossroll <= 6 && t.roomsex.kissingxp <= 69 && t.lesbsex === true) {
                t.roomsex.kissingxp += either(0, 0, 1);
              }
              text(' ');
              if (s.lossroll >= 4 && (t.roomsex.belted <= 0 || t.roomsex.belted === undefined)) {
                t.roomsex.pussywear += random(1, 6);
                if (t.roomsex.pussyxp <= 79) {
                  t.roomsex.pussyxp += either(0, 1);
                }
                if (t.roomsex.tempstamina >= 10) {
                  t.roomsex.tempstamina -= random(1, 6);
                }
              }
              text(' ');
            }
            text('  ');
            if (
              t.npc.willpower >= 40 &&
              t.npc.willpower > t.roomsex.willpower &&
              s.lossroll <= 3 &&
              (t.npc.traitdom >= 51 || t.npc.kind <= 19 || t.npc.traitpure <= 24)
            ) {
              t.roomsex.willpower -= 1;
            }
            text('  ');
            if (
              setup.raanaTeenGrowthAttemptV1608(
                t.roomsex,
                'likesadist',
                t.goodsex >= 3 &&
                  s.lossroll <= 3 &&
                  t.roomsex.likesadist <= 79 &&
                  (t.npc.likesadist >= 60 || t.npc.traitperv >= 51),
                t.goodsex >= 3 && (t.npc.likesadist >= 60 || t.npc.traitperv >= 51),
                t.roomsex.likesadist,
                80,
              )
            ) {
              t.roomsex.likesadist += 1;
            }
            text('  ');
            if (t.lesbsex === undefined) {
              text(' ');
              t.npc.happiness += 1;
              text(' ');
              if (t.npc.masterlove <= 74) {
                t.npc.masterlove += 1;
              }
              text(' ');
              if (t.roomsex.beauty >= 60) {
                t.npc.happiness += 1;
                if (t.npc.masterlove <= 74) {
                  t.npc.masterlove += 1;
                }
              }
              text(' ');
              if (t.roomsex.beauty >= 80) {
                t.npc.happiness += 1;
                if (t.npc.masterlove <= 74) {
                  t.npc.masterlove += 1;
                }
              }
              text(' ');
              if (t.roomsex.beauty >= 60 && t.roomsex.age <= 25) {
                t.npc.happiness += 1;
                if (t.npc.masterlove <= 74) {
                  t.npc.masterlove += 1;
                }
              }
              text(' ');
              if (t.npc.girlid === 357 && t.roomsex.girlid === 11) {
                t.npc.happiness += 1;
                if (t.npc.traitdead >= 1) {
                  t.npc.traitdead -= 1;
                }
              }
              text('  ');
            } else {
              text('  ');
              t.npc.happiness += either(0, 1);
              text(' ');
              if (t.npc.masterlove <= 74) {
                t.npc.masterlove += either(0, 1);
              }
              text(' ');
              if (t.roomsex.beauty >= 60) {
                t.npc.happiness += either(0, 1);
                if (t.npc.masterlove <= 74) {
                  t.npc.masterlove += either(0, 1);
                }
              }
              text(' ');
              if (t.roomsex.beauty >= 80) {
                t.npc.happiness += either(0, 1);
                if (t.npc.masterlove <= 74) {
                  t.npc.masterlove += either(0, 1);
                }
              }
              text(' ');
              if (t.roomsex.beauty >= 60 && t.roomsex.age <= 25) {
                t.npc.happiness += either(0, 1);
                if (t.npc.masterlove <= 74) {
                  t.npc.masterlove += either(0, 1);
                }
              }
              text(' ');
            }
            text('  ');
            if (t.npc.traitatt >= 97) {
              t.npc.traitatt -= 1;
            }
            text('  ');
            if (s.nathen !== true) {
              text(' ');
              delete t.stoprel;
              text(' ');
              if (s.relat1 === undefined) {
                text(' ');
                s.relat1 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
              if (s.relat2 === undefined && t.stoprel !== true) {
                text(' ');
                s.relat2 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
              if (s.relat3 === undefined && t.stoprel !== true) {
                text(' ');
                s.relat3 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
              if (s.relat4 === undefined && t.stoprel !== true) {
                text(' ');
                s.relat4 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
              if (s.relat5 === undefined && t.stoprel !== true) {
                text(' ');
                s.relat5 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
              if (s.relat6 === undefined && t.stoprel !== true) {
                text(' ');
                s.relat6 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
              if (s.relat7 === undefined && t.stoprel !== true) {
                text(' ');
                s.relat7 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
              if (s.relat8 === undefined && t.stoprel !== true) {
                text(' ');
                s.relat8 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
              if (s.relat9 === undefined && t.stoprel !== true) {
                text(' ');
                s.relat9 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
              if (s.relat10 === undefined && t.stoprel !== true) {
                text(' ');
                s.relat10 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
              if (s.relat11 === undefined && t.stoprel !== true) {
                text(' ');
                s.relat11 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
              if (s.relat12 === undefined && t.stoprel !== true) {
                text(' ');
                s.relat12 =
                  t.npc.girlname +
                  ' interacted sexually with ' +
                  t.roomsex.girlname +
                  ' (amorous level: ' +
                  t.goodsex +
                  ').';
                text(' ');
                t.stoprel = true;
                text(' ');
              }
              text(' ');
            } else {
              text('   ');
              t.relat =
                t.npc.girlname +
                ' interacted sexually with ' +
                t.roomsex.girlname +
                ' (amorous level: ' +
                t.goodsex +
                ').';
              text(' ');
              s.relats.push(t.relat);
              text(' ');
            }
            text('  ');
            s.useonce = true;
            text(' ');
          }
          text('  ');
        }
        text('  ');
      });
      text(' ');
    }
    text('   ');
    if (t.npc.girlid === 18 && s.npc.av19.sleep === t.npc.sleep && s.npc.av19.state >= 1 && s.npc.av18.state >= 1) {
      text(' ');
      t.npc.happiness += 1;
      text(' ');
      s.npc.av19.happiness += 1;
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 1 && s.npc.av42.sleep === t.npc.sleep && s.npc.av1.state >= 1 && s.npc.av42.state >= 1) {
      text(' ');
      t.torlovroom = true;
      text(' ');
      t.npc.happiness += 1;
      text(' ');
      s.npc.av42.happiness += 1;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.sleep === 0) {
    text(' ');
    if (s.mch.dorms.level <= 0 && t.npc.happiness >= 40) {
      t.npc.happiness -= 1;
    }
    text('  ');
    if (t.npc.traitmat >= 51 && t.npc.happiness >= 31) {
      t.npc.happiness -= 1;
    }
    text(' ');
    if (s.mch.dorms.furn2 >= 1 && t.npc.happiness <= 59 && t.npc.traitmat <= 50) {
      t.npc.happiness += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'tech',
        s.mch.dorms.furn4 >= 3 && t.npc.tech < 60 && t.wisroll === 1,
        s.mch.dorms.furn4 >= 3,
        t.npc.tech,
        60,
      )
    ) {
      t.npc.tech += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'aca',
        s.mch.dorms.furn4 >= 3 && t.npc.aca < 60 && t.wisroll === 2,
        s.mch.dorms.furn4 >= 3,
        t.npc.aca,
        60,
      )
    ) {
      t.npc.aca += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'int',
        s.mch.dorms.furn4 >= 3 && t.npc.int <= 59 && t.wisroll === 3,
        s.mch.dorms.furn4 >= 3,
        t.npc.int,
        60,
      )
    ) {
      t.npc.int += 1;
    }
    text(' ');
    if (s.mch.dorms.level2 >= 2 && t.npc.happiness <= 69) {
      t.npc.happiness += 1;
    }
    text(' ');
  }
  if (t.npc.sleep === 1) {
    text(' ');
    if (t.npc.masterlove >= 75 && t.npc.scarefactor <= 0) {
      t.npc.happiness += 1;
    }
    text(' ');
    if (t.npc.masterlove >= 90 && t.npc.scarefactor <= 0) {
      t.npc.happiness += 1;
    }
    text(' ');
    if (t.npc.masterlove >= 60 && t.npc.likesadist >= 10) {
      t.npc.arousal += either(0, 0, 1, 2);
    }
    text(' ');
    if (t.npc.masterlove <= 10) {
      t.npc.tempstamina -= 7;
      t.npc.stress += 3;
    }
    text(' ');
  }
  if (t.npc.sleep === 3) {
    text(' ');
    if (t.npc.masterlove >= 40 && t.npc.likesadist <= 9 && s.lossroll <= 3) {
      t.npc.masterlove -= 1;
    }
    text(' ');
    if (t.npc.defcount >= 1) {
      t.npc.defcount -= 1;
    }
    text(' ');
    t.npc.tempstamina -= 2;
    text(' ');
    if (t.npc.willpower <= 29 && t.lossroll === 1 && t.npc.traitsub <= 99) {
      t.npc.traitsub += 1;
    }
    text(' ');
    if (t.npc.likesadist >= 30) {
      t.npc.arousal += 2;
    }
    text(' ');
  }
  if (t.npc.sleep === 66) {
    text(' ');
    if (s.annex1 >= 1 && t.npc.happiness <= 69) {
      t.npc.happiness += 1;
    }
    text(' ');
    if (s.annex1 >= 2 && t.npc.happiness <= 69) {
      t.npc.happiness += 1;
      if (t.npc.masterlove <= 59) {
        t.npc.masterlove += 1;
      }
    }
    text(' ');
    if (s.annex2 >= 1 && t.npc.happiness <= 69) {
      t.npc.happiness += 1;
    }
    text(' ');
    if (s.annex2 >= 3 && t.npc.happiness <= 69) {
      t.npc.happiness += 1;
    }
    text(' ');
    if (s.annex2 >= 3 && t.npc.masterlove <= 59) {
      t.npc.masterlove += 1;
    }
    text(' ');
  }
  if (s.mch.room1.type === 42) {
    t.lib = s.mch.room1;
  }
  if (s.mch.room2.type === 42) {
    t.lib = s.mch.room2;
  }
  if (s.mch.room3.type === 42) {
    t.lib = s.mch.room3;
  }
  if (s.mch.room4.type === 42) {
    t.lib = s.mch.room4;
  }
  if (s.mch.room5.type === 42) {
    t.lib = s.mch.room5;
  }
  if (s.mch.room6.type === 42) {
    t.lib = s.mch.room6;
  }
  if (s.mch.room7.type === 42) {
    t.lib = s.mch.room7;
  }
  if (s.mch.room8.type === 42) {
    t.lib = s.mch.room8;
  }
  if (s.mch.room9.type === 42) {
    t.lib = s.mch.room9;
  }
  if (s.mch.room10.type === 42) {
    t.lib = s.mch.room10;
  }
  if (s.mch.room11.type === 42) {
    t.lib = s.mch.room11;
  }
  if (s.mch.room12.type === 42) {
    t.lib = s.mch.room12;
  }
  if (t.lib !== undefined) {
    text(' ');
    t.acalib = 0;
    text(' ');
    t.techlib = 0;
    text(' ');
    t.occultlib = 0;
    text(' ');
    t.techlib += t.lib.furn4;
    text(' ');
    t.acalib += t.lib.furn4;
    text(' ');
    if (t.lib.furn4 >= 5) {
      t.occult += 1;
    }
    text(' ');
    if (t.lib.furn4 >= 7) {
      t.occult += 1;
    }
    text(' ');
    if (t.lib.furn9 >= 6) {
      t.occult += 1;
    }
    text(' ');
    if (t.lib.furn9 >= 10) {
      t.occult += 1;
    }
    text(' ');
    if (t.lib.level >= 1) {
      t.acalib += 1;
    }
    text(' ');
    if (t.lib.level2 >= 1) {
      t.acalib += 1;
    }
    text(' ');
    if (t.lib.level2 >= 2) {
      t.acalib += 1;
      s.ownrare = true;
    }
    text(' ');
    if (t.lib.level2 >= 3) {
      t.acalib += 1;
      t.occult += 1;
      s.ownrare = true;
    }
    text(' ');
    if (t.lib.level2 >= 4) {
      t.acalib += 1;
      t.occult += 1;
      s.ownrare = true;
    }
    text(' ');
    if (t.npc.traitmental >= 60) {
      t.wisroll2 += 100;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(t.npc, 'aca', t.npc.aca < 100 && t.acalib >= t.wisroll2, true, t.npc.aca, 100)
    ) {
      t.npc.aca += 1;
    }
    text(' ');
    if (
      setup.raanaTeenGrowthAttemptV1608(
        t.npc,
        'tech',
        t.npc.tech < 100 && t.techlib >= t.wisroll2,
        true,
        t.npc.tech,
        100,
      )
    ) {
      t.npc.tech += 1;
    }
    text(' ');
  }
  t.edu = 0;
  if (s.mch.office.furn4 >= 2) {
    t.edu += 1;
  }
  if (s.mch.office.furn4 >= 4) {
    t.edu += 1;
  }
  if (s.mch.office.furn9 >= 2) {
    t.edu += 1;
  }
  if (s.mch.office.furn9 >= 4) {
    t.edu += 1;
  }
  if (s.mch.office.furn9 >= 6) {
    t.edu += 1;
  }
  if (s.mch.office.furn9 >= 8) {
    t.edu += 1;
  }
  if (s.mch.office.furn9 >= 10) {
    t.edu += 1;
  }
  if (t.npc.sleep === 66) {
    t.wisroll2 += 100;
  }
  if (t.npc.traitmental >= 60) {
    t.wisroll2 += 100;
  }
  if (setup.raanaTeenGrowthAttemptV1608(t.npc, 'aca', t.npc.aca < 100 && t.edu >= t.wisroll2, true, t.npc.aca, 100)) {
    t.npc.aca += 1;
  }
  if (
    setup.raanaTeenGrowthAttemptV1608(t.npc, 'tech', t.npc.tech < 100 && t.edu >= t.wisroll2, true, t.npc.tech, 100)
  ) {
    t.npc.tech += 1;
  }
  if (
    setup.raanaTeenGrowthAttemptV1608(
      t.npc,
      'admin',
      t.npc.admin < 100 && t.edu + setup.raanaNinaRoleBonusV1638(t.npc, 'admin') >= t.wisroll2,
      true,
      t.npc.admin,
      100,
    )
  ) {
    t.npc.admin += 1;
  }
  if (t.npc.bondage >= 10) {
    text(' ');
    t.willroll = random(1, 100);
    text(' ');
    if (t.npc.bondage === 10) {
      t.prisroom = s.mch.room10;
    }
    text(' ');
    if (t.npc.bondage === 11) {
      t.prisroom = s.mch.room11;
    }
    text(' ');
    if (t.npc.bondage === 12) {
      t.prisroom = s.mch.room12;
    }
    text(' ');
    t.willc = 70;
    text(' ');
    if (t.npc.traitjaded >= 60) {
      t.willc -= 15;
    }
    text(' ');
    if (t.npc.status === 5 || t.npc.ostatus === 5) {
      t.willc -= 15;
    }
    text(' ');
    if (t.npc.traitmat >= 70) {
      t.willc += 15;
    }
    text(' ');
    if (t.npc.warfame >= 50) {
      t.willc -= 5;
    }
    text(' ');
    if (t.npc.warfame >= 250) {
      t.willc -= 15;
    }
    text(' ');
    if (t.npc.traitrel === 9 && t.npc.devotion >= 60) {
      t.willc -= 20;
    }
    text(' ');
    if (t.npc.belted >= 2) {
      t.willc += 10;
    }
    text(' ');
    if (t.npc.wear === 'naked') {
      t.willc += 10;
    }
    text(' ');
    t.willc -= t.willroll;
    text(' ');
    if (t.willc >= 0 && t.npc.willpower >= 11) {
      t.npc.willpower -= random(1, 3);
    }
    text(' ');
    if (t.prisroom.level >= 1) {
      text(' ');
      if (t.npc.likesadist <= 79 && t.npc.masterlove >= 20) {
        t.npc.masterlove -= 1;
      }
      text(' ');
    } else {
      text(' ');
      if (t.npc.likesadist <= 79 && t.npc.masterlove >= 10) {
        t.npc.masterlove -= 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.likesadist <= 79 && t.npc.scarefactor <= 9) {
      t.npc.scarefactor += 1;
    }
    text(' ');
    if (t.npc.defcount >= 1) {
      t.npc.defcount -= 1;
    }
    text(' ');
    if (t.npc.afraid <= 10 && s.lossroll <= 2) {
      t.npc.afraid += 1;
    }
    text(' ');
    if (t.npc.likesadist <= 19 && t.npc.happiness >= 10) {
      t.npc.happiness -= 2;
    }
    text(' ');
    if (t.npc.likesadist <= 29 && t.npc.happiness >= 20) {
      t.npc.happiness -= 2;
    }
    text(' ');
    if (t.npc.likesadist <= 69 && t.npc.happiness >= 30) {
      t.npc.happiness -= 2;
    }
    text(' ');
    if (s.foodstuff >= 2 && t.prisroom.setting2 >= 1) {
      t.npc.hunger = 39;
      if (s.foodget >= 1) {
        s.cash -= 6;
      } else {
        s.foodstuff -= 2;
      }
    }
    text(' ');
    t.npc.prisdays += 1;
    text(' ');
  }
  if (s.npc.av6.state >= 1 && s.npc.av28.state >= 1 && s.npc.av6.bondage <= 0 && s.npc.av28.bondage <= 0) {
    text(' ');
    if (s.npc.av6.sleep === s.npc.av28.sleep) {
      text(' ');
      if (s.npc.av6.happiness < 96) {
        s.npc.av6.happiness += 5;
      }
      text(' ');
      if (s.npc.av28.happiness < 96) {
        s.npc.av28.happiness += 5;
      }
      text(' ');
    }
    text(' ');
  }
}
