// Migrated from Twine passage "TakenSl" (tags: nobr).
import { either, el, html, include, print, random, s, setup, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'TakenSl', tags: ['nobr'] };

export default function p_TakenSl() {
  t.testage = s.aage;
  if (s.state === 0) {
    html(' <strong>ENGINE EXECUTED:</strong> TakenSl. <br>');
  }
  text(' ');
  if (s.taken === undefined) {
    text(' ');
    s.taken = {
      slot1: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1, id: 1 },
      slot2: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1, id: 1 },
      slot3: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1, id: 1 },
      slot4: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1, id: 1 },
      slot5: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1, id: 1 },
      slot6: { state: 0, name: 'Lovisa', age: 18, will: 50, comb: 45, wear: 5, body: 1, id: 1 },
    };
    text(' ');
  }
  text('  ');
  if (s.slavecalc === undefined) {
    text(' ');
    s.takewill = random(0, 80);
    text(' ');
    s.takewear = random(0, 50);
    text(' ');
    s.takecomb = random(5, 70);
    text(' ');
    s.takeage = random(18, 25);
    text(' ');
    s.takebody = random(1, 4);
    text(' ');
    s.takeid = random(1, 4);
    text(' ');
    if (s.combat === 131) {
      s.takeid = 138;
      s.takewill = random(40, 75);
      s.takecomb = 20;
      s.takebody = 2;
      s.takeage = 18;
    }
    text(' ');
    if (s.combat === 136 && s.takeslaves === 1) {
      s.takeid = 128;
      s.takewill = random(40, 75);
      s.takecomb = 10;
      s.takebody = 2;
      s.takeage = 19;
    }
    text('  ');
    if (s.combat === 76 && s.takeslaves === 1) {
      text(' ');
      s.takewill = -20;
      text(' ');
      s.takecomb = 20;
      text(' ');
      s.takebody = 2;
      text(' ');
      s.takeage = 19;
      text(' ');
      s.takewear = 80;
      text(' ');
    }
    text(' ');
    s.slavecalc = 1;
    text(' ');
  }
  text(' ');
  if (s.takeslaves >= 1) {
    text(' ');
    include('RanGirl');
    text(' ');
    t.name = 'Captured girl';
    text(' ');
    if (s.dd === 1) {
      text(' ');
      if (s.capfemaleid[s.capind1] >= 1) {
        s.takeid = s.capfemaleid[s.capind1];
      }
      text(' ');
    }
    text('   ');
    if (s.takeslaves >= 2) {
      text(' ');
      if (s.dd === 1) {
        text(' ');
        t.name = s.capnamemale[s.capind2];
        text(' ');
        s.takeid = s.capmaleid[s.capind2];
        text(' ');
        t.carryname = t.name;
        text(' ');
      } else {
        text(' ');
        t.name = s.capnamemale;
        text(' ');
        s.takeid = s.capmaleid;
        text(' ');
      }
      text('  ');
      if (s.takeid === 375) {
        t.name = 'Ronan Harker';
      }
      text(' ');
      s.takebody = 6;
      text(' ');
      s.avalue = 5;
      text(' ');
      s.takeage = random(19, 35);
      text(' ');
      if (s.takeid === 17) {
        s.takeage = random(24, 35);
      }
      text(' ');
      if (s.takeid === 18) {
        s.takeage = 32;
        s.takecomb = 100;
      }
      text(' ');
      if (s.takeid === 350) {
        s.takeage = 35;
        s.takecomb = 100;
      }
      text(' ');
      if (s.takeid === 351) {
        s.takeage = 32;
        s.takecomb = 80;
      }
      text(' ');
      if (s.takeid === 354) {
        s.takeage = 40;
      }
      text(' ');
      if (s.takeid === 355) {
        s.takeage = 37;
      }
      text(' ');
      if (s.takeid === 356) {
        s.takeage = 40;
      }
      text(' ');
      if (s.takeid === 357) {
        s.takeage = 18;
      }
      text(' ');
      if (s.takeid === 359) {
        s.takeage = 68;
      }
      text(' ');
      if (s.takeid === 360) {
        s.takeage = 40;
      }
      text(' ');
      if (s.takeid === 361) {
        s.takeage = 40;
      }
      text(' ');
      if (s.takeid === 363) {
        s.takeage = 55;
      }
      text(' ');
      if (s.takeid === 366) {
        s.takeage = 59;
      }
      text(' ');
      if (s.takeid === 367) {
        s.takeage = 29;
      }
      text(' ');
      if (s.takeid === 368) {
        s.takeage = 27;
      }
      text(' ');
      if (s.takeid === 369) {
        s.takeage = 12;
      }
      text(' ');
      if (s.takeid === 370) {
        s.takeage = 42;
      }
      text(' ');
      if (s.combat === 140) {
        s.takeage = 52;
      }
      text('  ');
      if (s.takeid === 365) {
        text(' ');
        s.takewill += 20;
        text(' ');
        s.takecomb = 100;
        text(' ');
        s.takebody = 6;
        text(' ');
        s.takeage = 32;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.dd === 1) {
      text(' ');
      if (s.takeslaves === 1) {
        text('   ');
        if (s.takeid === 372) {
          text(' ');
          t.md = setup.raanaMerchantDaughterProfileV1608();
          text(' ');
          t.name = 'Rescued girl';
          text(' ');
          s.takewear = 1;
          text(' ');
          s.takewill = t.md.willpower;
          text(' ');
          s.takecomb = t.md.melee;
          text(' ');
          s.takebody = t.md.body;
          text(' ');
          s.takeage = 14;
          text(' ');
        }
        text('  ');
        if (s.takeid === 376) {
          text(' ');
          t.vera = setup.raanaVeraKestrelV1617();
          text(' ');
          t.name = 'Vera Kestrel';
          text(' ');
          s.takewear = 0;
          s.takewill = t.vera.stats.willpower;
          text(' ');
          s.takecomb = t.vera.stats.ranged;
          s.takebody = t.vera.body;
          s.takeage = t.vera.age;
          text(' ');
        }
        text('  ');
        if (s.takeid === 371) {
          text(' ');
          t.ft = setup.raanaNeighborFirstTitanV1606();
          text(' ');
          t.name = 'Lara Veyr';
          text(' ');
          s.takewear = 0;
          text(' ');
          s.takewill = t.ft.willpower;
          text(' ');
          s.takecomb = t.ft.melee;
          text(' ');
          s.takebody = 2;
          text(' ');
          s.takeage = t.ft.age;
          text(' ');
        }
        text(' ');
        if (s.takeid === 203) {
          text('  ');
          t.name = s.capnamefemale[s.capind1];
          text(' ');
          s.takewear = 0;
          text(' ');
          s.takecomb = 80;
          text(' ');
          s.takewill = 80;
          text(' ');
          s.takeage = 25;
          text(' ');
        }
        text(' ');
        if (s.takeid === 202) {
          text('  ');
          t.name = s.capnamefemale[s.capind1];
          text(' ');
          s.takewear = 0;
          text(' ');
        }
        text(' ');
        if (s.takeid === 138) {
          text('  ');
          t.name = s.capnamefemale[s.capind1];
          text(' ');
          s.takewear = 40;
          text(' ');
          s.takewill = random(40, 75);
          text(' ');
          s.takecomb = 20;
          text(' ');
          s.takebody = 2;
          text(' ');
          s.takeage = 18;
          text(' ');
        }
        text(' ');
        if (s.takeid === 137) {
          text('  ');
          s.takewill = random(40, 60);
          text(' ');
          s.takecomb = 30;
          text(' ');
          s.takewear = 0;
          text(' ');
        }
        text(' ');
        if (s.takeid === 206) {
          text('  ');
          t.name = s.capnamefemale[s.capind1];
          text(' ');
          s.takewill = random(40, 60);
          text(' ');
          s.takecomb = 60;
          text(' ');
          s.takewear = 0;
          text(' ');
        }
        text(' ');
        if (s.takeid === 211) {
          text('  ');
          t.name = s.capnamefemale[s.capind1];
          text(' ');
          s.takewill = random(70, 80);
          text(' ');
          s.takecomb = 60;
          text(' ');
          s.takewear = 0;
          text(' ');
          s.takebody = 2;
          text(' ');
          s.takeage = 21;
          text(' ');
        }
        text(' ');
        if (s.takeid === 207) {
          text('  ');
          s.takewill = random(60, 70);
          text(' ');
          s.takecomb = 90;
          text(' ');
          s.takewear = 0;
          text(' ');
          s.takebody = 4;
          text('  ');
          s.takeage = 27;
          text(' ');
          t.name = 'Kaedra';
          text(' ');
        }
        text(' ');
        if (s.takeid === 213) {
          text('  ');
          t.name = s.capnamefemale[s.capind1];
          text(' ');
          s.takewear = 0;
          text(' ');
          s.takewill = random(40, 75);
          text(' ');
          s.takebody = 2;
          text(' ');
          s.takeage = 21;
          text(' ');
        }
        text(' ');
        if (s.takeid === 219) {
          text('  ');
          t.name = 'Rosena';
          text(' ');
          s.takewear = 0;
          text(' ');
          s.takebody = 2;
          text(' ');
          s.takeage = 21;
          text(' ');
        }
        text('  ');
        if (s.combat === 102) {
          text(' ');
          s.takewear = 50;
          text(' ');
          s.takewill = 0;
          text(' ');
          s.takecomb = 15;
          text(' ');
        }
        text(' ');
        if (s.combat === 141) {
          text(' ');
          s.takewill = random(40, 60);
          text(' ');
          s.takecomb = 27;
          text(' ');
          s.takewear = 50;
          text(' ');
          s.takebody = 2;
          text(' ');
        }
        text(' ');
        if (s.combat === 76) {
          text('  ');
          s.takewill = -20;
          text(' ');
          s.takecomb = 20;
          text(' ');
          s.takebody = 2;
          text(' ');
          s.takeage = 19;
          text(' ');
          s.takewear = 80;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    } else {
      text(' ');
      if (s.combat === 99 && s.takeslaves === 1) {
        text(' ');
        t.name = 'Akari Ito';
        text(' ');
        s.takewear = 0;
        text(' ');
        s.takeid = 203;
        text('  ');
        s.takecomb = 80;
        text(' ');
        s.takewill = 80;
        text(' ');
        s.takeage = 25;
        text(' ');
      }
      text(' ');
      if (s.combat === 102 && s.takeslaves === 1) {
        text(' ');
        s.takewear = 50;
        text(' ');
        s.takewill = 0;
        text(' ');
        s.takecomb = 15;
        text(' ');
      }
      text(' ');
      if (s.combat === 131 && s.takeslaves === 1) {
        text(' ');
        t.name = 'Mae';
        text(' ');
        s.takewear = 40;
        text(' ');
      }
      text(' ');
      if (s.combat === 109 && s.takeslaves === 1) {
        text(' ');
        t.name = 'Talika';
        text(' ');
        s.takewear = 0;
        text(' ');
        s.takeid = 202;
        text(' ');
      }
      text(' ');
      if (s.combat === 136 && s.takeslaves === 1) {
        text(' ');
        t.name = 'VALKYRIA';
        text(' ');
        s.takewear = 0;
        text(' ');
        s.takecomb = 55;
        text(' ');
        s.takebody = 3;
        text(' ');
        s.takewill = random(40, 60);
        text(' ');
      }
      text(' ');
      if (s.combat === 137 && s.takeslaves === 1) {
        text(' ');
        s.takewill = random(40, 60);
        text(' ');
        s.takecomb = 30;
        text(' ');
        s.takewear = 0;
        text(' ');
        s.takeid = 137;
        text('  ');
      }
      text(' ');
      if (s.combat === 141 && s.takeslaves === 1) {
        text(' ');
        s.takewill = random(40, 60);
        text(' ');
        s.takecomb = 27;
        text(' ');
        s.takewear = 50;
        text(' ');
        s.takebody = 2;
        text(' ');
      }
      text(' ');
      if (s.combat === 147 && s.takeslaves === 1) {
        text(' ');
        t.name = 'Zenobia';
        text(' ');
        s.takewill = random(40, 60);
        text(' ');
        s.takecomb = 60;
        text(' ');
        s.takewear = 0;
        text(' ');
        s.takeid = 206;
        text('  ');
      }
      text(' ');
      if (s.combat === 163 && s.takeslaves === 1) {
        text(' ');
        t.name = 'Little';
        text(' ');
        s.takewill = random(70, 80);
        text(' ');
        s.takecomb = 60;
        text(' ');
        s.takewear = 0;
        text(' ');
        s.takeid = 211;
        text('  ');
        s.takebody = 2;
        text(' ');
        s.takeage = 21;
        text(' ');
      }
      text(' ');
      if (s.combat === 154 && s.takeslaves === 1) {
        text(' ');
        s.takewill = random(60, 70);
        text(' ');
        s.takecomb = 90;
        text(' ');
        s.takewear = 0;
        text(' ');
        s.takeid = 207;
        text('  ');
        s.takebody = 4;
        text('  ');
        s.takeage = 27;
        text(' ');
      }
      text('  ');
      if (s.combat === 90) {
        text(' ');
        t.name = 'Mr. Hemmel';
        text(' ');
        s.takewill = random(70, 80);
        text(' ');
        s.takecomb = 60;
        text(' ');
        s.takewear = 0;
        text(' ');
        s.takeid = 456;
        text('  ');
        s.takebody = 7;
        text(' ');
        s.takeage = 41;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.taken.slot1.state === 0) {
      text(' ');
      s.taken.slot1.state = 1;
      text(' ');
      s.taken.slot1.name = t.name;
      text(' ');
      s.taken.slot1.age = s.takeage;
      text(' ');
      s.taken.slot1.will = s.takewill;
      text(' ');
      s.taken.slot1.comb = s.takecomb;
      text(' ');
      s.taken.slot1.wear = s.takewear;
      text(' ');
      s.taken.slot1.body = s.takebody;
      text(' ');
      s.taken.slot1.id = s.takeid;
      text(' ');
      if (s.combat >= 44 && s.combat <= 48) {
        s.taken.slot1.raanaCompany = 'Urban Titans';
      } else {
        s.taken.slot1.raanaCompany = null;
      }
      text('  ');
      if (
        (s.combat === 44 ||
          s.combat === 45 ||
          s.combat === 46 ||
          s.combat === 48 ||
          s.combat === 92 ||
          s.combat === 93 ||
          s.combat === 94) &&
        s.takeslaves === 2
      ) {
        text(' ');
        s.taken.slot1.raanaTitanAddictionV1658 = setup.raanaTitanReadCaptureV1658(s.dd, s.capind2);
        text(' ');
      } else if (
        s.combat === 44 ||
        s.combat === 45 ||
        s.combat === 46 ||
        s.combat === 48 ||
        s.combat === 92 ||
        s.combat === 93 ||
        s.combat === 94
      ) {
        if (s.takeslaves === 1) {
          s.taken.slot1.raanaTitanAddictionV1658 = setup.raanaTitanReadFemaleCaptureV1669(s.dd, s.capind1);
        } else {
          s.taken.slot1.raanaTitanAddictionV1658 = null;
        }
      } else {
        s.taken.slot1.raanaTitanAddictionV1658 = null;
      }
      text(' ');
      t.stop = true;
      text(' ');
    }
    text(' ');
    if (s.taken.slot2.state === 0 && t.stop !== true) {
      text(' ');
      s.taken.slot2.state = 1;
      text(' ');
      s.taken.slot2.name = t.name;
      text(' ');
      s.taken.slot2.age = s.takeage;
      text(' ');
      s.taken.slot2.will = s.takewill;
      text(' ');
      s.taken.slot2.comb = s.takecomb;
      text(' ');
      s.taken.slot2.wear = s.takewear;
      text(' ');
      s.taken.slot2.body = s.takebody;
      text(' ');
      s.taken.slot2.id = s.takeid;
      text(' ');
      if (s.combat >= 44 && s.combat <= 48) {
        s.taken.slot2.raanaCompany = 'Urban Titans';
      } else {
        s.taken.slot2.raanaCompany = null;
      }
      text(' ');
      if (
        (s.combat === 44 ||
          s.combat === 45 ||
          s.combat === 46 ||
          s.combat === 48 ||
          s.combat === 92 ||
          s.combat === 93 ||
          s.combat === 94) &&
        s.takeslaves === 2
      ) {
        text(' ');
        s.taken.slot2.raanaTitanAddictionV1658 = setup.raanaTitanReadCaptureV1658(s.dd, s.capind2);
        text(' ');
      } else if (
        s.combat === 44 ||
        s.combat === 45 ||
        s.combat === 46 ||
        s.combat === 48 ||
        s.combat === 92 ||
        s.combat === 93 ||
        s.combat === 94
      ) {
        if (s.takeslaves === 1) {
          s.taken.slot2.raanaTitanAddictionV1658 = setup.raanaTitanReadFemaleCaptureV1669(s.dd, s.capind1);
        } else {
          s.taken.slot2.raanaTitanAddictionV1658 = null;
        }
      } else {
        s.taken.slot2.raanaTitanAddictionV1658 = null;
      }
      text(' ');
      t.stop = true;
      text(' ');
    }
    text(' ');
    if (s.taken.slot3.state === 0 && t.stop !== true) {
      text(' ');
      s.taken.slot3.state = 1;
      text(' ');
      s.taken.slot3.name = t.name;
      text(' ');
      s.taken.slot3.age = s.takeage;
      text(' ');
      s.taken.slot3.will = s.takewill;
      text(' ');
      s.taken.slot3.comb = s.takecomb;
      text(' ');
      s.taken.slot3.wear = s.takewear;
      text(' ');
      s.taken.slot3.body = s.takebody;
      text(' ');
      s.taken.slot3.id = s.takeid;
      text(' ');
      if (s.combat >= 44 && s.combat <= 48) {
        s.taken.slot3.raanaCompany = 'Urban Titans';
      } else {
        s.taken.slot3.raanaCompany = null;
      }
      text(' ');
      if (
        (s.combat === 44 ||
          s.combat === 45 ||
          s.combat === 46 ||
          s.combat === 48 ||
          s.combat === 92 ||
          s.combat === 93 ||
          s.combat === 94) &&
        s.takeslaves === 2
      ) {
        text(' ');
        s.taken.slot3.raanaTitanAddictionV1658 = setup.raanaTitanReadCaptureV1658(s.dd, s.capind2);
        text(' ');
      } else if (
        s.combat === 44 ||
        s.combat === 45 ||
        s.combat === 46 ||
        s.combat === 48 ||
        s.combat === 92 ||
        s.combat === 93 ||
        s.combat === 94
      ) {
        if (s.takeslaves === 1) {
          s.taken.slot3.raanaTitanAddictionV1658 = setup.raanaTitanReadFemaleCaptureV1669(s.dd, s.capind1);
        } else {
          s.taken.slot3.raanaTitanAddictionV1658 = null;
        }
      } else {
        s.taken.slot3.raanaTitanAddictionV1658 = null;
      }
      text(' ');
      t.stop = true;
      text(' ');
    }
    text(' ');
    if (s.taken.slot4.state === 0 && t.stop !== true) {
      text(' ');
      s.taken.slot4.state = 1;
      text(' ');
      s.taken.slot4.name = t.name;
      text(' ');
      s.taken.slot4.age = s.takeage;
      text(' ');
      s.taken.slot4.will = s.takewill;
      text(' ');
      s.taken.slot4.comb = s.takecomb;
      text(' ');
      s.taken.slot4.wear = s.takewear;
      text(' ');
      s.taken.slot4.body = s.takebody;
      text(' ');
      s.taken.slot4.id = s.takeid;
      text(' ');
      if (s.combat >= 44 && s.combat <= 48) {
        s.taken.slot4.raanaCompany = 'Urban Titans';
      } else {
        s.taken.slot4.raanaCompany = null;
      }
      text(' ');
      if (
        (s.combat === 44 ||
          s.combat === 45 ||
          s.combat === 46 ||
          s.combat === 48 ||
          s.combat === 92 ||
          s.combat === 93 ||
          s.combat === 94) &&
        s.takeslaves === 2
      ) {
        text(' ');
        s.taken.slot4.raanaTitanAddictionV1658 = setup.raanaTitanReadCaptureV1658(s.dd, s.capind2);
        text(' ');
      } else if (
        s.combat === 44 ||
        s.combat === 45 ||
        s.combat === 46 ||
        s.combat === 48 ||
        s.combat === 92 ||
        s.combat === 93 ||
        s.combat === 94
      ) {
        if (s.takeslaves === 1) {
          s.taken.slot4.raanaTitanAddictionV1658 = setup.raanaTitanReadFemaleCaptureV1669(s.dd, s.capind1);
        } else {
          s.taken.slot4.raanaTitanAddictionV1658 = null;
        }
      } else {
        s.taken.slot4.raanaTitanAddictionV1658 = null;
      }
      text(' ');
      t.stop = true;
      text(' ');
    }
    text(' ');
    if (s.taken.slot5.state === 0 && t.stop !== true) {
      text(' ');
      s.taken.slot5.state = 1;
      text(' ');
      s.taken.slot5.name = t.name;
      text(' ');
      s.taken.slot5.age = s.takeage;
      text(' ');
      s.taken.slot5.will = s.takewill;
      text(' ');
      s.taken.slot5.comb = s.takecomb;
      text(' ');
      s.taken.slot5.wear = s.takewear;
      text(' ');
      s.taken.slot5.body = s.takebody;
      text(' ');
      s.taken.slot5.id = s.takeid;
      text(' ');
      if (s.combat >= 44 && s.combat <= 48) {
        s.taken.slot5.raanaCompany = 'Urban Titans';
      } else {
        s.taken.slot5.raanaCompany = null;
      }
      text(' ');
      if (
        (s.combat === 44 ||
          s.combat === 45 ||
          s.combat === 46 ||
          s.combat === 48 ||
          s.combat === 92 ||
          s.combat === 93 ||
          s.combat === 94) &&
        s.takeslaves === 2
      ) {
        text(' ');
        s.taken.slot5.raanaTitanAddictionV1658 = setup.raanaTitanReadCaptureV1658(s.dd, s.capind2);
        text(' ');
      } else if (
        s.combat === 44 ||
        s.combat === 45 ||
        s.combat === 46 ||
        s.combat === 48 ||
        s.combat === 92 ||
        s.combat === 93 ||
        s.combat === 94
      ) {
        if (s.takeslaves === 1) {
          s.taken.slot5.raanaTitanAddictionV1658 = setup.raanaTitanReadFemaleCaptureV1669(s.dd, s.capind1);
        } else {
          s.taken.slot5.raanaTitanAddictionV1658 = null;
        }
      } else {
        s.taken.slot5.raanaTitanAddictionV1658 = null;
      }
      text(' ');
      t.stop = true;
      text(' ');
    }
    text(' ');
    if (s.taken.slot6.state === 0 && t.stop !== true) {
      text(' ');
      s.taken.slot6.state = 1;
      text(' ');
      s.taken.slot6.name = t.name;
      text(' ');
      s.taken.slot6.age = s.takeage;
      text(' ');
      s.taken.slot6.will = s.takewill;
      text(' ');
      s.taken.slot6.comb = s.takecomb;
      text(' ');
      s.taken.slot6.wear = s.takewear;
      text(' ');
      s.taken.slot6.body = s.takebody;
      text(' ');
      s.taken.slot6.id = s.takeid;
      text(' ');
      if (s.combat >= 44 && s.combat <= 48) {
        s.taken.slot6.raanaCompany = 'Urban Titans';
      } else {
        s.taken.slot6.raanaCompany = null;
      }
      text(' ');
      if (
        (s.combat === 44 ||
          s.combat === 45 ||
          s.combat === 46 ||
          s.combat === 48 ||
          s.combat === 92 ||
          s.combat === 93 ||
          s.combat === 94) &&
        s.takeslaves === 2
      ) {
        text(' ');
        s.taken.slot6.raanaTitanAddictionV1658 = setup.raanaTitanReadCaptureV1658(s.dd, s.capind2);
        text(' ');
      } else if (
        s.combat === 44 ||
        s.combat === 45 ||
        s.combat === 46 ||
        s.combat === 48 ||
        s.combat === 92 ||
        s.combat === 93 ||
        s.combat === 94
      ) {
        if (s.takeslaves === 1) {
          s.taken.slot6.raanaTitanAddictionV1658 = setup.raanaTitanReadFemaleCaptureV1669(s.dd, s.capind1);
        } else {
          s.taken.slot6.raanaTitanAddictionV1658 = null;
        }
      } else {
        s.taken.slot6.raanaTitanAddictionV1658 = null;
      }
      text(' ');
      t.stop = true;
      text(' ');
    }
    text('  ');
    if (s.dd2 === 1) {
      text(' ');
      if (s.taken.slot7.state === 0 && t.stop !== true) {
        text(' ');
        s.taken.slot7.state = 1;
        text(' ');
        s.taken.slot7.name = t.name;
        text(' ');
        s.taken.slot7.age = s.takeage;
        text(' ');
        s.taken.slot7.will = s.takewill;
        text(' ');
        s.taken.slot7.comb = s.takecomb;
        text(' ');
        s.taken.slot7.wear = s.takewear;
        text(' ');
        s.taken.slot7.body = s.takebody;
        text(' ');
        s.taken.slot7.id = s.takeid;
        text(' ');
        if (s.combat >= 44 && s.combat <= 48) {
          s.taken.slot7.raanaCompany = 'Urban Titans';
        } else {
          s.taken.slot7.raanaCompany = null;
        }
        text(' ');
        if (
          (s.combat === 44 ||
            s.combat === 45 ||
            s.combat === 46 ||
            s.combat === 48 ||
            s.combat === 92 ||
            s.combat === 93 ||
            s.combat === 94) &&
          s.takeslaves === 2
        ) {
          text(' ');
          s.taken.slot7.raanaTitanAddictionV1658 = setup.raanaTitanReadCaptureV1658(s.dd, s.capind2);
          text(' ');
        } else if (
          s.combat === 44 ||
          s.combat === 45 ||
          s.combat === 46 ||
          s.combat === 48 ||
          s.combat === 92 ||
          s.combat === 93 ||
          s.combat === 94
        ) {
          if (s.takeslaves === 1) {
            s.taken.slot7.raanaTitanAddictionV1658 = setup.raanaTitanReadFemaleCaptureV1669(s.dd, s.capind1);
          } else {
            s.taken.slot7.raanaTitanAddictionV1658 = null;
          }
        } else {
          s.taken.slot7.raanaTitanAddictionV1658 = null;
        }
        text(' ');
        t.stop = true;
        text(' ');
      }
      text(' ');
      if (s.taken.slot8.state === 0 && t.stop !== true) {
        text(' ');
        s.taken.slot8.state = 1;
        text(' ');
        s.taken.slot8.name = t.name;
        text(' ');
        s.taken.slot8.age = s.takeage;
        text(' ');
        s.taken.slot8.will = s.takewill;
        text(' ');
        s.taken.slot8.comb = s.takecomb;
        text(' ');
        s.taken.slot8.wear = s.takewear;
        text(' ');
        s.taken.slot8.body = s.takebody;
        text(' ');
        s.taken.slot8.id = s.takeid;
        text(' ');
        if (s.combat >= 44 && s.combat <= 48) {
          s.taken.slot8.raanaCompany = 'Urban Titans';
        } else {
          s.taken.slot8.raanaCompany = null;
        }
        text(' ');
        if (
          (s.combat === 44 ||
            s.combat === 45 ||
            s.combat === 46 ||
            s.combat === 48 ||
            s.combat === 92 ||
            s.combat === 93 ||
            s.combat === 94) &&
          s.takeslaves === 2
        ) {
          text(' ');
          s.taken.slot8.raanaTitanAddictionV1658 = setup.raanaTitanReadCaptureV1658(s.dd, s.capind2);
          text(' ');
        } else if (
          s.combat === 44 ||
          s.combat === 45 ||
          s.combat === 46 ||
          s.combat === 48 ||
          s.combat === 92 ||
          s.combat === 93 ||
          s.combat === 94
        ) {
          if (s.takeslaves === 1) {
            s.taken.slot8.raanaTitanAddictionV1658 = setup.raanaTitanReadFemaleCaptureV1669(s.dd, s.capind1);
          } else {
            s.taken.slot8.raanaTitanAddictionV1658 = null;
          }
        } else {
          s.taken.slot8.raanaTitanAddictionV1658 = null;
        }
        text(' ');
        t.stop = true;
        text(' ');
      }
      text(' ');
      if (s.taken.slot9.state === 0 && t.stop !== true) {
        text(' ');
        s.taken.slot9.state = 1;
        text(' ');
        s.taken.slot9.name = t.name;
        text(' ');
        s.taken.slot9.age = s.takeage;
        text(' ');
        s.taken.slot9.will = s.takewill;
        text(' ');
        s.taken.slot9.comb = s.takecomb;
        text(' ');
        s.taken.slot9.wear = s.takewear;
        text(' ');
        s.taken.slot9.body = s.takebody;
        text(' ');
        s.taken.slot9.id = s.takeid;
        text(' ');
        if (s.combat >= 44 && s.combat <= 48) {
          s.taken.slot9.raanaCompany = 'Urban Titans';
        } else {
          s.taken.slot9.raanaCompany = null;
        }
        text(' ');
        if (
          (s.combat === 44 ||
            s.combat === 45 ||
            s.combat === 46 ||
            s.combat === 48 ||
            s.combat === 92 ||
            s.combat === 93 ||
            s.combat === 94) &&
          s.takeslaves === 2
        ) {
          text(' ');
          s.taken.slot9.raanaTitanAddictionV1658 = setup.raanaTitanReadCaptureV1658(s.dd, s.capind2);
          text(' ');
        } else if (
          s.combat === 44 ||
          s.combat === 45 ||
          s.combat === 46 ||
          s.combat === 48 ||
          s.combat === 92 ||
          s.combat === 93 ||
          s.combat === 94
        ) {
          if (s.takeslaves === 1) {
            s.taken.slot9.raanaTitanAddictionV1658 = setup.raanaTitanReadFemaleCaptureV1669(s.dd, s.capind1);
          } else {
            s.taken.slot9.raanaTitanAddictionV1658 = null;
          }
        } else {
          s.taken.slot9.raanaTitanAddictionV1658 = null;
        }
        text(' ');
        t.stop = true;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    delete s.takeslaves;
    text(' ');
  }
  text(' ');
  if (t.inspectdesc === true && s.event !== 5) {
    text(' ');
    t.ran = random(1, 7);
    text(' ');
    addmins(18);
    s.daycount += 3;
    text(' ');
    if (s.takeslot === 1) {
      s.taken.slot1.state = 0;
      t.name = s.taken.slot1.name;
      t.takewill = s.taken.slot1.will;
      t.takebody = s.taken.slot1.body;
      t.takenid = s.taken.slot1.id;
      t.takencomb = s.taken.slot1.comb;
      t.takenage = s.taken.slot1.age;
    }
    text(' ');
    if (s.takeslot === 2) {
      s.taken.slot2.state = 0;
      t.name = s.taken.slot2.name;
      t.takewill = s.taken.slot2.will;
      t.takebody = s.taken.slot2.body;
      t.takenid = s.taken.slot2.id;
      t.takencomb = s.taken.slot2.comb;
      t.takenage = s.taken.slot2.age;
    }
    text(' ');
    if (s.takeslot === 3) {
      s.taken.slot3.state = 0;
      t.name = s.taken.slot3.name;
      t.takewill = s.taken.slot3.will;
      t.takebody = s.taken.slot3.body;
      t.takenid = s.taken.slot3.id;
      t.takencomb = s.taken.slot3.comb;
      t.takenage = s.taken.slot3.age;
    }
    text(' ');
    if (s.takeslot === 4) {
      s.taken.slot4.state = 0;
      t.name = s.taken.slot4.name;
      t.takewill = s.taken.slot4.will;
      t.takebody = s.taken.slot4.body;
      t.takenid = s.taken.slot4.id;
      t.takencomb = s.taken.slot4.comb;
      t.takenage = s.taken.slot4.age;
    }
    text(' ');
    if (s.takeslot === 5) {
      s.taken.slot5.state = 0;
      t.name = s.taken.slot5.name;
      t.takewill = s.taken.slot5.will;
      t.takebody = s.taken.slot5.body;
      t.takenid = s.taken.slot5.id;
      t.takencomb = s.taken.slot5.comb;
      t.takenage = s.taken.slot5.age;
    }
    text(' ');
    if (s.takeslot === 6) {
      s.taken.slot6.state = 0;
      t.name = s.taken.slot6.name;
      t.takewill = s.taken.slot6.will;
      t.takebody = s.taken.slot6.body;
      t.takenid = s.taken.slot6.id;
      t.takencomb = s.taken.slot6.comb;
      t.takenage = s.taken.slot6.age;
    }
    text('  ');
    if (s.action7b !== true) {
      text('  ');
      if (s.avalue <= 2) {
        s.cashg = either(400, 600, 650, 800, 850);
      }
      text(' ');
      if (s.avalue >= 3 && s.avalue <= 6) {
        s.cashg = either(700, 600, 1550, 1200);
      }
      text(' ');
      if (s.avalue >= 7 && s.avalue <= 11) {
        s.cashg = either(800, 900, 1250, 900, 1100, 1200, 2000, 2200);
      }
      text(' ');
      if (s.avalue >= 12 && s.avalue <= 15) {
        s.cashg = either(2200, 2600, 2650, 3300, 3000);
      }
      text(' ');
      if (s.avalue >= 16 && s.avalue <= 19) {
        s.cashg = either(2200, 3000, 2900, 3650, 3800);
      }
      text(' ');
      if (s.avalue >= 20) {
        s.cashg = either(5200, 5600, 6650, 9800, 8000);
      }
      text('  ');
      s.cashg = either(220, 375, 350, 300, 400);
      text('  ');
      if (t.takebody >= 6) {
        text(' ');
        if (t.takenid === 1) {
          s.cashg += either(200, 150, 170);
        }
        text(' ');
        if (t.takenid === 2) {
          s.cashg += either(300, 250, 270);
        }
        text(' ');
        if (t.takenid === 3) {
          s.cashg += either(360, 250, 200);
        }
        text(' ');
        if (t.takenid === 4) {
          s.cashg += either(400, 350, 370);
        }
        text(' ');
        if (t.takenid === 5) {
          s.cashg += either(400, 450, 470);
        }
        text(' ');
        if (t.takenid === 6) {
          s.cashg += either(500, 550, 570);
        }
        text(' ');
        if (t.takenid === 7) {
          s.cashg += either(600, 650, 560);
        }
        text(' ');
        if (t.takenid === 8) {
          s.cashg += either(700, 750, 800);
        }
        text(' ');
        if (t.takenid === 9) {
          s.cashg += either(800, 850, 880);
        }
        text(' ');
        if (t.takenid === 10) {
          s.cashg += either(900, 950, 970);
        }
        text(' ');
        if (t.takenid === 11) {
          s.cashg += either(1000, 1150, 1050);
        }
        text(' ');
        if (t.takenid === 12) {
          s.cashg += either(1250, 1050, 1200);
        }
        text(' ');
        if (t.takenid === 13) {
          s.cashg += either(1300, 1350, 1370);
        }
        text(' ');
        if (t.takenid === 14) {
          s.cashg += either(1800, 1750, 1600);
        }
        text(' ');
        if (t.takenid === 15) {
          s.cashg += either(2000, 2150, 3170);
        }
        text(' ');
        if (t.takenid === 16) {
          s.cashg += either(2000, 2500, 3000);
        }
        text(' ');
        if (t.takenid === 17) {
          s.cashg += either(900, 1500, 2000, 1000, 1200, 1300);
        }
        text('  ');
      } else {
        text(' ');
        if (t.takenid <= 3) {
          s.cashg += either(1000, 1150, 1050);
        }
        text(' ');
        if (t.takenid >= 4 && t.takenid <= 8) {
          s.cashg += either(1200, 1350, 1250);
        }
        text(' ');
        if (t.takenid >= 9) {
          s.cashg += either(1300, 1450, 1550);
        }
        text(' ');
        if (s.ran_beauty <= -8) {
          s.cashg -= 500;
        }
        text(' ');
        if (s.ran_beauty <= 0) {
          s.cashg -= 500;
        }
        text(' ');
        if (s.ran_beauty >= 20) {
          s.cashg += 500;
        }
        text(' ');
        if (s.ran_beauty >= 30) {
          s.cashg += 800;
        }
        text(' ');
        if (s.ran_beauty >= 40) {
          s.cashg += 1200;
        }
        text(' ');
        if (s.ran_beauty >= 50) {
          s.cashg += 2000;
        }
        text(' ');
        if (s.ran_charisma >= 20) {
          s.cashg += 500;
        }
        text(' ');
        if (s.ran_charisma >= 20) {
          s.cashg += 1000;
        }
        text(' ');
        if (s.ran_dex >= 20) {
          s.cashg += 500;
        }
        text(' ');
        if (s.ran_dex >= 40) {
          s.cashg += 800;
        }
        text(' ');
      }
      text('  ');
      if (t.takenid === 18) {
        s.cashg += either(1500, 1150, 1270);
      }
      text(' ');
      if (t.takenid === 19) {
        s.cashg += either(2000, 2150, 2170);
      }
      text(' ');
      if (t.takenid >= 350) {
        s.cashg += either(1000, 1150, 2170);
      }
      text(' ');
      if (t.takenid === 353) {
        s.cashg = 0;
      }
      text(' ');
      if (t.takenid === 213) {
        s.cashg += either(30000, 41000, 41700);
      }
      text('  ');
      if (t.takebody <= 5) {
        s.satslaves = s.sats.fem;
      } else {
        s.satslaves = s.sats.male;
      }
      text(' ');
      if (s.satslaves <= 19) {
        s.cashg *= 1.2;
        text(' ');
      } else if (s.satslaves <= 34) {
        s.cashg *= 1.1;
        text(' ');
      } else if (s.satslaves <= 79) {
        text('  ');
      } else if (s.satslaves <= 119) {
        s.cashg *= 0.75;
        text(' ');
      } else {
        text('  ');
        s.cashg *= 0.5;
        text(' ');
      }
      text(' ');
      if (t.armandhere === true && s.cashg >= 10) {
        text(' ');
        s.cashg *= 1.15;
        text(' ');
      }
      text(' ');
      s.cashg = Math.round(s.cashg);
      text(' ');
      s.slaveha = either(
        'Jaffar',
        'Hemsley',
        'Todd',
        'Hemlut',
        'Jacob Stege',
        'Daniel',
        'Prisor Delim',
        'Raistlin',
        'Makadam',
        'Loobar',
        'Richard Weld',
        'Mr. Waldhurst',
        'Mr Bone',
        'Mr. Wredén',
        'Lodar',
        'Hemsk',
        'Hodor',
      );
      text(' ');
      if (s.wopos === 105) {
        s.slaveha = 'The Mad Preacher';
        if (t.takebody >= 6) {
          s.cashg = 200;
        } else {
          s.cashg += 500;
        }
      }
      text(' ');
      s.action7b = true;
      text(' ');
    }
    text('   ');
    if (t.takebody === 6) {
      text(' ');
      if (t.takenid === 359) {
        text(
          ' You decide to review your legendary captive, Sir Philip Lancour, Former Mayor of Ikaanos, High Commander of the Skyguard and a prominent statesman. ',
        );
        s.cashg = 0;
        text(' ');
      } else {
        text(" You're reviewing your captive, ");
        show(t.name, '_name');
        text(", whom you're contemplating on selling to a slave trader. ");
      }
      html('<br><br> The best offer ');
      el('strong', {}, () => {
        el('em', {}, () => {
          text('(');
          print(setup.formatNumber(s.cashg));
          text(' dollars)');
        });
      });
      text(' comes from ');
      el('strong', {}, () => {
        show(s.slaveha, '$slaveha');
      });
      html(', a local slave dealer. <br><br>');
      el('strong', {}, () => {
        show(s.slaveha, '$slaveha');
        text(':');
      });
      el('em', {}, () => {
        text(' ');
        if (s.wopos === 105) {
          text(' ');
          if (t.ran === 1) {
            text("A training pet for my girls. Yeah, that's what he'll be good for.");
          }
          text(' ');
          if (t.ran === 2) {
            text("I might have some spots open down in the my fisherman's village.");
          }
          text(' ');
          if (t.ran === 3) {
            text("He's not really my cup of tea but I reckon I could find some use for him.");
          }
          text(' ');
          if (t.ran === 4) {
            text("There's something special about this ");
            if (t.takenid === 19) {
              text('boy');
            } else {
              text('gentleman');
            }
            text(". I'll give him a chance to prove himself before my gladiatrixes use him as target practice.");
          }
          text(' ');
          if (t.ran === 5) {
            text("Not really what I'm looking for but people know me as a generous man.");
          }
          text(' ');
          if (t.ran === 6) {
            text("More men... They are too many. I'll give you a generous offer for it, regardless.");
          }
          text(' ');
          if (t.ran === 7) {
            text('I can take it and sell this creature to the ranch slaves up north.');
          }
          text(' ');
        } else {
          text('  ');
          if (t.takenid >= 10) {
            text(' ');
            if (t.takenid === 369) {
              text(
                " Hmm. You're selling me a kid? Well. I've always wanted a son. Haha. I'm gonna give you an offer you can't refuse. ",
              );
            } else if (t.takenid === 353) {
              html(
                "  Wow. No way I'm touchin' this thing. <br><br>" +
                  "I've heard rumors about em', though. And that some scientist pay good cash to anyone who succeeds in capturing abominations like this guy.  ",
              );
              t.nosell = true;
              text(' ');
            } else if (t.takenid === 359) {
              text("  Wow. The Mayor? I... I don't think I wanna touch this one. Sorry, Mr. ");
              show(s.pcLastName, '$pcLastName');
              text('. Too much trouble. ');
              t.nosell = true;
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("I know people who pay good money for men of this caliber. He's gonna make both of us rich.");
              }
              text(' ');
              if (t.ran === 2) {
                text('Sturdy. Just what my client is looking for.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Now this is what I call a catch, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('.');
              }
              text(' ');
              if (t.ran === 4) {
                text("Oh, catchin' big fish today, Sir? He'll be an excellent soldier once the reeducation's done.");
              }
              text(' ');
              if (t.ran === 5) {
                text('What do we have here? A future gladiator maybe? Oh, the potential!');
              }
              text(' ');
              if (t.ran === 6) {
                text('Look at this guy. Good muscles. Hard eyes. A real catch.');
              }
              text(' ');
              if (t.ran === 7) {
                text('This is just what The Arena is looking for. I got a buyer if you can sell him to me.');
              }
              text(' ');
            }
            text('  ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text("A perfect cattle slave. He'll bring me some extra revenue up in Prometheus.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Look at them arms! He'll be a fine mine worker. Captain, put him with the others.");
            }
            text(' ');
            if (t.ran === 3) {
              text("This one will spend his years carryin' goods up at my patron's ranch.");
            }
            text(' ');
            if (t.ran === 4) {
              text("My patron's lookin' for men of this stature. Perfect.");
            }
            text(' ');
            if (t.ran === 5) {
              text("My patroness is looking for good stallions. She's gonna keep this guy busy. Trust me, Mr. ");
              show(s.pcLastName, '$pcLastName');
              text('.');
            }
            text(' ');
            if (t.ran === 6) {
              text("This man is perfect for the mines. He got some haulin' years ahead of him.");
            }
            text(' ');
            if (t.ran === 7) {
              text("Hmm... This will do for the mines at Berryl downs. I'll give you a generous offer.");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text('  ');
    } else {
      text(' ');
      if (t.takenid === 213) {
        text(" You're viewing Miss Arizona Adler, the daughter of Chancellor Mordecai Adler. ");
      } else {
        text(' Standing in front of you is a girl calling herself ');
        show(s.aname, '$aname');
        text('. ');
      }
      html('<br><br>');
      if (t.takewill <= 5) {
        text('She looks very docile and would probably be easy to subdue if taken in as a household slave.');
      }
      text(' ');
      if (t.takewill >= 6 && t.takewill <= 19) {
        text(
          'She looks docile and scared. This female would probably offer very little resistance if taken in as a household slave.',
        );
      }
      text(' ');
      if (t.takewill >= 20 && t.takewill <= 39) {
        text(
          "It's hard to deduce her mindset. You suspect it would take at least some effort to mold this female into an obedient household slave.",
        );
      }
      text(' ');
      if (t.takewill >= 40 && t.takewill <= 69) {
        text(
          'She looks like a tough piece of ass. This female would probably be difficult to mold into an obedient household slave.',
        );
      }
      text(' ');
      if (t.takewill >= 70) {
        text(
          'She looks surprisingly strong-willed. This female would probably offer a tough challenge even for a professional slave trainer.',
        );
      }
      html('<br><br> A ');
      if (t.takenid === 213) {
        text('prominent');
      } else {
        text('local');
      }
      text(' trader, ');
      el('strong', {}, () => {
        show(s.slaveha, '$slaveha');
      });
      text(', is willing to offer you ');
      el('strong', {}, () => {
        el('em', {}, () => {
          text('$');
          print(setup.formatNumber(s.cashg));
        });
      });
      html(' for the girl! <br><br>');
      el('strong', {}, () => {
        show(s.slaveha, '$slaveha');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.takenid === 213) {
          text(' Oh. By The Moons. This one is almost too hot to touch!  ');
        } else {
          text(' ');
          if (s.wopos === 105) {
            text(' ');
            if (t.ran === 1) {
              text("What a cute little thing. She'll fit just fine. I don’t know if I will, though. Haha.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Mmh… This one could make a fine gladiatrix. I'll have train her in the dungeon first, though. ");
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'What a nice little thing. Two months down in the dungeon, on a strict diet of cum and pussy-juice, will make this fine lady a great addition to my household. ',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text("Perfect. I need a new licking slave for my gladiatrixes. I hope you're into pussies, ");
              show(s.aname, '$aname');
              text(", because that is the only thing you'll taste for the rest of your life.");
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "This girl here is just what I've been looking for. I'm studying the art of spitroasting and I really need some fresh, new holes for that.",
              );
            }
            text(' ');
            if (t.ran === 6) {
              text('Females are always welcome at my household. They have so much for me to... explore.');
            }
            text(' ');
            if (t.ran === 7) {
              text('Yes. I like what I see. I can give you a good offer for this girl.');
            }
            text(' ');
          } else {
            text(' ');
            t.lastname2 = either(
              'Feber',
              'Johnson',
              'Nicols',
              'Humar',
              'Abercomb',
              'Joygood',
              'Banger',
              'Holdmartin',
              'Heldher',
              'Hopilit',
              'Hoober',
              'Hoover',
              'Hemsley',
              'Danovas',
              'Darhassi',
              'Merhassi',
              'Said',
              'Ayad',
              'Saud',
              'Peltior',
              'Wine',
              'Hoomer',
              'Aziz',
            );
            text(' ');
            if (t.ran === 1) {
              text(
                'I reckon this one will end up as a tavern whore. All other positions I can think of are saturated already. ',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text("Mmhh… My Master is looking for a girl just like this. I hope she's robust. Mr. ");
              show(t.lastname2, '_lastname2');
              text(' tastes are, ehm, rather peculiar, involving large toys and gangbangs with his guards.');
            }
            text(' ');
            if (t.ran === 3) {
              text("Hmm. Looks healthy enough. A bit beat-up. I guess she'll do for Mr. ");
              show(t.lastname2, '_lastname2');
              text('. So, what do you say?');
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "You're lucky. I have a client that's preparing a batch of  slaves for The Mastersphere. This one will go through a year of training before being shipped off-world. HA! There's an exciting adventure waiting for you, miss!",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text('Hmm… Maid material perhaps. After some training.');
            }
            text(' ');
            if (t.ran === 6) {
              text('I know one of my patrons, ');
              show(t.lastname2, '_lastname2');
              text(' is looking for a girl with these features. You are in luck, Sir.');
            }
            text(' ');
            if (t.ran === 7) {
              text('Ah. Good material. I will haul this one off to my patron, ');
              show(t.lastname2, '_lastname2');
              text(". I hope this gold is enough. It's a bit more than she's worth, actually.");
            }
            text(' ');
          }
          html(' <em> </em>');
        }
        text(' ');
      });
    }
    html('<br><br>');
    if (t.takenid <= 299) {
      text(' ');
      t.takesex = 0;
      text(' ');
    }
    delete s.takeslaves;
    delete s.takeage;
    delete s.takewill;
    delete s.takecomb;
    delete s.takewear;
    delete s.takebody;
  }
}
