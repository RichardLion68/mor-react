// Migrated from Twine passage "NewRan" (tags: nobr).
import { either, html, include, random, s, setup, t, text } from '../../api';

export const meta = { name: 'NewRan', tags: ['nobr'] };

export default function p_NewRan() {
  s.newrandie = true;
  if (s.state === 0) {
    html(' <strong>ENGINE EXECUTED:</strong> New NPC random engine.<br>');
  }
  text('   ');
  t.ranran = random(1, 10);
  text(' ');
  t.ranran100 = random(1, 100);
  text('  ');
  if (t.iscap === undefined) {
    text(' ');
    s.asex = 0;
    text('  ');
  }
  text('  ');
  s.ran_warfame = 0;
  text(' ');
  s.ran_prest = 0;
  text(' ');
  s.ran_lesbian = 0;
  text(' ');
  s.ran_taint = 0;
  text(' ');
  s.ran_prostscore = 0;
  text('  ');
  s.ran_traitpure = 50;
  text('  ');
  s.ran_traitaggro = 50;
  text('  ');
  s.ran_traitscav = 0;
  text(' ');
  s.ran_traitbrawler = 0;
  text(' ');
  s.ran_traitcrack = 0;
  text(' ');
  s.ran_traitwarrior = 0;
  text(' ');
  s.ran_traitvanilla = 0;
  text(' ');
  s.ran_traitadvoc = 0;
  text(' ');
  s.ran_traitperf = 30;
  text(' ');
  s.ran_traittech = 0;
  text(' ');
  s.ran_traitwild = 0;
  text(' ');
  s.ran_traitacti = 0;
  text(' ');
  s.ran_traitjaded = 0;
  text(' ');
  s.ran_traitjester = 0;
  text(' ');
  s.ran_traitbreed = 0;
  text(' ');
  s.ran_traitfem = 0;
  text(' ');
  s.ran_traitextro = 30;
  text(' ');
  s.ran_traitnerd = 0;
  text(' ');
  s.ran_traitwork = 0;
  text(' ');
  s.ran_traitfrigid = 0;
  text(' ');
  s.ran_traitperv = 0;
  text(' ');
  s.ran_traitnymfo = 0;
  text(' ');
  s.ran_traitstarlet = 0;
  text(' ');
  s.ran_traitshame = 50;
  text(' ');
  s.ran_traitdaddy = 0;
  text(' ');
  s.ran_traitoralfix = 0;
  text(' ');
  s.ran_traitsize = 0;
  text(' ');
  s.ran_traitdelicate = 0;
  text(' ');
  s.ran_traitemo = 0;
  text(' ');
  s.ran_traitatt = 0;
  text(' ');
  s.ran_traitmat = 0;
  text(' ');
  s.ran_traitbrat = 0;
  text(' ');
  s.ran_traitmental = 0;
  text(' ');
  s.ran_traittrad = 0;
  text(' ');
  s.ran_traitartisan = 0;
  text(' ');
  s.ran_traitdead = 0;
  text(' ');
  s.ran_traitmanhunter = 0;
  text(' ');
  s.ran_traitadvoc = 0;
  text(' ');
  s.ran_traitnobi = 0;
  text(' ');
  s.ran_traitdom = 0;
  text(' ');
  s.ran_traitmusic = 0;
  text(' ');
  s.ran_singing = random(5, 15);
  text(' ');
  s.ran_occult = 0;
  text(' ');
  s.ran_traitcompany = 0;
  text(' ');
  s.ran_traitsweet = 0;
  text(' ');
  s.ran_traitaddict = 0;
  text(' ');
  s.ran_traitaddictstr = 0;
  text(' ');
  s.ran_traitaddictgood = 0;
  text(' ');
  s.ran_traitpain = 0;
  text(' ');
  s.ran_traitanal = 0;
  text(' ');
  s.ran_traitun = 0;
  text(' ');
  s.ran_traitgstar = 0;
  text(' ');
  s.ran_traitstima = 0;
  text(' ');
  s.ran_traitman = 0;
  text(' ');
  s.ran_traitber = 0;
  text(' ');
  s.ran_himp = 0;
  text(' ');
  s.ran_healimp = 0;
  text(' ');
  s.ran_headimp = 0;
  text(' ');
  s.ran_seximp = 0;
  text(' ');
  s.ran_armimp = 0;
  text(' ');
  s.ran_legimp = 0;
  text(' ');
  s.ran_eyeimp = 0;
  text('  ');
  s.ran_willpower = 0;
  text(' ');
  s.ran_kind = 0;
  text(' ');
  s.ran_discipline = 0;
  text(' ');
  s.ran_int = 0;
  text(' ');
  s.ran_dex = 0;
  text(' ');
  s.ran_aca = 0;
  text(' ');
  s.ran_tech = 0;
  text(' ');
  s.ran_med = 0;
  text(' ');
  s.ran_melee = 0;
  text(' ');
  s.ran_ranged = 0;
  text(' ');
  s.ran_domestic = 0;
  text(' ');
  s.ran_dancing = 0;
  text(' ');
  s.ran_per = 0;
  text(' ');
  s.ran_acro = 0;
  text(' ');
  s.ran_garden = 0;
  text(' ');
  s.ran_survival = 0;
  text(' ');
  s.ran_admin = 0;
  text(' ');
  s.ran_deepxp = 0;
  text(' ');
  s.ran_str = 0;
  text(' ');
  s.ran_beauty = 0;
  text(' ');
  s.ran_charisma = 0;
  text(' ');
  s.ran_masterlove = 0;
  text(' ');
  s.ran_scarefactor = 0;
  text(' ');
  s.ran_maxstamina = 0;
  text('   ');
  s.ran_likeanal = random(5, 40);
  text(' ');
  s.ran_likepussy = random(25, 45);
  text(' ');
  s.ran_likeoral = random(15, 45);
  text(' ');
  s.ran_likesadist = 0;
  text('   ');
  if (s.asex === 1) {
    text(' ');
    s.ran_str += random(5, 15);
    text(' ');
    s.ran_maxstamina += random(1, 6);
    text(' ');
    s.ran_melee += random(1, 6);
    text(' ');
  }
  text('  ');
  if (s.asex === 0) {
    text(' ');
    s.ran_dex += random(0, 4);
    text('  ');
    s.ran_charisma += random(1, 6);
    text(' ');
    s.ran_beauty += random(1, 6);
    text(' ');
  }
  text('  ');
  s.aback1 = random(1, 15);
  text('  ');
  s.aback2 = random(1, 29);
  text('   ');
  s.aback3 = random(1, 11);
  text('   ');
  s.aback5 = random(1, 11);
  text('  ');
  s.aback6 = 1;
  text('  ');
  s.aback7 = 1;
  text('  ');
  s.aback8 = random(1, 25);
  text('  ');
  s.aback9 = random(1, 12);
  text('   ');
  s.aback11 = random(1, 12);
  text('   ');
  s.ran_traitrel = either(1, 1, 1, 2, 2, 2, 2, 2, 4, 4, 5, 6, 8, 2);
  text(' ');
  s.ran_devotion = random(0, 45);
  text('   ');
  if (s.state === 0) {
    text(' ');
    s.aback9 = random(1, 12);
    text(' ');
    s.aback2 = 5;
    text(' ');
  }
  text('  ');
  if (t.capto === true) {
    text('  ');
    s.aback = either(1, 2, 1, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 14, 16, 17, 17, 17, 18, 18, 19, 20, 23);
    text('  ');
    s.aback1 = either(1, 2, 3, 4, 6, 8, 10, 12, 15);
    text('  ');
    s.aback2 = either(1, 2, 3, 4, 6, 7, 9, 10, 12, 16, 17, 18, 19, 23, 1, 2, 3, 4, 10, 23, 30);
    text('  ');
    if (s.aback2 === 19 && s.asex === 1) {
      s.aback2 = 18;
    }
    text('  ');
    s.aback8 = either(1, 2, 3, 5, 6, 7, 11, 12, 99, 99, 99, 99, 99, 99);
    text('  ');
    s.aback4 = -2;
    text('  ');
    if (s.asex === 1) {
      text(' ');
      s.adisplay = either(
        302,
        303,
        304,
        305,
        306,
        307,
        308,
        309,
        310,
        311,
        312,
        313,
        313,
        314,
        314,
        315,
        316,
        318,
        319,
        320,
        322,
        323,
        324,
        325,
        326,
        327,
        328,
        329,
        330,
        338,
        339,
        340,
      );
      text(' ');
    }
    text(' ');
    if (s.state === 0) {
      s.adisplay = either(338, 339, 340);
    }
    text('  ');
    if (s.asex === 0) {
      text(' ');
      s.adisplay = either(
        103,
        104,
        111,
        116,
        118,
        119,
        120,
        123,
        124,
        125,
        126,
        127,
        127,
        128,
        128,
        129,
        131,
        132,
        133,
        137,
        139,
        140,
        141,
        142,
        143,
        144,
        146,
        148,
        151,
        152,
        154,
        155,
        156,
        157,
        158,
        159,
        159,
        162,
        164,
        165,
        167,
        168,
        171,
        172,
        173,
        176,
        177,
        178,
        180,
        181,
        183,
        186,
        187,
        188,
        189,
        193,
        198,
      );
      text(' ');
    }
    text('  ');
    if (t.takenid === 371) {
      s.adisplay = setup.raanaNeighborFirstTitanV1606().girlid;
      text(' ');
    } else if (t.takenid === 376) {
      s.adisplay = setup.raanaVeraKestrelV1617().girlid;
      text(' ');
    } else if (t.takenid === 372) {
      s.adisplay = setup.raanaMerchantDaughterProfileV1608().girlid;
      text(' ');
    } else if (t.takenid === 373 || t.takenid === 374 || t.takenid === 375) {
      text(' ');
      s.adisplay = setup.raanaTitanLieutenantAvV1671(t.takenid);
      text(' ');
    }
    text('  ');
    if ((t.takenid === 371 || t.takenid === 376) && s.adisplay === 106) {
      text(' ');
      s.adisplay = 103;
      text(' ');
    }
    text('  ');
    s.ran_likesadist += random(0, 15);
    text(' ');
    if (s.asex === 1) {
      s.ran_likesadist += random(5, 15);
    }
    text(' ');
    s.ran_warfame += random(1, 20);
    text(' ');
    s.ran_maxstamina += random(1, 10);
    text('   ');
    if (t.takenid <= 1) {
      text(' ');
      s.ran_ranged += random(5, 15);
      text(' ');
      s.ran_melee += random(1, 5);
      text(' ');
    }
    text('  ');
    if (t.takenid === 2) {
      text(' ');
      s.ran_ranged += random(1, 5);
      text(' ');
      s.ran_melee += random(5, 15);
      text(' ');
    }
    text('  ');
    if (t.takenid === 3) {
      text(' ');
      s.ran_ranged += random(10, 15);
      text(' ');
      s.ran_melee += random(5, 8);
      text(' ');
    }
    text('  ');
    if (t.takenid === 4) {
      text(' ');
      s.ran_ranged += random(5, 8);
      text(' ');
      s.ran_melee += random(10, 15);
      text(' ');
      s.ran_str += random(1, 10);
      text(' ');
    }
    text('  ');
    if (t.takenid === 5) {
      text(' ');
      s.ran_ranged += random(15, 25);
      text(' ');
      s.ran_melee += random(5, 10);
      text(' ');
    }
    text('  ');
    if (t.takenid === 6) {
      text(' ');
      s.ran_ranged += random(5, 10);
      text(' ');
      s.ran_melee += random(12, 25);
      text(' ');
      s.ran_str += random(1, 15);
      text(' ');
    }
    text('  ');
    if (t.takenid === 7) {
      text(' ');
      s.ran_ranged += random(20, 30);
      text(' ');
      s.ran_melee += random(10, 15);
      text(' ');
    }
    text('  ');
    if (t.takenid === 8) {
      text(' ');
      s.ran_ranged += random(10, 15);
      text(' ');
      s.ran_melee += random(20, 30);
      text(' ');
      s.ran_dex += random(5, 25);
      text(' ');
      s.ran_str += random(5, 15);
      text(' ');
    }
    text('  ');
    if (t.takenid === 9) {
      text(' ');
      s.ran_ranged += random(30, 40);
      text(' ');
      s.ran_melee += random(10, 15);
      text(' ');
      s.ran_str += random(5, 15);
      text(' ');
    }
    text('  ');
    if (t.takenid === 10) {
      text(' ');
      s.ran_ranged += random(10, 15);
      text(' ');
      s.ran_melee += random(25, 40);
      text(' ');
      s.ran_dex += random(15, 25);
      text(' ');
      s.ran_str += random(5, 25);
      text(' ');
    }
    text('  ');
    if (t.takenid === 11) {
      text(' ');
      s.ran_ranged += random(40, 50);
      text(' ');
      s.ran_melee += random(15, 20);
      text(' ');
      s.ran_str += random(5, 15);
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
    }
    text('  ');
    if (t.takenid === 12) {
      text(' ');
      s.ran_ranged += random(10, 18);
      text(' ');
      s.ran_melee += random(40, 50);
      text(' ');
      s.ran_str += random(5, 30);
      text(' ');
      s.ran_dex += random(10, 35);
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
      s.ran_traitbrawler += either(0, 0, 0, 100);
      text(' ');
    }
    text('  ');
    if (t.takenid === 13) {
      text(' ');
      s.ran_warfame += 20;
      text(' ');
      s.ran_ranged += random(40, 65);
      text(' ');
      s.ran_melee += random(15, 20);
      text(' ');
      s.ran_str += random(5, 20);
      text(' ');
      s.ran_maxstamina += random(15, 25);
      text(' ');
      s.ran_traitwarrior += either(0, 0, 100);
      text(' ');
    }
    text('  ');
    if (t.takenid === 14) {
      text(' ');
      s.ran_warfame += 20;
      text(' ');
      s.ran_ranged += random(15, 20);
      text(' ');
      s.ran_melee += random(40, 60);
      text(' ');
      s.ran_str += random(10, 35);
      text(' ');
      s.ran_dex += random(10, 35);
      text(' ');
      s.ran_maxstamina += random(15, 25);
      text(' ');
      s.ran_traitbrawler += either(0, 0, 100);
      text(' ');
    }
    text('  ');
    if (t.takenid === 15) {
      text(' ');
      s.ran_warfame += 25;
      text(' ');
      s.ran_ranged += random(45, 60);
      text(' ');
      s.ran_melee += random(18, 20);
      text(' ');
      s.ran_str += random(10, 25);
      text(' ');
      s.ran_maxstamina += random(25, 35);
      text(' ');
      s.ran_traitwarrior += either(0, 0, 100);
      text(' ');
      s.ran_body = either(7, 7, 8);
      text(' ');
      t.scriptedbody = true;
      text(' ');
      s.ran_we = random(90, 110);
      text(' ');
      s.ran_height = random(180, 200);
      text(' ');
    }
    text('  ');
    if (t.takenid === 16) {
      text(' ');
      s.ran_warfame += 25;
      text(' ');
      s.ran_ranged += random(18, 20);
      text(' ');
      s.ran_melee += random(45, 60);
      text(' ');
      s.ran_str += random(15, 35);
      text(' ');
      s.ran_dex += random(15, 35);
      text(' ');
      s.ran_maxstamina += random(25, 45);
      text(' ');
      s.ran_traitbrawler += either(0, 0, 100);
      text(' ');
      s.ran_body = 8;
      text(' ');
      t.scriptedbody = true;
      text(' ');
      s.ran_we = random(95, 120);
      text(' ');
      s.ran_height = random(188, 211);
      text(' ');
    }
    text('  ');
    if (t.takenid >= 13 && t.takenid <= 16) {
      text(' ');
      s.ran_survival += 5;
      text(' ');
      s.ran_int += 5;
      text(' ');
      s.ran_willpower += random(5, 25);
      text(' ');
    }
    text('  ');
    if (s.asex === 0 && s.ran_str > 55) {
      s.ran_str = 55;
    }
    text('   ');
    if (
      t.carryname === 'TORTURER' ||
      t.carryname === 'RAPIST' ||
      t.carryname === 'TORMENTER' ||
      t.carryname === 'DEFILER' ||
      t.carryname === 'RUINER' ||
      t.carryname === 'HARASSER' ||
      t.carryname === 'DESTROYER'
    ) {
      text(' ');
      s.ran_kind -= 10;
      text(' ');
      s.ran_traitpure -= random(5, 15);
      text(' ');
    }
    text('  ');
    if (
      t.carryname === 'SOGEKIHEI' ||
      t.carryname === 'SHŌJŪHEI' ||
      t.carryname === 'SURAGOI' ||
      t.carryname === 'SAMURAI' ||
      t.carryname === 'YOUNG SAMURAI'
    ) {
      text(' ');
      s.aback = -20;
      text(' ');
      t.giveredtide = true;
      text(' ');
      t.scriptrel = true;
      text(' ');
      t.newaname = either(
        'Hamsa',
        'Ren',
        'Yuki',
        'Sota',
        'Yuto',
        'Kaito',
        'Riku',
        'Takumi',
        'Daiki',
        'Hayato',
        'Shota',
        'Kazuki',
        'Ryota',
        'Takeru',
        'Yuma',
        'Kenta',
        'Naoki',
        'Koji',
        'Masato',
        'Shinji',
        'Akira',
        'Hiroshi',
        'Kenji',
        'Tatsuya',
        'Makoto',
      );
      text(' ');
      t.newalast = either(
        'of The Web',
        'of The Storm',
        'of The Meadow',
        'from The Hill',
        'of The Sea',
        'of The Forest',
      );
      text(' ');
      if (t.carryname === 'SURAGOI') {
        text(' ');
        t.newalast = 'of The Dragon';
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (
      t.carryname === 'EL CAPATAZ' ||
      t.carryname === 'TENIENTE' ||
      t.carryname === 'SOLDADO' ||
      t.carryname === 'SICARIO' ||
      t.carryname === 'TIRADOR'
    ) {
      text(' ');
      t.givecatho = true;
      text(' ');
      t.scriptrel = true;
      text(' ');
      t.newaname = either(
        'José',
        'Juan',
        'Miguel',
        'Carlos',
        'Luis',
        'Javier',
        'Diego',
        'Alejandro',
        'Antonio',
        'Fernando',
        'Manuel',
        'Raúl',
        'Ricardo',
        'Eduardo',
        'Jorge',
        'Sergio',
        'Roberto',
        'Francisco',
        'Ramón',
        'Héctor',
        'Pedro',
        'Alberto',
        'Ángel',
        'Emilio',
        'Victor',
      );
      text(' ');
      t.newalast = either(
        'Garcia',
        'Rodriguez',
        'Gonzalez',
        'Martinez',
        'Lopez',
        'Hernandez',
        'Perez',
        'Sanchez',
        'Ramirez',
        'Torres',
        'Flores',
        'Rivera',
        'Morales',
        'Vargas',
        'Castillo',
        'Ortega',
        'Navarro',
        'Delgado',
        'Mendoza',
        'Rojas',
        'Guerrero',
        'Cortes',
        'Fuentes',
        'Salazar',
        'Carrillo',
      );
      text(' ');
    }
    text('  ');
    if (
      t.carryname === 'HURAIJ' ||
      t.carryname === 'NINJA' ||
      t.carryname === 'TOUZOKU' ||
      t.carryname === 'MASTER RUI' ||
      t.carryname === 'MASTER GAI' ||
      t.carryname === 'MASTER KAKKA'
    ) {
      text(' ');
      s.adisplay = either(334, 335, 336, 337);
      text(' ');
      if (s.adisplay === 335) {
        s.aage = random(38, 50);
        t.newage = true;
      }
      text(' ');
    }
    text('   ');
    if (
      t.carryname === 'ZEALOT' ||
      t.carryname === 'ELITE ZEALOT' ||
      t.carryname === 'HIGH PRIEST' ||
      t.carryname === 'RED GUARD'
    ) {
      text(' ');
      t.givectm = true;
      text(' ');
      t.scriptrel = true;
      text(' ');
    }
    text('  ');
    if (
      t.carryname === 'VIKING' ||
      t.carryname === 'AESIR VETERAN' ||
      t.carryname === 'AESIR GRUNT' ||
      t.carryname === 'AESIR' ||
      t.carryname === 'AESIR JARL' ||
      t.carryname === 'SKARPSKYTT'
    ) {
      text(' ');
      t.newaname = either(
        'Johan',
        'Runar',
        'Torbjörn',
        'Erik',
        'Ragnar',
        'Mikael',
        'Tomas',
        'Leif',
        'Arvid',
        'Sigurd',
        'Björn',
        'Stellan',
        'Henrik',
        'Einar',
        'Alrik',
        'Vidar',
        'Magnus',
        'Oskar',
        'Halvar',
        'Knut',
      );
      text(' ');
      t.newalast = either(
        'Borg',
        'Bergström',
        'Lindgren',
        'Håkansson',
        'Ravn',
        'Skarsgård',
        'Nyström',
        'Isaksson',
        'Ulfsen',
        'Dahl',
        'Strid',
        'Vinter',
        'Holm',
        'Ask',
        'af Klint',
        'Blomqvist',
        'Storm',
        'Frost',
        'Hellström',
        'Sjöberg',
        'Thorsson',
      );
      text(' ');
      t.giveaes = true;
      text(' ');
      t.scriptrel = true;
      text(' ');
    }
    text('  ');
    if (t.carryname === 'MASTER RUI') {
      text(' ');
      t.newaname = 'Genja';
      text(' ');
      t.newalast = 'Rui';
      text(' ');
      s.ran_traitbrawler += 80;
      text(' ');
      s.ran_kind -= 8;
      text(' ');
    }
    text(' ');
    if (t.carryname === 'MASTER GAI') {
      text(' ');
      t.newaname = 'Tensi';
      text(' ');
      t.newalast = 'Gai';
      text(' ');
      s.ran_traitbrawler += 80;
      text(' ');
      s.ran_kind -= 12;
      text(' ');
      s.ran_maxstamina += 15;
      text(' ');
    }
    text('  ');
    if (t.carryname === 'JAMES WHITE') {
      text(' ');
      t.newaname = 'James';
      text(' ');
      t.newalast = 'White';
      text(' ');
      s.aback = -72;
      text(' ');
      s.aback4 = -72;
      text(' ');
      s.ran_maxstamina += 15;
      text(' ');
      s.ran_str += 15;
      text(' ');
      s.ran_dex += 25;
      text(' ');
      s.ran_ranged += 25;
      text(' ');
      s.ran_survival += 15;
      text(' ');
      s.ran_lesbian += random(20, 35);
      text(' ');
    }
    text(' ');
    if (t.carryname === 'SANDERS') {
      text(' ');
      t.newaname = 'Tom';
      text(' ');
      t.newalast = 'Sanders';
      text(' ');
      s.aback = -73;
      text(' ');
      s.aback4 = -73;
      text(' ');
      s.ran_str += 15;
      text(' ');
      s.ran_maxstamina += 15;
      text(' ');
      s.ran_dex += 25;
      text(' ');
      s.ran_ranged += 15;
      text(' ');
      s.ran_traitwild += 100;
      text(' ');
      s.ran_survival += 35;
      text(' ');
    }
    text(' ');
    if (t.carryname === 'RODERICK') {
      text(' ');
      t.newaname = 'Roderick';
      text(' ');
      t.newalast = 'Hallse';
      text(' ');
      s.aback = -74;
      text(' ');
      s.aback4 = -74;
      text(' ');
      s.ran_str += 15;
      text(' ');
      s.ran_maxstamina += 15;
      text(' ');
      s.ran_melee += 35;
      text(' ');
      s.ran_beauty -= 15;
      text(' ');
      s.ran_traitscav += 100;
      text(' ');
      s.ran_survival += 35;
      text(' ');
      s.ran_kind -= 15;
      text(' ');
      s.ran_traitaggro = 100;
      text(' ');
      s.aback1 = 3;
      text(' ');
      s.aage = 36;
      text(' ');
      t.newage = true;
      text(' ');
      s.adisplay = 316;
      text(' ');
    }
    text('  ');
    if (t.carryname === 'FERAL PUNK' || t.carryname === 'FERAL BRAWLER') {
      text(' ');
      t.carryaddiction = true;
      text(' ');
    }
    text('  ');
    if (t.carryname === 'S. TRIBALIST' || t.carryname === 'SWAMP RAIDER' || t.carryname === 'SWAMP PRINCE') {
      text(' ');
      s.secretblock = true;
      text(' ');
      s.aback = -75;
      text(' ');
      s.aback4 = -75;
      text(' ');
      s.ran_str += 15;
      text(' ');
      s.ran_maxstamina += 25;
      text(' ');
      s.ran_melee += 35;
      text(' ');
      s.ran_beauty -= 10;
      text(' ');
      s.ran_traitbrawler += either(0, 100);
      text(' ');
      s.ran_traitwarrior += either(0, 0, 0, 100);
      text(' ');
      s.ran_traitber += either(0, 0, 0, 0, 0, 100);
      text(' ');
      s.ran_traitscav += either(0, 100);
      text(' ');
      s.ran_survival += 35;
      text(' ');
      s.ran_kind -= 15;
      text(' ');
      s.ran_traitaggro += either(0, 0, 100);
      text(' ');
      s.ran_traitin = either(0, 0, 0, 25, 50, 75, 100);
      text(' ');
      t.newalast = either('Grimm', 'Combs', 'Braddock', 'Cabot');
      text(' ');
      s.aback5 = 'Swamp Tribe';
      text(' ');
      s.ran_traitcompany = s.aback5;
      text(' ');
      t.newaname = either(
        'Shelter',
        'Bob',
        'Cloo',
        'Darke',
        'Feller',
        'Brunt',
        'Gruntar',
        'Heyman',
        'True',
        'Ture',
        'Foppo',
        'Deffy',
        'Tris',
        'Hoo',
        'Gamma',
        'Mordy',
        'Saint',
        'Heski',
      );
      text(' ');
      s.aback8 = 99;
      text('  ');
      s.ran_taint = random(5, 50);
      text(' ');
    }
    text('  ');
    if (t.takenid === 17) {
      text(' ');
      s.secretblock = true;
      text('  ');
      s.ran_ranged += random(10, 15);
      text(' ');
      s.ran_melee += random(10, 15);
      text(' ');
      s.ran_body = either(6, 7);
      text(' ');
      if (t.name === 'BOE FELTON') {
        text(' ');
        t.newaname = 'Boe';
        text(' ');
        t.newalast = 'Felton';
        text(' ');
        s.aback = -66;
        text(' ');
        s.aback4 = -66;
        text(' ');
        s.ran_traitdead = 100;
        text(' ');
      }
      text(' ');
      if (t.name === 'LARE FELTON') {
        text(' ');
        t.newaname = 'Lare';
        text(' ');
        t.newalast = 'Felton';
        text(' ');
        s.aback = -66;
        text(' ');
        s.aback4 = -66;
        text(' ');
      }
      text(' ');
      if (t.name === 'JON FELTON') {
        text(' ');
        t.newaname = 'Jon';
        text(' ');
        t.newalast = 'Felton';
        text(' ');
        s.aback = -66;
        text(' ');
        s.aback4 = -66;
        text(' ');
      }
      text(' ');
      if (t.name === 'JEFF FELTON') {
        text(' ');
        t.newaname = 'Jeff';
        text(' ');
        t.newalast = 'Felton';
        text(' ');
        s.aback = -66;
        text(' ');
        s.aback4 = -66;
        text(' ');
      }
      text(' ');
      if (t.name === 'ERIK') {
        text(' ');
        t.newaname = 'Erik';
        text(' ');
        t.newalast = 'Fälth';
        text(' ');
        s.aback = 0;
        text(' ');
        s.aback4 = -67;
        text(' ');
        s.adisplay = 319;
        text(' ');
        s.ran_admin += 20;
        text(' ');
        s.ran_str += 40;
        text(' ');
        s.aage = 31;
        text(' ');
        t.scriptrel = true;
        text(' ');
        s.ran_traitrel = 4;
        text(' ');
        s.ran_traitaddict = 6;
        text(' ');
        s.ran_traitaddictstr = 40;
        text(' ');
        s.ran_traitaddictgood = 1;
        text(' ');
      }
      text(' ');
      if (t.name === 'JOHAN') {
        text(' ');
        t.newaname = 'Johan';
        text(' ');
        t.newalast = 'Fälth';
        text(' ');
        s.aback = 0;
        text(' ');
        s.aback4 = -67;
        text(' ');
        s.aback9 = 0;
        text(' ');
        s.aage = 34;
        text(' ');
        t.scriptrel = true;
        text(' ');
        s.ran_traitrel = 4;
        text(' ');
      }
      text(' ');
      if (t.name === 'VIKING' || t.name === 'AESIR VETERAN') {
        text(' ');
        s.ran_str += random(20, 30);
        text(' ');
        s.ran_ranged += random(15, 25);
        text(' ');
        s.ran_melee += random(15, 25);
        text(' ');
        s.ran_survival += random(15, 30);
        text(' ');
        s.ran_discipline += random(10, 30);
        text(' ');
        s.ran_willpower += random(15, 30);
        text(' ');
        t.giveaes = true;
        text(' ');
        t.scriptrel = true;
        text(' ');
      }
      text(' ');
      if (t.name === 'GERO') {
        text(' ');
        t.newaname = 'Gero';
        text(' ');
        t.newalast = 'Falkenstein';
        text(' ');
        s.ran_admin += 70;
        text(' ');
        s.ran_str += 20;
        text(' ');
        s.ran_int += 20;
        text(' ');
        s.ran_ranged += 30;
        text(' ');
        s.ran_melee += 20;
        text(' ');
        s.ran_survival += 40;
        text(' ');
        s.ran_willpower += 20;
        text(' ');
        s.ran_discipline += 20;
        text(' ');
        s.ran_traittrad += 90;
        text(' ');
        s.ran_maxstamina += 10;
        text(' ');
        s.aback = -68;
        text(' ');
        s.aback4 = -68;
        text(' ');
        s.aback9 = 0;
        text(' ');
        s.aage = 40;
        text(' ');
        s.adisplay = 316;
        text(' ');
      }
      text(' ');
      if (t.name === 'GERO JR.') {
        text(' ');
        t.newaname = 'Gero Jr.';
        text(' ');
        t.newalast = 'Falkenstein';
        text(' ');
        s.ran_str += 20;
        text(' ');
        s.ran_dex += 30;
        text(' ');
        s.ran_ranged += 20;
        text(' ');
        s.ran_melee += 20;
        text(' ');
        s.ran_traitpure -= 40;
        text(' ');
        s.ran_maxstamina += 20;
        text(' ');
        s.ran_height = 170;
        text(' ');
        s.aback = -68;
        text(' ');
        s.aback4 = -68;
        text(' ');
        s.aback9 = 0;
        text(' ');
        s.aage = 20;
        text(' ');
        s.adisplay = 313;
        text(' ');
      }
      text(' ');
      if (t.name === 'ANDERS') {
        text(' ');
        t.newaname = 'Anders';
        text(' ');
        t.newalast = 'Lundqvist';
        text(' ');
        s.adisplay = 318;
        text(' ');
        s.ran_likesadist += 45;
        text(' ');
        s.ran_str += 30;
        text(' ');
        s.ran_pussyxp += 100;
        text(' ');
        s.ran_dex += 10;
        text(' ');
        s.ran_ranged += 35;
        text(' ');
        s.ran_melee += 25;
        text(' ');
        s.ran_traitpure -= 40;
        text(' ');
        s.ran_traitperv += 80;
        text(' ');
        s.ran_traitwarrior += 80;
        text(' ');
        s.ran_kind -= 20;
        text(' ');
        s.ran_maxstamina += 30;
        text(' ');
        s.aback = -69;
        text(' ');
        s.aback4 = -69;
        text(' ');
      }
      text(' ');
      if (t.name === 'COIBAN') {
        text(' ');
        t.newaname = 'Andor';
        text(' ');
        t.newalast = 'Coiban';
        text(' ');
        s.adisplay = 314;
        text(' ');
        s.ran_likesadist += 25;
        text(' ');
        s.ran_str += 30;
        text(' ');
        s.ran_pussyxp += 70;
        text(' ');
        s.ran_dex += 15;
        text(' ');
        s.ran_ranged += 25;
        text(' ');
        s.ran_melee += 25;
        text(' ');
        s.ran_traitwarrior += 80;
        text(' ');
        s.ran_kind -= 2;
        text(' ');
        s.ran_maxstamina += 40;
        text(' ');
        s.ran_traitaddict = 4;
        text(' ');
        s.ran_traitaddictstr = 90;
        text(' ');
        s.ran_traitaddictgood = 1;
        text(' ');
      }
      text(' ');
      if (t.name === 'MASTER KAKKA') {
        text(' ');
        t.newaname = 'Huio';
        text(' ');
        t.newalast = 'Kakka';
        text(' ');
        s.ran_str += 30;
        text(' ');
        s.ran_dex += 40;
        text(' ');
        s.ran_ranged += 15;
        text(' ');
        s.ran_melee += 55;
        text(' ');
        s.ran_traitwarrior += 80;
        text(' ');
        s.ran_traitbrawler += 80;
        text(' ');
        s.ran_kind -= 10;
        text(' ');
        s.ran_maxstamina += 60;
        text(' ');
      }
      text(' ');
      if (t.name === 'DAMIEN WATTS') {
        text(' ');
        t.newaname = 'Damien';
        text(' ');
        t.newalast = 'Watts';
        text(' ');
        s.adisplay = 312;
        text(' ');
        s.ran_str += 40;
        text(' ');
        s.ran_dex += 50;
        text(' ');
        s.ran_ranged += 45;
        text(' ');
        s.ran_melee += 25;
        text(' ');
        s.ran_traitwarrior += 80;
        text(' ');
        s.ran_traitweapon = 1;
        text(' ');
        s.ran_traittech = 100;
        text(' ');
        s.ran_kind -= 5;
        text(' ');
        s.ran_himp = 1;
        text(' ');
        s.ran_maxstamina += 60;
        text(' ');
        s.ran_traitaddict = 5;
        text(' ');
        s.ran_traitaddictstr = 60;
        text(' ');
        s.ran_traitaddictgood = 1;
        text(' ');
      }
      text(' ');
      if (t.name === 'HOLMSTROM') {
        text(' ');
        t.newaname = 'Lars';
        text(' ');
        t.newalast = 'Holmstrom';
        text(' ');
        s.ran_likesadist += 25;
        text(' ');
        s.ran_pussyxp += 85;
        text(' ');
        s.ran_str += 30;
        text(' ');
        s.ran_dex += 20;
        text(' ');
        s.ran_ranged += 5;
        text(' ');
        s.ran_melee += 25;
        text(' ');
        s.ran_traitwarrior += 80;
        text(' ');
        s.ran_kind -= 9;
        text(' ');
        s.ran_maxstamina += 30;
        text(' ');
        s.ran_body = 7;
        text(' ');
      }
      text(' ');
      if (t.name === 'DUNNER') {
        text(' ');
        t.newaname = 'Dunner';
        text(' ');
        t.newalast = 'Corvette';
        text(' ');
        s.ran_likesadist += 55;
        text(' ');
        s.ran_pussyxp += 85;
        text(' ');
        s.ran_str += 40;
        text(' ');
        s.ran_dex += 20;
        text(' ');
        s.ran_ranged += 55;
        text(' ');
        s.ran_melee += 25;
        text(' ');
        s.ran_traitwarrior += 80;
        text(' ');
        s.ran_traitcompany = 'Urban Titans';
        text(' ');
        s.aback5 = 'Urban Titans';
        text(' ');
        s.ran_traitweapon = 3;
        text(' ');
        s.ran_kind -= 9;
        text(' ');
        s.ran_himp = 1;
        text(' ');
        s.ran_maxstamina += 60;
        text(' ');
        s.aback = -70;
        text(' ');
        s.aback4 = -70;
        text(' ');
        s.ran_body = 7;
        text(' ');
      }
      text(' ');
      if (t.name === 'ARMANI') {
        text(' ');
        t.newaname = 'Malak';
        text(' ');
        t.newalast = 'Armani';
        text(' ');
        s.ran_likesadist += 35;
        text(' ');
        s.ran_pussyxp += 85;
        text(' ');
        s.ran_str += 70;
        text(' ');
        s.ran_dex += 29;
        text(' ');
        s.ran_survival += 29;
        text(' ');
        s.ran_ranged += 35;
        text(' ');
        s.ran_melee += 55;
        text(' ');
        s.ran_traitwarrior += 80;
        text(' ');
        s.ran_traitbrawler += 80;
        text(' ');
        s.ran_traitcompany = 'Urban Titans';
        text(' ');
        s.aback5 = 'Urban Titans';
        text(' ');
        s.ran_traitweapon = 8;
        text(' ');
        s.ran_kind -= 10;
        text(' ');
        s.ran_himp = 1;
        text(' ');
        s.ran_maxstamina += 70;
        text(' ');
        s.aback = -70;
        text(' ');
        s.aback4 = -70;
        text(' ');
        s.ran_body = 8;
        text(' ');
        s.ran_traitaddict = 5;
        text(' ');
        s.ran_traitaddictstr = 90;
        text(' ');
        s.ran_traitaddictgood = 1;
        text(' ');
        s.ran_traitber = 100;
        text(' ');
      }
      text(' ');
      if (t.name === 'LEE') {
        text(' ');
        t.newaname = 'Hansor';
        text(' ');
        t.newalast = 'Lee';
        text(' ');
        s.ran_likesadist += 15;
        text(' ');
        s.ran_pussyxp += 75;
        text(' ');
        s.ran_str += 50;
        text(' ');
        s.ran_dex += 50;
        text(' ');
        s.ran_survival += 20;
        text(' ');
        s.ran_discipline += 20;
        text(' ');
        s.ran_ranged += 85;
        text(' ');
        s.ran_melee += 55;
        text(' ');
        s.ran_traitwarrior += 80;
        text(' ');
        s.ran_traitcompany = 'Urban Titans';
        text(' ');
        s.aback5 = 'Urban Titans';
        text(' ');
        s.ran_traitwild = 100;
        text(' ');
        s.ran_kind += 6;
        text(' ');
        s.ran_himp = 1;
        text(' ');
        s.ran_maxstamina += 75;
        text(' ');
        s.aback = -70;
        text(' ');
        s.aback4 = -70;
        text(' ');
        s.ran_body = 7;
        text(' ');
      }
      text(' ');
      if (t.name === 'ZANAR') {
        text(' ');
        t.newaname = 'Jeff';
        text(' ');
        t.newalast = 'Zanar';
        text(' ');
        s.ran_str += 30;
        text(' ');
        s.ran_dex += 40;
        text(' ');
        s.ran_ranged += 65;
        text(' ');
        s.ran_melee += 25;
        text(' ');
        s.ran_traitperv += 85;
        text(' ');
        s.ran_likesadist += 75;
        text(' ');
        s.ran_pussyxp += 85;
        text(' ');
        s.ran_traitcompany = 'Urban Titans';
        text(' ');
        s.aback5 = 'Urban Titans';
        text(' ');
        s.ran_traitweapon = 3;
        text(' ');
        s.ran_kind -= 10;
        text(' ');
        s.ran_himp = 1;
        text(' ');
        s.ran_maxstamina += 60;
        text(' ');
        s.aback = -70;
        text(' ');
        s.aback4 = -70;
        text(' ');
        s.ran_body = 7;
        text(' ');
      }
      text(' ');
      if (t.name === 'SWAMP KING') {
        text(' ');
        t.newaname = 'Goolan';
        text(' ');
        t.newalast = 'Darnassi';
        text(' ');
        s.ran_taint += 20;
        text(' ');
        s.ran_body = 8;
        text(' ');
        s.aage = 39;
        text(' ');
        s.ran_str += 70;
        text(' ');
        s.ran_pussyxp += 55;
        text(' ');
        s.ran_ranged += 35;
        text(' ');
        s.ran_survival += 35;
        text(' ');
        s.ran_traitscav += either(100, 0, 0, 79);
        text(' ');
        s.ran_melee += 30;
        text(' ');
        s.ran_willpower += 20;
        text(' ');
        s.ran_beauty -= 10;
        text(' ');
        s.adisplay = 305;
        text(' ');
        s.ran_maxstamina += 45;
        text(' ');
        s.ran_kind -= 16;
        text(' ');
        s.ran_int -= 20;
        text(' ');
        s.aback1 = 3;
        text(' ');
        s.ran_warfame = 25;
        text(' ');
        s.aback2 = 10;
        text('  ');
        s.ran_height = 192;
        text(' ');
        s.ran_we = 100;
        text(' ');
        s.ran_likesadist += 40;
        text(' ');
        s.ran_traitperv = 100;
        text(' ');
        s.ran_traitwild = 100;
        text(' ');
        s.ran_traitmental = 100;
        text(' ');
        s.ran_traitaggro += 60;
        text(' ');
        s.ran_traitdead = 100;
        text(' ');
        s.aback = -71;
        text(' ');
        s.aback4 = -71;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('    ');
  if (t.redtider === true) {
    text(' ');
    s.aback = -20;
    text(' ');
    s.adisplay = either(149, 150);
    text(' ');
  }
  text('  ');
  if (t.capisfem === true) {
    text(' ');
  }
  text('  ');
  if (t.capismale === true) {
    text(' ');
  }
  text('  ');
  if (s.adisplay === 106 && s.averytwin !== true) {
    text(' ');
    s.aback = -21;
    text(' ');
    s.aback4 = -1;
    text(' ');
    t.inavery = true;
    text(' ');
  }
  text('   ');
  if (s.adisplay === 160) {
    text(' ');
    s.aback = -3;
    text(' ');
  }
  text('   ');
  if (t.iscap === undefined) {
    text('  ');
    include('RanGirl');
    text(' ');
  }
  text(' ');
  if (t.name === 'Captured girl') {
    text('  ');
    include('RanGirl');
    text(' ');
  }
  text(' ');
  s.aname = t.name;
  text(' ');
  s.alast = t.lastname;
  text('  ');
  include('NewRanBack');
  text('   ');
  if (s.aback1 === 1) {
    text('  ');
    s.ran_kind -= random(10, 15);
    text(' ');
    s.ran_maxstamina += random(5, 15);
    text(' ');
    s.ran_pussyxp += random(5, 25);
    text(' ');
    s.ran_oralxp += random(5, 25);
    text(' ');
    s.ran_analxp += random(1, 15);
    text(' ');
    s.ran_traitjaded += random(10, 25);
    text(' ');
    s.ran_likesadist += random(-6, 10);
    text(' ');
    s.avirgin = false;
    text(' ');
    s.ran_traitpure -= random(10, 25);
    text(' ');
    s.ran_traitaggro += random(1, 45);
    text(' ');
    s.ran_traitemo += random(1, 65);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 2) {
    text('  ');
    s.ran_kind -= random(1, 15);
    text(' ');
    s.ran_maxstamina += random(5, 10);
    text(' ');
    s.ran_pussyxp += random(1, 15);
    text(' ');
    s.ran_oralxp += random(1, 15);
    text(' ');
    s.ran_traitjaded += random(1, 25);
    text(' ');
    s.avirgin = false;
    text(' ');
    s.ran_traitpure -= random(1, 15);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 3) {
    text('  ');
    s.ran_kind -= random(1, 10);
    text(' ');
    s.ran_maxstamina += random(5, 10);
    text(' ');
    s.ran_traitjaded += random(1, 15);
    text(' ');
    s.ran_traitpure -= random(1, 10);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 4) {
    text('  ');
    s.ran_survival += random(10, 15);
    text(' ');
    s.ran_kind -= random(1, 6);
    text(' ');
    s.ran_traitjaded += random(1, 5);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 5) {
    text('  ');
    s.ran_kind += random(-5, 5);
    text(' ');
    s.ran_traitjaded += random(1, 5);
    text(' ');
    s.ran_domestic += random(1, 15);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 6) {
    text('  ');
    s.ran_kind += random(1, 6);
    text(' ');
    s.ran_domestic += random(1, 15);
    text(' ');
    s.ran_willpower += random(7, 15);
    text(' ');
    s.ran_discipline += random(5, 10);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 7) {
    text('  ');
    s.ran_kind += random(1, 6);
    text(' ');
    s.ran_aca += random(5, 15);
    text(' ');
    s.ran_willpower += random(7, 15);
    text(' ');
    s.ran_discipline += random(5, 10);
    text(' ');
    s.ran_traitnerd += random(5, 10);
    text('  ');
    if (s.aback3 === 4) {
      s.ran_beauty += random(10, 40);
    }
    text(' ');
  }
  text('  ');
  if (s.aback1 === 8 && s.aback <= 6) {
    text(' ');
    s.aback1 = 9;
    text(' ');
  }
  text(' ');
  if (s.aback1 === 8) {
    text('  ');
    s.ran_kind += random(1, 6);
    text(' ');
    s.ran_tech += random(5, 15);
    text(' ');
    s.ran_willpower += random(7, 15);
    text(' ');
    s.ran_discipline += random(5, 10);
    text(' ');
    s.ran_traitnerd += either(5, 10, 50, 60, 76, 100, 100);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 9) {
    text('  ');
    s.ran_kind += random(10, 35);
    text(' ');
    s.ran_aca += random(2, 5);
    text(' ');
    s.ran_domestic += random(5, 15);
    text(' ');
    s.ran_willpower += random(15, 25);
    text(' ');
    s.ran_traitaggro -= random(5, 25);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 10) {
    text('  ');
    s.ran_kind -= random(1, 5);
    text(' ');
    s.ran_traitjaded += random(5, 10);
    text(' ');
    s.ran_domestic += random(5, 15);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 11) {
    text('  ');
    s.ran_kind += random(10, 15);
    text(' ');
    s.ran_domestic += random(5, 15);
    text(' ');
    s.ran_traitfem += either(0, 0, 0, 0, 75, 100);
    text(' ');
    s.ran_lesbian += either(0, 0, 0, 0, 10, 12, 15);
    text(' ');
    s.ran_willpower += random(15, 25);
    text(' ');
    s.ran_discipline += random(5, 10);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 12) {
    text('  ');
    s.ran_willpower += random(15, 25);
    text(' ');
    s.ran_melee += random(10, 38);
    text(' ');
    s.ran_str += random(2, 8);
    text(' ');
    s.ran_dex += random(2, 8);
    text(' ');
    s.ran_maxstamina += random(5, 18);
    text(' ');
    s.ran_ranged += random(2, 8);
    text(' ');
    s.ran_survival += random(2, 8);
    text(' ');
    s.ran_traitbrawler += random(2, 28);
    text(' ');
    s.ran_discipline += random(10, 20);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 13) {
    text('  ');
    s.ran_willpower += random(15, 25);
    text(' ');
    s.ran_melee += random(5, 15);
    text(' ');
    s.ran_str += random(2, 8);
    text(' ');
    s.ran_dex += random(10, 20);
    text(' ');
    s.ran_maxstamina += random(5, 20);
    text(' ');
    s.ran_traitbrawler += random(2, 8);
    text(' ');
    s.ran_discipline += random(9, 20);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 14) {
    text('  ');
    s.ran_willpower += random(5, 15);
    text(' ');
    s.ran_int += random(5, 15);
    text(' ');
    s.ran_str += random(2, 8);
    text(' ');
    s.ran_maxstamina += random(5, 20);
    text(' ');
  }
  text(' ');
  if (s.aback1 === 15) {
    text('  ');
    s.ran_willpower += random(5, 10);
    text(' ');
    s.ran_melee += random(5, 10);
    text(' ');
    s.ran_str += random(2, 6);
    text(' ');
    s.ran_dex += random(2, 6);
    text(' ');
    s.ran_maxstamina += random(5, 10);
    text(' ');
    s.ran_ranged += random(2, 6);
    text(' ');
    s.ran_aca += random(5, 10);
    text(' ');
    s.ran_tech += random(5, 10);
    text(' ');
    s.ran_domestic += random(5, 10);
    text(' ');
    s.ran_med += random(5, 10);
    text(' ');
    s.ran_per += random(5, 10);
    text(' ');
    s.ran_garden += random(5, 10);
    text(' ');
    s.avalue += 1;
    text(' ');
  }
  text('   ');
  if (s.aback2 === 1) {
    text(' ');
    s.ran_survival += 8;
    text(' ');
    s.ran_aca += random(2, 10);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 2) {
    text(' ');
    s.ran_melee += random(15, 25);
    text(' ');
    s.ran_ranged += random(12, 20);
    text(' ');
    s.ran_traitwarrior += random(5, 85);
    text(' ');
    s.ran_traitbrawler += random(5, 85);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 3) {
    text(' ');
    s.ran_med += random(15, 25);
    text(' ');
    s.ran_tech += random(2, 10);
    text(' ');
    s.ran_kind += random(2, 10);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 4) {
    text(' ');
    s.ran_maxstamina -= random(15, 25);
    text(' ');
    s.ran_str -= random(5, 8);
    text(' ');
    s.ran_dex -= random(5, 8);
    text(' ');
    s.ran_willpower += random(2, 10);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 5) {
    text(' ');
    s.ran_prest += random(10, 20);
    text(' ');
    s.ran_willpower += random(2, 10);
    text(' ');
    s.ran_aca += random(2, 5);
    text(' ');
    t.mysteryname = true;
    text('  ');
  }
  text('  ');
  if (s.aback2 === 6) {
    text(' ');
    s.ran_willpower += random(2, 10);
    text(' ');
    s.ran_aca += random(2, 5);
    text(' ');
    s.ran_survival += random(5, 15);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 7) {
    text(' ');
    if (s.asex === 0) {
      text(' ');
      s.ran_willpower -= random(10, 20);
      text(' ');
      s.ran_maxstamina += random(10, 20);
      text(' ');
      s.ran_pussyxp += random(15, 35);
      text(' ');
      s.ran_oralxp += random(15, 35);
      text(' ');
      s.ran_traitpure -= either(0, 0, 0, 25);
      text(' ');
      s.ran_likesadist += random(5, 25);
      text(' ');
      s.ran_traitdaddy += either(0, 0, 75, 100);
      text(' ');
      s.ran_traitperv += either(0, 0, 0, 75, 100);
      text(' ');
      s.ran_traitnymfo += either(0, 0, 0, 75, 100);
      text(' ');
      if (s.aback9 <= 6) {
        text(' ');
        s.ran_traitdaddy = either(0, 0, 100);
        text(' ');
      }
      text(' ');
      s.aback6 = either(
        'Rough anal sex',
        'Long oral and deepthroat sessions',
        'Ropeplay',
        'All sorts of bondage',
        'Whipping',
        'Hard spanking',
        'Long, hard fucks',
        'Stuffing all holes',
        'Gangbangs',
        'Kinky threesomes',
        'Rough anal sex',
        'Wearing kinky accessories',
        'Rough deepthroat',
        'Roleplay (school sessions)',
        'Roleplay (slave camp)',
        'Roleplay (nurse)',
        'Roleplay (evil doctor)',
      );
      text(' ');
      if (s.aback6 === 'Rough anal sex') {
        text(' ');
        s.ran_analxp += random(15, 45);
        text(' ');
      }
      text(' ');
      if (s.aback6 === 'Rough deepthroat') {
        text(' ');
        s.ran_deepxp += random(25, 50);
        text(' ');
      }
      text(' ');
      if (s.aback6 === 'Long oral and deepthroat sessions') {
        text(' ');
        s.ran_deepxp += random(15, 30);
        text(' ');
        s.ran_oralxp += random(15, 30);
        text(' ');
        if (s.ran_likesadist >= 24) {
          s.ran_traitoralfix += either(0, 0, 100);
        }
        text(' ');
      }
      text(' ');
      if (s.aback6 === 'Kinky threesomes') {
        text(' ');
        s.ran_lesbian += random(0, 6);
        text(' ');
      }
      text('  ');
      if (s.ran_likesadist >= 23) {
        text(' ');
        s.ran_traitvanilla = 0;
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      s.ran_willpower += random(2, 10);
      text(' ');
      s.ran_maxstamina += random(5, 20);
      text(' ');
      s.ran_pussyxp += random(15, 65);
      text(' ');
      s.ran_likesadist += random(15, 35);
      text(' ');
      s.ran_traitperv += random(5, 100);
      text(' ');
      s.aback6 = either(
        'Anal princess',
        'Long oral and deepthroat sessions',
        'Ropeplay',
        'All sorts of bondage',
        'Whipping',
        'Long, hard fucks',
        'Stuffing all holes',
        'Gangbangs',
        'Kinky threesomes',
        'Rough anal sex',
        'Wearing kinky accessories',
        'Rough deepthroat',
      );
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback2 === 8) {
    text(' ');
    s.ran_aca += random(15, 35);
    text(' ');
    s.ran_int += random(5, 35);
    text(' ');
    s.ran_traitnerd += random(10, 95);
    text(' ');
    t.historynerd = true;
    text('  ');
  }
  text('  ');
  if (s.aback2 === 9) {
    text(' ');
    s.ran_willpower -= random(2, 10);
    text(' ');
    s.ran_kind -= random(5, 20);
    text(' ');
    s.ran_traitpure -= random(5, 10);
    text(' ');
    s.ran_likesadist += random(5, 10);
    text(' ');
    t.humiliation = true;
    text(' ');
  }
  text('  ');
  if (s.aback2 === 10) {
    text(' ');
    s.ran_willpower += random(2, 6);
    text(' ');
    s.ran_taint += random(5, 16);
    text(' ');
    s.ran_tech += random(2, 6);
    text(' ');
    s.ran_occult += random(0, 6);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 11) {
    text(' ');
    s.ran_willpower += random(2, 6);
    text(' ');
    s.ran_kind += random(2, 15);
    text(' ');
    s.ran_discipline += random(2, 6);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 12) {
    text('  ');
    if (s.aback3 <= 2) {
      text(' ');
      s.ran_int -= random(5, 10);
      text(' ');
      s.ran_aca -= random(2, 5);
      text(' ');
      s.ran_tech -= random(2, 5);
      text('  ');
    } else if (s.aback3 <= 5) {
      text(' ');
      s.ran_dex -= random(10, 20);
      text(' ');
      s.ran_melee -= random(2, 10);
      text(' ');
      s.ran_acro -= random(4, 9);
      text(' ');
      s.ran_dancing -= random(4, 9);
      text('  ');
    } else if (s.aback3 <= 7) {
      text(' ');
      s.ran_int -= random(5, 10);
      text(' ');
      s.ran_willpower -= random(2, 5);
      text('  ');
    } else if (s.aback3 <= 9) {
      text(' ');
      s.ran_int -= random(1, 6);
      text(' ');
      s.ran_willpower -= random(2, 5);
      text(' ');
      s.ran_occult += random(0, 2);
      text('  ');
    } else {
      text(' ');
      s.ran_melee -= random(1, 6);
      text(' ');
      s.ran_dex -= random(5, 10);
      text(' ');
      s.ran_acro -= random(1, 6);
      text(' ');
      s.ran_dancing -= random(1, 6);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback2 === 13) {
    text(' ');
    s.ran_oralxp += random(2, 5);
    text(' ');
    s.ran_kind += random(2, 10);
    text(' ');
    s.ran_domestic += random(5, 15);
    text('  ');
    if (s.aback9 >= 10 && s.asex === 0) {
      text(' ');
      s.ran_lesbian += random(15, 60);
      text(' ');
      s.ran_oralxp += random(5, 15);
      text(' ');
      s.ran_pussyxp += either(0, 0, 0, 5, 10);
      text(' ');
      include('RanGirl2');
      text(' ');
      s.aback6 = t.name2;
      text(' ');
      t.char = either(
        '(Character: Wholesome girl)',
        '(Character: Normal working-class girl)',
        '(Character: Dominant)',
        '(Character: Loved perverted sex)',
        '(Character: Successful academist)',
        '(Character: Lazy)',
      );
      text(' ');
      s.aback6 = s.aback6 + ' ' + t.char;
      text(' ');
      if (t.char === '(Character: Dominant)' && s.ran_willpower <= 24) {
        text(' ');
        s.ran_traitsub += either(0, 0, 100);
        text(' ');
        s.ran_willpower -= random(4, 15);
        text(' ');
      }
      text(' ');
      if (t.char === '(Character: Loved perverted sex)') {
        text(' ');
        s.ran_traitsub += either(0, 0, 100);
        text(' ');
        s.ran_likesadist += random(4, 15);
        text(' ');
      }
      text(' ');
      if (t.char === '(Character: Successful academist)') {
        text(' ');
        s.ran_aca += random(4, 15);
        text(' ');
      }
      text(' ');
    } else {
      text('  ');
      s.ran_pussyxp += random(10, 25);
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.aback2 === 14) {
    text(' ');
    s.ran_admin += random(10, 25);
    text(' ');
    s.ran_int += random(2, 15);
    text(' ');
    s.ran_discipline += random(2, 5);
    text(' ');
    s.ran_traitwork += random(5, 75);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 15) {
    text(' ');
    s.ran_admin += random(8, 15);
    text(' ');
    s.ran_int += random(2, 8);
    text(' ');
    s.ran_discipline += random(10, 15);
    text(' ');
    if (s.aback >= 8) {
      s.ran_traittech += random(5, 45);
    }
    text(' ');
    s.ran_traitwork += either(0, 0, 20, 80);
    text(' ');
    t.what = either(
      'minted custom coins',
      'crafted durasteel figurines',
      'created freebooter maps',
      'forged ornamental daggers',
      'ran a small apothecary stall',
      'brewed experimental teas',
      'bound handmade journals',
      'produced scented wax candles',
      'embroidered noble crests',
      'built miniature clockwork toys',
      'refurbished old instruments',
      'pressed and sold rare flowers',
      'distilled herbal perfumes',
      'traded exotic inks and quills',
      'sold hand-painted glass charms',
      'operated a traveling photo booth',
      'crafted leather satchels',
      'ran a knife sharpening service',
      'designed custom sigils and seals',
      'carved wooden animal figurines',
      'blended artisanal spice mixes',
      'cast decorative metal plaques',
      'collected and traded rare shells',
      'pressed custom vinyl records',
      'grew miniature bonsai gardens',
      'crafted rune-etched stones',
      'repaired pocket watches',
      'sold handwoven picnic baskets',
      'made custom candle lanterns',
      'operated a tiny tea wagon',
      'tanned and dyed small leather goods',
      'sketched street portraits',
      'traded polished gemstones',
      'built collapsible travel furniture',
      'crafted tiny dioramas',
      'stitched quilt patches',
      'ran a seasonal fruit stand',
      'printed limited-run posters',
      'carved personalized walking sticks',
    );
    text(' ');
    s.aback6 = t.what;
    text(' ');
  }
  text('  ');
  if (s.aback2 === 16) {
    text(' ');
    s.ran_kind += random(2, 8);
    text(' ');
    s.ran_med += random(5, 10);
    text(' ');
    s.ran_discipline += random(10, 15);
    text(' ');
    s.ran_traitjaded += random(10, 15);
    text(' ');
    include('RanMale2');
    text(' ');
    t.who = t.name2;
    text(' ');
    t.what = either(
      'Fetid Blindness',
      'Cancer',
      'ALS',
      'Huntingtons disease',
      'Wrool rabies',
      'COVID-214',
      'Cholera',
      'complications of unintentional denaar addiction',
      'complications from stroke',
      'Boltzmann Dementia',
      'heart condition',
    );
    text(' ');
    t.ara = random(6, 14);
    text(' ');
    s.aback6 = t.who + ' (' + t.what + ' , age ' + t.ara + ')';
    text(' ');
  }
  text('  ');
  if (s.aback2 === 17) {
    text(' ');
    s.ran_kind += random(2, 10);
    text(' ');
    s.ran_med += random(5, 10);
    text(' ');
    s.ran_discipline += random(10, 10);
    text(' ');
    s.ran_traitjaded += random(10, 15);
    text(' ');
    include('RanGirl2');
    text(' ');
    t.who = t.name2;
    text(' ');
    t.what = either(
      'Fetid Blindness',
      'Cancer',
      'ALS',
      'Huntingtons disease',
      'Wrool rabies',
      'COVID-214',
      'Cholera',
      'complications of unintentional denaar addiction',
      'complications from stroke',
      'Boltzmann Dementia',
      'heart condition',
    );
    text(' ');
    t.ara = random(6, 13);
    text(' ');
    s.aback6 = t.who + ' (' + t.what + ', age ' + t.ara + ')';
    text(' ');
  }
  text('  ');
  if (s.aback2 === 18) {
    text(' ');
    if (s.asex === 0) {
      text(' ');
      s.ran_pussyxp += random(10, 15);
      text(' ');
      s.ran_oralxp += random(2, 15);
      text(' ');
      s.ran_kind -= random(2, 8);
      text(' ');
      s.ran_traitjaded += random(10, 75);
      text(' ');
      s.ran_str += random(1, 6);
      text(' ');
      s.ran_maxstamina += random(1, 6);
      text(' ');
      s.ran_traitemo += random(1, 65);
      text(' ');
    } else {
      text(' ');
      s.ran_kind -= random(2, 10);
      text(' ');
      s.ran_traitjaded += random(10, 45);
      text(' ');
      s.ran_str += random(1, 4);
      text(' ');
    }
    text(' ');
    include('RanMale2');
    text(' ');
    s.aback6 = t.name2 + ' ' + t.surname2;
    text(' ');
  }
  text('  ');
  if (s.aback2 === 19) {
    text(' ');
    if (s.aback <= 5 && s.asex === 0) {
      text(' ');
      s.ran_pussyxp += random(35, 75);
      text(' ');
      s.ran_oralxp += random(22, 65);
      text(' ');
      s.ran_analxp += random(20, 35);
      text(' ');
      s.ran_kind -= random(2, 9);
      text(' ');
      s.ran_traitjaded += random(20, 85);
      text(' ');
      s.ran_str += random(1, 8);
      text(' ');
      s.ran_maxstamina += random(15, 25);
      text(' ');
      s.ran_traitemo += random(20, 95);
      text(' ');
      include('RanMale2');
      text(' ');
      s.aback6 = t.name2 + ' ' + t.surname2;
      text(' ');
    } else {
      text(' ');
      s.aback2 = 20;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback2 === 20) {
    text(' ');
    s.ran_kind += random(2, 10);
    text(' ');
    s.ran_survival += random(5, 10);
    text(' ');
    s.ran_discipline += random(10, 10);
    text(' ');
    s.ran_garden += random(1, 10);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 21) {
    text(' ');
    s.ran_traitperf += random(5, 70);
    text(' ');
    s.ran_traitwork += random(5, 20);
    text(' ');
    s.ran_discipline += random(10, 15);
    text(' ');
    s.ran_garden += random(15, 40);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 22) {
    text(' ');
    if (s.aback >= 15) {
      text(' ');
      s.ran_aca += random(10, 30);
      text(' ');
      s.ran_tech += random(5, 10);
      text(' ');
      s.ran_int += random(5, 10);
      text(' ');
      s.ran_discipline += random(10, 15);
      text(' ');
    } else {
      text(' ');
      s.aback2 = 23;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback2 === 23) {
    text(' ');
    s.ran_survival += random(15, 30);
    text(' ');
    s.ran_dex += random(15, 20);
    text(' ');
    s.ran_maxstamina += random(15, 20);
    text(' ');
    s.ran_traitacti = either(0, 0, 100);
    text(' ');
    s.ran_garden += random(15, 40);
    text(' ');
    s.ran_traitrel = either(0, 4, 6, 6, 6, 6);
    text(' ');
    s.ran_devotion += random(40, 180);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 24) {
    text(' ');
    s.ran_traitbrawler += random(15, 100);
    text(' ');
    s.ran_traitwarrior += random(5, 80);
    text(' ');
    s.ran_melee += random(15, 45);
    text(' ');
    s.ran_discipline += random(10, 40);
    text(' ');
    s.ran_str += random(10, 30);
    text(' ');
    s.ran_dex += random(15, 40);
    text(' ');
    s.ran_maxstamina += random(20, 60);
    text(' ');
    s.aback6 = either(
      'Almer Karate School',
      'The Dragon Syndicate',
      'Club Kyokushin',
      'The Reinar School',
      'The Fist of The Serpent',
      'Westside Shootah',
      'Iron Crane Dojo',
      'Bushido Martial Academy',
      'Tora no Michi Dojo',
      'Kokoro Dojo',
      'Rising Sun Karate Academy',
    );
    text(' ');
  }
  text('  ');
  if (s.aback2 === 25) {
    text(' ');
    if (s.aback >= 18) {
      text('  ');
      s.ran_aca += random(15, 40);
      text(' ');
      s.ran_traitnerd += random(5, 80);
      text(' ');
      s.aback6 = either(
        'Raanic geography',
        'Raanic history',
        'Earth history',
        'The age of Space Travel',
        'Astronomy',
        'Flora and Fauna (Raana)',
        'Flora and Fauna (Earth)',
        'The World Wars',
        'Medieval history',
        'The geography of Earth',
        'Ikaanian politics',
        'Ikaanian history',
        'The Prometheus region',
        'post-WW3 history',
        'modern history',
        'Raanic history',
        'Ancient Earth',
      );
      text('  ');
      if (s.aback4 >= 26) {
        s.ran_prest += random(5, 15);
      }
      text(' ');
      if (s.aback4 >= 37) {
        s.ran_prest += random(45, 145);
        s.ran_willpower += 15;
      }
      text(' ');
    } else {
      text('  ');
      s.aback2 = 28;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.scriptrel === true && s.aback2 === 27) {
    text(' ');
    s.aback2 = 26;
    text(' ');
  }
  text('  ');
  if (s.aback2 === 26) {
    text(' ');
    s.ran_willpower += random(2, 6);
    text(' ');
    s.ran_devotion += random(20, 85);
    text(' ');
    s.ran_discipline += random(2, 6);
    text(' ');
    s.ran_maxstamina += random(10, 25);
    text(' ');
    s.ran_traitrel = either(2, 2, 2, 4, 5, 6, 8, 2);
    text(' ');
    s.ran_traitsu = 0;
    text(' ');
    s.ran_occult += random(0, 4);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 27) {
    text(' ');
    s.ran_willpower += random(2, 6);
    text(' ');
    s.ran_devotion += random(10, 25);
    text(' ');
    s.ran_discipline += random(2, 6);
    text('  ');
    t.virgr = random(1, 2);
    text(' ');
    if (s.aback1 >= 3 && t.sexback === undefined && t.virgr === 1 && s.asex === 0) {
      text(' ');
      s.ran_pussyxp = 0;
      text(' ');
      s.ran_analxp = 0;
      text(' ');
    }
    text(' ');
    s.aback6 = either(
      'Mennonites',
      'Mount Athos Monastic Community',
      'Swartzentruber',
      'New Paris movement',
      'New Paris Order',
      'Trappists',
      'New Westside Mennonites',
      'Beachy Amish',
    );
    text(' ');
    s.ran_traitrel = 5;
    text(' ');
  }
  text('  ');
  if (s.aback2 === 28) {
    text(' ');
    s.ran_willpower += random(2, 6);
    text(' ');
    s.ran_discipline += random(5, 15);
    text(' ');
    s.ran_ranged += random(10, 25);
    text(' ');
    s.ran_melee += random(10, 25);
    text(' ');
    s.ran_str += random(2, 10);
    text(' ');
    s.ran_maxstamina += random(10, 25);
    text(' ');
  }
  text('  ');
  if (s.aback2 === 29) {
    text(' ');
    s.ran_willpower += random(2, 6);
    text(' ');
    s.ran_maxstamina += random(1, 6);
    text(' ');
    s.ran_melee += random(0, 6);
    text(' ');
    s.ran_traitjaded += either(0, 0, 0, 0, 0, 0, 20, 70);
    text(' ');
    s.aback6 = either(
      'The sinking of Emberea (2482)',
      'The Whitehaven Fires (2486)',
      'The collapse of the Meridian Fusion Power Plant (2485)',
      'The Great Marston Attack (2484)',
      'The Great Flood of 2487',
      'The Tsunami of 2484',
      'The Westside Sinkhole event (2488)',
      'The Great Storm of 2485',
    );
    text(' ');
  }
  text('  ');
  if (s.aback2 === 30) {
    text(' ');
    s.ran_willpower -= random(2, 6);
    text(' ');
    s.ran_maxstamina += random(10, 25);
    text(' ');
    s.ran_melee += random(5, 15);
    text(' ');
    s.ran_traitjaded += either(0, 100);
    text(' ');
    s.ran_traitemo += either(0, 0, 100);
    text(' ');
    if (s.asex === 0) {
      text(' ');
      s.ran_pussyxp += random(25, 50);
      text(' ');
      s.ran_oralxp += random(25, 40);
      text(' ');
      s.ran_deepxp += random(25, 40);
      text(' ');
    } else {
      text(' ');
      s.ran_str += random(5, 25);
      text(' ');
      s.ran_maxstamina += random(5, 25);
      text(' ');
      s.ran_melee += random(5, 15);
      text(' ');
    }
    text(' ');
    s.aback6 = either(
      'The Dengi King of Camard',
      'The Butcher of Varnholt',
      'The Iron-Fanged Clan',
      'The Ravagers of the Blackfields',
      'The Skull-Takers of Drath',
      'The Kandor Chieftain',
      'The Breaker of Cities Clan',
      'The Fanglord of Karth',
      'The Bone-Crushers of Eld Vein',
      'The War-Scourge of Hakusan',
      'The Pitiless Reavers',
      'The Scourge of Yanai',
    );
    text(' ');
  }
  text('     ');
  if (s.aback4 === -2) {
    text(' ');
    s.ran_melee += random(1, 25);
    text(' ');
    s.ran_ranged += random(1, 25);
    text(' ');
    s.ran_willpower += random(1, 25);
    text(' ');
    if (s.asex === 1) {
      s.ran_str += random(1, 25);
      text(' ');
    } else {
      text(' ');
      s.ran_str += 5;
      text(' ');
    }
    text(' ');
    s.ran_maxstamina += random(1, 25);
    text(' ');
    s.ran_dex += random(1, 10);
    text(' ');
    s.ran_survival += random(1, 10);
    text(' ');
    s.ran_traitjaded += either(0, 10, 100, 0, 5);
    text(' ');
    s.ran_traitpure -= either(0, 10, 10, 0, 15);
    text(' ');
    s.ran_traitaggro += either(0, 0, 10, 50, 0, 15);
    text('  ');
    if (s.asex === 1) {
      text(' ');
      s.ran_pussyxp += random(5, 65);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 1) {
      text(' ');
      s.ran_kind += random(1, 6);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 2) {
      text(' ');
      s.ran_kind -= random(1, 6);
      text(' ');
      s.ran_willpower += random(1, 25);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 3) {
      text(' ');
      s.ran_melee += random(1, 25);
      text(' ');
      s.ran_ranged += random(1, 25);
      text(' ');
      s.ran_kind -= random(1, 10);
      text(' ');
      s.ran_traitwarrior += random(1, 85);
      text(' ');
      s.ran_maxstamina += random(1, 25);
      text(' ');
      s.ran_willpower += random(1, 20);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 4) {
      text(' ');
      s.ran_melee += random(1, 15);
      text(' ');
      s.ran_ranged += random(1, 15);
      text(' ');
      s.ran_kind -= random(1, 5);
      text(' ');
      s.ran_willpower += random(1, 20);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 5) {
      text(' ');
      s.ran_aca += random(1, 10);
      text(' ');
      s.ran_melee += random(1, 10);
      text(' ');
      s.ran_ranged += random(1, 10);
      text(' ');
      s.ran_devotion += random(1, 25);
      text(' ');
      s.ran_willpower += random(1, 20);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 6) {
      text(' ');
      s.ran_aca += random(1, 15);
      text(' ');
      s.ran_tech += random(5, 20);
      text(' ');
      s.ran_ranged += random(1, 10);
      text(' ');
      s.ran_traitscav += random(25, 95);
      text(' ');
      s.ran_willpower += random(1, 20);
      text(' ');
      s.aback7 = either(
        'Ancient sex toys',
        'pre-Severance relics',
        'Comic books and pre-Severance toys',
        'Valuable minerals',
        'Gold and silver',
        'Jewelry',
        'Gemstones',
        'Rare pornographic material',
        'Money',
        'Tech stuff',
        'Spaceship parts',
        'Hair from downed enemies',
        'Ancient books',
      );
      text(' ');
    }
    text('  ');
    if (s.aback9 === 7) {
      text(' ');
      s.ran_aca += random(1, 10);
      text(' ');
      s.ran_ranged += random(1, 10);
      text(' ');
      s.ran_traitscav += random(25, 95);
      text(' ');
      s.ran_willpower += random(1, 20);
      text(' ');
      s.aback7 = either(
        'Child murder',
        'Unsanctioned rape',
        'Killing a nobleman',
        'Temple desecration',
        'Asset forfeit',
        'Asset violations',
        'Murder',
        'Murder',
        'Grand theft',
        'Scolding The Chancellor',
        'Scolding a High Nobleman',
        "Raping a nobleman's daughter",
        'Mingling with insurgents',
      );
      text(' ');
    }
    text('  ');
    if (s.aback9 === 8) {
      text(' ');
      s.ran_ranged += random(1, 10);
      text(' ');
      s.ran_willpower += random(1, 20);
      text(' ');
      s.ran_aca -= random(1, 6);
      text(' ');
      s.ran_kind -= random(1, 10);
      text(' ');
      s.ran_traitaggro += random(15, 90);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 9) {
      text(' ');
      s.ran_ranged += random(1, 15);
      text(' ');
      s.ran_melee += random(1, 15);
      text(' ');
      s.ran_willpower += random(1, 20);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 10) {
      text(' ');
      s.ran_ranged += random(1, 15);
      text(' ');
      s.ran_melee += random(1, 15);
      text(' ');
      s.ran_willpower -= random(1, 15);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 11) {
      text(' ');
      s.ran_kind += random(5, 12);
      text(' ');
      s.ran_aca += random(1, 10);
      text(' ');
      s.ran_med += random(1, 10);
      text(' ');
      s.ran_aca += random(1, 10);
      text(' ');
      s.ran_ranged -= 5;
      text(' ');
      s.ran_melee -= 5;
      text(' ');
      s.ran_willpower -= random(1, 15);
      text(' ');
    }
    text('  ');
    if (s.aback9 >= 12) {
      text(' ');
      s.ran_kind += random(1, 10);
      text(' ');
      s.ran_aca += random(10, 30);
      text(' ');
      s.ran_tech += random(10, 30);
      text(' ');
      s.ran_int += random(20, 30);
      text(' ');
      s.ran_garden += random(10, 30);
      text(' ');
      s.ran_med += random(10, 30);
      text(' ');
      s.ran_traittech += random(10, 30);
      text(' ');
      s.ran_willpower -= random(1, 10);
      text(' ');
    }
    text(' ');
  }
  text('    ');
  if (s.aback4 === 1) {
    text(' ');
    s.ran_prest -= 5;
    text(' ');
    s.ran_ranged += random(10, 20);
    text(' ');
    s.ran_traitwarrior += random(0, 5);
    text(' ');
    s.ran_traitweapon = either(0, 0, 0, 1);
    text('  ');
    s.aback7 = either(
      'The Echo Company',
      'Celior Shooters',
      'Team Beryll',
      'Celior Army',
      'The Enforcers',
      'Delta Squadron',
      'Bravo Company',
      'Prometheus Freedom Fighters',
      'The Prometheus squad',
      'Champions of The Swallow',
    );
    text(' ');
  }
  text('  ');
  if (s.aback4 === 2) {
    text(' ');
    s.ran_kind -= random(10, 25);
    text(' ');
    s.ran_traitaggro += random(10, 95);
    text(' ');
    s.ran_traitpure -= random(20, 35);
    text(' ');
    s.ran_melee += random(3, 10);
    text(' ');
    s.ran_aca += random(3, 10);
    text(' ');
    s.ran_discipline += random(3, 10);
    text(' ');
    s.ran_pussyxp += either(0, 15, 25, 35, 45, 55);
    text(' ');
    s.ran_analxp += either(0, 5, 25, 35, 45, 25);
    text(' ');
    s.ran_occult += random(1, 15);
    text('  ');
    s.aback7 = either(
      'The Dark Sages',
      "The Yellow Queen's Disciples",
      'The Dagosa Cult',
      'The Worshippers of The Lurker in the Shadows',
      'The Disciples of The Black Horror in the Woods',
      'The Unnamed Ones',
      'The Flesh Eaters',
      'The Worshippers of the Dark Eye',
      'Disciples of The Dark One',
      'The Silent Congregation',
      'Children of the Veil',
      'The Crimson Covenant',
      'Order of the Shattered Sigil',
      'Servants of the Eternal Flame',
    );
    text(' ');
    s.ran_traitrel = 66;
    text('  ');
    s.ran_devotion += random(80, 125);
    text(' ');
  }
  text('  ');
  if (s.aback4 === 3) {
    text(' ');
    s.ran_kind -= random(1, 10);
    text(' ');
    s.ran_melee += random(15, 45);
    text(' ');
    s.ran_ranged += random(15, 45);
    text(' ');
    s.ran_traitwarrior += random(25, 95);
    text(' ');
    s.ran_str += random(15, 45);
    text(' ');
    s.ran_maxstamina += random(15, 45);
    text(' ');
    s.ran_discipline += random(15, 45);
    text('  ');
    s.ran_traitrel = either(2, 4, 9, 11, 4, 6, 6);
    text(' ');
    s.ran_devotion += 25;
    text('  ');
    if (s.aback9 >= 10) {
      text(' ');
      s.ran_traitrel = 6;
      text(' ');
      s.ran_kind += 10;
      text(' ');
      s.ran_traitacti += either(0, 100);
      text(' ');
      if (s.asex === 0) {
        text(' ');
        s.ran_garden += random(10, 25);
        text(' ');
      } else {
        text(' ');
        s.ran_melee += random(10, 25);
        text(' ');
        s.ran_str += 5;
        text(' ');
      }
      text(' ');
      s.aback7 = either(
        'Attacked military outpost',
        'Anti-government theatre show',
        'Smuggled restricted Ryzaan crop strains',
        'Sabotaged irrigation systems tied to state supply lines',
        'Harbored a wanted Ryzaan criminal',
        'Illicit use of forbidden nature rites in civilian zones',
        'Organized unauthorized militia training camps',
        'Interfered with tax convoys from the outskirts',
        'Spread propaganda against The Senate',
        'Blocked a senate meeting',
        'Trespassed into quarantined lands under military control',
      );
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.aback4 === 4) {
    text(' ');
    s.ran_discipline += random(10, 25);
    text(' ');
    s.ran_analxp += random(0, 10);
    text(' ');
    s.ran_pussyxp += random(0, 15);
    text(' ');
    s.ran_occult += random(0, 12);
    text(' ');
    s.ran_likesadist += random(5, 15);
    text(' ');
    s.ran_traitvanilla = 0;
    text(' ');
    t.rancult = random(1, 10);
    text('   ');
    if (t.rancult === 1) {
      text(' ');
      s.aback7 = 'The Dagosa Cult';
      text(' ');
      s.ran_traitrel = 11;
      text(' ');
      s.ran_kind -= random(10, 15);
      text(' ');
      s.ran_occult += random(0, 4);
      text(' ');
    }
    text(' ');
    if (t.rancult === 2) {
      text(' ');
      s.aback7 = 'The Golden Dawn';
      text(' ');
      s.ran_traitrel = 66;
      text(' ');
      s.ran_maxstamina += 50;
      text(' ');
    }
    text(' ');
    if (t.rancult === 3) {
      text(' ');
      s.aback7 = 'The Rod of Adem';
      text(' ');
      s.ran_traitrel = 11;
      text(' ');
      s.ran_kind -= random(10, 15);
      text(' ');
      s.ran_occult += random(0, 8);
      text(' ');
    }
    text(' ');
    if (t.rancult >= 4) {
      text(' ');
      s.ran_traitrel = 66;
      text(' ');
      s.aback7 = either('Cult of The Dark One', 'Slaves of Roman', 'The Rod Worshippers', "Velpin's Crust");
      text(' ');
    }
    text(' ');
    if (s.aback7 === 'The Rod Worshippers' && s.asex === 0) {
      text(' ');
      s.ran_prostscore += random(5, 25);
      text(' ');
      s.ran_likesadist += 15;
      text(' ');
      s.ran_pussyxp += random(5, 15);
      text(' ');
    }
    text('  ');
    if (s.aback2 === 27) {
      text(' ');
      s.aback7 = 'The Arch-angel covenant';
      text(' ');
    }
    text(' ');
    s.ran_devotion += random(15, 45);
    text(' ');
  }
  text('  ');
  if (s.aback4 === 5) {
    text(' ');
    s.ran_maxstamina += random(15, 25);
    text(' ');
    if (s.asex === 1) {
      s.ran_str += random(15, 20);
    } else {
      s.ran_str += random(5, 10);
    }
    text(' ');
    s.ran_dex += random(5, 10);
    text(' ');
    s.ran_melee += random(3, 45);
    text(' ');
    s.ran_ranged += random(3, 45);
    text(' ');
    s.ran_discipline += random(3, 25);
    text(' ');
    s.ran_traitwarrior += random(5, 50);
    text(' ');
    s.ran_traitrel = 6;
    text(' ');
    s.ran_devotion += 25;
    text(' ');
    if (s.days >= 1000) {
      s.aage += 2;
    }
    text(' ');
    if (s.days >= 1500) {
      s.aage += 4;
    }
    text(' ');
    if (s.days >= 2000) {
      s.aage += 7;
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 6) {
    text(' ');
    s.ran_str += random(2, 6);
    text(' ');
    s.ran_melee += random(3, 15);
    text(' ');
    s.ran_ranged += random(3, 15);
    text(' ');
    s.ran_discipline += random(10, 25);
    text('  ');
    if (s.aback9 <= 3) {
      s.ran_kind += random(1, 15);
    }
    text('  ');
    if (s.aback9 === 4 || s.aback9 === 5 || s.aback9 === 6) {
      s.ran_int -= random(1, 10);
    }
    text('  ');
    if (s.aback9 === 7) {
      text(' ');
      s.ran_ranged += random(1, 15);
      text(' ');
      s.ran_discipline += random(1, 15);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 7) {
    text(' ');
    s.ran_traitjaded += random(1, 15);
    text(' ');
    s.ran_str += random(2, 10);
    text(' ');
    s.ran_melee += random(3, 45);
    text(' ');
    s.ran_ranged += random(3, 45);
    text(' ');
    s.ran_discipline += random(3, 6);
    text('  ');
    if (s.aback9 === 10) {
      s.ran_aca += random(6, 15);
    }
    text('  ');
    if (s.aback9 === 6 || s.aback9 === 7) {
      s.ran_willpower += random(6, 15);
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 8) {
    text(' ');
    s.ran_str += random(2, 10);
    text(' ');
    s.ran_traitwork += random(3, 25);
    text(' ');
    s.ran_admin += random(5, 35);
    text(' ');
    s.ran_discipline += random(3, 25);
    text(' ');
    s.aback7 = either(
      'The Snippet Bottle',
      'The Rustmoon Runners',
      'The Blackglass Syndicate',
      'The Broken Still',
      'The Dustbarrel Crew',
      'The Ikaanos Night Haulers',
      'The Iron Corks',
      'The Silent Distillers',
      'The Wasteland Boys',
      'The Ashroad Crew',
      'The Hollow Cask',
      'The Red Still Union',
      'The Smogline Carriers',
      'The Gutters',
      'The Barrelshade Crew',
      'The Emberbrew Cartel',
      'The Radwine Caravan',
      'The Cartel of The Two Moons',
      'The Blacktap Collective',
      'The Shatterflask Ring',
      'The Cinder Distillery',
      'The Saltroad Cartel',
      'The Tarnished Keg',
      'The New Paris Cartel',
      'The Rusttap Guild',
      'The Bitter Barrel',
      'The Grey Mash Brotherhood',
      'The Ironmouth Brewers',
      'The Ivardin Cartel',
      'The Ivardin Crew',
    );
    text(' ');
  }
  text('   ');
  if (s.aage >= 30 && s.aback4 === 9) {
    s.aback4 = either(10, 11, 21);
  }
  text(' ');
  if (s.aback4 === 9) {
    text(' ');
    s.ran_aca += random(10, 30);
    text(' ');
    s.ran_tech += random(5, 10);
    text(' ');
    s.ran_traitjaded += random(3, 35);
    text(' ');
    s.ran_discipline += random(3, 6);
    text(' ');
    s.ran_int += random(5, 20);
    text(' ');
    include('RanMale');
    text(' ');
    s.aback7 = t.surname;
    text('  ');
    if (s.aback9 === 5) {
      text(' ');
      s.ran_aca -= random(5, 20);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 6) {
      text(' ');
      s.ran_traitmental = 100;
      text(' ');
      s.ran_int -= 30;
      text(' ');
      s.ran_aca -= 30;
      text(' ');
      s.ran_tech -= 20;
      text(' ');
    }
    text('  ');
    if (s.aback9 === 8 || s.aback9 === 9) {
      text(' ');
      s.ran_willpower -= random(5, 20);
      text(' ');
      s.ran_discipline -= random(5, 10);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 11) {
      text(' ');
      s.ran_traitmat += 100;
      text(' ');
      s.ran_traitbrat = either(0, 50, 100, 100, 100);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 10) {
    text(' ');
    s.ran_melee += random(2, 10);
    text(' ');
    s.ran_traitjaded += random(3, 95);
    text(' ');
    s.ran_traitpure = 0;
    text(' ');
    s.ran_traitemo = either(0, 100, 100);
    text(' ');
    s.ran_kind -= random(10, 35);
    text(' ');
    t.who = either('Mother', 'Father', 'Brother', 'Sister', 'Grandparent', 'Cousin', 'Father');
    text(' ');
    t.how = either(
      'strangulation',
      'gunshot',
      'poison',
      'knife',
      'sword',
      'explosives',
      'pushed in front of cart',
      'fire',
      'bare fists',
      'gunshot',
      'poison',
      'deadly trap',
    );
    text(' ');
    s.aback7 = t.who + ' (method: ' + t.how + ')';
    text(' ');
  }
  text('  ');
  if (s.aback4 === 11) {
    text(' ');
    s.ran_melee += random(2, 10);
    text(' ');
    s.ran_traitjaded += random(30, 90);
    text(' ');
    t.who = either('Brother', 'Sister', 'Grandparent', 'Cousin', 'Uncle', 'Aunt', 'Brother');
    text(' ');
    t.how = either(
      'strangulation',
      'gunshot',
      'poison',
      'knife',
      'sword',
      'explosives',
      'pushed in front of cart',
      'fire',
      'bare fists',
      'gunshot',
      'poison',
      'deadly trap',
    );
    text(' ');
    s.aback7 = t.who + ' (method: ' + t.how + ')';
    text('  ');
    if (s.aback9 <= 3) {
      text(' ');
      s.ran_pussyxp += random(14, 50);
      text(' ');
      s.ran_analxp += either(0, 0, 0, 14, 50, 20, 25);
      text(' ');
      s.ran_likepussy -= 10;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 12) {
    text(' ');
    s.ran_melee += random(2, 10);
    text(' ');
    s.ran_traitjaded += random(3, 95);
    text(' ');
    s.ran_kind -= random(10, 12);
    text(' ');
    s.aback7 = either(
      'Cousin',
      'Half-brother',
      'Aunt',
      'Uncle',
      'Second uncle',
      'Distant cousin',
      'Second aunt',
      'Step-uncle',
      'Third cousin',
      'Cousin-in-law',
    );
    text('  ');
    if (s.aback9 <= 2) {
      text(' ');
      s.ran_pussyxp += random(14, 50);
      text(' ');
      s.ran_analxp += either(0, 0, 0, 14, 50, 20, 25);
      text(' ');
      s.ran_likepussy -= 10;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 13) {
    text(' ');
    s.ran_melee += random(2, 10);
    text(' ');
    s.ran_traitjaded += random(3, 15);
    text(' ');
    s.ran_kind -= random(10, 12);
    text(' ');
    s.ran_traitpure -= random(0, 20);
    text(' ');
    if (s.weatherroll <= 4) {
      text(' ');
      include('RanMale2');
      text(' ');
      s.aback7 = t.name2 + ' ' + t.surname2;
      text(' ');
    } else {
      text(' ');
      include('RanGirl2');
      text(' ');
      s.aback7 = t.name2 + ' ' + t.lastname2;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 14) {
    text(' ');
    s.ran_str -= random(2, 6);
    text(' ');
    s.ran_traitjaded += random(3, 25);
    text(' ');
    s.ran_maxstamina -= random(1, 6);
    text(' ');
    include('RanMale2');
    text(' ');
    s.aback7 = t.name2 + ' ' + t.surname2;
    text('  ');
    if (s.asex === 0) {
      text(' ');
      if (s.aback9 === 1) {
        text(' ');
        s.ran_pussyxp += random(5, 45);
        text(' ');
        s.ran_analxp += random(5, 15);
        text(' ');
        s.ran_oralxp += random(5, 15);
        text(' ');
        s.ran_likeoral -= either(0, 0, 15, 20);
        text(' ');
        s.ran_likepussy += either(0, 0, -15, 20);
        text(' ');
        s.ran_likeanal -= either(0, 0, 15, 20);
        text(' ');
        s.ran_willpower -= random(5, 25);
        text(' ');
      }
      text(' ');
      if (s.aback9 === 2) {
        text(' ');
        s.ran_pussyxp += random(5, 15);
        text(' ');
        s.ran_oralxp += random(50, 75);
        text(' ');
        s.ran_likeoral -= either(0, 0, 15, 20);
        text(' ');
        s.ran_willpower -= random(5, 15);
        text(' ');
      }
      text(' ');
      if (s.aback9 === 3) {
        text(' ');
        s.ran_traitperv = either(0, 0, 0, 100);
        text(' ');
        s.ran_pussyxp += random(15, 45);
        text(' ');
        s.ran_oralxp += random(10, 75);
        text(' ');
        s.ran_analxp += random(5, 75);
        text(' ');
        s.ran_likesadist += either(-5, 15, 45, -15);
        text(' ');
        s.ran_likeoral += either(0, 0, -15, 20);
        text(' ');
        s.ran_likepussy += either(0, 0, -15, 20);
        text(' ');
        s.ran_likeanal += either(0, 0, -15, 20);
        text(' ');
        s.ran_maxstamina += random(5, 25);
        text(' ');
        s.ran_willpower -= random(15, 55);
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.aback9 === 5 || s.aback9 === 6) {
      text(' ');
      s.ran_aca += random(5, 40);
      text(' ');
      s.ran_int += random(5, 20);
      text(' ');
      s.ran_willpower += random(5, 15);
      text(' ');
    }
    text('  ');
    if (s.aback9 === 8 || s.aback9 === 9) {
      text(' ');
      s.ran_ranged += random(5, 40);
      text(' ');
      s.ran_melee += random(5, 20);
      text(' ');
      s.ran_maxstamina += random(5, 25);
      text(' ');
    }
    text('  ');
    if (s.aback9 >= 10) {
      text(' ');
      s.ran_maxstamina += random(15, 55);
      text(' ');
      s.ran_traitjaded += random(15, 55);
      text(' ');
      s.ran_str += random(5, 25);
      text(' ');
      s.ran_willpower -= random(5, 25);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.asex === 1 && s.aback4 === 15) {
    text(' ');
    s.aback4 = 18;
    text(' ');
  }
  text('  ');
  if (s.aback4 === 15) {
    text(' ');
    s.ran_traitvanilla = 0;
    text(' ');
    s.ran_traitperv += random(30, 90);
    text(' ');
    s.ran_traitnymfo += random(40, 100);
    text(' ');
    s.ran_likesadist += random(35, 80);
    text(' ');
    s.ran_maxstamina += random(1, 6);
    text(' ');
    s.ran_traitsize = either(0, 0, 0, 0, 100, 100);
    text(' ');
    s.ran_traitoralfix = either(0, 0, 0, 0, 0, 0, 100, 100);
    text(' ');
    s.ran_pussyxp += 15;
    text(' ');
    s.ran_oralxp += 15;
    text(' ');
    s.ran_likepussy += random(15, 80);
    text(' ');
    s.ran_likeanal += random(15, 80);
    text(' ');
    s.ran_likeoral += random(15, 80);
    text(' ');
    if (s.aback9 <= 4) {
      text('  ');
    } else {
      text('  ');
      s.ran_pussyxp += random(5, 60);
      text(' ');
      s.ran_analxp += random(5, 60);
      text(' ');
      s.ran_oralxp += random(5, 60);
      text(' ');
      s.ran_maxstamina += random(1, 10);
      text(' ');
      if (s.aback9 === 5) {
        s.ran_oralxp += 10;
      }
      text(' ');
      if (s.aback9 === 10) {
        s.ran_analxp += 10;
      }
      text(' ');
      include('RanMale2');
      text(' ');
      s.aback7 = t.name2 + ' ' + t.surname2;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 16) {
    text(' ');
    s.ran_maxstamina += random(1, 6);
    text(' ');
    s.ran_aca += random(1, 6);
    text(' ');
    if (s.ran_traitrel === 2) {
      s.ran_traitrel = either(4, 6, 6, 6);
    }
    text(' ');
    s.ran_devotion += random(15, 25);
    text(' ');
  }
  text('  ');
  if (s.aback4 === 17) {
    text(' ');
    s.ran_willpower += random(1, 6);
    text(' ');
    s.ran_maxstamina += random(1, 6);
    text(' ');
    s.ran_dex += random(15, 35);
    text(' ');
    s.ran_acro += random(5, 15);
    text(' ');
    s.aback7 = either(
      'a sacred relic',
      'a portable fusion reactor',
      'a large sum of money',
      'a very large sum of money',
      'a Moon relic',
      'a pre-Severance artifact',
      "a carpenter's tools",
      'a diamond',
      'an embryl',
      'a large cache of silver',
      'a golden dildo',
      'a large batch of gold',
      'a batch of Spheremaster gold',
      'a golden necklace',
      'a gold-plated training harness',
      'a black diamond',
      'an embryl necklace',
      'a large sum of tax money',
    );
    text(' ');
  }
  text('  ');
  if (s.aback4 === 18) {
    text(' ');
    s.ran_maxstamina += random(1, 6);
    text(' ');
    s.ran_traitjaded += random(1, 6);
    text(' ');
    s.aback7 = random(1, 16);
    text('   ');
    if (s.aback7 >= 14) {
      s.ran_taint += random(5, 25);
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 19) {
    text(' ');
    s.ran_willpower += random(10, 25);
    text(' ');
    s.ran_kind -= random(0, 15);
    text('  ');
    include('RanMale2');
    text(' ');
    s.aback7 = t.name2 + ' ' + t.surname2;
    text(' ');
  }
  text('  ');
  if (s.aback4 === 20) {
    text(' ');
    s.ran_willpower += random(1, 10);
    text(' ');
    s.ran_maxstamina += random(1, 10);
    text(' ');
    s.ran_dex += random(10, 15);
    text(' ');
    s.ran_acro += random(5, 15);
    text(' ');
    s.ran_traitwild += either(0, 0, 100);
    text(' ');
    s.ran_melee += random(1, 40);
    text(' ');
    s.ran_ranged += random(1, 40);
    text(' ');
    s.ran_kind -= random(5, 20);
    text(' ');
    s.ran_traitemo = either(0, 0, 100);
    text(' ');
    s.ran_traitaggro = either(50, 40, 100);
    text('  ');
    s.aback7 = either(
      'The Five Villains',
      'The Orchard Hobos',
      'The Highwaymen',
      'The Dixons',
      'The Elite Jaggernics',
      "Valten's Finest",
      'Hessian Crew',
      'Bearole Company',
      'Los Bichos Locos',
      'The Sacra Gang',
      "Calfrid's Men",
    );
    text(' ');
  }
  text('  ');
  if (s.aback4 === 21) {
    text(' ');
    s.ran_willpower += random(1, 6);
    text(' ');
    s.ran_maxstamina += random(1, 6);
    text(' ');
    s.ran_str += random(1, 6);
    text(' ');
    s.ran_traitjaded += either(0, 0, 100);
    text(' ');
    s.ran_melee += random(1, 6);
    text(' ');
  }
  text('  ');
  if (s.aback4 === 22) {
    text(' ');
    s.ran_willpower += random(1, 20);
    text(' ');
    s.ran_maxstamina += random(15, 25);
    text(' ');
    s.ran_str += random(10, 15);
    text(' ');
    s.ran_melee += random(10, 15);
    text(' ');
    s.ran_kind -= random(10, 15);
    text(' ');
    s.ran_traitaggro += random(10, 95);
    text(' ');
    s.ran_traitpure -= random(0, 45);
    text(' ');
  }
  text('  ');
  if (s.aback4 === 21 || s.aback4 === 22) {
    text(' ');
    if (s.weatherroll <= 4) {
      text(' ');
      include('RanMale2');
      text(' ');
      s.aback7 = t.name2 + ' ' + t.surname2;
      text(' ');
    } else {
      text(' ');
      include('RanGirl2');
      text(' ');
      s.aback7 = t.name2 + ' ' + t.lastname2;
      text(' ');
    }
    text(' ');
    t.method = either(
      '(method: strangulation)',
      '(method: gunshot)',
      '(method: explosives)',
      '(method: stabbing)',
      '(method: poisoning)',
      '(method: drowning)',
      '(method: stabbing)',
      '(method: blunt force)',
    );
    text(' ');
    s.aback7 = s.aback7 + ' ' + t.method;
    text(' ');
  }
  text('  ');
  if (s.aback4 === 23) {
    text(' ');
    s.ran_willpower += random(1, 10);
    text(' ');
    s.ran_int += random(10, 55);
    text(' ');
    s.ran_tech += random(20, 75);
    text(' ');
    s.ran_traittech += random(40, 95);
    text(' ');
    s.ran_traitnerd += random(30, 95);
    text(' ');
    s.aback7 = either(12000, 15000, 50000, 125000, 250000, 500000, 750000, 50000, 1250000);
    text(' ');
    if (s.state === 0) {
      s.aback7 = 1500000;
    }
    text(' ');
    if (s.aback7 >= 1250000) {
      text(' ');
      s.ran_traitmat += either(0, 0, 75, 100);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 24) {
    text(' ');
    s.ran_willpower += random(10, 40);
    text(' ');
    s.ran_int += random(25, 75);
    text(' ');
    s.ran_dex += random(15, 25);
    text(' ');
    s.ran_discipline += random(15, 35);
    text(' ');
    s.ran_maxstamina += random(15, 35);
    text('  ');
    s.aback7 = either(
      'House Teresto',
      'a prominent warlord',
      'House Cyker',
      'House Kymanto',
      'House Bellemme',
      'House Elidir',
      'The Elder Cult',
      'an unknown cult',
      'a shrouded house',
    );
    text(' ');
  }
  text('  ');
  if (s.aback4 === 25) {
    text(' ');
    s.ran_willpower += random(1, 10);
    text(' ');
    s.ran_kind -= random(5, 15);
    text(' ');
    s.ran_tech += random(1, 6);
    text(' ');
    s.ran_traitpure -= random(15, 25);
    text(' ');
    s.ran_traitaggro += random(25, 95);
    text('  ');
    s.aback7 = either(
      'An orphanage',
      'A church',
      'A temple',
      'A Great House',
      'A republic facility',
      'An elderly home',
      'A military barrack',
      'A stable',
      "A slaveowner's mansion",
      'A mansion',
      'A museum',
      'A mansion',
    );
    text(' ');
    t.cause = either(
      '(cause: an old grudge)',
      '(cause: obsessive fascination with fire)',
      '(cause: accusation of fraud)',
      '(cause: revenge against a rival)',
      '(cause: political sabotage)',
      '(cause: covering up another crime)',
      '(cause: coerced by a criminal group)',
      '(cause: reckless thrill-seeking)',
      '(cause: mental instability)',
      '(cause: ritualistic burning)',
      '(cause: hatred toward the establishment)',
      '(cause: desperation for money)',
      '(cause: misguided attempt at justice)',
      '(cause: pyromaniac compulsion)',
    );
    text(' ');
    s.aback7 = s.aback7 + ' ' + t.cause;
    text(' ');
  }
  text('  ');
  if (s.aback4 === 26) {
    text(' ');
    s.ran_willpower += random(1, 6);
    text(' ');
    s.ran_kind -= random(15, 25);
    text(' ');
    s.ran_traitpure -= random(15, 25);
    text(' ');
    s.ran_traitaggro += random(5, 25);
    text('  ');
    s.aback7 = either(
      "a nobleman's daughter",
      "a spheremaster's daughter",
      "a merchant's daughter",
      'a child belonging to House Cyker',
      'an academy pupil',
      'twin girls',
      'the son of a nobleman',
      'a middle-class kid',
      'a factory kid',
      'an upper-class girl',
      'a girl at Amber Mall',
      'an emkid',
      "a nobleman's son",
      'a Whitehaven prodigy',
    );
    text(' ');
    t.ara = random(6, 14);
    text(' ');
    s.aback7 = s.aback7 + ' (age ' + t.ara + ')';
    text(' ');
  }
  text('  ');
  if (s.aback4 === 27 || s.aback4 === 28) {
    text(' ');
    s.ran_tech += random(1, 6);
    text(' ');
    s.ran_willpower -= random(5, 10);
    text(' ');
    s.ran_traitjaded += either(0, 0, 5, 100);
    text(' ');
    if (s.aback4 === 28) {
      text(' ');
      s.ran_traitjaded = 100;
      text(' ');
      s.ran_willpower -= 5;
      text(' ');
    }
    text('  ');
    s.aback7 = either(
      'A diner',
      'A church',
      'A temple',
      'A Great House',
      'A lower-class house',
      'A house in Westside',
      'A large house in Redhaven',
      'A building in Whitehaven',
      "A slaveowner's mansion",
      'A mansion',
      'A mansion',
      'A coffee shop',
      'A military barrack',
      'A wooden guard tower',
    );
    text(' ');
  }
  text('  ');
  if (s.aback4 === 29) {
    text(' ');
    s.ran_tech += random(1, 6);
    text(' ');
    s.ran_traittech += random(5, 25);
    text(' ');
    s.ran_int += random(5, 20);
    text(' ');
    s.ran_admin += random(5, 20);
    text(' ');
    s.ran_discipline += random(10, 13);
    text('  ');
    s.aback7 = random(6000, 450000);
    text(' ');
    if (s.aback7 >= 300000) {
      text(' ');
      s.ran_traitwork += random(15, 100);
      text(' ');
      s.ran_admin += random(5, 20);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 30) {
    text(' ');
    s.ran_aca += random(1, 30);
    text(' ');
    s.ran_tech += random(1, 30);
    text(' ');
    s.ran_int += random(15, 20);
    text(' ');
    s.ran_discipline += random(10, 13);
    text(' ');
    s.ran_admin += random(5, 20);
    text('  ');
    s.aback7 = random(3, 80);
    text(' ');
    if (s.aback7 >= 60) {
      text(' ');
      s.ran_traitwork += random(1, 30);
      text(' ');
      s.ran_admin += random(5, 10);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback4 === 31) {
    text(' ');
    s.ran_willpower += random(1, 10);
    text(' ');
    s.ran_kind -= random(5, 45);
    text(' ');
    s.ran_tech += random(10, 15);
    text(' ');
    s.ran_int += random(10, 15);
    text(' ');
    s.ran_traitpure -= random(15, 65);
    text(' ');
    s.ran_traitaggro += random(40, 95);
    text(' ');
    s.ran_fame = random(5, 65);
    text('  ');
    s.aback7 = either(
      'The Westside Flame',
      'The Cinder Phantom',
      'The Ashen Hand',
      'The Nightburner',
      'The Ember Ghost',
      'The Black Smoke Arsonist',
      'The Emerald City Flame',
      'The Redhaven Arsonist',
      'The Torch Fiend',
      'The Char Dealer',
      'The Inferno Walker',
      'The Ashbringer',
      'The Burning Shade',
      'The Smoke Stalker',
      'The Cinder Wraith',
      'The Flamebound',
      'The Scorch Mark',
      'The Ember Fiend',
      'The Pyre Caller',
      'The Soot Phantom',
      'The Blazewalker',
      'The Fire Wraith',
      'The Kindler',
      'The Fire Demon',
      'The Govinda Arsonist',
      'The Ash Phantom',
      'The Burning Specter',
      'The Sable Flame',
      'The Igniter',
      'The Coal Ghost',
      'The Red Cinder',
      'The Furnace Shade',
    );
    text(' ');
  }
  text('  ');
  if (s.aback4 === 32) {
    text(' ');
    s.ran_willpower += random(1, 10);
    text(' ');
    s.ran_kind -= random(0, 5);
    text(' ');
    s.ran_dex += random(10, 15);
    text(' ');
    s.ran_likesadist += 5;
    text('  ');
    s.aback7 = either(
      'a bra',
      'a slave harness',
      'a collar',
      'a caffe latte',
      "a merchant's purse",
      'a candy bar',
      'a chocolate bar',
      'a pistol',
      'a ten-dollar coin',
      'an apple',
      'a dress',
      'a pair of pants',
      'a horse',
      'a silver necklace',
      'a gold necklace',
      'a gold ring',
      'a bronze ring',
      'a workshop tool',
      'a large sum of money',
      'a sacred relic',
      'a butt plug',
      'a femmer beast',
      'a football',
    );
    text(' ');
  }
  text('  ');
  if (s.aback4 === 33) {
    text(' ');
    s.ran_willpower += random(1, 6);
    text(' ');
    s.ran_kind -= random(5, 6);
    text(' ');
    s.ran_traitaggro += random(1, 10);
    text('  ');
    t.name = either(
      'Guilleme',
      'Rathor',
      'Mikael',
      'Alaric',
      'Sebastien',
      'Leontius',
      'Octavian',
      'Lucien',
      'Vincenzo',
      'Théodore',
      'Edouard',
      'Balthazar',
      'Maximilian',
      'Cassian',
      'Ferdinand',
      'Alessandro',
      'Ignatius',
      'Roland',
      'Emilian',
      'Valerian',
      'Lorenzo',
      'Dominic',
      'Hieronymus',
      'Bartholomew',
      'Sebastion',
      'Anselm',
      'Reginald',
      'Godfrey',
      'Matthias',
      'Cornelius',
    );
    text(' ');
    t.surname = either(
      'Lancour',
      'Bellemme',
      'Cyker',
      'Teresto',
      'Vandalay',
      'Vandrelle',
      'Montclair',
      'Devereux',
      'Rothwyn',
      'Astorane',
      'Valemont',
      'Beaumont',
      'Corvayne',
      'Delacroix',
      'Falkenrath',
      'Griswold',
      'Haverford',
      'Orsini',
      'Saintclair',
      'Veyron',
      'Castelmore',
      'Ravenshade',
    );
    text(' ');
    s.aback7 = t.name + ' ' + t.surname;
    text(' ');
    t.ara = random(10, 14);
    text(' ');
    t.what = either(
      'Left inside a collapsing structure',
      'Taken into an active combat zone',
      'Abandoned near a chemical spill',
      'Brought along during a heatwave',
      'Used as a lookout during a criminal operation',
      'Left behind during a wildlife attack',
      'Forced to cross a mined field',
      'Taken on a high-speed convoy escape',
      'Brought into a forbidden quarantine area',
      'Left alone near unexploded ordnance',
      'Taken on a hazardous mission',
      'Attempted corruption of child',
      'Forced child to endure a monsoon',
      'Forced to distract hostiles',
      'Involved in an illegal demolition job',
      'Left behind during a building fire',
      'Use of illegal drugs',
      'Taken through a collapsing tunnel network',
      'Used as bait in a negotiation gone wrong',
      'Subjected to denaar',
    );
    text(' ');
    s.aback7 = s.aback7 + ' (age ' + t.ara + ') - ' + t.what;
    text(' ');
  }
  text('  ');
  if (s.aback4 === 34) {
    text(' ');
    s.ran_traitjaded += random(5, 15);
    text(' ');
    s.ran_willpower += random(1, 15);
    text(' ');
    s.ran_kind -= random(5, 6);
    text(' ');
    s.ran_traitaggro += random(1, 10);
    text(' ');
    s.ran_likesadist += random(10, 20);
    text(' ');
    if (s.ran_traitrel === 2) {
      s.ran_traitrel = either(4, 4, 5, 6, 6, 6);
    }
    text('  ');
    t.what = either(
      "Publicly mocked a nobleman's cock",
      'Insulted the governor during a speech',
      'Threw a drink at a high republic official',
      'Denounced a council member in the town square',
      "Questioned a High Moon priest's legitimacy",
      'Openly ridiculed a decorated military commander',
      'Created erotic posters featuring The Chancellor',
      "Spread rumors about The Chancellor's small manhood",
      'Openly ridiculed House Cyker',
      'Laughed and screamed during a Moon high ceremony',
      'Called a magistrate corrupt and unable to copulate',
      'Insulted a Lake City ambassador’s customs',
      'Openly declared The Chancellor as incompetent',
      'Heckled a republic high envoy',
      'Accused a city elder of cowardice',
      'Made slanderous accusations of Spheremasters',
      "Publicized an article about The Chancellor's homosexuality",
      "Insulted an officer's honor in front of subordinates",
      'Made sexually slanderous remarks against the mayor',
      'Tried to sexually arouse a Moon nun',
    );
    text(' ');
    s.aback7 = t.what;
    text(' ');
  }
  text('  ');
  if (s.aback4 === 35) {
    text(' ');
    s.ran_traitjaded += random(5, 15);
    text(' ');
    s.ran_willpower -= random(1, 9);
    text('  ');
    s.aback7 = random(1, 20);
    text(' ');
  }
  text('  ');
  if (s.aback4 === 36 || s.aback4 === 41) {
    text('  ');
    s.ran_discipline += random(1, 6);
    text(' ');
    s.ran_willpower -= random(1, 6);
    text(' ');
    if (s.weatherroll <= 1) {
      text('  ');
      s.ran_willpower -= random(10, 35);
      text(' ');
      if (s.ran_willpower >= 30) {
        text(' ');
        s.ran_willpower -= random(10, 45);
        text(' ');
      }
      text(' ');
      s.ran_kind -= random(5, 15);
      text(' ');
      s.ran_pussyxp += random(30, 65);
      text(' ');
      s.ran_analxp += random(20, 45);
      text(' ');
      s.ran_oralxp += random(35, 75);
      text(' ');
      s.ran_traitjaded += either(0, 0, 100, 25);
      text(' ');
      s.ran_likesadist += random(-15, 65);
      text(' ');
      if (s.ran_likesadist >= 15) {
        s.ran_traitperv += random(35, 100);
      }
      text(' ');
      s.ran_maxstamina += random(12, 25);
      text(' ');
      t.who = 'sexual sadist';
      text(' ');
    } else if (s.weatherroll === 2) {
      text('  ');
      s.ran_willpower -= random(1, 35);
      text(' ');
      s.ran_pussyxp += random(10, 35);
      text(' ');
      s.ran_analxp += random(10, 35);
      text(' ');
      s.ran_oralxp += random(15, 35);
      text(' ');
      s.ran_traitjaded += random(2, 35);
      text(' ');
      s.ran_likesadist += random(-10, 25);
      text(' ');
      if (s.ran_likesadist >= 5) {
        s.ran_traitperv += random(5, 75);
      }
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
      t.who = 'perverted';
      text(' ');
    } else if (s.weatherroll === 4) {
      text('  ');
      s.ran_willpower += random(10, 25);
      text(' ');
      s.ran_tech += random(7, 15);
      text(' ');
      s.ran_aca += random(10, 25);
      text(' ');
      s.ran_med += random(2, 15);
      text(' ');
      s.ran_int += random(5, 35);
      text(' ');
      t.who = 'academist';
      text(' ');
    } else if (s.weatherroll === 5) {
      text('  ');
      s.ran_discipline -= random(5, 10);
      text(' ');
      s.ran_willpower += random(5, 25);
      text(' ');
      s.ran_domestic += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
      t.who = 'lethargic';
      text(' ');
    } else if (s.weatherroll === 6) {
      text('  ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_willpower += random(5, 25);
      text(' ');
      s.ran_domestic += random(5, 15);
      text(' ');
      s.ran_kind += random(5, 15);
      text(' ');
      s.ran_traitextro += random(1, 10);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
      t.who = 'benevolent';
      text(' ');
    } else if (s.weatherroll === 7) {
      text('  ');
      s.ran_discipline += random(15, 40);
      text(' ');
      s.ran_willpower -= random(15, 25);
      text(' ');
      s.ran_domestic += random(15, 15);
      text(' ');
      s.ran_kind -= random(5, 15);
      text(' ');
      s.ran_traitsub += random(10, 90);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
      s.ran_str += random(1, 8);
      text(' ');
      s.ran_maxstamina += random(11, 16);
      text(' ');
      s.ran_dex += random(10, 15);
      text(' ');
      t.who = 'draconian';
      text(' ');
    } else if (s.weatherroll >= 8) {
      text('  ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_domestic += random(5, 25);
      text(' ');
      s.ran_aca += random(1, 6);
      text(' ');
      s.ran_tech += random(1, 6);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
      t.who = 'normal';
      text(' ');
    }
    text('  ');
    include('RanMale2');
    text(' ');
    s.aback7 = t.name2 + ' ' + t.surname2;
    text(' ');
    s.aback7 = s.aback7 + ' (Character: ' + t.who + ')';
    text(' ');
  }
  text('  ');
  if (s.aback4 === 37) {
    text(' ');
    s.ran_willpower += random(20, 45);
    text(' ');
    s.ran_int += random(20, 30);
    text(' ');
    s.ran_aca += random(10, 20);
    text(' ');
    s.ran_ranged += random(10, 40);
    text(' ');
    s.ran_melee += random(10, 40);
    text(' ');
    s.ran_maxstamina += random(10, 40);
    text(' ');
    s.ran_traitwarrior += random(30, 95);
    text(' ');
    s.ran_str += random(10, 30);
    text(' ');
    s.ran_discipline += random(10, 20);
    text('  ');
    s.aback7 = either(
      "The Swallow's legion",
      'Celior Rebels',
      'Celior Rebels',
      'Celior Rebels',
      'The Shatterlords',
      'The Broken Sigil',
      'The Crimson Rebellion',
      'The Iron Dissidents',
      'The Void Uprising',
      'The Scourge of Ikaanos',
      'The Fractured Hand',
      'The Black Insurgency',
      'The Red Anarchs',
      'The New Flags',
      'Flagstaff Crew',
      'The Burning Standard',
      'The Shattered Law',
      'The Iron Discord',
      'The Veilbreakers',
      'The Reclaimers',
      'The Atlanta Riders',
      'New Liberty',
      'The Obsidian Circle',
      'New Ikaanian Republic',
      'The Darkmere Republic',
      'The Freeblade Democrats',
      'The Angles of Justice',
      'The Ember Revolt',
      'The Free Legion',
      'The Imogen Collective',
      'The Lancelots',
      'The Redhaven Conclave',
      'The Chains Breakers',
    );
    text(' ');
  }
  text('  ');
  if (s.aback4 === 38 || s.aback4 === 40) {
    text('  ');
    s.ran_discipline += random(1, 10);
    text(' ');
    s.ran_willpower -= random(1, 10);
    text(' ');
    if (s.weatherroll <= 1) {
      text('  ');
      s.ran_oralxp += random(5, 15);
      text(' ');
      s.ran_pussyxp += random(5, 15);
      text(' ');
      s.ran_traitjaded += random(12, 25);
      text(' ');
      s.ran_melee += random(12, 15);
      text(' ');
      s.ran_maxstamina += random(12, 25);
      text(' ');
      t.who = 'rebel partner';
      text(' ');
    } else if (s.weatherroll === 2) {
      text('  ');
      s.ran_willpower += random(1, 10);
      text(' ');
      s.ran_admin += random(5, 15);
      text(' ');
      s.ran_int += random(5, 15);
      text(' ');
      t.who = 'debt entanglement';
      text(' ');
    } else if (s.weatherroll === 4) {
      text('  ');
      s.ran_willpower -= random(1, 15);
      text(' ');
      s.ran_aca += random(10, 25);
      text(' ');
      s.ran_med += random(2, 5);
      text(' ');
      s.ran_int += random(5, 15);
      text(' ');
      t.who = 'harboring criminals';
      text(' ');
    } else if (s.weatherroll === 5) {
      text('  ');
      s.ran_willpower += random(5, 25);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
      s.ran_aca += random(1, 6);
      text(' ');
      t.who = 'political dissident contact';
      text(' ');
    } else if (s.weatherroll === 6) {
      text('  ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_willpower += random(5, 25);
      text(' ');
      s.ran_kind -= random(1, 6);
      text(' ');
      s.ran_traitextro += random(1, 10);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      t.who = 'mingled with a drug lord';
      text(' ');
    } else if (s.weatherroll >= 7) {
      text('  ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_domestic += random(5, 25);
      text(' ');
      s.ran_aca += random(1, 6);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
      t.who = "'mistaken' for slave";
      text(' ');
    }
    text('  ');
    include('RanMale2');
    text(' ');
    s.aback7 = t.name2 + ' ' + t.surname2;
    text(' ');
    s.aback7 = s.aback7 + ' (' + t.who + ')';
    text(' ');
  }
  text('  ');
  if (s.aback4 === 39) {
    text('  ');
    s.ran_discipline += random(1, 15);
    text(' ');
    s.ran_willpower -= random(1, 15);
    text(' ');
    if (s.weatherroll <= 1) {
      text('  ');
      s.ran_willpower -= random(10, 25);
      text(' ');
      s.ran_kind -= random(5, 25);
      text(' ');
      s.ran_oralxp += random(45, 115);
      text(' ');
      s.ran_traitjaded += random(22, 55);
      text(' ');
      s.ran_likesadist += random(-10, 35);
      text(' ');
      if (s.ran_likesadist >= 15) {
        s.ran_traitperv += random(25, 100);
        s.ran_lesbian += either(0, 0, 15, 10, 5, 25, 60);
      }
      text(' ');
      s.ran_maxstamina += random(12, 25);
      text(' ');
      t.who = 'sadistic dominatrix';
      text(' ');
    } else if (s.weatherroll === 2) {
      text('  ');
      s.ran_willpower -= random(1, 10);
      text(' ');
      s.ran_oralxp += random(25, 65);
      text(' ');
      s.ran_traitjaded += random(2, 10);
      text(' ');
      s.ran_likesadist += random(-10, 35);
      text(' ');
      if (s.ran_likesadist >= 5) {
        s.ran_traitperv += random(5, 75);
        s.ran_lesbian += either(0, 0, 15, 10, 5, 25, 60);
      }
      text(' ');
      s.ran_maxstamina += random(5, 15);
      text(' ');
      t.who = 'perverted dominatrix';
      text(' ');
    } else if (s.weatherroll === 4) {
      text('  ');
      s.ran_willpower += random(10, 25);
      text(' ');
      s.ran_tech += random(7, 15);
      text(' ');
      s.ran_aca += random(10, 25);
      text(' ');
      s.ran_med += random(2, 15);
      text(' ');
      s.ran_int += random(5, 35);
      text(' ');
      t.who = 'academist';
      text(' ');
    } else if (s.weatherroll === 5) {
      text('  ');
      s.ran_discipline -= random(5, 10);
      text(' ');
      s.ran_willpower += random(5, 25);
      text(' ');
      s.ran_domestic += random(5, 15);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
      t.who = 'lethargic';
      text(' ');
    } else if (s.weatherroll === 6) {
      text('  ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_willpower += random(5, 25);
      text(' ');
      s.ran_domestic += random(5, 15);
      text(' ');
      s.ran_kind += random(5, 25);
      text(' ');
      s.ran_traitfem += random(5, 15);
      text(' ');
      s.ran_traitextro += random(1, 10);
      text(' ');
      s.ran_admin += random(1, 10);
      text(' ');
      t.who = 'benevolent';
      text(' ');
    } else if (s.weatherroll === 7) {
      text('  ');
      s.ran_discipline += random(10, 40);
      text(' ');
      s.ran_willpower -= random(15, 35);
      text(' ');
      s.ran_domestic += random(15, 25);
      text(' ');
      s.ran_kind -= random(5, 15);
      text(' ');
      s.ran_traitsub += random(15, 90);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
      s.ran_str += random(1, 8);
      text(' ');
      s.ran_maxstamina += random(11, 16);
      text(' ');
      s.ran_dex += random(1, 10);
      text(' ');
      t.who = 'hard-hearted';
      text(' ');
    } else if (s.weatherroll >= 8) {
      text('  ');
      s.ran_discipline += random(5, 10);
      text(' ');
      s.ran_domestic += random(5, 25);
      text(' ');
      s.ran_aca += random(1, 6);
      text(' ');
      s.ran_tech += random(1, 6);
      text(' ');
      s.ran_admin += random(1, 6);
      text(' ');
      t.who = 'normal';
      text(' ');
    }
    text('  ');
    include('RanGirl2');
    text(' ');
    s.aback7 = t.name2 + ' ' + t.lastname2;
    text(' ');
    s.aback7 = s.aback7 + ' (Character: ' + t.who + ')';
    text(' ');
  }
  text('  ');
  if (s.aback4 === 48) {
    text(' ');
    s.ran_likesadist += 25;
    text(' ');
    s.ran_traitbrat = 100;
    text(' ');
    s.ran_traitmat = 100;
    text(' ');
    s.ran_kind -= 10;
    text(' ');
  }
  text('     ');
  if (s.aback8 === 1) {
    text(' ');
    s.ran_per += random(10, 25);
    text(' ');
    s.ran_dancing += random(0, 25);
    text(' ');
    s.ran_traitstarlet += either(0, 0, 0, 0, 5, 50, 25, 100);
    text(' ');
    s.ran_traitextro += either(0, 0, 0, 25, 100);
    text(' ');
    s.ran_singing += random(5, 25);
    text('  ');
    if (t.ranran100 === 69) {
      s.ran_singing += random(75, 95);
    }
    text(' ');
  }
  text('  ');
  if (s.aback8 === 2) {
    text(' ');
    s.ran_likesadist += random(10, 25);
    text('  ');
    if (s.aback9 >= 10) {
      text('  ');
      s.ran_likesadist += random(10, 45);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback8 === 3) {
    text(' ');
    s.ran_tech += random(10, 25);
    text(' ');
    s.ran_traitscav += random(0, 15);
    text(' ');
    s.ran_int += random(1, 15);
    text(' ');
  }
  text('  ');
  if (s.aback8 === 4) {
    text(' ');
    s.ran_tech += random(10, 25);
    text(' ');
    s.ran_int += random(1, 15);
    text(' ');
  }
  text('  ');
  if (s.aback8 === 5) {
    text(' ');
    if (s.aback >= 15 && s.aback <= 18) {
      text(' ');
      s.ran_ranged += random(10, 35);
      text(' ');
      s.ran_melee += random(10, 35);
      text(' ');
      s.ran_traitwarrior += random(0, 75);
      text(' ');
    } else {
      text(' ');
      s.aback8 = 99;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback8 === 6) {
    text(' ');
    s.ran_dex += random(10, 15);
    text(' ');
    s.ran_acro += random(10, 15);
    text(' ');
    s.ran_str += random(5, 15);
    text(' ');
    s.ran_maxstamina += random(15, 30);
    text('  ');
    if (s.aback9 <= 2) {
      text(' ');
      if (s.weatherroll >= 7) {
        text(' ');
        s.ran_traitsport = 1;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.aback9 === 3) {
      text(' ');
      s.ran_melee += random(15, 45);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.aback8 === 7) {
    text(' ');
    s.ran_per += random(5, 15);
    text(' ');
    s.ran_traitstarlet += either(0, 0, 0, 0, 100);
    text(' ');
    s.ran_singing += random(5, 25);
    text('  ');
    if (t.ranran100 === 69) {
      s.ran_singing += random(75, 95);
    }
    text(' ');
  }
  text('  ');
  if (s.aback8 === 8) {
    text(' ');
    s.ran_per += random(5, 15);
    text(' ');
    s.ran_traitnerd += random(0, 16);
    text(' ');
    s.ran_charisma += random(5, 15);
    text(' ');
    s.ran_willpower += random(5, 15);
    text(' ');
    s.ran_aca += random(5, 15);
    text(' ');
    if (s.aback9 === 9 || s.aback9 === 10) {
      s.ran_likesadist += 5;
    }
    text(' ');
  }
  text('  ');
  if (s.aback8 === 9) {
    text(' ');
    s.ran_per += random(5, 15);
    text(' ');
    s.ran_traitnerd += random(0, 70);
    text(' ');
    s.ran_charisma += random(5, 10);
    text(' ');
    s.ran_aca += random(5, 15);
    text(' ');
  }
  text('  ');
  if (s.aback8 === 10) {
    text(' ');
    s.ran_traitnerd += random(0, 10);
    text(' ');
    s.ran_traitjaded += random(1, 5);
    text(' ');
    s.ran_aca += random(10, 20);
    text(' ');
    s.ran_kind += random(0, 10);
    text(' ');
  }
  text('  ');
  if (s.aback8 === 11) {
    text(' ');
    s.ran_traitnerd += either(0, 0, 0, 100);
    text(' ');
    s.ran_aca += random(10, 20);
    text(' ');
  }
  text('  ');
  if (s.aback8 === 12) {
    text(' ');
    s.ran_domestic += random(25, 50);
    text(' ');
    s.ran_discipline += random(5, 15);
    text(' ');
    s.ran_int += random(1, 5);
    text(' ');
    s.ran_kind += random(1, 5);
    text(' ');
  }
  text('  ');
  if (s.aback8 === 13) {
    text(' ');
    s.ran_tech += random(15, 20);
    text(' ');
    s.ran_traittech += either(0, 0, 15, 85);
    text(' ');
    s.ran_int += random(1, 5);
    text(' ');
    s.ran_dex += random(1, 5);
    text(' ');
  }
  text('  ');
  if (s.adisplay === 180) {
    text(' ');
    s.aback8 = 1;
    text(' ');
    s.ran_per += random(5, 15);
    text(' ');
  }
  text('    ');
  if (t.gangname === true) {
    text(' ');
    t.gangname = either(
      'The Five Villains',
      'Blessed Children',
      'The Greens',
      'The Waning Children',
      'Jaggernic Squatters',
      'The Jaggernics',
      'Road Tramps',
      'Stokke Kids',
      'Marston Finest',
      'The Embryls',
      'The Moons',
      'Daxon Squatters',
      "Calfrid's Kids",
      'Rage Against The Machine',
      'The Booty grabbers',
      'Westside Boobs',
      'Pale Riders',
      'Riders of Marston',
      'The Johansen Kids',
      'The Tempest Kids',
      "Mark's Warriors",
      'The Warriors',
    );
    text(' ');
    s.aback5 = t.gangname;
    text(' ');
  }
  text('  ');
  if (t.gangname2 === true) {
    text(' ');
    t.gangname2 = either(
      'The Blessed Marauders',
      'The Eye Gougers',
      'The Spine Rippers',
      'The Children of Doom',
      'Maraudin Weasels',
      'The Children of Death',
      'The Kid Snatchers',
      'The Cursed Children',
      'The Robbers',
      'Marston Hunters',
      "Stokke's Defilers",
      'The Terror of Kasey',
      'The Blood Warriors',
      'The Blood Runners',
      "Keaton's Kids",
      'Riders of Death',
      'The Ragspike Snips',
      'Raiders of Death',
      'Ditch-Ghoul Prowlers',
      'Night-Tongues',
      'The Mireborn Scuttlers',
      'The Ash-Knuckle Pack',
      'The Gutter Wraiths',
    );
    text(' ');
    s.aback5 = t.gangname2;
    text(' ');
  }
  text(' ');
  if (t.gangname3 === true) {
    text(' ');
    t.gangname3 = either(
      'The Cobblestone Minstrels',
      'The Lantern Street Players',
      'The Merry Buskers',
      'The Gutterlight Fiddlers',
      'The Alleyway Songbirds',
      "Stokke's Flutineers",
      'The Corner Choir',
      'The Breezeway Whistlers',
      'The Tin Cup Troubadours',
      'The Patchwork Band',
      'The Sunshine Strummers',
      'The Market Lane Melodies',
      'The Rooftop Ringers',
      'The Dancing Penny Players',
      'The Brickstep Banjo Club',
      'The Smiling Flutelings',
      'The Streetlamp Serenaders',
      'The Bumblebeat Kids',
      'The Daisy Lane Dulcimers',
      'The Hopscotch Harmonies',
    );
    text(' ');
    s.aback5 = t.gangname3;
    text(' ');
  }
  text(' ');
  if (t.mysteryname === true) {
    text(' ');
    t.mysteryname = either(
      'The Resser Files',
      'The Disappearance of Lampar',
      'The Halden Street Enigma',
      'The Case of the Shattered Seal',
      'The Thornbridge Letters',
      'The Vanishing of Old Mara',
      'The Whisperwood Account',
      'The Brindle Gate Affair',
      'The Midnight Ledger',
      'The Sparrow Lane Secrets',
      'The Fallbrook Confession',
      'The Dengi Manuscript',
      'The Holtspire Incident',
      'The Grimsley Testament',
      'The Keldran Dossier',
      'The Candlewick Mystery',
      'The Lost Papers of Sereth',
      'The Dengi Paradox',
      'The Grey Arch Report',
      'The Eastrun Inquiry',
      'The New Eden Archives',
      'The Valehaven Puzzle',
      'The Broken Compass Case',
      'The Nolderton Chronicles',
      'The Charon Disclosures',
      'The Ironford Anomaly',
      'The Marrowstone Riddle',
      'The Winter Account',
      'The Widow’s Key Records',
      'The Selvarren Files',
      'The White Herald Papers',
      'The New Vetlanda Enquiry',
      'The Murkwell Casebook',
      'The Silent Wharf Report',
      'The Brambleton Archive',
      'The Emberfall Dispatches',
      'The Crestmoor Folio',
      'The Lost Journals of Argen',
      'The Northwick Cipher',
      'The Latchford Proposition',
      'The Verdant Square Brief',
      'The Hollowspire Memorandum',
      'The Westside Account',
      'The Bellemme Portfolio',
      'The New Paris Statements',
      'The Lake City Disclosure',
      'The Hakusan Addendum',
      'The SkyGate Court Registry',
      'The SWG Examination',
      'The SkyGate Records',
    );
    text('  ');
    if (s.aback === -20) {
      text(' ');
      t.mysteryname = either(
        'The Esteemed Hikikomori',
        'The Awakening of the Hikikomori',
        "The Oracle's Chosen",
        'The Crimson Daimyo',
        'The Ghost of Bandai Castle',
        'The Last Real Samurai of Hakusan',
        'The Jade Fox Affair',
        "The Shogun's Secret",
        'The Curse of Sekai Reikon',
        'The Silent Monk of Hakusan',
        'The Kindan no Kotoba Incident',
        'The Dragon of the Silver Plains',
        'The Fall of Lord Takeda',
        'The Bandai Castle Conspiracy',
        'The Emerald Ronin',
        'The Weeping Oracle',
        'The False Oracle of Takasaki',
        'The Hidden Gardens of Yanai',
        'The Nine-Tailed Shadow',
        "Yoshida's True King",
        'The Raider King of Shiga',
        "The Imperial Scholar's Disappearance",
        'The Sword Saint of Hakusan',
        'The Red Tide Pilgrimage',
        'The Blossoming of the World Soul',
      );
      text(' ');
    }
    text(' ');
    s.aback6 = t.mysteryname;
    text(' ');
  }
  text(' ');
  if (t.historynerd === true) {
    text(' ');
    t.historynerd = either(
      'French medieval history',
      'Byzantine trade routes',
      'Early Islamic caliphates',
      'World War 3',
      'World War 2',
      'The Great War of 1914-1918',
      'The Great Famine',
      'The Rise of Robots',
      'Victorian England',
      'Roman military structure',
      'Han dynasty politics',
      'Viking exploration',
      'The Swedish Empire',
      'Mesopotamian city-states',
      'Crusader states',
      'Samurai-era Japan',
      'Mongol Empire campaigns',
      'Ancient Greek warfare',
      'Renaissance city-republics',
      'Carolingian Europe',
      'Aztec rituals',
      'Persian Achaemenid rule',
      'Bronze Age collapse',
      'Medieval caravan networks',
      'Phoenician seafaring',
      'Napoleonic warfare',
      'Egyptian dynastic periods',
    );
    text(' ');
    s.aback6 = t.historynerd;
    text(' ');
  }
  text(' ');
  if (t.humiliation === true) {
    text(' ');
    t.humiliation = either(
      'Accused of robbery',
      'The Tavern Incident',
      'The Westside Fiasco',
      'The panic attack incident',
      'The Westside rapes',
      'The Market Stall Collapse',
      'The mental breakdown',
      'Botched negotiation',
      'The Parade Slip',
      'Caught cheating at cards',
      'The Misfired rifle',
      'Failed initiation trial',
      'The Broken Bridge blunder',
      'A naked tavern scene',
      'The Great Soup Spill',
      'Misjudged the virgin',
      'The Empty Vault scandal',
      'The Bandit Surrender',
      'Fainted on duty',
      'Betrayed an influential friend',
      'Wrongly arrested',
      'The Training Yard Collapse',
      'Locked out naked',
      'The Festival Disaster',
      'The Mess Hall Fire',
      'The kid incident',
      'The Bridge Toll Argument',
      'Outsmarted by a child',
      'The Lost Caravan',
      'The Courtyard Fall',
    );
    text(' ');
    s.aback6 = t.humiliation;
    text(' ');
  }
  text(' ');
  if (t.businessname === true) {
    text(' ');
    t.businessname = either(
      'Bootleg run',
      'General store',
      'Blacksmith forge',
      'Herbalist shop',
      'Tavern',
      'Bakery',
      'Street food stall',
      'Caravan trade',
      'Apothecary',
      'Clothing tailor',
      'Armorer',
      'Courier service',
      'Fishing supply stand',
      'Bookstall',
      'Repair workshop',
      'Stable and livery',
      'Trading post',
      'Jewelry shop',
      'Brewing workshop',
      'Fruit and vegetable stand',
      'Weapon smithing',
      'Mining supply store',
      'Furniture workshop',
      'Artisan crafts stall',
      'Magic goods vendor',
      'Courier and messenger service',
      'Cheese and dairy stall',
      'Barbershop',
      'Wheelwright',
      'Glassblower',
    );
    text(' ');
    s.aback6 = t.businessname;
    text(' ');
  }
  text('  ');
  if (t.capto === undefined && s.asex === 0 && s.adisplay !== 160) {
    text('  ');
    if (t.allowedpic === 1) {
      text(' ');
      s.adisplay = either(
        100,
        101,
        102,
        103,
        104,
        105,
        108,
        109,
        110,
        111,
        112,
        113,
        114,
        116,
        117,
        119,
        124,
        125,
        126,
        127,
        131,
        132,
        137,
        189,
      );
      text(' ');
    }
    text('   ');
    if (t.allowedpic === 2) {
      text(' ');
      s.adisplay = either(
        103,
        104,
        111,
        116,
        118,
        119,
        120,
        123,
        124,
        125,
        126,
        127,
        127,
        128,
        128,
        129,
        131,
        132,
        133,
        137,
        139,
        140,
        141,
        142,
        143,
        144,
        146,
        148,
        151,
        152,
        154,
        155,
        156,
        157,
        158,
        159,
        159,
        162,
        164,
        165,
        167,
        168,
        171,
        172,
        173,
        176,
        177,
        178,
        180,
        181,
        183,
        186,
        187,
        188,
        189,
        193,
        198,
      );
      text(' ');
    }
    text('   ');
    if (t.allowedpic === 3) {
      text(' ');
      s.adisplay = either(
        100,
        101,
        103,
        104,
        105,
        110,
        111,
        112,
        115,
        117,
        120,
        120,
        121,
        122,
        125,
        129,
        130,
        131,
        132,
        134,
        135,
        136,
        137,
        142,
        143,
        144,
        145,
        146,
        147,
        152,
        153,
        154,
        155,
        157,
        158,
        162,
        163,
        164,
        165,
        166,
        167,
        169,
        170,
        171,
        172,
        173,
        174,
        175,
        176,
        177,
        178,
        180,
        182,
        183,
        184,
        185,
        186,
        187,
        190,
        192,
        194,
        195,
        196,
        197,
        199,
      );
      text(' ');
    }
    text('   ');
    if (t.allowedpic === 4) {
      text(' ');
      s.adisplay = either(
        100,
        103,
        104,
        105,
        112,
        120,
        120,
        121,
        122,
        130,
        131,
        132,
        134,
        134,
        135,
        136,
        136,
        143,
        145,
        147,
        154,
        155,
        158,
        162,
        163,
        164,
        165,
        166,
        167,
        169,
        170,
        171,
        172,
        173,
        174,
        175,
        176,
        177,
        178,
        180,
        182,
        183,
        184,
        185,
        186,
        187,
        192,
        194,
        195,
        196,
        197,
        199,
      );
      text(' ');
    }
    text('  ');
  }
  text('    ');
  if (s.asex === 1) {
    text('  ');
    s.ran_we = random(78, 95);
    text(' ');
    s.ran_height = random(168, 196);
    text(' ');
    if (t.takenid !== 17) {
      text('   ');
      if (t.scriptedbody === undefined) {
        text(' ');
        s.ran_body = random(6, 7);
        text(' ');
        if (s.ran_we >= 90 && s.ran_height >= 190) {
          s.ran_body = 7;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  } else {
    text('   ');
    s.ran_body = 3;
    text(' ');
    s.ran_we = random(52, 55);
    text(' ');
    s.ran_height = random(155, 170);
    text(' ');
  }
  text('  ');
  if (s.adisplay === 100 || s.adisplay === 101) {
    text(' ');
    s.ran_body = 1;
    text(' ');
    s.ran_we = random(39, 43);
    text(' ');
    s.ran_height = random(149, 160);
    text(' ');
  }
  text('  ');
  if (s.adisplay >= 102 && (s.adisplay <= 115 || s.adisplay === 192)) {
    text(' ');
    s.ran_body = 2;
    text(' ');
    s.ran_we = random(43, 51);
    text(' ');
    s.ran_height = random(152, 160);
    text(' ');
  }
  text('  ');
  if (s.adisplay === 194) {
    text(' ');
    s.ran_body = 2;
    text(' ');
    s.ran_we = random(49, 55);
    text(' ');
    s.ran_height = random(166, 172);
    text(' ');
  }
  text('  ');
  if (s.adisplay === 106) {
    text(' ');
    s.ran_body = 2;
    text(' ');
    s.ran_beauty += random(15, 25);
    text(' ');
    s.ran_charisma += random(15, 25);
    text(' ');
    s.ran_prest += random(5, 15);
    text(' ');
    s.ran_we = random(39, 43);
    text(' ');
    s.ran_height = random(149, 158);
    text(' ');
    s.ran_aca += random(15, 25);
    text(' ');
    s.ran_acro += random(15, 25);
    text(' ');
    s.ran_dancing += random(15, 25);
    text(' ');
    s.ran_per += random(0, 10);
    text(' ');
  }
  text('  ');
  if (
    s.adisplay <= 109 ||
    s.adisplay === 136 ||
    s.adisplay === 126 ||
    s.adisplay === 137 ||
    s.adisplay === 112 ||
    s.adisplay === 191 ||
    s.adisplay === 194
  ) {
    text(' ');
    s.ran_beauty += random(5, 25);
    text(' ');
    s.ran_charisma += random(0, 5);
    text(' ');
  }
  text('  ');
  if (s.adisplay === 136) {
    text(' ');
    s.ran_we = random(60, 67);
    text(' ');
    s.ran_height = random(179, 183);
    text(' ');
  }
  text('  ');
  if (s.adisplay === 188) {
    text(' ');
    s.ran_beauty -= random(5, 15);
    text(' ');
    s.ran_we = random(60, 75);
    text(' ');
    s.ran_height = random(169, 172);
    text(' ');
    t.ugly = true;
    text(' ');
  }
  text('  ');
  if (s.adisplay === 152) {
    text(' ');
    s.ran_beauty -= random(5, 15);
    text(' ');
    t.ugly = true;
    text(' ');
  }
  text('  ');
  if (s.adisplay === 197) {
    text(' ');
    s.ran_beauty -= random(4, 10);
    text(' ');
    t.ugly = true;
    text(' ');
  }
  text('  ');
  if (s.adisplay === 195 || s.adisplay === 196 || s.adisplay === 197 || s.adisplay === 199) {
    text(' ');
    s.ran_body = either(4, 5, 5);
    text(' ');
    s.ran_we = random(75, 90);
    text(' ');
    s.ran_height = random(170, 180);
    text(' ');
    s.ran_str += 5;
    text(' ');
    s.ran_dex -= 5;
    text(' ');
  }
  text('  ');
  if (s.adisplay === 143 || s.adisplay === 154 || s.adisplay === 163 || s.adisplay === 164 || s.adisplay === 167) {
    text(' ');
    s.ran_body = 4;
    text(' ');
    s.ran_we = random(59, 74);
    text(' ');
  }
  text('  ');
  if (s.adisplay === 198) {
    text(' ');
    s.ran_body = 5;
    text(' ');
    s.ran_beauty -= random(5, 15);
    text(' ');
    s.ran_we = random(78, 95);
    text(' ');
    s.ran_height = random(190, 198);
    text(' ');
    s.ran_str += 15;
    text(' ');
    s.ran_dex -= 10;
    text(' ');
    t.ugly = true;
    text(' ');
  }
  text('  ');
  if (s.adisplay === 108 || s.adisplay === 120 || s.adisplay === 192) {
    text(' ');
    s.ran_height = random(150, 158);
    text(' ');
    s.ran_we = random(46, 50);
    text(' ');
  }
  text('  ');
  if (s.adisplay === 156) {
    text(' ');
    s.ran_aw += random(2, 6);
    text(' ');
    s.ran_str += 10;
    text(' ');
  }
  text('  ');
  if (s.asex === 0 && t.ugly !== true) {
    text(' ');
    s.ran_beauty += random(5, 15);
    text('  ');
    if (t.ranran <= 2) {
      text(' ');
      s.ran_beauty += random(5, 10);
      text(' ');
    }
    text(' ');
    if (t.ranran <= 1) {
      text(' ');
      s.ran_beauty += random(5, 25);
      text(' ');
      s.ran_charisma += random(5, 25);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.ranran100 <= 15 && s.ran_discipline >= 15 && s.ran_traitperf >= 25) {
    text(' ');
    s.ran_discipline += random(5, 25);
    text(' ');
  }
  text('  ');
  if (s.ran_willpower >= 10 && s.ran_kind >= 0 && s.asex === 0 && t.ugly !== true) {
    text(' ');
    s.ran_charisma += either(0, 0, 0, 5, 5, 7, 15, 20);
    text(' ');
  }
  text('  ');
  if (s.asex === 1) {
    text(' ');
    if (
      s.adisplay <= 302 ||
      s.adisplay === 304 ||
      s.adisplay === 308 ||
      s.adisplay === 309 ||
      s.adisplay === 312 ||
      s.adisplay === 314 ||
      s.adisplay === 319
    ) {
      text(' ');
      s.ran_beauty += random(5, 20);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.adisplay === 171 || s.adisplay === 162) {
    s.age += 5;
  }
  text(' ');
  if (s.adisplay === 190) {
    s.age = random(38, 44);
  }
  text(' ');
  if (
    s.adisplay <= 113 ||
    s.adisplay === 120 ||
    s.adisplay === 117 ||
    s.adisplay === 122 ||
    s.adisplay === 189 ||
    s.adisplay === 191
  ) {
    text('  ');
    if (s.aage >= 26) {
      s.aage = random(20, 25);
    }
    text(' ');
  }
  text('  ');
  if (s.adisplay <= 109) {
    text(' ');
    if (s.ran_str > 40) {
      s.ran_str = 40;
    }
    text(' ');
  }
  text('  ');
  if (s.asex === 0) {
    text('  ');
    if (s.adisplay === 106) {
      s.aage = 18;
      s.aback = -21;
      s.averytwin = true;
      t.lastname = 'Dixon';
      t.name = 'Willow';
      t.newname = true;
    }
    text('  ');
    if (
      s.adisplay === 102 ||
      s.adisplay === 107 ||
      s.adisplay === 127 ||
      s.adisplay === 128 ||
      s.adisplay === 156 ||
      s.adisplay === 178
    ) {
      text(' ');
      t.newname = true;
      text(' ');
      s.ran_beauty += 5;
      text(' ');
      t.name = either(
        'Ulrika',
        'Elin',
        'Felicia',
        'Linnéa',
        'Linn',
        'Maja',
        'Alicia',
        'Tova',
        'Tove',
        'Erika',
        'Lova',
        'Alma',
        'Selma',
        'Elsa',
        'Ella',
        'Astrid',
        'Freja',
        'Freya',
        'Wilma',
        'Selma',
        'Ebba',
        'Agnes',
        'Juni',
        'Tilde',
        'Tilda',
      );
      text(' ');
      t.lastname = either(
        'Agnesund',
        'Ekberg',
        'Forsberg',
        'Wredén',
        'Fridén',
        'Johansson',
        'Rosén',
        'Persson',
        'Norberg',
        'Dahlberg',
        'Nordin',
        'Wallin',
        'Sööt',
        'Blomqvist',
        'Almgren',
        'Edwall',
        'Granlund',
        'Hilding',
        'Kulle',
        'Hedenbrant',
        'Holst',
        'Bergman',
        'Stigsdotter',
        'Valdemar',
        'Carlberg',
        'Karlbeck',
        'Svensk',
      );
      text(' ');
    }
    text('  ');
    if (s.adisplay === 109 || s.adisplay === 149 || s.adisplay === 150) {
      t.name = either('Aiko', 'Hina', 'Amari', 'Hikari', 'Sakura', 'Niko', 'Yui', 'Keiki', 'Ami', 'Moriko', 'Sakiko');
      t.lastname = either('Tanaka', 'Sato', 'Nakamura', 'Kimura', 'Ishii', 'Fukuda', 'Fujii', 'Okamoto');
      t.newname = true;
      text(' ');
    }
    text('  ');
    if (s.adisplay === 114 || s.adisplay === 115) {
      t.name = either(
        'Raana',
        'Marathi',
        'Samira',
        'Veda',
        'Maryam',
        'Ritika',
        'Gauri',
        'Fariha',
        'Deepti',
        'Amrita',
        'Aiza',
        'Nakshatra',
        'Saanvi',
        'Sarika',
      );
      t.newname = true;
      text(' ');
    }
    text('  ');
    if (s.adisplay === 125 || s.adisplay === 162) {
      text(' ');
      t.name = either(
        'Adelina',
        'Agnes',
        'Ana Isabel',
        'Arcelia',
        'Betania',
        'Blanca',
        'Carlota',
        'Carina',
        'Carmen',
        'Crescencia',
        'Dayana',
        'Dèbora',
        'Elisabeth',
        'Elisenda',
        'Emilia',
        'Esmeralda',
        'Fabiana',
        'Felipa',
        'Francesca',
        'Gabriela',
        'Gloria',
        'Iolanda',
        'Isabel',
        'Joana',
        'Josepha',
        'Justina',
        'Karina',
        'Leonor',
        'Lidia',
        'Lorena',
        'Magdalena',
        'Manuela',
        'Maria Antonia',
        'Maria Josefa',
        'Martina',
        'Nadià',
        'Natalià',
        'Olivia',
        'Paula',
        'Penelope',
        'Priscila',
        'Renata',
        'Sabrina',
        'Sìlvia',
        'Sòfia',
        'Teodora',
        'Verònica',
      );
      text(' ');
      t.lastname = either(
        'Aguilar',
        'Alvarado',
        'Castillo',
        'Chavez',
        'Cortez',
        'Cruz',
        'Delgado',
        'Diaz',
        'Dominguez',
        'Espinoza',
        'Fernandez',
        'Garcia',
        'Gomez',
        'Gonzalez',
        'Guerrero',
        'Herrera',
        'Jimenez',
        'Lopez',
        'Martinez',
        'Medina',
        'Mendez',
        'Morales',
        'Navarro',
        'Nunez',
        'Ortega',
        'Ramirez',
        'Reyes',
        'Rivera',
        'Rojas',
        'Torres',
      );
      text(' ');
      t.newname = true;
      text(' ');
    }
    text('  ');
    if (t.newname === true) {
      text(' ');
      s.aname = t.name;
      text(' ');
      s.alast = t.lastname;
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (t.newaname !== undefined) {
    text(' ');
    s.aname = t.newaname;
    text(' ');
    s.alast = t.newalast;
    text(' ');
  }
  text('  ');
  if (t.newalast !== undefined) {
    text(' ');
    t.inlastname = true;
    text(' ');
    s.alast = t.newalast;
    text(' ');
  }
  text('  ');
  if (s.asex === 1) {
    text(' ');
    s.ran_analxp = either(0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0);
    text(' ');
    s.ran_deepxp = 0;
    text(' ');
    s.ran_pussyxp += either(0, 14, 15, 26, 20, 50, 32);
    text(' ');
  }
  text('  ');
  if (s.aage <= 18) {
    s.ran_beauty += random(5, 10);
  }
  text(' ');
  if (s.aage <= 20) {
    s.ran_beauty += random(5, 10);
  }
  text(' ');
  if (s.aage <= 24) {
    s.ran_beauty += random(5, 10);
  }
  text(' ');
  if (s.aage >= 35) {
    s.ran_beauty -= random(5, 8);
  }
  text(' ');
  if (s.aage >= 45) {
    s.ran_beauty -= random(5, 8);
  }
  text(' ');
  if (s.aage >= 55) {
    s.ran_beauty -= random(5, 8);
  }
  text(' ');
  if (s.aage >= 65) {
    s.ran_beauty -= random(5, 8);
  }
  text('  ');
  if (s.aage >= 30 && s.aage <= 33) {
    text(' ');
    if (s.ran_aca >= 4) {
      s.ran_aca *= 1.15;
    }
    text(' ');
    if (s.ran_int >= 4) {
      s.ran_int *= 1.25;
    }
    text(' ');
    if (s.ran_tech >= 4) {
      s.ran_tech *= 1.15;
    }
    text(' ');
    if (s.ran_willpower >= 4) {
      s.ran_willpower *= 1.15;
    }
    text(' ');
    if (s.ran_pussyxp >= 4) {
      s.ran_pussyxp *= 1.15;
    }
    text(' ');
  }
  text(' ');
  if (s.aage >= 34 && s.aage <= 38) {
    text(' ');
    if (s.ran_aca >= 4) {
      s.ran_aca *= 1.16;
    }
    text(' ');
    if (s.ran_int >= 4) {
      s.ran_int *= 1.27;
    }
    text(' ');
    if (s.ran_tech >= 4) {
      s.ran_tech *= 1.17;
    }
    text(' ');
    if (s.ran_willpower >= 4) {
      s.ran_willpower *= 1.16;
    }
    text(' ');
    if (s.ran_pussyxp >= 4) {
      s.ran_pussyxp *= 1.17;
    }
    text(' ');
  }
  text(' ');
  if (s.aage === 39) {
    text(' ');
    if (s.ran_aca >= 4) {
      s.ran_aca *= 1.17;
    }
    text(' ');
    if (s.ran_int >= 4) {
      s.ran_int *= 1.28;
    }
    text(' ');
    if (s.ran_tech >= 4) {
      s.ran_tech *= 1.18;
    }
    text(' ');
    if (s.ran_willpower >= 4) {
      s.ran_willpower *= 1.17;
    }
    text(' ');
    if (s.ran_pussyxp >= 4) {
      s.ran_pussyxp *= 1.18;
    }
    text(' ');
  }
  text(' ');
  if (s.aage >= 40) {
    text(' ');
    if (s.ran_aca >= 4) {
      s.ran_aca *= 1.18;
    }
    text(' ');
    if (s.ran_int >= 4) {
      s.ran_int *= 1.3;
    }
    text(' ');
    if (s.ran_tech >= 4) {
      s.ran_tech *= 1.2;
    }
    text(' ');
    if (s.ran_willpower >= 4) {
      s.ran_willpower *= 1.2;
    }
    text(' ');
    if (s.ran_pussyxp >= 4) {
      s.ran_pussyxp *= 1.25;
    }
    text(' ');
  }
  text(' ');
  s.ran_aca = Math.round(s.ran_aca);
  text(' ');
  s.ran_willpower = Math.round(s.ran_willpower);
  text(' ');
  s.ran_tech = Math.round(s.ran_tech);
  text(' ');
  s.ran_int = Math.round(s.ran_int);
  text(' ');
  s.ran_pussyxp = Math.round(s.ran_pussyxp);
  text('  ');
  if (t.givectm === true) {
    text(' ');
    s.ran_traitrel = 2;
    text(' ');
    s.ran_devotion += random(25, 89);
    text(' ');
    t.zealotgood = true;
    text(' ');
  }
  text('  ');
  if (t.giveaes === true) {
    text(' ');
    s.ran_traitrel = 4;
    text(' ');
    s.ran_devotion += random(25, 70);
    text(' ');
    t.aesgood = true;
    text(' ');
  }
  text('  ');
  if (t.giveredtide === true) {
    text(' ');
    s.ran_traitrel = 9;
    text(' ');
    t.redtidegood = true;
    text(' ');
  }
  text('  ');
  if (t.givecatho === true) {
    text(' ');
    s.ran_traitrel = 5;
    text(' ');
    s.ran_devotion += random(25, 70);
    text(' ');
  }
  text('   ');
  if (s.ran_traittrad >= 100) {
    text(' ');
    s.ran_traittech = 0;
    text(' ');
  }
  text('  ');
  if (s.ran_traitaddict === 0) {
    text('  ');
    t.addictroll = random(1, 100);
    text('  ');
    if (s.aback >= -2 && s.aback <= 7) {
      text(' ');
      if (t.addictroll <= 7) {
        s.ran_traitaddict += either(1, 1, 1, 2, 3);
      }
      text(' ');
    }
    text('  ');
    if (s.aback >= 16 && s.aback <= 18) {
      text(' ');
      if (t.addictroll <= 3) {
        s.ran_traitaddict += either(1, 1, 2, 3);
      }
      text(' ');
    }
    text(' ');
    if (t.carryaddiction === true) {
      text(' ');
      s.ran_traitaddict += either(1, 1, 1);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.ran_traitaddict >= 1 && s.ran_traitaddict <= 55) {
    text(' ');
    s.ran_int -= 2;
    text(' ');
    s.ran_likesadist += 5;
    text(' ');
    s.ran_str -= 2;
    text(' ');
  }
  text('  ');
  if (t.ranran100 === 55 && (s.ran_singing >= 40 || s.ran_per >= 40)) {
    text(' ');
    s.ran_traitgstar += 100;
    text(' ');
  }
  text('  ');
  if (s.aback >= 6) {
    text(' ');
    s.ran_traitsweet += either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100);
    text(' ');
  }
  text('  ');
  if (t.ranran100 === 55 && s.asex === 0 && s.aage <= 29) {
    text(' ');
    s.ran_singing += random(75, 120);
    text(' ');
  }
  text('  ');
  if (t.ranran100 <= 1) {
    text(' ');
    s.ran_traitstima = 100;
    text('  ');
    if (s.aback === -20 || (s.aback >= 14 && s.aback <= 20)) {
      text(' ');
      if (s.weatherroll <= 3) {
        text(' ');
        delete s.ran_traitstima;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.ran_traitun <= 0 && s.ran_willpower >= 40 && t.ranran100 <= 1) {
    text(' ');
    s.ran_traitun = random(76, 100);
    text(' ');
  }
  text(' ');
  if (s.ran_int >= 15) {
    text(' ');
    s.ran_traitadvoc += either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100);
    text(' ');
  }
  text(' ');
  if (s.ran_likesadist >= 35) {
    text(' ');
    s.ran_traitnymfo += either(0, 0, 0, 0, 0, 0, 0, 0, 100);
    text(' ');
    s.ran_traitoralfix += either(0, 0, 0, 0, 0, 0, 0, 0, 100);
    text(' ');
  }
  text(' ');
  if (s.ran_likesadist >= 45) {
    text(' ');
    s.ran_traitnymfo += either(0, 0, 0, 0, 50, 100);
    text(' ');
    s.ran_traitoralfix += either(0, 0, 0, 0, 0, 75, 100);
    text(' ');
    s.ran_traitperv += either(0, 0, 0, 0, 0, 0, 0, 0, 0, 75, 100);
    text('  ');
    if (s.ran_traitpain <= 0 && s.asex === 0) {
      s.ran_traitpain += either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100);
    }
    text('  ');
    if (s.ran_traitanal <= 0 && s.asex === 0 && s.ran_traitnymfo <= 20 && s.ran_traitoralfix <= 20) {
      s.ran_traitanal += either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100);
      text(' ');
    }
    text('  ');
    if (s.ran_traitshame === 50) {
      s.ran_traitshame = either(50, 50, 50, 50, 50, 50, 50, 50, 0);
    }
    text(' ');
  }
  text('   ');
  if (s.ran_likesadist <= 14) {
    text('  ');
    s.ran_traitshame += either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 50, 100);
    text(' ');
    if (s.ran_kind >= 10 && s.ran_traitaggro <= 74) {
      text(' ');
      s.ran_traitpure += either(0, 0, 0, 0, 0, 100);
      text(' ');
    }
    text(' ');
    s.ran_traitvanilla += either(0, 0, 0, 0, 0, 100);
    text(' ');
  }
  text('   ');
  if (s.asex === 0) {
    text(' ');
    s.ran_traitsu += either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 75, 100);
    text(' ');
    t.delicateroll = random(1, 100);
    text(' ');
    if (s.aage <= 21) {
      t.delicateroll -= 5;
    }
    text(' ');
    if (s.aage >= 30) {
      t.delicateroll += 3;
    }
    text(' ');
    if (s.ran_pussyxp <= 9) {
      t.delicateroll -= 2;
    }
    text(' ');
    if (s.ran_pussyxp <= 19) {
      t.delicateroll -= 2;
    }
    text(' ');
    if (s.ran_pussyxp <= 29) {
      t.delicateroll -= 2;
    }
    text(' ');
    if (s.ran_pussyxp >= 50) {
      t.delicateroll += 2;
    }
    text(' ');
    if (t.delicateroll <= 8) {
      text('  ');
      s.ran_traitdelicate += 100;
      text(' ');
    }
    text('  ');
    if (s.ran_kind >= 0) {
      text(' ');
      s.ran_traitbreed = either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100);
      text(' ');
    }
    text('  ');
    if (s.ran_willpower <= -5) {
      text(' ');
      s.ran_traitsub += either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.ran_traitaggro <= 50 && s.ran_kind >= 0 && s.asex === 1 && s.ran_traitpure >= 25) {
    text(' ');
    s.ran_traitjester = either(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100);
    text(' ');
  }
  text('  ');
  if (s.asex === 1) {
    text(' ');
    s.ran_traitsu = 0;
    text('  ');
  }
  text(' ');
  if (s.ran_kind <= 9) {
    text(' ');
    s.ran_traitfrigid += either(0, 0, 0, 0, 0, 0, 0, 0, 100);
    text(' ');
  }
  text('  ');
  if (t.ranroll100 <= 5 && s.ran_traitatt === 0) {
    text(' ');
    s.ran_traitatt = either(98, 100);
    text(' ');
  }
  text('  ');
  if (s.ran_traitnymfo >= 51) {
    text(' ');
    s.ran_likepussy += random(30, 75);
    text(' ');
    s.ran_likeanal += random(10, 15);
    text(' ');
    s.ran_likeoral += random(10, 15);
    text(' ');
  }
  text(' ');
  if (s.ran_traitperv >= 51) {
    text(' ');
    s.ran_likepussy += random(30, 45);
    text(' ');
    s.ran_likeanal += random(20, 35);
    text(' ');
    s.ran_likeoral += random(20, 35);
    text(' ');
  }
  text('  ');
  if (s.ran_traitanal >= 51) {
    text(' ');
    s.ran_likeanal += random(40, 75);
    text(' ');
  }
  text('  ');
  if (s.ran_traitoral >= 51) {
    text(' ');
    s.ran_likeoral += random(40, 75);
    text(' ');
  }
  text('   ');
  if (s.ran_traitin === 25) {
    text(' ');
    s.ran_beauty -= random(15, 25);
    text(' ');
    s.ran_charisma -= random(15, 20);
    text(' ');
  }
  text('  ');
  if (s.ran_traitin === 50) {
    text(' ');
    s.ran_traitaggro = 100;
    text(' ');
    // @ts-ignore -- original content bug: Cannot find name '_$ran_kind'.
    _$ran_kind -= 20;
    text(' ');
  }
  text('  ');
  if (s.ran_traitin === 75) {
    text(' ');
    s.ran_traitmental = 100;
    text(' ');
    // @ts-ignore -- original content bug: Cannot find name '_$ran_int'.
    _$ran_int = -15;
    text(' ');
    s.ran_aca = -15;
    text(' ');
    s.ran_tech = -15;
    text(' ');
  }
  text('  ');
  if (s.ran_traitin === 100) {
    text(' ');
    s.ran_body = 9;
    text(' ');
    s.ran_str = random(100, 150);
    text(' ');
    s.ran_maxstamina = 100;
    text(' ');
    s.ran_dex -= random(5, 25);
    text(' ');
    if (s.asex === 1) {
      text(' ');
      s.adisplay = either(306, 307);
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.asex === 1) {
    text(' ');
    if (s.ran_body === 7) {
      text(' ');
      s.ran_we = random(87, 92);
      text(' ');
      s.ran_height = random(179, 190);
      text(' ');
    }
    text(' ');
    if (s.ran_body === 8) {
      text(' ');
      s.ran_we = random(92, 120);
      text(' ');
      s.ran_height = random(185, 205);
      text(' ');
    }
    text(' ');
    if (s.ran_body === 9) {
      text(' ');
      s.ran_we = random(110, 160);
      text(' ');
      s.ran_height = random(196, 218);
      text(' ');
    }
    text('  ');
    if (s.adisplay === 340) {
      text(' ');
      s.ran_body = 6;
      text(' ');
      s.ran_we = random(65, 75);
      text(' ');
      s.ran_height = random(170, 176);
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.aback === -20) {
    text(' ');
    s.ran_maxstamina += random(20, 50);
    text(' ');
    s.ran_str += random(20, 50);
    text(' ');
    s.ran_dex += random(20, 50);
    text(' ');
    s.ran_discipline += random(25, 30);
    text('  ');
    s.ran_traitwarrior += random(30, 100);
    text(' ');
    s.ran_melee += random(50, 70);
    text(' ');
    s.ran_ranged += random(10, 50);
    text(' ');
    s.ran_traitrel = 9;
    text(' ');
    s.ran_devotion += random(50, 100);
    text(' ');
    s.ran_occult += random(0, 8);
    text(' ');
    s.ran_traitstarlet = 0;
    text(' ');
    s.ran_traittrad = either(0, 0, 0, 100);
    text(' ');
    s.ran_traitatt = 0;
    text(' ');
    s.ran_warfame += random(50, 100);
    text(' ');
    s.ran_traitweapon = either(0, 6);
    text(' ');
    if (s.asex === 0) {
      text(' ');
      s.ran_garden += random(20, 30);
      text(' ');
      s.ran_med += random(10, 30);
      text(' ');
      s.ran_aca += random(10, 20);
      text(' ');
    }
    text(' ');
    if (s.asex === 1) {
      text(' ');
      s.ran_masterlove = 20;
      text(' ');
      s.ran_scarefactor = 0;
      text(' ');
      s.ran_traitwarrior += either(0, 100, 100);
      text(' ');
      s.ran_traitwild += either(0, 0, 0, 0, 100);
      text(' ');
      s.adisplay = either(334, 335, 336, 337);
      text(' ');
      if (s.adisplay === 335) {
        s.aage = random(38, 50);
        t.newage = true;
      }
      text(' ');
    }
    text(' ');
    s.secretblock = true;
    text('  ');
    if (s.aback2 === 27) {
      s.aback2 = 26;
    }
    text(' ');
  }
  text('   ');
  if (t.takenid === 373 || t.takenid === 374) {
    text(' ');
    if (t.takenid === 373) {
      t.newaname = 'Darius';
      t.newalast = 'Kroll';
    }
    text(' ');
    if (t.takenid === 374) {
      t.newaname = 'Magnus';
      t.newalast = 'Voss';
    }
    text('  ');
    s.ran_likesadist += 35;
    s.ran_pussyxp += 85;
    text(' ');
    s.ran_str += 70;
    s.ran_dex += 29;
    s.ran_survival += 29;
    text(' ');
    s.ran_ranged += 35;
    s.ran_melee += 55;
    text(' ');
    s.ran_traitwarrior += 80;
    s.ran_traitbrawler += 80;
    text(' ');
    s.ran_traitcompany = 'Urban Titans';
    s.aback5 = 'Urban Titans';
    text(' ');
    s.ran_traitweapon = 8;
    s.ran_kind -= 10;
    text(' ');
    s.ran_himp = 1;
    s.ran_maxstamina += 70;
    text(' ');
    s.aback = -70;
    s.aback4 = -70;
    s.ran_body = 8;
    text(' ');
    s.ran_traitber = 100;
    text(' ');
  }
  text(' ');
  if (t.takenid === 375) {
    text(' ');
    t.newaname = 'Ronan';
    t.newalast = 'Harker';
    text('  ');
    s.ran_likesadist += 55;
    s.ran_pussyxp += 85;
    text(' ');
    s.ran_str += 40;
    s.ran_dex += 20;
    text(' ');
    s.ran_ranged += 55;
    s.ran_melee += 25;
    text(' ');
    s.ran_traitwarrior += 80;
    text(' ');
    s.ran_traitcompany = 'Urban Titans';
    s.aback5 = 'Urban Titans';
    text(' ');
    s.ran_traitweapon = 3;
    s.ran_kind -= 9;
    text(' ');
    s.ran_himp = 1;
    s.ran_maxstamina += 60;
    text(' ');
    s.aback = -70;
    s.aback4 = -70;
    s.ran_body = 7;
    text(' ');
  }
  text('  ');
  if (t.takenid >= 1 && t.takenid <= 3) {
    text(' ');
    if (s.ran_ranged > 50) {
      s.ran_ranged = 50;
    }
    text(' ');
    if (s.ran_melee > 50) {
      s.ran_melee = 50;
    }
    text(' ');
    if (s.ran_str > 60 && s.ran_body <= 7) {
      s.ran_str = 60;
    }
    text(' ');
  }
  text(' ');
  if (t.takenid >= 4 && t.takenid <= 8) {
    text(' ');
    if (s.ran_ranged > 60) {
      s.ran_ranged = 60;
    }
    text(' ');
    if (s.ran_melee > 60) {
      s.ran_melee = 60;
    }
    text(' ');
    if (s.ran_str > 70 && s.ran_body <= 7) {
      s.ran_str = 70;
    }
    text(' ');
  }
  text(' ');
  if (t.takenid >= 9 && t.takenid <= 13) {
    text(' ');
    if (s.ran_ranged > 70) {
      s.ran_ranged = 70;
    }
    text(' ');
    if (s.ran_melee > 70) {
      s.ran_melee = 70;
    }
    text(' ');
    if (s.ran_str > 80 && s.ran_body <= 7) {
      s.ran_str = 80;
    }
    text(' ');
  }
  text('  ');
  if (s.ran_likesadist >= 101) {
    s.ran_likesadist = 100;
  }
  text(' ');
  if (s.ran_willpower >= 151) {
    s.ran_willpower = 150;
  }
  text(' ');
  if (s.ran_str >= 101 && s.ran_body <= 7) {
    s.ran_str = 100;
  }
  text(' ');
  if (s.ran_str >= 121 && s.ran_body <= 9) {
    s.ran_str = 120;
  }
  text(' ');
  if (!setup.raanaModuleEnabledV16146('npc_generation') && s.ran_dex >= 111) {
    s.ran_dex = 110;
  }
  text(' ');
  if (s.ran_maxstamina >= 121) {
    s.ran_maxstamina = 120;
  }
  text(' ');
  if (s.ran_pussyxp >= 151) {
    s.ran_pussy = 150;
  }
  text(' ');
  if (!setup.raanaModuleEnabledV16146('npc_generation') && s.ran_melee >= 101) {
    s.ran_melee = 100;
  }
  text(' ');
  if (s.ran_ranged >= 101) {
    s.ran_ranged = 100;
  }
  text('  ');
  if (s.wopos === 93 || s.wopos === 63 || t.captrev === true) {
    text(' ');
    t.aubidding = true;
    text(' ');
    include('SellSystem');
    text(' ');
    s.savetop = t.money;
    text(' ');
    s.avalue = Math.max(2, Math.min(500, Math.floor(t.money / 1000)));
    text(' ');
  }
  t.testchar2 = s.aage;
}
