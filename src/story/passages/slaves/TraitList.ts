// Migrated from Twine passage "TraitList".
import { random, s, t, text } from '../../api';

export const meta = { name: 'TraitList', tags: [] };

export default function p_TraitList() {
  t.ran1 = random(1, 34);
  text(' ');
  if (t.ran1 === 1 && s.traitextro >= 25 && s.girlid !== 13) {
    text('  ');
    s.traitaggro = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 2 && s.traitaggro <= 50 && s.girlid !== 2 && s.traitwarrior <= 0 && s.girlid !== 11) {
    text(' ');
    s.traitaggro = 0;
    text('  ');
  }
  text(' ');
  if (t.ran1 === 3 && s.traitpure <= 49 && s.traitfrigid <= 0 && s.virgin !== true && s.age >= 18) {
    text(' ');
    s.traitnymfo = 100;
    text(' ');
    if (s.rollme !== true) {
      text(' ');
      s.likeoral += 20;
      text(' ');
      s.likepussy += 60;
      text(' ');
      s.likeanal += 20;
      text(' ');
      s.likesadist += 15;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.ran1 === 4) {
    text(' ');
    s.traitdaddy = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 5 && s.girlid !== 13 && s.age >= 18) {
    text(' ');
    s.traitoralfix = 100;
    text(' ');
    if (s.rollme !== true) {
      text(' ');
      s.likeoral += 10;
      text(' ');
      s.aw += 5;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.ran1 === 6 && s.traitperv <= 0) {
    text(' ');
    s.traitvanilla = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 7 && s.girlid !== 4 && s.traitperv <= 0) {
    text(' ');
    s.traitshame = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 8 && s.girlid !== 13 && s.traitdom <= 50 && s.girlid !== 2) {
    text(' ');
    s.traitsub = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 9) {
    text(' ');
    s.traitsize = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 10 && s.traitvanilla <= 0 && s.traitshame <= 0 && s.traitfrigid <= 0) {
    text(' ');
    s.traitperv = 100;
    text(' ');
  }
  text('  ');
  if (t.ran1 === 12 && s.traitperv <= 0 && s.traitnymfo <= 0) {
    text(' ');
    s.traitfrigid = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 13) {
    text('   ');
  }
  text(' ');
  if (t.ran1 === 14 && s.age >= 18) {
    text(' ');
    s.traitdelicate = 100;
    text(' ');
  }
  text(' ');
  if (
    t.ran1 === 15 &&
    s.girlid !== 2 &&
    s.girlid !== 9 &&
    s.girlid !== 11 &&
    s.traitextro <= 50 &&
    s.traitaggro <= 50 &&
    s.girlid !== 16 &&
    s.traitstarlet <= 0
  ) {
    text(' ');
    s.traitextro = 0;
    text('  ');
  }
  text(' ');
  if (t.ran1 === 16) {
    text(' ');
    s.traitadvoc = 100;
    text(' ');
  }
  text(' ');
  if (
    t.ran1 === 17 &&
    s.girlid !== 3 &&
    s.girlid !== 1 &&
    s.girlid !== 5 &&
    s.girlid !== 6 &&
    s.girlid !== 7 &&
    s.girlid !== 9
  ) {
    text(' ');
    s.traitbrawler = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 18 && s.traitextro >= 50 && s.traitsub <= 50 && s.girlid !== 1 && s.girlid !== 5) {
    text(' ');
    s.traitdom = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 19 && s.traitextro >= 50) {
    text('  ');
    s.traitextro = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 20 && s.girlid !== 3) {
    text(' ');
    s.traitfem = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 21 && s.girlid !== 3) {
    text(' ');
    s.traitperf = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 22) {
    text(' ');
    s.traitjaded = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 23 && s.traitdom <= 50 && s.likesadist <= 3 && s.traitaggro <= 50) {
    text(' ');
    s.traitpure = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 24) {
    text(' ');
    s.traitnerd = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 25) {
    text(' ');
    s.traitmat = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 26) {
    text(' ');
    s.traittech = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 27 && s.traitextro >= 30) {
    text(' ');
    s.traitstarlet = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 28) {
    text(' ');
    s.traitsweet = 100;
    text(' ');
    s.aw += 5;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 31 && s.traitaggro >= 50 && s.girlid !== 5 && s.girlid !== 1) {
    text(' ');
    s.traitwarrior = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 32 && s.girlid !== 1 && s.girlid !== 5 && s.girlid !== 6) {
    text(' ');
    s.traitwild = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 33) {
    text(' ');
    s.traitwork = 100;
    text(' ');
  }
  text(' ');
  if (t.ran1 === 34 && s.traitpure !== 100 && s.traitvanilla !== 100 && s.girlid !== 16) {
    text(' ');
    s.traitpure = 0;
    text('  ');
  }
  text(' ');
  if (t.ran1 === 35 && s.traittough === 50) {
    text(' ');
    s.traittough = 15;
    text('  ');
  }
}
