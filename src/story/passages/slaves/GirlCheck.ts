// Migrated from Twine passage "GirlCheck" (tags: nobr).
import { include, s, setup, t, text, values } from '../../api';

export const meta = { name: 'GirlCheck', tags: ['nobr'] };

export default function p_GirlCheck() {
  if (s.mcrel.faith === 4 || s.mcrel.faith === 5) {
    t.okpreach = true;
  }
  if (s.cs1_girlid === 1 || s.cs2_girlid === 1 || s.cs3_girlid === 1 || s.cs4_girlid === 1) {
    text(' ');
    if (s.cs1_girlid === 1) {
      t.lovwill = s.cs1_will;
    }
    text(' ');
    if (s.cs2_girlid === 1) {
      t.lovwill = s.cs2_will;
    }
    text(' ');
    if (s.cs3_girlid === 1) {
      t.lovwill = s.cs3_will;
    }
    text(' ');
    if (s.cs4_girlid === 1) {
      t.lovwill = s.cs4_will;
    }
    text(' ');
    t.lovhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 2 || s.cs2_girlid === 2 || s.cs3_girlid === 2 || s.cs4_girlid === 2) {
    text(' ');
    if (s.cs1_girlid === 2) {
      t.rebwill = s.cs1_will;
    }
    text(' ');
    if (s.cs2_girlid === 2) {
      t.rebwill = s.cs2_will;
    }
    text(' ');
    if (s.cs3_girlid === 2) {
      t.rebwill = s.cs3_will;
    }
    text(' ');
    if (s.cs4_girlid === 2) {
      t.rebwill = s.cs4_will;
    }
    text(' ');
    t.rebhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 3 || s.cs2_girlid === 3 || s.cs3_girlid === 3 || s.cs4_girlid === 3) {
    text(' ');
    if (s.cs1_girlid === 3) {
      t.amelwill = s.cs1_will;
    }
    text(' ');
    if (s.cs2_girlid === 3) {
      t.amelwill = s.cs2_will;
    }
    text(' ');
    if (s.cs3_girlid === 3) {
      t.amelwill = s.cs3_will;
    }
    text(' ');
    if (s.cs4_girlid === 3) {
      t.amelwill = s.cs4_will;
    }
    text(' ');
    t.amelhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 6 || s.cs2_girlid === 6 || s.cs3_girlid === 6 || s.cs4_girlid === 6) {
    text(' ');
    if (s.cs1_girlid === 6) {
      t.michwill = s.cs1_will;
    }
    text(' ');
    if (s.cs2_girlid === 6) {
      t.michwill = s.cs2_will;
    }
    text(' ');
    if (s.cs3_girlid === 6) {
      t.michwill = s.cs3_will;
    }
    text(' ');
    if (s.cs4_girlid === 6) {
      t.michwill = s.cs4_will;
    }
    text(' ');
    t.michhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 11 || s.cs2_girlid === 11 || s.cs3_girlid === 11 || s.cs4_girlid === 11) {
    text(' ');
    if (s.cs1_girlid === 11) {
      t.ariawill = s.cs1_will;
    }
    text(' ');
    if (s.cs2_girlid === 11) {
      t.ariawill = s.cs2_will;
    }
    text(' ');
    if (s.cs3_girlid === 11) {
      t.ariawill = s.cs3_will;
    }
    text(' ');
    if (s.cs4_girlid === 11) {
      t.ariawill = s.cs4_will;
    }
    text(' ');
    t.ariahere = true;
    text(' ');
  }
  if (s.cs1_girlid === 12 || s.cs2_girlid === 12 || s.cs3_girlid === 12 || s.cs4_girlid === 12) {
    text(' ');
    if (s.cs1_girlid === 12) {
      t.maiwill = s.cs1_will;
    }
    text(' ');
    if (s.cs2_girlid === 12) {
      t.maiwill = s.cs2_will;
    }
    text(' ');
    if (s.cs3_girlid === 12) {
      t.maiwill = s.cs3_will;
    }
    text(' ');
    if (s.cs4_girlid === 12) {
      t.maiwill = s.cs4_will;
    }
    text(' ');
    t.maihere = true;
    text(' ');
  }
  if (s.cs1_girlid === 13 || s.cs2_girlid === 13 || s.cs3_girlid === 13 || s.cs4_girlid === 13) {
    text(' ');
    if (s.cs1_girlid === 13) {
      t.catwill = s.cs1_will;
    }
    text(' ');
    if (s.cs2_girlid === 13) {
      t.catwill = s.cs2_will;
    }
    text(' ');
    if (s.cs3_girlid === 13) {
      t.catwill = s.cs3_will;
    }
    text(' ');
    if (s.cs4_girlid === 13) {
      t.catwill = s.cs4_will;
    }
    text(' ');
    t.cathere = true;
    text(' ');
  }
  if (s.cs1_girlid === 14 || s.cs2_girlid === 14 || s.cs3_girlid === 14 || s.cs4_girlid === 14) {
    text(' ');
    t.dunhamhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 16 || s.cs2_girlid === 16 || s.cs3_girlid === 16 || s.cs4_girlid === 16) {
    text(' ');
    if (s.cs1_girlid === 16) {
      t.dakwill = s.cs1_will;
    }
    text(' ');
    if (s.cs2_girlid === 16) {
      t.dakwill = s.cs2_will;
    }
    text(' ');
    if (s.cs3_girlid === 16) {
      t.dakwill = s.cs3_will;
    }
    text(' ');
    if (s.cs4_girlid === 16) {
      t.dakwill = s.cs4_will;
    }
    text(' ');
    t.dakhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 17 || s.cs2_girlid === 17 || s.cs3_girlid === 17 || s.cs4_girlid === 17) {
    text(' ');
    if (s.cs1_girlid === 17) {
      t.aiwill = s.cs1_will;
    }
    text(' ');
    if (s.cs2_girlid === 17) {
      t.aiwill = s.cs2_will;
    }
    text(' ');
    if (s.cs3_girlid === 17) {
      t.aiwill = s.cs3_will;
    }
    text(' ');
    if (s.cs4_girlid === 17) {
      t.aiwill = s.cs4_will;
    }
    text(' ');
    t.aihere = true;
    text(' ');
  }
  if (s.cs1_girlid === 18 || s.cs2_girlid === 18 || s.cs3_girlid === 18 || s.cs4_girlid === 18) {
    text(' ');
    if (s.cs1_girlid === 18) {
      t.laikawill = s.cs1_will;
    }
    text(' ');
    if (s.cs2_girlid === 18) {
      t.laikawill = s.cs2_will;
    }
    text(' ');
    if (s.cs3_girlid === 18) {
      t.laikawill = s.cs3_will;
    }
    text(' ');
    if (s.cs4_girlid === 18) {
      t.laikawill = s.cs4_will;
    }
    text(' ');
    t.laikahere = true;
    text(' ');
  }
  if (s.cs1_girlid === 7 || s.cs2_girlid === 7 || s.cs3_girlid === 7 || s.cs4_girlid === 7) {
    text(' ');
    t.nichere = true;
    text(' ');
  }
  if (s.cs1_girlid === 10 || s.cs2_girlid === 10 || s.cs3_girlid === 10 || s.cs4_girlid === 10) {
    text(' ');
    t.avehere = true;
    text(' ');
  }
  if (s.cs1_girlid === 19 || s.cs2_girlid === 19 || s.cs3_girlid === 19 || s.cs4_girlid === 19) {
    text(' ');
    t.lodenhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 20 || s.cs2_girlid === 20 || s.cs3_girlid === 20 || s.cs4_girlid === 20) {
    text(' ');
    t.lorenhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 21 || s.cs2_girlid === 21 || s.cs3_girlid === 21 || s.cs4_girlid === 21) {
    text(' ');
    t.armandhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 23 || s.cs2_girlid === 23 || s.cs3_girlid === 23 || s.cs4_girlid === 23) {
    text(' ');
    t.blackiehere = true;
    t.elitehere = true;
    text(' ');
  }
  if (s.cs1_girlid === 26 || s.cs2_girlid === 26 || s.cs3_girlid === 26 || s.cs4_girlid === 26) {
    text(' ');
    t.anselhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 24 || s.cs2_girlid === 24 || s.cs3_girlid === 24 || s.cs4_girlid === 24) {
    text(' ');
    t.peshere = true;
    text(' ');
  }
  if (s.cs1_girlid === 25 || s.cs2_girlid === 25 || s.cs3_girlid === 25 || s.cs4_girlid === 25) {
    text(' ');
    t.spacehere = true;
    text(' ');
  }
  if (s.cs1_girlid === 30 || s.cs2_girlid === 30 || s.cs3_girlid === 30 || s.cs4_girlid === 30) {
    text(' ');
    t.budhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 27 || s.cs2_girlid === 27 || s.cs3_girlid === 27 || s.cs4_girlid === 27) {
    text(' ');
    t.aydenhere = true;
    t.elitehere = true;
    text(' ');
  }
  if (s.cs1_girlid === 32 || s.cs2_girlid === 32 || s.cs3_girlid === 32 || s.cs4_girlid === 32) {
    text(' ');
    t.aikohere = true;
    text(' ');
  }
  if (s.cs1_girlid === 39 || s.cs2_girlid === 39 || s.cs3_girlid === 39 || s.cs4_girlid === 39) {
    text(' ');
    t.cleahere = true;
    text(' ');
  }
  if (s.cs1_girlid === 40 || s.cs2_girlid === 40 || s.cs3_girlid === 40 || s.cs4_girlid === 40) {
    text(' ');
    t.skyehere = true;
    text(' ');
  }
  if (s.cs1_girlid === 41 || s.cs2_girlid === 41 || s.cs3_girlid === 41 || s.cs4_girlid === 41) {
    text(' ');
    t.borsowhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 42 || s.cs2_girlid === 42 || s.cs3_girlid === 42 || s.cs4_girlid === 42) {
    text(' ');
    t.torihere = true;
    text(' ');
  }
  if (s.cs1_girlid === 45 || s.cs2_girlid === 45 || s.cs3_girlid === 45 || s.cs4_girlid === 45) {
    text(' ');
    t.staceyhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 47 || s.cs2_girlid === 47 || s.cs3_girlid === 47 || s.cs4_girlid === 47) {
    text(' ');
    t.evhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 50 || s.cs2_girlid === 50 || s.cs3_girlid === 50 || s.cs4_girlid === 50) {
    text(' ');
    t.ellenhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 213 || s.cs2_girlid === 213 || s.cs3_girlid === 213 || s.cs4_girlid === 213) {
    text(' ');
    t.arizonahere = true;
    text(' ');
  }
  if (s.cs1_girlid === 48 || s.cs2_girlid === 48 || s.cs3_girlid === 48 || s.cs4_girlid === 48) {
    text(' ');
    t.kansashere = true;
    text(' ');
  }
  if (s.cs1_girlid === 51 || s.cs2_girlid === 51 || s.cs3_girlid === 51 || s.cs4_girlid === 51) {
    text(' ');
    t.luihere = true;
    text(' ');
  }
  if (s.cs1_girlid === 53 || s.cs2_girlid === 53 || s.cs3_girlid === 53 || s.cs4_girlid === 53) {
    text(' ');
    t.gabbehere = true;
    text(' ');
  }
  if (s.cs1_girlid === 55 || s.cs2_girlid === 55 || s.cs3_girlid === 55 || s.cs4_girlid === 55) {
    text(' ');
    t.valkhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 56 || s.cs2_girlid === 56 || s.cs3_girlid === 56 || s.cs4_girlid === 56) {
    text(' ');
    t.kathere = true;
    text(' ');
  }
  if (s.cs1_girlid === 208 || s.cs2_girlid === 208 || s.cs3_girlid === 208 || s.cs4_girlid === 208) {
    text(' ');
    t.leiahere = true;
    text(' ');
  }
  if (s.cs1_girlid === 351 || s.cs2_girlid === 351 || s.cs3_girlid === 351 || s.cs4_girlid === 351) {
    text(' ');
    t.trulshere = true;
    text(' ');
  }
  if (s.cs1_girlid === 362 || s.cs2_girlid === 362 || s.cs3_girlid === 362 || s.cs4_girlid === 362) {
    text(' ');
    t.mrhelmhere = true;
    text(' ');
  }
  if (s.cs1_girlid === 214 || s.cs2_girlid === 214 || s.cs3_girlid === 214 || s.cs4_girlid === 214) {
    text(' ');
    t.mrshelmhere = true;
    text(' ');
  }
  if (s.cs1_girlid >= 1 && s.cs1_girlid <= 17 && s.cs1_aff >= 20) {
    t.gengirl = s.cs1_name;
    t.genwill = s.cs1_will;
    t.gengirlid = s.cs1_girlid;
    t.genaff = s.cs1_aff;
  }
  if (s.cs2_girlid >= 1 && s.cs2_girlid <= 17 && s.cs2_aff >= 20) {
    t.gengirl = s.cs2_name;
    t.genaff = s.cs2_aff;
    t.genwill = s.cs2_will;
    t.gengirlid = s.cs2_girlid;
  }
  if (s.cs3_girlid >= 1 && s.cs3_girlid <= 17 && s.cs3_aff >= 20) {
    t.gengirl = s.cs3_name;
    t.genaff = s.cs3_aff;
    t.genwill = s.cs3_will;
    t.gengirlid = s.cs3_girlid;
  }
  if (s.cs4_girlid >= 1 && s.cs4_girlid <= 17 && s.cs4_aff >= 20) {
    t.gengirl = s.cs4_name;
    t.genwill = s.cs4_will;
    t.genaff = s.cs4_aff;
    t.gengirlid = s.cs4_girlid;
  }
  if (s.cs3_girlid >= 18) {
    if (s.cs3_girlid !== 353) {
      t.genmerc = s.cs3_name;
    }
  }
  if (s.cs1_girlid >= 18) {
    if (s.cs1_girlid !== 353) {
      t.genmerc = s.cs1_name;
    }
  }
  if (s.cs4_girlid >= 18) {
    if (s.cs4_girlid !== 353) {
      t.genmerc = s.cs4_name;
    }
  }
  if (s.cs2_girlid >= 18) {
    if (s.cs2_girlid !== 353) {
      t.genmerc = s.cs2_name;
    }
  }
  t.ownsledge = 0;
  if (s.mcwpslot1 === 'sledge' || s.mcwpslot2 === 'sledge' || s.mcwpslot3 === 'sledge' || s.mcwpslot4 === 'sledge') {
    t.ownsledge = 1;
  }
  t.npcs = 0;
  t.okadd = false;
  for (t.testnpc of values(s.npc)) {
    text('     ');
    if (t.testnpc.state === 1) {
      text('         ');
      t.npcs += 1;
      text('     ');
    }
    text(' ');
  }
  text('  ');
  t.mcmelee = true;
  text(' ');
  t.mcm = s.mcwpslot1;
  text(' ');
  include('Mcm');
  text(' ');
  t.mcm = s.mcwpslot2;
  text(' ');
  include('Mcm');
  text(' ');
  t.mcm = s.mcwpslot3;
  text(' ');
  include('Mcm');
  text(' ');
  t.mcm = s.mcwpslot4;
  text(' ');
  include('Mcm');
  t.mclowarm = true;
  if (s.armorwear === 'wega' || s.armorwear === 'hulc') {
    text(' ');
    delete t.mclowarm;
    text(' ');
  }
  if (t.npcs <= 63) {
    t.okadd = true;
  }
  if (t.npcs <= 79 && s.bigdorms === true) {
    t.okadd = true;
  }
  if (t.npcs <= 95 && s.exhouse === true) {
    t.okadd = true;
  }
  if (t.npcs <= 127 && s.ownannex2 === true) {
    t.okadd = true;
  }
  t.okadd = setup.raanaGarrisonHasHouseSlotV1673();
}
