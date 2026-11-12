// Migrated from Twine passage "InjectFollow" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'InjectFollow', tags: ['nobr'] };

export default function p_InjectFollow() {
  if (s.foslots.slot1 >= 0) {
    text(' ');
    if (s.cs1_tempstamina > s.cs1_stamina) {
      s.cs1_tempstamina = s.cs1_stamina;
    }
    text(' ');
    if (s.cs1_health > s.cs1_maxhealth) {
      s.cs1_health = s.cs1_maxhealth;
    }
    text(' ');
    t.loadnpc = s.npc;
    text(' ');
    t.skeys = Object.keys(t.loadnpc);
    text(' ');
    s.fonpc = t.skeys[s.foslots.slot1];
    text(' ');
    t.fo1 = s.npc[s.fonpc];
    text(' ');
    t.fo1.health = s.cs1_health;
    text(' ');
    t.fo1.ranged = s.cs1_ranged;
    text(' ');
    t.fo1.toughness = s.cs1_maxhealth;
    text(' ');
    t.fo1.masterlove = s.cs1_aff;
    text(' ');
    t.fo1.melee = s.cs1_melee;
    text(' ');
    t.fo1.happiness = s.cs1_happiness;
    text(' ');
    t.fo1.str = s.cs1_str;
    text(' ');
    t.fo1.dex = s.cs1_dex;
    text(' ');
    t.fo1.tempstamina = s.cs1_tempstamina;
    text(' ');
    t.fo1.maxstamina = s.cs1_stamina;
    text(' ');
    t.fo1.build = s.cs1_build;
    text(' ');
    t.fo1.traitwarrior = s.cs1_warrior;
    text(' ');
    if (s.cs1_respect >= -10) {
      t.fo1.respect = s.cs1_respect;
    }
    text(' ');
    t.fo1.survival = s.cs1_survival;
    text(' ');
    t.fo1.traitwild = s.cs1_wildborn;
    text(' ');
    t.fo1.traitaggro = s.cs1_traitaggro;
    text(' ');
  }
  if (s.foslots.slot2 >= 0) {
    text(' ');
    if (s.cs2_tempstamina > s.cs2_stamina) {
      s.cs2_tempstamina = s.cs2_stamina;
    }
    text(' ');
    if (s.cs2_health > s.cs2_maxhealth) {
      s.cs2_health = s.cs2_maxhealth;
    }
    text(' ');
    t.loadnpc = s.npc;
    text(' ');
    t.skeys = Object.keys(t.loadnpc);
    text(' ');
    s.fonpc = t.skeys[s.foslots.slot2];
    text(' ');
    t.fo1 = s.npc[s.fonpc];
    text(' ');
    t.fo1.health = s.cs2_health;
    text(' ');
    t.fo1.toughness = s.cs2_maxhealth;
    text(' ');
    t.fo1.ranged = s.cs2_ranged;
    text(' ');
    t.fo1.masterlove = s.cs2_aff;
    text(' ');
    t.fo1.melee = s.cs2_melee;
    text(' ');
    t.fo1.happiness = s.cs2_happiness;
    text(' ');
    t.fo1.str = s.cs2_str;
    text(' ');
    t.fo1.dex = s.cs2_dex;
    text(' ');
    t.fo1.tempstamina = s.cs2_tempstamina;
    text(' ');
    t.fo1.maxstamina = s.cs2_stamina;
    text(' ');
    t.fo1.build = s.cs2_build;
    text(' ');
    t.fo1.traitwarrior = s.cs2_warrior;
    text(' ');
    if (s.cs2_respect >= -10) {
      t.fo1.respect = s.cs2_respect;
    }
    text(' ');
    t.fo1.survival = s.cs2_survival;
    text(' ');
    t.fo1.traitwild = s.cs2_wildborn;
    text(' ');
    t.fo1.traitaggro = s.cs2_traitaggro;
    text(' ');
  }
  if (s.foslots.slot3 >= 0) {
    text(' ');
    if (s.cs3_tempstamina > s.cs3_stamina) {
      s.cs3_tempstamina = s.cs3_stamina;
    }
    text(' ');
    if (s.cs3_health > s.cs3_maxhealth) {
      s.cs3_health = s.cs3_maxhealth;
    }
    text(' ');
    t.loadnpc = s.npc;
    text(' ');
    t.skeys = Object.keys(t.loadnpc);
    text(' ');
    s.fonpc = t.skeys[s.foslots.slot3];
    text(' ');
    t.fo1 = s.npc[s.fonpc];
    text(' ');
    t.fo1.health = s.cs3_health;
    text(' ');
    t.fo1.toughness = s.cs3_maxhealth;
    text(' ');
    t.fo1.ranged = s.cs3_ranged;
    text(' ');
    t.fo1.masterlove = s.cs3_aff;
    text(' ');
    t.fo1.melee = s.cs3_melee;
    text(' ');
    t.fo1.happiness = s.cs3_happiness;
    text(' ');
    t.fo1.str = s.cs3_str;
    text(' ');
    t.fo1.dex = s.cs3_dex;
    text(' ');
    t.fo1.tempstamina = s.cs3_tempstamina;
    text(' ');
    t.fo1.maxstamina = s.cs3_stamina;
    text(' ');
    t.fo1.build = s.cs3_build;
    text(' ');
    t.fo1.traitwarrior = s.cs3_warrior;
    text(' ');
    if (s.cs3_respect >= -10) {
      t.fo1.respect = s.cs3_respect;
    }
    text(' ');
    t.fo1.survival = s.cs3_survival;
    text(' ');
    t.fo1.traitwild = s.cs3_wildborn;
    text(' ');
    t.fo1.traitaggro = s.cs3_traitaggro;
    text(' ');
  }
  if (s.foslots.slot4 >= 0) {
    text(' ');
    if (s.cs4_tempstamina > s.cs4_stamina) {
      s.cs4_tempstamina = s.cs4_stamina;
    }
    text(' ');
    if (s.cs4_health > s.cs4_maxhealth) {
      s.cs4_health = s.cs4_maxhealth;
    }
    text(' ');
    t.loadnpc = s.npc;
    text(' ');
    t.skeys = Object.keys(t.loadnpc);
    text(' ');
    s.fonpc = t.skeys[s.foslots.slot4];
    text(' ');
    t.fo1 = s.npc[s.fonpc];
    text(' ');
    t.fo1.health = s.cs4_health;
    text(' ');
    t.fo1.toughness = s.cs4_maxhealth;
    text(' ');
    t.fo1.ranged = s.cs4_ranged;
    text(' ');
    t.fo1.masterlove = s.cs4_aff;
    text(' ');
    t.fo1.melee = s.cs4_melee;
    text(' ');
    t.fo1.happiness = s.cs4_happiness;
    text(' ');
    t.fo1.str = s.cs4_str;
    text(' ');
    t.fo1.dex = s.cs4_dex;
    text(' ');
    t.fo1.tempstamina = s.cs4_tempstamina;
    text(' ');
    t.fo1.maxstamina = s.cs4_stamina;
    text(' ');
    t.fo1.build = s.cs4_build;
    text(' ');
    t.fo1.traitwarrior = s.cs4_warrior;
    text(' ');
    if (s.cs4_respect >= -10) {
      t.fo1.respect = s.cs4_respect;
    }
    text(' ');
    t.fo1.survival = s.cs4_survival;
    text(' ');
    t.fo1.traitwild = s.cs4_wildborn;
    text(' ');
    t.fo1.traitaggro = s.cs4_traitaggro;
    text(' ');
  }
}
