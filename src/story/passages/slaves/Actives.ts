// Migrated from Twine passage "Actives".
import { el, html, image, include, random, s, setup, show, t, text, video } from '../../api';

export const meta = { name: 'Actives', tags: [] };

export default function p_Actives() {
  if (s.scarefactor >= 30) {
    s.scarefactor = 30;
  }
  text(' ');
  if (s.afraid >= 100) {
    s.afraid = 100;
  }
  text('  ');
  if (
    t.npc.girlid <= 32 ||
    t.npc.girlid === 41 ||
    t.npc.girlid === 42 ||
    t.npc.girlid === 45 ||
    t.npc.girlid === 50 ||
    t.npc.girlid === 51 ||
    t.npc.girlid === 52 ||
    t.npc.girlid === 54 ||
    t.npc.girlid === 55 ||
    t.npc.girlid === 56 ||
    t.npc.girlid === 100 ||
    t.npc.girlid === 207 ||
    t.npc.girlid === 212 ||
    t.npc.girlid === 213 ||
    t.npc.girlid === 215
  ) {
    text(' ');
    t.fullbathroom = true;
    text(' ');
  }
  text('  ');
  if (t.npc.raanaFirstTitan === true) {
    t.fullbathroom = true;
  }
  text('  ');
  if (s.oralgag === true && (t.npc.girlid === 1 || t.npc.girlid === 11 || t.npc.girlid === 45 || t.npc.girlid === 52)) {
    t.oralgagse = true;
  }
  text('  ');
  if (t.npc.belted >= 1 && t.npc.girlid === 1) {
    text(' ');
    t.hasbelt = true;
    text('  ');
  }
  text('   ');
  if (t.npc.girlid === 50) {
    t.oraldis = true;
  }
  text('  ');
  if (t.npc.girlid === 56) {
    t.doggyin = true;
  }
  text('  ');
  if (
    t.npc.girlid === 18 ||
    t.npc.girlid === 204 ||
    t.npc.girlid === 209 ||
    t.npc.girlid === 215 ||
    t.npc.girlid === 218
  ) {
    t.bdsmfo = true;
  }
  text('  ');
  if (t.npc.girlid === 132 || t.npc.girlid === 204) {
    t.ranmissionready = true;
  }
  text('  ');
  if (t.npc.girlid === 50) {
    t.rananalvirgin = true;
  }
  text('  ');
  if (t.girlid === 18 || t.girlid === 35 || t.girlid === 50 || t.girlid === 55 || t.girlid === 204) {
    t.randeep = true;
  }
  text('   ');
  if (t.girlid === 50) {
    t.ranridingin = true;
  }
  text('   ');
  if (t.girlid === 138 || t.girlid === 204) {
    t.ranbondoral = true;
  }
  text('   ');
  if (t.girlid === 54) {
    t.ranrackwhip = true;
  }
  text('   ');
  if (t.npc.girlid === 28 || t.npc.girlid === 32) {
    t.analhard = true;
  }
  text('  ');
  if (t.npc.girlid === 204) {
    t.washcock = true;
  }
  text('  ');
  if (s.weatherroll <= 5) {
    text(' ');
    if (t.npc.girlid === 1) {
      t.analnormal2 = true;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 11 && (t.npc.likesadist >= 60 || t.npc.masterlove >= 75)) {
    text(' ');
    t.varundress = true;
    text(' ');
  }
  text('  ');
  if (t.npc.girlid === 116 && (t.npc.likesadist >= 60 || t.npc.masterlove >= 75)) {
    text(' ');
    t.varwalkto = true;
    text(' ');
  }
  text('  ');
  if (t.isinspank === true) {
  } else {
    t.girlid = s.girlid;
  }
  text(' ');
  if (s.nsfw === undefined) {
    html('<div class="activestextholder"> <div class="red"> </div> </div>');
    t.img = s.imgpath + 'Av' + s.girlid + '/';
    if (s.sandman === 1) {
      text(' ');
      if (s.state === 0) {
        t.img = 'C:/Telsior/Mods/Sandman/Pics/' + 'Av' + s.girlid + '/';
      }
      text(' ');
      if (s.state === 1) {
        t.img = 'Mods/Sandman/Pics/' + 'Av' + s.girlid + '/';
      }
      text(' ');
    }
    include('RanCheck');
    text('   ');
    if (t.inshower !== true && t.npc.girlid === 13) {
      t.caitbloc = true;
    }
    text(' ');
    if (s.macevid >= 1 && t.npc.girlid !== 6 && t.npc.girlid !== 8 && t.caitbloc !== true) {
      text(' ');
      if (s.state === 0) {
        t.img3 = 'C:/Telsior/Mods/Animations/Pics/' + 'Av' + s.girlid + '/';
      }
      text(' ');
      if (s.state === 1) {
        t.img3 = 'Mods/Animations/Pics/' + 'Av' + s.girlid + '/';
      }
      text('  ');
      if (t.npc.girlid >= 100) {
        text(' ');
        if (s.state === 0) {
          t.img3 = 'C:/Telsior/Mods/Animations/Pics/AvRan/' + 'Av' + s.girlid + '/';
        }
        text(' ');
        if (s.state === 1) {
          t.img3 = 'Mods/Animations/Pics/AvRan/' + 'Av' + s.girlid + '/';
        }
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 56 ||
        t.npc.girlid === 100 ||
        t.npc.girlid === 101 ||
        t.npc.girlid === 102 ||
        t.npc.girlid === 103 ||
        t.npc.girlid === 104 ||
        t.npc.girlid === 105 ||
        t.npc.girlid === 107 ||
        t.npc.girlid === 109 ||
        t.npc.girlid === 111 ||
        t.npc.girlid === 113 ||
        t.npc.girlid === 116 ||
        t.npc.girlid === 117 ||
        t.npc.girlid === 118 ||
        t.npc.girlid === 126 ||
        t.npc.girlid === 135 ||
        t.npc.girlid === 136 ||
        t.npc.girlid === 179 ||
        t.npc.girlid === 180 ||
        t.npc.girlid === 182 ||
        t.npc.girlid === 199 ||
        t.npc.girlid === 201 ||
        t.npc.girlid === 204 ||
        t.npc.girlid === 206 ||
        t.npc.girlid === 207 ||
        t.npc.girlid === 208 ||
        t.npc.girlid === 209 ||
        t.npc.girlid === 211 ||
        t.npc.girlid === 212 ||
        t.npc.girlid === 215 ||
        t.npc.girlid === 218
      ) {
        text(' ');
        t.analani = true;
        text(' ');
        t.analanis = t.img3 + 'anal_ani.mp4';
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 1) {
        text(' ');
        if (t.analnormal2 === true) {
          text(' ');
          delete t.analani;
          text(' ');
          delete t.analanis;
          text(' ');
          t.analani2 = true;
          text(' ');
          t.analanis2 = t.img3 + 'anal2_ani.mp4';
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 17 ||
        t.npc.girlid === 28 ||
        t.npc.girlid === 32 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 56
      ) {
        text(' ');
        t.analwildani = true;
        text(' ');
        t.analwildanis = t.img3 + 'analwild_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid !== 2 &&
        (t.npc.girlid <= 9 ||
          t.npc.girlid === 11 ||
          t.npc.girlid === 12 ||
          t.npc.girlid === 14 ||
          t.npc.girlid === 15 ||
          t.npc.girlid === 16 ||
          t.npc.girlid === 20 ||
          t.npc.girlid === 42 ||
          t.npc.girlid === 45 ||
          t.npc.girlid === 52 ||
          t.npc.girlid === 56)
      ) {
        text(' ');
        t.cumassani = true;
        text(' ');
        t.cumassanis = t.img3 + 'cumass_ani.mp4';
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 1) {
        text(' ');
        t.cumfaceani = true;
        text(' ');
        t.cumfaceanis = t.img3 + 'cumface_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 20 ||
        t.npc.girlid === 32 ||
        t.npc.girlid === 35 ||
        t.npc.girlid === 39 ||
        t.npc.girlid === 40 ||
        t.npc.girlid === 41 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 43 ||
        t.npc.girlid === 44 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 47 ||
        t.npc.girlid === 50 ||
        t.npc.girlid === 51 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 54 ||
        t.npc.girlid === 56 ||
        t.npc.girlid === 102 ||
        t.npc.girlid === 105 ||
        t.npc.girlid === 106 ||
        t.npc.girlid === 108 ||
        t.npc.girlid === 109 ||
        t.npc.girlid === 111 ||
        t.npc.girlid === 113 ||
        t.npc.girlid === 117 ||
        t.npc.girlid === 118 ||
        t.npc.girlid === 126 ||
        t.npc.girlid === 134 ||
        t.npc.girlid === 135 ||
        t.npc.girlid === 136 ||
        t.npc.girlid === 199 ||
        t.npc.girlid === 201 ||
        t.npc.girlid === 204 ||
        t.npc.girlid === 206 ||
        t.npc.girlid === 207 ||
        t.npc.girlid === 210 ||
        t.npc.girlid === 212 ||
        t.npc.girlid === 215
      ) {
        text(' ');
        t.cummouthani = true;
        text(' ');
        t.cummouthanis = t.img3 + 'cummouth_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 7 ||
        t.npc.girlid === 10 ||
        t.npc.girlid === 12 ||
        t.npc.girlid === 14 ||
        t.npc.girlid === 15 ||
        t.npc.girlid === 16 ||
        t.npc.girlid === 17 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 56
      ) {
        text(' ');
        t.cumpussani = true;
        text(' ');
        t.cumpussanis = t.img3 + 'cumpuss_ani.mp4';
        text(' ');
      }
      text('  ');
      if (t.npc.girlid <= 17 || t.npc.girlid === 45 || t.npc.girlid === 52 || t.npc.girlid === 56) {
        text(' ');
        t.cumrideani = true;
        text(' ');
        t.cumrideanis = t.img3 + 'cumride_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid !== 1 &&
        t.npc.girlid !== 3 &&
        (t.npc.girlid <= 17 || t.npc.girlid === 42 || t.npc.girlid === 45 || t.npc.girlid === 52 || t.npc.girlid === 56)
      ) {
        text(' ');
        t.cumthroatani = true;
        text(' ');
        t.cumthroatanis = t.img3 + 'cumthroat_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 7 ||
        t.npc.girlid === 10 ||
        t.npc.girlid === 11 ||
        t.npc.girlid === 14 ||
        t.npc.girlid === 15 ||
        t.npc.girlid === 17 ||
        t.npc.girlid === 18 ||
        t.npc.girlid === 35 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 50 ||
        t.npc.girlid === 55 ||
        t.npc.girlid === 56 ||
        t.npc.girlid === 179
      ) {
        text(' ');
        t.deepthroatani = true;
        text(' ');
        t.deepthroatanis = t.img3 + 'deepthroat_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 56 ||
        t.npc.girlid === 100 ||
        t.npc.girlid === 101 ||
        t.npc.girlid === 102 ||
        t.npc.girlid === 103 ||
        t.npc.girlid === 104 ||
        t.npc.girlid === 105 ||
        t.npc.girlid === 106 ||
        t.npc.girlid === 107 ||
        t.npc.girlid === 108 ||
        t.npc.girlid === 109 ||
        t.npc.girlid === 113 ||
        t.npc.girlid === 116 ||
        t.npc.girlid === 117 ||
        t.npc.girlid === 118 ||
        t.npc.girlid === 126 ||
        t.npc.girlid === 136 ||
        t.npc.girlid === 179 ||
        t.npc.girlid === 180 ||
        t.npc.girlid === 182 ||
        t.npc.girlid === 199 ||
        t.npc.girlid === 204 ||
        t.npc.girlid === 206 ||
        t.npc.girlid === 207 ||
        t.npc.girlid === 208 ||
        t.npc.girlid === 209 ||
        t.npc.girlid === 210 ||
        t.npc.girlid === 211 ||
        t.npc.girlid === 212 ||
        t.npc.girlid === 215 ||
        t.npc.girlid === 218
      ) {
        text(' ');
        t.doggyani = true;
        text(' ');
        t.doggyanis = t.img3 + 'doggy_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 18 ||
        t.npc.girlid === 35 ||
        t.npc.girlid === 41 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 50 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 56 ||
        t.npc.girlid === 210
      ) {
        text(' ');
        t.doggywildani = true;
        text(' ');
        t.doggywildanis = t.img3 + 'doggywild_ani.mp4';
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 11 || t.npc.girlid === 17) {
        text(' ');
        t.kissingani = true;
        text(' ');
        t.kissinganis = t.img3 + 'kissing_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 4 ||
        t.npc.girlid === 7 ||
        t.npc.girlid === 10 ||
        t.npc.girlid === 11 ||
        t.npc.girlid === 12 ||
        t.npc.girlid === 14 ||
        t.npc.girlid === 15 ||
        t.npc.girlid === 16 ||
        t.npc.girlid === 17 ||
        t.npc.girlid === 28 ||
        t.npc.girlid === 32 ||
        t.npc.girlid === 35 ||
        t.npc.girlid === 39 ||
        t.npc.girlid === 40 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 50 ||
        t.npc.girlid === 51 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 54 ||
        t.npc.girlid === 55 ||
        t.npc.girlid === 56 ||
        t.npc.girlid === 100 ||
        t.npc.girlid === 101 ||
        t.npc.girlid === 102 ||
        t.npc.girlid === 103 ||
        t.npc.girlid === 104 ||
        t.npc.girlid === 107 ||
        t.npc.girlid === 109 ||
        t.npc.girlid === 116 ||
        t.npc.girlid === 117 ||
        t.npc.girlid === 118 ||
        t.npc.girlid === 134 ||
        t.npc.girlid === 136 ||
        t.npc.girlid === 179 ||
        t.npc.girlid === 180 ||
        t.npc.girlid === 182 ||
        t.npc.girlid === 199 ||
        t.npc.girlid === 201 ||
        t.npc.girlid === 204 ||
        t.npc.girlid === 206 ||
        t.npc.girlid === 207 ||
        t.npc.girlid === 209 ||
        t.npc.girlid === 211 ||
        t.npc.girlid === 212 ||
        t.npc.girlid === 215 ||
        t.npc.girlid === 218
      ) {
        text(' ');
        t.missionani = true;
        text(' ');
        t.missionanis = t.img3 + 'mission_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid === 1 ||
        t.npc.girlid === 10 ||
        t.npc.girlid === 11 ||
        t.npc.girlid === 18 ||
        t.npc.girlid === 20 ||
        t.npc.girlid === 41 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 47 ||
        t.npc.girlid === 56
      ) {
        text(' ');
        t.missioninani = true;
        text(' ');
        t.missioninanis = t.img3 + 'missionin_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 4 ||
        t.npc.girlid === 10 ||
        t.npc.girlid === 11 ||
        t.npc.girlid === 12 ||
        t.npc.girlid === 14 ||
        t.npc.girlid === 15 ||
        t.npc.girlid === 16 ||
        t.npc.girlid === 17 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 56
      ) {
        text(' ');
        t.missionwildani = true;
        text(' ');
        t.missionwildanis = t.img3 + 'missionwild_ani.mp4';
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 118) {
        text(' ');
        t.gensexani = true;
        text(' ');
        t.gensexanis = t.img3 + 'gensex_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 56 ||
        t.npc.girlid === 100 ||
        t.npc.girlid === 101 ||
        t.npc.girlid === 102 ||
        t.npc.girlid === 103 ||
        t.npc.girlid === 104 ||
        t.npc.girlid === 106 ||
        t.npc.girlid === 107 ||
        t.npc.girlid === 108 ||
        t.npc.girlid === 109 ||
        t.npc.girlid === 111 ||
        t.npc.girlid === 113 ||
        t.npc.girlid === 116 ||
        t.npc.girlid === 118 ||
        t.npc.girlid === 126 ||
        t.npc.girlid === 134 ||
        t.npc.girlid === 135 ||
        t.npc.girlid === 136 ||
        t.npc.girlid === 179 ||
        t.npc.girlid === 180 ||
        t.npc.girlid === 182 ||
        t.npc.girlid === 199 ||
        t.npc.girlid === 201 ||
        t.npc.girlid === 204 ||
        t.npc.girlid === 206 ||
        t.npc.girlid === 207 ||
        t.npc.girlid === 208 ||
        t.npc.girlid === 211 ||
        t.npc.girlid === 215 ||
        t.npc.girlid === 218
      ) {
        text(' ');
        t.oralarousedani = true;
        text(' ');
        t.oralarousedanis = t.img3 + 'oralaroused_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 2 ||
        t.npc.girlid === 7 ||
        t.npc.girlid === 9 ||
        t.npc.girlid === 10 ||
        t.npc.girlid === 15 ||
        t.npc.girlid === 17 ||
        t.npc.girlid === 32 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 56
      ) {
        text(' ');
        t.oralfrontani = true;
        text(' ');
        t.oralfrontanis = t.img3 + 'oralfront_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 7 ||
        t.npc.girlid === 9 ||
        t.npc.girlid === 12 ||
        t.npc.girlid === 14 ||
        t.npc.girlid === 15 ||
        t.npc.girlid === 16 ||
        t.npc.girlid === 17 ||
        t.npc.girlid === 18 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 56
      ) {
        text(' ');
        t.oralnoarousedani = true;
        text(' ');
        t.oralnoarousedanis = t.img3 + 'oralnoaroused_ani.mp4';
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 1 || t.npc.girlid === 5 || t.npc.girlid === 7 || t.npc.girlid === 9 || t.npc.girlid === 10) {
        text(' ');
        t.oralwashani = true;
        text(' ');
        t.oralwashanis = t.img3 + 'oralwash_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 17 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 56
      ) {
        text(' ');
        t.rackanalani = true;
        text(' ');
        t.rackanalanis = t.img3 + 'rackanal_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 17 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 56 ||
        t.npc.girlid === 204
      ) {
        text(' ');
        t.rackdeepani = true;
        text(' ');
        t.rackdeepanis = t.img3 + 'rackdeep_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 17 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 56 ||
        t.npc.girlid === 204
      ) {
        text(' ');
        t.rackoralani = true;
        text(' ');
        t.rackoralanis = t.img3 + 'rackoral_ani.mp4';
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 1 || t.npc.girlid === 11 || t.npc.girlid === 45 || t.npc.girlid === 52) {
        text(' ');
        t.rackoralgagani = true;
        text(' ');
        t.rackoralgaganis = t.img3 + 'rackoralgag_ani.mp4';
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 1 || t.npc.girlid === 11 || t.npc.girlid === 45 || t.npc.girlid === 52) {
        text(' ');
        t.rackdeepgagani = true;
        text(' ');
        t.rackdeepgaganis = t.img3 + 'rackdeepgag_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 2 ||
        t.npc.girlid === 4 ||
        t.npc.girlid === 5 ||
        t.npc.girlid === 9 ||
        t.npc.girlid === 10 ||
        t.npc.girlid === 12 ||
        t.npc.girlid === 14 ||
        t.npc.girlid === 15 ||
        t.npc.girlid === 16 ||
        t.npc.girlid === 17 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 56
      ) {
        text(' ');
        t.rackpussyani = true;
        text(' ');
        t.rackpussyanis = t.img3 + 'rackpussy_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 56 ||
        t.npc.girlid === 100 ||
        t.npc.girlid === 101 ||
        t.npc.girlid === 102 ||
        t.npc.girlid === 103 ||
        t.npc.girlid === 104 ||
        t.npc.girlid === 105 ||
        t.npc.girlid === 106 ||
        t.npc.girlid === 107 ||
        t.npc.girlid === 108 ||
        t.npc.girlid === 109 ||
        t.npc.girlid === 113 ||
        t.npc.girlid === 116 ||
        t.npc.girlid === 117 ||
        t.npc.girlid === 118 ||
        t.npc.girlid === 126 ||
        t.npc.girlid === 134 ||
        t.npc.girlid === 135 ||
        t.npc.girlid === 136 ||
        t.npc.girlid === 179 ||
        t.npc.girlid === 180 ||
        t.npc.girlid === 182 ||
        t.npc.girlid === 199 ||
        t.npc.girlid === 201 ||
        t.npc.girlid === 204 ||
        t.npc.girlid === 206 ||
        t.npc.girlid === 207 ||
        t.npc.girlid === 208 ||
        t.npc.girlid === 209 ||
        t.npc.girlid === 210 ||
        t.npc.girlid === 211 ||
        t.npc.girlid === 212 ||
        t.npc.girlid === 215 ||
        t.npc.girlid === 218
      ) {
        text(' ');
        t.ridingani = true;
        text(' ');
        t.ridinganis = t.img3 + 'riding_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 2 ||
        t.npc.girlid === 5 ||
        t.npc.girlid === 7 ||
        t.npc.girlid === 9 ||
        t.npc.girlid === 10 ||
        t.npc.girlid === 11 ||
        t.npc.girlid === 12 ||
        t.npc.girlid === 14 ||
        t.npc.girlid === 15 ||
        t.npc.girlid === 16 ||
        t.npc.girlid === 17 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 52
      ) {
        text(' ');
        t.riding2ani = true;
        text(' ');
        t.riding2anis = t.img3 + 'riding2_ani.mp4';
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 1 || t.npc.girlid === 17 || t.npc.girlid === 56) {
        text(' ');
        t.virginpussyani = true;
        text(' ');
        t.virginpussyanis = t.img3 + 'virginpussy_ani.mp4';
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 1 || t.npc.girlid === 17 || t.npc.girlid === 56) {
        text(' ');
        t.virginpussyhani = true;
        text(' ');
        t.virginpussyhanis = t.img3 + 'virginpussyh_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 1 ||
        t.npc.girlid === 16 ||
        t.npc.girlid === 17 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 50 ||
        t.npc.girlid === 56
      ) {
        text(' ');
        t.virginanalani = true;
        text(' ');
        t.virginanalanis = t.img3 + 'virginanal_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid === 1 ||
        t.npc.girlid === 16 ||
        t.npc.girlid === 17 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 50 ||
        t.npc.girlid === 56
      ) {
        text(' ');
        t.virginanalhani = true;
        text(' ');
        t.virginanalhanis = t.img3 + 'virginanalh_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 32 ||
        t.npc.girlid === 41 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 50 ||
        t.npc.girlid === 51 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 54 ||
        t.npc.girlid === 55 ||
        t.npc.girlid === 56 ||
        t.npc.girlid === 100
      ) {
        text(' ');
        t.showerblowani = true;
        text(' ');
        t.showerblowanis = t.img3 + 'showerblow_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid <= 32 ||
        t.npc.girlid === 41 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 50 ||
        t.npc.girlid === 51 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 54 ||
        t.npc.girlid === 55 ||
        t.npc.girlid === 56 ||
        t.npc.girlid === 100
      ) {
        text(' ');
        t.bathblowani = true;
        text(' ');
        t.bathblowanis = t.img3 + 'bathblow_ani.mp4';
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid === 1 ||
        t.npc.girlid === 9 ||
        t.npc.girlid === 10 ||
        t.npc.girlid === 11 ||
        t.npc.girlid === 14 ||
        t.npc.girlid === 15 ||
        t.npc.girlid === 16 ||
        t.npc.girlid === 17 ||
        t.npc.girlid === 18 ||
        t.npc.girlid === 20 ||
        t.npc.girlid === 22 ||
        t.npc.girlid === 28 ||
        t.npc.girlid === 32 ||
        t.npc.girlid === 41 ||
        t.npc.girlid === 42 ||
        t.npc.girlid === 45 ||
        t.npc.girlid === 50 ||
        t.npc.girlid === 51 ||
        t.npc.girlid === 52 ||
        t.npc.girlid === 54 ||
        t.npc.girlid === 55 ||
        t.npc.girlid === 56
      ) {
        text(' ');
        t.bathcumani = true;
        text(' ');
        t.bathcumanis = t.img3 + 'bath_blowcum_ani.mp4';
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.pic === 1) {
      text('  ');
      if (t.secret === true && t.sex === 1) {
        text(' ');
        if (t.npc.girlid === 358) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'interro.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'AvGen/interro_malegen.jpg');
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.gensexani === true) {
          text(' ');
          video(t.gensexanis);
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'gensex.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 2) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'gensex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.npc.girlid === 1 && t.npc.willpower <= 14 && t.npc.masterlove <= 49) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'happy2.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'happy.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 3) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'gensex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'refuse.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 4 || s.pic === 6 || s.pic === 8) {
      text(' ');
      if (t.varwalkto === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'walktosexb.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.hasbelt === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'walktosexbelt.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'walktosex.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.respic === 1) {
        text(' ');
        t.nostats = false;
        text(' ');
      } else {
        text(' ');
        t.nostats = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 9) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'walktosex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.varundress === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'undressb.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          if (t.hasbelt === true) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'undressbelt.jpg', t.npc));
            text(' ');
          } else {
            text(' ');
            if (t.fearcockimg === true) {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'fearcock.jpg', t.npc));
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'undress.jpg', t.npc));
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 10) {
      text('  ');
      if (t.oralfrontani === true) {
        text(' ');
        video(t.oralfrontanis);
        text(' ');
      } else if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'oral.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.hasbelt === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'oralfrontbelt.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'oralfront.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 11) {
      text(' ');
      s.pic = 21;
      text(' ');
    }
    text(' ');
    if (s.pic === 12) {
      text('  ');
      if (t.respic === 1 && t.washcock === undefined) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'oral.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (s.girlid === 1 && s.weatherroll <= 4) {
          text(' ');
          if (t.hasbelt === true) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'oralwashbelt.jpg', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'oralwash2.jpg', t.npc));
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.oralwashani === true) {
            text(' ');
            video(t.oralwashanis);
            text(' ');
          } else {
            text(' ');
            if (t.hasbelt === true) {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'oralwashbelt.jpg', t.npc));
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'oralwash.jpg', t.npc));
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 13) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'gensex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'cun.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 14) {
      text('  ');
    }
    text(' ');
    if (s.pic === 16) {
      text('  ');
      if (t.respic === 1 && t.ranmissionready === undefined) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'mission.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'missionready.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 17) {
      text('  ');
      if (t.missioninani === true) {
        text(' ');
        video(t.missioninanis);
        text(' ');
      } else if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'mission.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'missionin.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 18) {
      text(' ');
      if (s.event === 0) {
        text(' SPANKREADY ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'spankready.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.event === 1 || s.event === 2) {
        text(' SPANKHIT ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'spankhit.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text(' SPANKGROPE ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'spankgrope.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 19) {
      text('  ');
      if (t.respic === 1 && t.ranridingin === undefined) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'riding.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'ridingin.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 20) {
      text('  ');
      if (t.oralarousedani === true) {
        text(' ');
        video(t.oralarousedanis);
        text(' ');
      } else if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'oral.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.hasbelt === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'oralarousedbelt.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'oralaroused.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 21) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'oral.jpg', t.npc));
        text(' ');
      } else if (t.oralnoarousedani === true) {
        text(' ');
        video(t.oralnoarousedanis);
        text(' ');
      } else {
        text(' ');
        if (t.hasbelt === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'oralnoarousedbelt.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'oralnoaroused.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 22) {
      text('  ');
      if (t.respic === 1 && t.oraldis === undefined) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'oral.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.hasbelt === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'oraldisbelt.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'oraldis.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 23) {
      text('  ');
      if (t.respic === 1 && t.randeep === undefined) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'oral.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.deepthroatani === true) {
          text(' ');
          video(t.deepthroatanis);
          text(' ');
        } else {
          text(' ');
          if (t.hasbelt === true) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'deepthroatbelt.jpg', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'deepthroat.jpg', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 233) {
      text('  ');
      if (t.girlid === 35) {
        delete t.respic;
      }
      text(' ');
      if (t.respic === 1 && t.randeep === undefined) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'oral.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.hasbelt === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'deepoutbelt.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'deepout.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 234) {
      text('  ');
      image(setup.raanaLaraAvAPicV1690(t.img, 'blowfinger.jpg', t.npc));
      text(' ');
    }
    text(' ');
    if (s.pic === 24) {
      text('  ');
      if (t.analani2 === true) {
        text(' ');
        video(t.analanis2);
        text(' ');
      } else if (t.analani === true) {
        text(' ');
        video(t.analanis);
        text(' ');
      } else if (t.analnormal2 === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'analnormal2.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'analnormal.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 25) {
      text('  ');
      if (t.analwildani === true) {
        text(' ');
        video(t.analwildanis);
        text(' ');
      } else {
        text(' ');
        if (t.respic === 1 && t.analhard === undefined) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'analnormal.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'analwild.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 26) {
      text('  ');
      image(s.imgpath + 'AvGen/fingerbutt.jpg');
      text(' ');
    }
    text(' ');
    if (s.pic === 28) {
      text('  ');
      if (t.missionani === true) {
        text(' ');
        video(t.missionanis);
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'mission.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 30) {
      text('  ');
      if (t.doggyani === true) {
        text(' ');
        video(t.doggyanis);
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'doggysex.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 29) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'mission.jpg', t.npc));
        text(' ');
      } else if (t.missionwildani === true) {
        text(' ');
        video(t.missionwildanis);
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'missionwild.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 31) {
      text('  ');
      if (t.doggywildani === true) {
        text(' ');
        video(t.doggywildanis);
        text(' ');
      } else if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'doggysex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'doggywild.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 32) {
      text('  ');
      if (t.ridingani === true) {
        text(' ');
        video(t.ridinganis);
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'riding.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 33) {
      text('  ');
      if (t.riding2ani === true) {
        text(' ');
        video(t.riding2anis);
        text(' ');
      } else if (t.ridingani === true) {
        text(' ');
        video(t.ridinganis);
        text(' ');
      } else if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'riding.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'riding2.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 35) {
      text('  ');
      if (t.kissingani === true) {
        text(' ');
        video(t.kissinganis);
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'kissing.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.hasbelt === true && s.pic >= 40 && s.pic <= 42) {
      text(' ');
      image(setup.raanaLaraAvAPicV1690(t.img, 'beltend.jpg', t.npc));
      text(' ');
    } else {
      text(' ');
      if (s.pic === 40) {
        text('  ');
        if (t.respic === 1) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'normalend.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'happyend.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pic === 41) {
        text('  ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'normalend.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.pic === 42) {
        text('  ');
        if (t.respic === 1) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'normalend.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'badend.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.pic === 45) {
      text('  ');
      image(setup.raanaLaraAvAPicV1690(t.img, 'pleading.jpg', t.npc));
      text(' ');
    }
    text(' ');
    if (s.pic === 46) {
      text('  ');
      if (t.cumfaceani === true) {
        text(' ');
        video(t.cumfaceanis);
        text(' ');
      } else if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'cummouth.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'cumface.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 47) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'cummouth.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.cumthroatani === true) {
          text(' ');
          video(t.cumthroatanis);
          text(' ');
        } else {
          text(' ');
          if (t.hasbelt === true) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'cumthroatbelt.jpg', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'cumthroat.jpg', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 48) {
      text('  ');
      if (s.girlid === 16 && s.nightblock >= 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'cummouth_bp.jpg', t.npc));
        text(' ');
      } else if (t.cummouthani === true) {
        text(' ');
        video(t.cummouthanis);
        text(' ');
      } else {
        text(' ');
        if (t.hasbelt === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'cummouthbelt.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'cummouth.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 49) {
      text('  FREE ');
    }
    text(' ');
    if (s.pussyscene2 === true && s.pic === 51) {
      s.pic = 50;
    }
    text(' ');
    if (s.pic === 50) {
      text('  ');
      if (s.pussyscene2 === true && (t.girlid === 39 || t.girlid === 40 || t.girlid === 208)) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'doggysex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.cumassani === true) {
          text(' ');
          video(t.cumassanis);
          text(' ');
        } else if (t.respic === 1) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'analnormal.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'cumass.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pussyscene3 === true && s.pic === 51) {
      s.pic = 52;
    }
    text(' ');
    if (s.pic === 51) {
      text('  ');
      if (t.cumpussani === true) {
        text(' ');
        video(t.cumpussanis);
        text(' ');
      } else if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'mission.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'cumpuss.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 52) {
      text('  ');
      if (t.cumrideani === true) {
        text(' ');
        video(t.cumrideanis);
        text(' ');
      } else if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'riding.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'cumride.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 53) {
      text('  ');
      if (t.npc.girlid === 42) {
        t.holdpic = true;
      }
      text(' ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'oral.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.holdpic === true) {
          text(' ');
          if (s.timeheld <= 4 || s.timeheld === undefined) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'holdcum.jpg', t.npc));
            text(' ');
          } else if (s.timeheld <= 14) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'holdcum2.jpg', t.npc));
            text(' ');
          } else if (s.timeheld <= 20) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'holdcum3.jpg', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'holdcum4.jpg', t.npc));
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.hasbelt === true) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'holdcumbelt.jpg', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'holdcum.jpg', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 54) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'oral.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'swallow.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 55) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'gensex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'sednorm.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 56) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'gensex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'sedbad.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 57) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'gensex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'sedgood.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 58) {
      text('  ');
      if (t.forceun === true) {
        text(' ');
        if (t.respic === 1 && t.bdsmfo === undefined) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'gensex.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          if (t.hasbelt === true) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'bdsmforcedbelt.jpg', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'bdsmforced.jpg', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.refuse1 !== true && s.refuse2 !== true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'gensex.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          if (t.respic === 1) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'gensex.jpg', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'refuse.jpg', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (
      s.slapping !== 1 &&
      s.slapping !== 2 &&
      t.isinbond2 === true &&
      s.readybutt !== true &&
      s.whippingass === undefined &&
      s.dildoing === undefined &&
      s.adildoing === undefined &&
      s.groping === undefined
    ) {
      text(' ');
      if (s.bondage === 1) {
        s.pic = 59;
      }
      text(' ');
      if (s.bondage === 3) {
        s.pic = 60;
      }
      text(' ');
    }
    text(' ');
    if (t.respic === 1) {
      text('  ');
      if (s.pic === 62 && t.ranbondoral === true) {
        t.blockres = true;
      }
      text('  ');
      if (t.ranrackwhip === true && (s.readybutt === true || s.whippingass === 1 || s.whippingass === 2)) {
        t.blockres = true;
      }
      text(' ');
      if (s.bondage === 1 && t.blockres === undefined) {
        s.pic = 590;
      }
      text(' ');
      if (s.bondage === 3) {
        s.pic = 600;
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 590) {
      text(' ');
      image(setup.raanaLaraAvAPicV1690(t.img, 'rackgen.jpg', t.npc));
      text(' ');
    }
    text(' ');
    if (s.pic === 600) {
      text(' ');
      image(setup.raanaLaraAvAPicV1690(t.img, 'stoolgen.jpg', t.npc));
      text(' ');
    }
    text(' ');
    if (s.readybutt === true && s.girlid <= 99) {
      text(' ');
      if (s.whipmarks <= 8) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'buttready.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'buttready2.jpg', t.npc));
        text(' ');
      }
      text(' ');
      s.pic = 999;
      text(' ');
      delete s.readybutt;
      text(' ');
    }
    text(' ');
    if (s.pic === 59) {
      text('  ');
      if (s.gagged === false && s.clamped === false && s.analhook === false) {
        text(' ');
        if (t.hasbelt === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'bondrackbelt.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          if (s.arousal <= 1) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'bondrack.jpg', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'bondrackgood.jpg', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.oralgag === true && s.clamped !== true && s.analhook !== true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'rackbond200.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.oralgag === true && s.clamped === true && s.analhook !== true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'rackbond210.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.ballgag === true && s.clamped !== true && s.analhook !== true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'rackbond100.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.ballgag === true && s.clamped === true && s.analhook !== true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'rackbond110.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.gagged !== true && s.clamped === true && s.analhook !== true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'rackbond010.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.oralgag === true && s.clamped !== true && s.analhook === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'rackbond201.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.oralgag === true && s.clamped === true && s.analhook === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'rackbond211.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.ballgag === true && s.clamped !== true && s.analhook === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'rackbond101.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.ballgag === true && s.clamped === true && s.analhook === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'rackbond111.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.gagged !== true && s.clamped === true && s.analhook === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'rackbond011.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.gagged !== true && s.clamped !== true && s.analhook === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'rackbond001.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 60) {
      text('  ');
      if (s.gagged === false && s.clamped === false) {
        text(' ');
        if (s.arousal <= 1) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'stoolbond000bad.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'stoolbond000good.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.oralgag === true && s.clamped !== true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'stoolbond200.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.oralgag === true && s.clamped === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'stoolbond210.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.ballgag === true && s.clamped !== true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'stoolbond100.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.ballgag === true && s.clamped === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'stoolbond110.jpg', t.npc));
        text(' ');
      }
      text(' ');
      if (s.gagged !== true && s.clamped === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'stoolbond010.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 61) {
      text(' ');
      if (s.activedildo <= 2) {
        text(' ');
        if (s.adildoing >= 1) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'bondanaldildo1.jpg', t.npc));
          text(' ');
        }
        text(' ');
        if (s.dildoing >= 1) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'bondpussydildo1.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.activedildo === 3) {
        text(' ');
        if (s.adildoing >= 1) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'bondanaldildo2.jpg', t.npc));
          text(' ');
        }
        text(' ');
        if (s.dildoing >= 1) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'bondpussydildo2.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 62) {
      text('  ');
      if (s.bondage === 1) {
        text(' ');
        if (s.action2 !== true) {
          text(' ');
          if (t.oralgagse === true) {
            text(' ');
            if (t.rackoralgagani === true) {
              text(' ');
              video(t.rackoralgaganis);
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'rackoralgag.jpg', t.npc));
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rackoralani === true) {
              text(' ');
              video(t.rackoralanis);
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'rackoral.jpg', t.npc));
              text(' ');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.oralgagse === true) {
            text(' ');
            if (t.rackdeepgagani === true) {
              text(' ');
              video(t.rackdeepgaganis);
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'rackdeepgag.jpg', t.npc));
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.rackdeepani === true) {
              text(' ');
              video(t.rackdeepanis);
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'rackdeep.jpg', t.npc));
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.bondage === 3) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'stooloral.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 63) {
      text('  ');
      if (s.pussynow === true) {
        text(' ');
        if (t.rackpussyani === true) {
          text(' ');
          video(t.rackpussyanis);
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'rackpussy.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.analnow === true) {
        text(' ');
        if (t.rackanalani === true) {
          text(' ');
          video(t.rackanalanis);
          text(' ');
          if (t.npc.girlid === 16) {
            t.nostats = true;
          }
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'rackanal.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 68) {
      text(' ');
      if (s.groping >= 1) {
        text('  ');
        if (s.bondage === 1) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'rackgrope.jpg', t.npc));
          text(' ');
        }
        text(' ');
        if (s.bondage === 3) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'stoolgrope.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 69) {
      text(' ');
      t.roll = random(1, 2);
      text(' ');
      if (s.slapping === 1) {
        text(' ');
        if (s.bondage === 1) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'rackslap.jpg', t.npc));
          text(' ');
        }
        text(' ');
        if (s.bondage === 3) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'stoolslap.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.slapping === 2) {
        text('  ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'buttwhip.jpg', t.npc));
        text(' ');
        s.readybutt = true;
        text(' ');
      }
      text(' ');
      if (s.whippingass === 1 || s.whippingass === 2) {
        text('  ');
        if (s.whipmarks <= 8) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'buttwhip.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'buttwhip2.jpg', t.npc));
          text(' ');
        }
        text(' ');
        s.readybutt = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 70) {
      text('  ');
    }
    text(' ');
    if (s.pic === 71) {
      text('  ');
    }
    text(' ');
    if (s.pic === 72) {
      text('  ');
    }
    text(' ');
    if (s.pic === 74) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'walktosex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.fearcockimg === true && s.analnow === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'fearcock.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          if (s.analnow !== true && t.doggyin === true) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'assready_doggy.jpg', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'assready.jpg', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 80) {
      text('  ');
      if (t.fullbathroom !== true) {
        text(' ');
        image(s.imgpath + 'AvGen/shower.jpg');
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'shower.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 83) {
      text('  ');
      if (t.fullbathroom !== true) {
        text(' ');
        image(s.imgpath + 'AvGen/bath.jpg');
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'bath.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 81) {
      text('  ');
      if (t.fullbathroom !== true) {
        text(' ');
        image(s.imgpath + 'AvGen/shower2.jpg');
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'shower_cleaning.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 82) {
      text('  ');
      if (t.fullbathroom !== true) {
        text(' ');
        image(s.imgpath + 'AvGen/bath2.jpg');
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'bath_cleaning.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 85) {
      text('  ');
      if (t.fullbathroom !== true) {
        text(' ');
        image(s.imgpath + 'AvGen/shower3.jpg');
        text(' ');
      } else if (t.showerblowani === true && s.showerblockcum === undefined) {
        text(' ');
        video(t.showerblowanis);
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'shower_blow.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 84) {
      text('  ');
      if (t.fullbathroom !== true) {
        text(' ');
        image(s.imgpath + 'AvGen/bath3.jpg');
        text(' ');
      } else {
        text(' ');
        if (t.cum === true) {
          text(' ');
          if (t.bathcumani === true) {
            text(' ');
            video(t.bathcumanis);
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'bath_blowcum.jpg', t.npc));
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.bathblowani === true) {
            text(' ');
            video(t.bathblowanis);
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'bath_blow.jpg', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 100) {
      text('  ');
      image(s.imgpath + 'AvGen/spankhit.jpg');
      text(' ');
    }
    text(' ');
    if (s.pic === 101) {
      text(' ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'gensex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'virgintalk.jpg', t.npc));
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 102) {
      text('  ');
      if (t.respic === 1) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'doggysex.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.anal === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'virginpen.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'virginpen2.jpg', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 103) {
      text('  ');
      if (t.respic === 1 && t.rananalvirgin === undefined) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'analnormal.jpg', t.npc));
        text(' ');
      } else {
        text(' ');
        if (t.anal === true) {
          text(' ');
          if (t.virginanalani === true) {
            text(' ');
            video(t.virginanalanis);
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'virginanal.jpg', t.npc));
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.virginpussyani === true) {
            text(' ');
            video(t.virginpussyanis);
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'virginpussy.jpg', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic === 104) {
      text(' ');
      if (s.girlid === 42) {
        text(' ');
        if (s.pic === 104 && s.asscum === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'virginanalhcum.jpg', t.npc));
          text(' ');
          t.stopbelow = true;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (t.stopbelow !== true) {
        text(' ');
        if (t.respic === 1) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'analnormal.jpg', t.npc));
          text(' ');
        } else {
          text(' ');
          if (t.anal === true) {
            text(' ');
            if (t.virginanalhani === true) {
              text(' ');
              video(t.virginanalhanis);
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'virginanalh.jpg', t.npc));
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.virginpussyhani === true) {
              text(' ');
              video(t.virginpussyhanis);
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'virginpussyh.jpg', t.npc));
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pic >= 200 && s.pic <= 230) {
      text(' ');
      if (t.girlid !== 1 && t.girlid !== 13 && t.girlid !== 16) {
        text(' ');
        if (s.state === 0) {
          text(' ');
          t.img = 'C:/Telsior/Pics/AvGen/';
          text(' ');
        } else {
          text(' ');
          t.img = 'Pics/AvGen/';
          text(' ');
        }
        text(' ');
      }
      text(' ');
      include('SpankPics');
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.pain >= 10) {
    s.pain = 10;
  }
  text(' ');
  if (s.pain <= 0) {
    s.pain = 0;
  }
  text(' ');
  if (s.stress >= 10) {
    s.stress = 10;
  }
  text(' ');
  if (s.stress <= 0) {
    s.stress = 0;
  }
  text(' ');
  if (s.humiliation >= 15) {
    s.humiliation = 15;
  }
  text(' ');
  if (s.humiliation <= 0) {
    s.humiliation = 0;
  }
  text(' ');
  if (s.likesadist <= 0) {
    s.likesadist = 0;
  }
  text(' ');
  if (t.nostats !== true) {
    if (t.isinspank !== true) {
      text(' ');
      t.arousal = s.arousal;
      text(' ');
      t.pain = s.pain;
      text(' ');
      t.likesadist = s.likesadist;
      text(' ');
      t.scarefactor = s.scarefactor;
      text(' ');
      t.willpower = s.willpower;
      text(' ');
      t.happiness = s.happiness;
      text(' ');
      t.tempstamina = s.tempstamina;
      text(' ');
      t.maxstamina = s.maxstamina;
      text(' ');
    }
    el('div', { class: 'sexcutter' }, () => {
      image(s.imgpath + 'Butt/sexcutter.png');
    });
    el('div', { class: 'activestats' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'stat1' }, () => {
          html('<div class="vsmalltex"><br></div>');
          el('div', { class: 'tex14px' }, () => {
            el('strong', {}, () => {
              if (t.secret === true) {
                text('SECRECY');
              } else if (t.inthree === true) {
                el('div', { class: 'tex11px' }, () => {
                  html('AROUSAL<br>(');
                  show(t.npc.girlname, '_npc.girlname');
                  text(')');
                });
              } else {
                text('AROUSAL');
              }
            });
          });
          if (t.inthree !== true) {
            html('<div class="vsmalltex"><hr color="black"></div><div class="vsmalltex"><br></div>');
          } else {
            text(' ');
          }
          el('div', { class: 'stattext' }, () => {
            if (t.secret === true) {
              show(t.npc.traitsecret, '_npc.traitsecret');
              text('/100');
            } else if (t.inthree === true) {
              show(t.npc.arousal, '_npc.arousal');
            } else {
              show(t.arousal, '_arousal');
            }
          });
        });
        el('div', { class: 'stat2' }, () => {
          html('<div class="vsmalltex"><br></div>');
          if (t.inthree !== true) {
            html(
              '<div class="tex14px"><strong>PAIN</strong></div><div class="vsmalltex"><hr color="black"></div>' +
                '<div class="vsmalltex"><br></div>',
            );
            el('div', { class: 'stattext' }, () => {
              show(t.pain, '_pain');
              text('/10');
            });
          } else {
            el('div', { class: 'tex11px' }, () => {
              el('strong', {}, () => {
                html('AROUSAL<br>(');
                show(t.other.girlname, '_other.girlname');
                text(')');
              });
            });
            el('div', { class: 'stattext' }, () => {
              show(t.other.arousal, '_other.arousal');
            });
          }
        });
        el('div', { class: 'stat3' }, () => {
          html('<div class="vsmalltex"><br></div>');
          if (t.inthree !== true) {
            text(' ');
            if (t.isinbond === true || t.bondsex === true || t.isinspank === true) {
              html(
                '<div class="tex14px"><strong>CORRUPTION</strong></div><div class="vsmalltex"><hr color="black">' +
                  '</div><div class="vsmalltex"><br></div>',
              );
              el('div', { class: 'stattext' }, () => {
                if (t.likesadist <= 9) {
                  el('div', { class: 'red' }, () => {
                    show(t.likesadist, '_likesadist');
                  });
                }
                text(' ');
                if (t.likesadist >= 10 && s.likesadist <= 29) {
                  show(t.likesadist, '_likesadist');
                }
                text(' ');
                if (t.likesadist >= 30) {
                  el('div', { class: 'green' }, () => {
                    show(t.likesadist, '_likesadist');
                  });
                }
              });
            } else {
              html(
                '<div class="tex14px"><strong>ANGER</strong></div><div class="vsmalltex"><hr color="black"></div>' +
                  '<div class="vsmalltex"><br></div>',
              );
              el('div', { class: 'stattext' }, () => {
                if (t.scarefactor <= 0) {
                  el('div', { class: 'green' }, () => {
                    show(t.scarefactor, '_scarefactor');
                  });
                }
                text(' ');
                if (t.scarefactor === 1) {
                  show(t.scarefactor, '_scarefactor');
                }
                text(' ');
                if (t.scarefactor >= 2) {
                  el('div', { class: 'red' }, () => {
                    show(t.scarefactor, '_scarefactor');
                  });
                }
              });
            }
            text(' ');
          } else {
            el('div', { class: 'tex11px' }, () => {
              el('strong', {}, () => {
                html('LESBIAN<br>(');
                show(t.npc.girlname, '_npc.girlname');
                text(')');
              });
            });
            el('div', { class: 'stattext' }, () => {
              show(t.npc.lesbian, '_npc.lesbian');
              text('/100');
            });
          }
        });
        el('div', { class: 'stat4' }, () => {
          html('<div class="vsmalltex"><br></div>');
          if (t.inthree !== true) {
            html(
              '<div class="tex14px"><strong>WILLPOWER</strong></div><div class="vsmalltex"><hr color="black"></div>' +
                '<div class="vsmalltex"><br></div>',
            );
            el('div', { class: 'stattext' }, () => {
              show(t.willpower, '_willpower');
            });
          } else {
            el('div', { class: 'tex11px' }, () => {
              el('strong', {}, () => {
                html('LESBIAN<br>(');
                show(t.other.girlname, '_other.girlname');
                text(')');
              });
            });
            el('div', { class: 'stattext' }, () => {
              show(t.other.lesbian, '_other.lesbian');
              text('/100');
            });
          }
        });
        el('div', { class: 'stat4-5' }, () => {
          html('<div class="vsmalltex"><br></div>');
          if (t.inthree !== true) {
            html(
              '<div class="tex14px"><strong>HAPPINESS</strong></div><div class="vsmalltex"><hr color="black"></div>' +
                '<div class="vsmalltex"><br></div>',
            );
            el('div', { class: 'stattext' }, () => {
              if (t.happiness >= 20) {
                show(t.happiness, '_happiness');
                text('/100');
              } else {
                el('div', { class: 'red' }, () => {
                  show(t.happiness, '_happiness');
                  text('/100');
                });
              }
            });
          } else {
            el('div', { class: 'tex11px' }, () => {
              el('strong', {}, () => {
                html('STAMINA<br>(');
                show(t.npc.girlname, '_npc.girlname');
                text(')');
              });
            });
            el('div', { class: 'stattext' }, () => {
              show(t.npc.tempstamina, '_npc.tempstamina');
              text('/');
              show(t.npc.maxstamina, '_npc.maxstamina');
            });
          }
        });
        el('div', { class: 'stat5' }, () => {
          html('<div class="vsmalltex"><br></div>');
          if (t.inthree !== true) {
            html(
              '<div class="tex14px"><strong>STAMINA</strong></div><div class="vsmalltex padd5right">' +
                '<hr color="black"></div><div class="vsmalltex"><br></div>',
            );
            el('div', { class: 'stattext' }, () => {
              if (t.tempstamina >= 10) {
                show(t.tempstamina, '_tempstamina');
                text('/');
                show(t.maxstamina, '_maxstamina');
              } else {
                el('div', { class: 'red' }, () => {
                  show(t.tempstamina, '_tempstamina');
                  text('/');
                  show(t.maxstamina, '_maxstamina');
                });
              }
            });
          } else {
            el('div', { class: 'tex11px' }, () => {
              el('strong', {}, () => {
                html('STAMINA<br>(');
                show(t.other.girlname, '_other.girlname');
                text(')');
              });
            });
            el('div', { class: 'stattext' }, () => {
              show(t.other.tempstamina, '_other.tempstamina');
              text('/');
              show(t.other.maxstamina, '_other.maxstamina');
            });
          }
        });
      });
    });
  }
}
