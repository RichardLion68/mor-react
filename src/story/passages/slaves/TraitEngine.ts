// Migrated from Twine passage "TraitEngine".
import { either, include, s, t, text } from '../../api';

export const meta = { name: 'TraitEngine', tags: [] };

export default function p_TraitEngine() {
  s.traitnymfo = 0;
  text(' ');
  s.traitdaddy = 0;
  text(' ');
  s.traitoralfix = 0;
  text(' ');
  s.traitvanilla = 0;
  text(' ');
  s.traitshame = 50;
  text(' ');
  s.traitsub = 0;
  text(' ');
  s.traitsize = 0;
  text(' ');
  s.traitperv = 0;
  text(' ');
  s.traitfrigid = 0;
  text(' ');
  s.traitpure = 50;
  text(' ');
  s.traitdelicate = 0;
  text(' ');
  s.traitadvoc = 0;
  text(' ');
  s.traitbrawler = 0;
  text(' ');
  s.traitdom = 0;
  text(' ');
  s.traitextro = 30;
  text(' ');
  s.traitfem = 0;
  text(' ');
  s.traitperf = 50;
  text(' ');
  s.traitjaded = 0;
  text(' ');
  s.traitnerd = 0;
  text(' ');
  s.traitaggro = 50;
  text(' ');
  s.traitmat = 0;
  text(' ');
  s.traitstarlet = 0;
  text(' ');
  s.traitsweet = 50;
  text(' ');
  s.traittech = 0;
  text(' ');
  s.traittough = 50;
  text(' ');
  s.traitwarrior = 0;
  text(' ');
  s.traitwild = 0;
  text(' ');
  s.traitwork = 0;
  text(' ');
  s.traitatt = 0;
  text(' ');
  s.traitscav = 0;
  text(' ');
  s.traitammo = 0;
  text(' ');
  s.traitmental = 0;
  text(' ');
  s.traitcrack = 0;
  text(' ');
  s.traitrel = either(0, 0, 0, 2, 2, 2, 4, 5, 6, 0, 7, 8);
  text(' ');
  if (s.girlid === 1) {
    text(' ');
    s.traitrel = 2;
    text(' ');
    s.traitaggro = 0;
    text(' ');
    s.traitextro = 0;
    text(' ');
    s.traitvanilla = 100;
    text(' ');
    s.traitdelicate = 100;
    text(' ');
    s.traitdaddy = 100;
    text(' ');
    s.traittough = 15;
    text(' ');
  }
  text(' ');
  if (s.girlid === 2) {
    text(' ');
    s.traitrel = 0;
    text(' ');
    s.traitfrigid = 100;
    text(' ');
    s.traitadvoc = 100;
    text(' ');
    s.traitfem = 100;
    text(' ');
    s.traittough = 75;
    text(' ');
    s.traitpure = 0;
    text(' ');
    s.health = 75;
    text(' ');
    s.traitwarrior = 90;
    text(' ');
  }
  text(' ');
  if (s.girlid === 3) {
    text(' ');
    s.traitperf = 100;
    text(' ');
    s.traitsweet = 100;
    text(' ');
    s.traitwork = 100;
    text(' ');
    s.traitsize = 100;
    text(' ');
    s.traitsub = 100;
    text(' ');
    s.traitrel = 5;
    text(' ');
  }
  text(' ');
  if (s.girlid === 4) {
    text(' ');
    s.traitfrigid = 100;
    text(' ');
    s.traitadvoc = 100;
    text(' ');
    s.traitwild = 100;
    text(' ');
    s.traitrel = 6;
    text(' ');
  }
  text(' ');
  if (s.girlid === 5) {
    text(' ');
    s.traitsub = 100;
    text(' ');
    s.traitfrigid = 100;
    text(' ');
    s.traitjaded = 100;
    text(' ');
    s.traitmat = 100;
    text(' ');
  }
  text(' ');
  if (s.girlid === 6) {
    text(' ');
    s.traitrel = 0;
    text(' ');
    s.traitextro = 100;
    text(' ');
    s.traitdaddy = 100;
    text(' ');
  }
  text(' ');
  if (s.girlid === 7) {
    text(' ');
    s.traitnerd = 100;
    text(' ');
    s.traitshame = 100;
    text(' ');
  }
  text(' ');
  if (s.girlid === 8) {
    text(' ');
    s.traitextro = 100;
    text(' ');
    s.traitstarlet = 100;
    text(' ');
    s.traitdaddy = 100;
    text(' ');
    s.av_dancing += 10;
    text(' ');
    s.traitrel = 2;
    text(' ');
  }
  text(' ');
  if (s.girlid === 9) {
    text(' ');
    s.traitdom = 100;
    text(' ');
    s.traitjaded = 100;
    text(' ');
    s.traitmat = 100;
    text(' ');
    s.traitatt = 100;
    text(' ');
    s.health = 75;
    text(' ');
  }
  text(' ');
  if (s.girlid === 10) {
    text(' ');
    s.traitrel = 0;
    text(' ');
    s.traitjaded = 100;
    text(' ');
    s.traitnerd = 100;
    text(' ');
    s.traitvanilla = 100;
    text(' ');
  }
  text(' ');
  if (s.girlid === 11) {
    text(' ');
    s.traitrel = 7;
    text(' ');
    s.traitfem = 100;
    text(' ');
    s.traittough = 100;
    text(' ');
    s.traitjaded = 100;
    text(' ');
    s.traitadvoc = 100;
    text(' ');
    s.health = 100;
    text(' ');
  }
  text(' ');
  if (s.girlid === 12) {
    text(' ');
    s.traitvanilla = 100;
    text(' ');
    s.traitperf = 100;
    text(' ');
    s.traitaggro = 0;
    text(' ');
  }
  text(' ');
  if (s.girlid === 13) {
    text(' ');
    s.traitvanilla = 100;
    text(' ');
    s.traitpure = 100;
    text(' ');
    s.traitjaded = 100;
    text(' ');
    s.traitrel = 7;
    text(' ');
  }
  text(' ');
  if (s.girlid === 15) {
    text(' ');
    s.traitperv = 100;
    text(' ');
    s.traitnymfo = 100;
    text(' ');
    s.traitjaded = 100;
    text(' ');
  }
  text(' ');
  if (s.girlid === 16) {
    text(' ');
    s.traitrel = 2;
    text(' ');
    s.traitdaddy = 100;
    text(' ');
    s.traitperv = 100;
    text(' ');
    s.traitjaded = 100;
    text(' ');
  }
  text(' ');
  if (s.girlid === 17) {
    text(' ');
    s.traitrel = 8;
    text(' ');
    s.traitmat = 100;
    text(' ');
    s.traitjaded = 100;
    text(' ');
  }
  text('  ');
  if (s.girlid <= 99 && s.girlid !== 39) {
    text(' ');
    if (s.girlid !== 1 && s.girlid !== 2 && s.girlid !== 12) {
      include('TraitList');
    }
    text(' ');
    include('TraitList');
    text(' ');
    include('TraitList');
    text(' ');
    include('TraitList');
    text(' ');
  }
  text('  ');
  if (s.girlid >= 100) {
    text(' ');
    if (s.adisplay <= 119) {
      text(' ');
      s.traittough = 10;
      text(' ');
      s.health = 25;
      text(' ');
    }
    text(' ');
    if (s.aback === 3 || s.aback === 4) {
      text(' ');
      s.traitwild = 100;
      text(' ');
    }
    text(' ');
    if (s.girlid === 146) {
      text(' ');
      s.traitsweet = 100;
      text(' ');
    }
    text(' ');
    if (s.aback === 14 || s.girlid === 128) {
      text(' ');
      s.traitwarrior = 90;
      text(' ');
      if (s.girlid === 128) {
        s.traitbrawler = 90;
      }
      text(' ');
      s.traittough = 75;
      text(' ');
      s.health = 75;
      text(' ');
      s.av_str += 20;
      text(' ');
    }
    text(' ');
    if (s.girlid === 201) {
      text(' ');
      s.traittough = 75;
      text(' ');
      s.health = 75;
      text(' ');
    }
    text(' ');
    if (s.girlid === 206) {
      text(' ');
      s.traittough = 75;
      text(' ');
      s.health = 75;
      text(' ');
      s.traitbrawler = 100;
      text(' ');
      s.traitjaded = 90;
      text(' ');
    }
    text(' ');
    if (s.girlid === 207) {
      text(' ');
      s.traittough = 100;
      text(' ');
      s.health = 100;
      text(' ');
      s.traitbrawler = 100;
      text(' ');
      s.traitwarrior = 90;
      text(' ');
      s.traitjaded = 90;
      text(' ');
    }
    text(' ');
    if (s.girlid === 208) {
      text(' ');
      s.traitnymfo = 100;
      text(' ');
      s.traitperv = 100;
      text(' ');
      s.traitsub = 100;
      text(' ');
      s.traitjaded = 90;
      text(' ');
    }
    text(' ');
    if (s.girlid === 210) {
      text(' ');
      s.traitvanilla = 100;
      text(' ');
      s.traitjaded = 90;
      text(' ');
      s.traitperf = 100;
      text(' ');
    }
    text(' ');
    if (s.aback === 15) {
      s.traitwarrior = 90;
    }
    text(' ');
    if (s.aback === 16) {
      s.traitwarrior = 90;
    }
    text('  ');
    if (s.techer === true) {
      text(' ');
      s.traittech = 100;
      text(' ');
      delete s.techer;
      text(' ');
    }
    text(' ');
    if (s.aback === 17 || s.aback === 18) {
      text(' ');
      s.traitbrawler = 90;
      text(' ');
      s.traitpure = 10;
      text(' ');
    }
    text(' ');
    if (s.kind <= 9) {
      s.traitpure = 0;
    }
    text(' ');
    if (s.aback1 <= 2 || s.aback2 <= 2) {
      s.traitjaded = 100;
    }
    text(' ');
    if (s.aback === 44) {
      text(' ');
      s.traitpure = 5;
      text(' ');
    }
    text(' ');
    if (s.girlid !== 208) {
      text(' ');
      include('TraitList');
      text(' ');
      include('TraitList');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.girlid === 210) {
    text('  ');
    s.traitrel = 5;
    text(' ');
  }
  text(' ');
  if (s.girlid === 128 || s.girlid === 156) {
    text('  ');
    s.traitrel = 4;
    text(' ');
  }
  text(' ');
  if (s.girlid === 203 || s.girlid === 150 || s.girlid === 149) {
    text('  ');
    s.traitrel = 9;
    text(' ');
  }
  text(' ');
  if (s.girlid === 115 || s.girlid === 114) {
    text('  ');
    s.traitrel = 10;
    text(' ');
  }
  text(' ');
  if (s.girlid === 209) {
    text('  ');
    s.traitrel = 8;
    text(' ');
  }
  text(' ');
  if (s.adoraspec === true && s.adisplay === 212) {
    text(' ');
    s.traitwork = 100;
    text(' ');
    s.traitsub = 100;
    text(' ');
    s.traitperf = 100;
    text(' ');
    delete s.adoraspec;
    text(' ');
  }
  text(' ');
  t.testingadd2 = s.girlname;
  text('  ');
  if (s.girlid >= 300) {
    text(' ');
    s.traitsub = 0;
    text(' ');
  }
}
