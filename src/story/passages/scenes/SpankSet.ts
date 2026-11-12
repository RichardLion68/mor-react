// Migrated from Twine passage "SpankSet" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'SpankSet', tags: ['nobr'] };

export default function p_SpankSet() {
  if (s.spankwho === 1) {
    text(' ');
    if (s.justspanked >= 1 || s.action5 === true || t.suggopen === true) {
      text(' ');
      if (s.tempstamina_l >= 1) {
        s.tempstamina -= s.tempstamina_l;
      }
      text(' ');
      if (s.arousal_l >= 1) {
        s.arousal -= s.arousal_l;
        s.lasttest = true;
      }
      text(' ');
      if (s.health_l >= 1) {
        s.health -= s.health_l;
      }
      text(' ');
      if (s.masterlove_l >= 1) {
        s.masterlove -= s.masterlove_l;
      }
      text(' ');
      if (s.scarefactor_l >= 1) {
        s.scarefactor += s.scarefactor_l;
      }
      text(' ');
      if (s.defcount_l >= 1) {
        s.defcount -= s.defcount_l;
      }
      text(' ');
      if (s.arousal_r >= 1) {
        s.arousal += s.arousal_r;
      }
      text(' ');
      if (s.likesadist_r >= 1) {
        s.likesadist += s.likesadist_r;
      }
      text(' ');
      if (s.pain_r >= 1) {
        s.pain += s.pain_r;
      }
      text(' ');
      if (s.humiliation_r >= 1) {
        s.humiliation += s.humiliation_r;
      }
      text(' ');
      if (s.spankmarks_r >= 1) {
        s.spankmarks += s.spankmarks_r;
      }
      text(' ');
      if (s.willpower_l >= 1) {
        s.willpower -= s.willpower_l;
      }
      text(' ');
    }
    text(' ');
    if (s.pantiesrem === true) {
      s.panties = 0;
    }
    text(' ');
    t.girlname = s.girlname;
    text(' ');
    t.masterlove = s.masterlove;
    text(' ');
    t.likesadist = s.likesadist;
    text(' ');
    t.tempstamina = s.tempstamina;
    text(' ');
    t.willpower = s.willpower;
    text(' ');
    t.pain = s.pain;
    text(' ');
    t.defcount = s.defcount;
    text(' ');
    t.arousal = s.arousal;
    text(' ');
    t.humiliation = s.humiliation;
    text(' ');
    t.pussywear = s.pussywear;
    text(' ');
    t.oralwear = s.oralwear;
    text(' ');
    t.analwear = s.analwear;
    text(' ');
    t.masterlove = s.masterlove;
    text(' ');
    t.avatarunc = s.avatarunc;
    text(' ');
    t.panties = s.panties;
    text(' ');
    t.spankmarks = s.spankmarks;
    text(' ');
    t.girlid = s.girlid;
    text(' ');
    t.traitperv = s.traitperv;
    text(' ');
    t.callname = s.callname;
    text(' ');
    t.traitrel = s.traitrel;
    text(' ');
    t.afraid = s.afraid;
    text(' ');
    t.scarefactor = s.scarefactor;
    text(' ');
    t.body = s.body;
    text(' ');
    t.happiness = s.happiness;
    text(' ');
    t.tempstamina = s.tempstamina;
    text(' ');
    t.maxstamina = s.maxstamina;
    text(' ');
    t.traittough = s.traittough;
    text(' ');
    t.nipplewear = s.nipplewear;
    text(' ');
  }
  if (s.spankwho === 2) {
    text(' ');
    if (s.justspanked >= 1 || s.action5 === true || t.suggopen === true) {
      text(' ');
      if (s.tempstamina_l >= 1) {
        s.w_tempstamina -= s.tempstamina_l;
      }
      text(' ');
      if (s.arousal_l >= 1) {
        s.w_arousal -= s.arousal_l;
      }
      text(' ');
      if (s.health_l >= 1) {
        s.w_health -= s.health_l;
      }
      text(' ');
      if (s.defcount_l >= 1) {
        s.w_defcount -= s.defcount_l;
      }
      text(' ');
      if (s.masterlove_l >= 1) {
        s.w_masterlove -= s.masterlove_l;
      }
      text(' ');
      if (s.scarefactor_l >= 1) {
        s.w_scarefactor += s.scarefactor_l;
      }
      text(' ');
      if (s.willpower_l >= 1) {
        s.w_willpower -= s.willpower_l;
      }
      text(' ');
      if (s.arousal_r >= 1) {
        s.w_arousal += s.arousal_r;
      }
      text(' ');
      if (s.likesadist_r >= 1) {
        s.w_likesadist += s.likesadist_r;
      }
      text(' ');
      if (s.pain_r >= 1) {
        s.pain += s.w_pain_r;
      }
      text(' ');
      if (s.humiliation_r >= 1) {
        s.w_humiliation += s.humiliation_r;
      }
      text(' ');
      if (s.spankmarks_r >= 1) {
        s.w_spankmarks += s.spankmarks_r;
      }
      text(' ');
    }
    text(' ');
    if (s.pantiesrem === true) {
      s.w_panties = 0;
    }
    text(' ');
    t.girlname = s.w_girlname;
    text(' ');
    t.masterlove = s.w_masterlove;
    text(' ');
    t.likesadist = s.w_likesadist;
    text(' ');
    t.tempstamina = s.w_tempstamina;
    text(' ');
    t.willpower = s.w_willpower;
    text(' ');
    t.pain = s.w_pain;
    text(' ');
    t.arousal = s.w_arousal;
    text(' ');
    t.defcount = s.w_defcount;
    text(' ');
    t.humiliation = s.w_humiliation;
    text(' ');
    t.pussywear = s.w_pussywear;
    text(' ');
    t.oralwear = s.w_oralwear;
    text(' ');
    t.analwear = s.w_analwear;
    text(' ');
    t.masterlove = s.w_masterlove;
    text(' ');
    t.avatarunc = s.w_avatarunc;
    text(' ');
    t.panties = s.w_panties;
    text(' ');
    t.spankmarks = s.w_spankmarks;
    text(' ');
    t.girlid = s.w_girlid;
    text(' ');
    t.traitperv = s.w_traitperv;
    text(' ');
    t.callname = s.w_callname;
    text(' ');
    t.traitrel = s.w_traitrel;
    text(' ');
    t.afraid = s.w_afraid;
    text(' ');
    t.scarefactor = s.w_scarefactor;
    text(' ');
    t.body = s.w_body;
    text(' ');
    t.happiness = s.w_happiness;
    text(' ');
    t.tempstamina = s.w_tempstamina;
    text(' ');
    t.maxstamina = s.w_maxstamina;
    text(' ');
    t.traittough = s.w_traittough;
    text(' ');
    t.nipplewear = s.w_nipplewear;
    text(' ');
  }
  delete s.tempstamina_l;
  delete s.arousal_l;
  delete s.health_l;
  delete s.arousal_r;
  delete s.likesadist_r;
  delete s.pain_r;
  delete s.humiliation_r;
  delete s.defcount_l;
  delete s.spankmarks_r;
  delete s.masterlove_l;
  delete s.scarefactor_l;
  delete s.willpower_l;
  s.action5 = false;
  if (s.defcount <= 0) {
    s.defcount = 0;
  }
  if (s.w_defcount <= 0) {
    s.w_defcount = 0;
  }
}
