// Migrated from Twine passage "Interact" (tags: gray no-transition).
import {
  StateApi,
  action,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  random,
  s,
  setup,
  show,
  t,
  text,
} from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Interact', tags: ['gray', 'no-transition'] };

export default function p_Interact() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          include('AllCh');
          text(' ');
          t.geneventroll = random(1, 10);
          text(' ');
          if (s.evefirst === undefined) {
            s.evefirst = 1;
          }
          text(' ');
          if (s.ionafirst === undefined) {
            s.ionafirst = 1;
          }
          text(' ');
          if (s.quest_interro === undefined) {
            s.quest_interro = 0;
          }
          text(' ');
          if (t.npc.health <= 0 || t.npc.tempstamina <= 0) {
            text(' ');
            t.npc.avatarunc = true;
            text(' ');
            s.avatarunc = true;
            text(' ');
          }
          text(' ');
          if (t.npc.health > t.npc.toughness) {
            t.npc.health = t.npc.toughness;
          }
          text(' ');
          t.onlychange = true;
          text(' ');
          if (s.avatarunc === true && t.npc.tempstamina >= 1 && t.npc.health >= 1) {
            s.avatarunc = false;
            t.npc.avatarunc = false;
          }
          text(' ');
          delete s.managearslave;
          text(' ');
          delete s.pussynoted;
          text(' ');
          if (s.traitrel === 1) {
            s.traitrel = 0;
          }
          text(' ');
          if (s.traitrel === 3) {
            s.traitrel = 2;
          }
          text(' ');
          if (s.likeoral < 0) {
            s.likeoral = 0;
          }
          text(' ');
          if (s.likeanal < 0) {
            s.likeanal = 0;
          }
          text(' ');
          if (s.likepussy < 0) {
            s.likepussy = 0;
          }
          text(' ');
          if (s.back === undefined) {
            s.back = [0, 0, 0, 0, 0, 0, 0, 0, 0];
          }
          text(' ');
          if (s.bdsmfree === 1) {
            text(' ');
            s.rackbusy -= 1;
            text(' ');
            delete s.bdsmfree;
            text(' ');
          }
          text(' ');
          if (s.bdsmfree === 3) {
            text(' ');
            s.stoolbusy -= 1;
            text(' ');
            delete s.bdsmfree;
            text(' ');
          }
          text(' ');
          if (s.owndildost >= 1 && s.stoolbusy !== s.owndildost) {
            text(' ');
            t.bondokey = true;
            text(' ');
          }
          text(' ');
          if (s.rackbusy !== s.ownrack) {
            text(' ');
            t.bondokey = true;
            text(' ');
          }
          text(' ');
          if (s.marepoints >= 1) {
            text(' ');
            t.marech = random(1, 4);
            text(' ');
            if (t.marech === 1) {
              s.marepoints -= 1;
              s.arousal += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.quest_cat === undefined) {
            s.quest_cat = 1;
          }
          text(' ');
          if (s.catfirst === true && s.girlid === 13) {
            t.catsay = true;
          }
          text(' ');
          if (s.girlid === 13 && s.masterlove >= 60 && s.quest_cat <= 3) {
            s.masterlove = 59;
          }
          text(' ');
          if (s.girlid === 13 && s.masterlove >= 75 && s.quest_cat >= 4 && s.quest_cat <= 23) {
            s.masterlove = 74;
          }
          text(' ');
          if (s.girlid === 13 && s.masterlove >= 90 && s.quest_cat === 23) {
            s.masterlove = 89;
          }
          text('   ');
          if (
            s.girlid === 215 &&
            s.quest_seve === 2 &&
            s.avatarunc !== true &&
            s.health >= 1 &&
            s.bondage <= 0 &&
            s.busy === 0
          ) {
            text(' ');
            t.genevent = 1;
            text('  ');
            s.quest_seve2 = 1;
            text(' ');
            s.quest_seve3 = 1;
            text(' ');
            s.quest_seve4 = 1;
            text(' ');
            s.quest_seve5 = 1;
            text(' ');
            s.quest_seve = 3;
            text(' ');
          }
          text(' ');
          if (t.npc.traitsecret === 200 && s.quest_interro !== 7) {
            text(' ');
            t.genevent = 2;
            text('  ');
            t.npc.traitsecret = 100;
            text(' ');
          }
          text(' ');
          if (t.npc.girlid === 17 && s.amirfriend === 99 && s.amirdead === undefined) {
            text(' ');
            t.genevent = 3;
            text(' ');
            s.amirdead = 1;
            text(' ');
          }
          text(' ');
          if (
            s.girlid === 11 &&
            s.quest_aria >= 20 &&
            s.avatarunc === false &&
            s.bondage <= 0 &&
            s.strippedsl !== true &&
            s.quest_aria <= 98
          ) {
            text(' ');
            t.thechancellor = true;
            text(' ');
          }
          text(' ');
          if (
            s.girlid === 11 &&
            s.quest_aria >= 5 &&
            s.quest_aria <= 6 &&
            s.busy === 0 &&
            s.avatarunc === false &&
            s.bondage <= 0
          ) {
            text(' ');
            t.ariasay = true;
            text(' ');
            t.stopall = true;
            text(' ');
            t.ariaphase = true;
            text(' ');
          }
          text(' ');
          if (s.girlid === 44 && s.ionafirst === 1 && s.busy <= 0 && s.bondage <= 0) {
            text(' ');
            t.iona = true;
            text(' ');
            t.stopall = true;
            text(' ');
          }
          text('  ');
          if (s.girlid === 45 && s.busy <= 0 && s.bondage <= 0 && s.staceyspec1 >= 1) {
            text(' ');
            t.genevent = 5;
            text(' ');
            if (s.staceyspec1 <= 1) {
              text(' ');
              t.stopall = true;
              text(' ');
              t.nointer = true;
              text(' ');
              t.hideopaq = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          t.eeeeee = true;
          text('  ');
          if (s.girlid === 51 && s.luitalk1 === true) {
            text(' ');
            t.genevent = 14;
            text(' ');
            t.stopall = true;
            text(' ');
          }
          text('  ');
          if (
            s.girlid === 21 &&
            s.busy <= 0 &&
            s.bondage <= 0 &&
            s.credit >= 6000 &&
            s.quest_armand === 6 &&
            s.health >= 1 &&
            s.tempstamina >= 1
          ) {
            text(' ');
            t.genevent = 8;
            text(' ');
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
            t.hideopaq = true;
            text(' ');
          }
          text('  ');
          if (s.girlid === 48 && s.busy <= 0 && s.bondage <= 0 && s.kansasfirst === 1) {
            text(' ');
            t.genevent = 10;
            text(' ');
            t.stopall = true;
            text(' ');
            t.hideopaq = true;
            text(' ');
          }
          text('  ');
          if (s.girlid === 52 && s.busy <= 0 && s.bondage <= 0 && s.arizonatalk1 === true) {
            text(' ');
            t.genevent = 15;
            text(' ');
            t.stopall = true;
            text(' ');
            t.hideopaq = true;
            text(' ');
            delete s.arizonatalk1;
            text(' ');
          }
          text('  ');
          if (s.girlid === 55 && s.busy <= 0 && s.bondage <= 0 && s.valksay1 !== undefined) {
            text(' ');
            t.genevent = 16;
            text(' ');
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
            t.hideopaq = true;
            text(' ');
            t.nospells = true;
            text(' ');
          }
          text('  ');
          if (
            t.npc.willpower <= 39 &&
            t.npc.battles <= 19 &&
            s.quest_dengi === 4 &&
            t.npc.sex === 0 &&
            t.npc.ranged <= 59 &&
            t.npc.melee <= 59 &&
            t.stopall !== true &&
            t.npc.masterlove >= 40 &&
            t.npc.scarefactor <= 1 &&
            s.returned === 0 &&
            s.checkdengihome === true &&
            s.weatherroll <= 3 &&
            s.health >= 5 &&
            s.tempstamina >= 5 &&
            (s.dengihome === undefined || s.dengihome <= 3)
          ) {
            text(' ');
            t.genevent = 11;
            text(' ');
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
            t.nospells = true;
            text(' ');
            t.hideopaq = true;
            text(' ');
          }
          text('  ');
          if (t.npc.girlid === 11 && s.quest_aria >= 99 && s.smrariasay1 === 1 && t.stopall !== true) {
            text(' ');
            t.genevent = 13;
            text(' ');
            t.nospells = true;
            text(' ');
          }
          text('  ');
          if (
            t.npc.traitbrat >= 51 &&
            t.npc.sex === 0 &&
            s.weatherroll <= 2 &&
            s.bratevent === undefined &&
            t.npc.willpower >= 20 &&
            t.npc.bondage <= 0 &&
            t.npc.health >= 5 &&
            t.npc.masterlove >= 20 &&
            t.npc.masterlove <= 99 &&
            t.stopall !== true &&
            (t.npc.busy === 0 || t.npc.dayblock === 999)
          ) {
            text(' ');
            t.genevent = 9;
            text(' ');
            s.bratevent = 1;
            text(' ');
            t.nospells = true;
            text(' ');
          }
          text('  ');
          if (
            t.npc.traitsky >= 1 &&
            t.npc.dayblock === 34 &&
            s.weatherroll <= 3 &&
            t.npc.willpower >= 20 &&
            t.npc.bondage <= 0 &&
            t.npc.health >= 5 &&
            t.npc.masterlove >= 60 &&
            t.stopall !== true &&
            s.skyevent === undefined &&
            s.daycount <= 220 &&
            s.daycount >= 170
          ) {
            text(' ');
            t.genevent = 12;
            text(' ');
            s.skyevent = 1;
            text(' ');
            t.nospells = true;
            text(' ');
          }
          text('  ');
          if (
            s.returned === 0 &&
            t.npc.traitaddict === 66 &&
            t.npc.traitaddictstr >= 1 &&
            t.npc.traitaddictgood <= 0 &&
            t.geneventroll <= 4 &&
            s.cumaddictevent === undefined &&
            t.npc.bondage <= 0 &&
            t.npc.health >= 5 &&
            t.stopall !== true &&
            (t.npc.busy === 0 || t.npc.dayblock === 999)
          ) {
            text(' ');
            t.genevent = 17;
            text(' ');
            s.cumaddictevent = 1;
            text(' ');
          }
          text('  ');
          if (t.npc.girlid === 56 && s.katsay1 >= 1 && s.katsay1 <= 4) {
            text(' ');
            t.genevent = 18;
            text(' ');
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
            t.hideopaq = true;
            text(' ');
            t.genquestion = true;
            text(' ');
            t.nospells = true;
            text(' ');
          }
          text('  ');
          if (t.npc.girlid === 45 && s.quest_bro2 === 5) {
            text(' ');
            t.genevent = 19;
            text(' ');
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
            t.hideopaq = true;
            text(' ');
            t.genquestion = true;
            text(' ');
            t.nospells = true;
            text(' ');
          }
          text('  ');
          if (t.npc.girlid === 4 && s.junosay1 >= 1 && s.junosay1 <= 4) {
            text(' ');
            t.genevent = 20;
            text(' ');
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
            t.hideopaq = true;
            text(' ');
            t.genquestion = true;
            text(' ');
            t.nospells = true;
            text(' ');
          }
          text('  ');
          if (t.npc.girlid === 219 && s.rosenasay >= 1 && s.rosenasay <= 4) {
            text(' ');
            t.genevent = 21;
            text(' ');
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
            t.hideopaq = true;
            text(' ');
            t.genquestion = true;
            text(' ');
            t.nospells = true;
            text(' ');
          }
          text('  ');
          if (t.npc.girlid === 138 && s.maesay1 >= 1 && s.maesay1 <= 4) {
            text(' ');
            t.genevent = 22;
            text(' ');
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
            t.hideopaq = true;
            text(' ');
            t.genquestion = true;
            text(' ');
            t.nospells = true;
            text(' ');
          }
          text('  ');
          if (s.girlid === 8 && (s.quest_rach === undefined || s.quest_rach === 0)) {
            text(' ');
            t.genevent = 4;
            text(' ');
            if (s.quest_rach === undefined) {
              text(' ');
              t.stopall = true;
              text(' ');
              t.nointer = true;
              text(' ');
              t.hideopaq = true;
              text(' ');
            }
            text(' ');
            if (s.rachpos === undefined) {
              s.rachpos = 0;
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 43 && s.evefirst === 1) {
            text(' ');
            t.eve = true;
            text(' ');
            t.stopall = true;
            text(' ');
          }
          text(' ');
          if (s.girlid === 359 && s.lancfirst === 1) {
            text(' ');
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
            t.lanc = true;
            text(' ');
          }
          text(' ');
          if (s.lancfirst === 2) {
            text(' ');
            t.npc.status = 3;
            text(' ');
            t.npc.salary = 120;
            text(' ');
            t.npc.traitdead = 0;
            text(' ');
            if (t.npc.masterlove <= 29) {
              text(' ');
              t.npc.masterlove = 30;
              text(' ');
              s.masterlove = 30;
              text(' ');
            }
            text(' ');
            s.scarefactor = 0;
            text(' ');
            t.npc.scarefactor = 0;
            text(' ');
            s.lancfirst = 22;
            text(' ');
          }
          text(' ');
          if (s.lancfirst === 3) {
            text(' ');
            s.lancfirst = 33;
            text(' ');
          }
          text(' ');
          if (s.arizonafirst === 2) {
            text(' ');
            s.masterlove += 5;
            text(' ');
            s.scarefactor -= 5;
            text(' ');
            t.npc.masterlove += 5;
            text(' ');
            t.npc.scarefactor -= 5;
            text(' ');
            s.arizonafirst = 22;
            text(' ');
          }
          text(' ');
          if (s.arizonafirst === 3) {
            text(' ');
            s.willpower -= 5;
            text(' ');
            t.npc.willpower -= 5;
            text(' ');
            s.arizonafirst = 33;
            text(' ');
          }
          text(' ');
          if (s.arizonafirst === 4) {
            text(' ');
            s.willpower -= 5;
            text(' ');
            s.likesadist += 5;
            text(' ');
            t.npc.likesadist += 5;
            text(' ');
            t.npc.willpower -= 5;
            text(' ');
            s.arizonafirst = 44;
            text(' ');
          }
          text(' ');
          if (s.arizonafirst === 5) {
            text(' ');
            s.masterlove -= 5;
            text(' ');
            s.scarefactor += 5;
            text(' ');
            t.npc.masterlove -= 5;
            text(' ');
            t.npc.scarefactor += 5;
            text(' ');
            s.arizonafirst = 55;
            text(' ');
          }
          text(' ');
          if (s.girlid === 213 && s.arizonafirst === 1) {
            text(' ');
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
            t.arizona = true;
            text(' ');
            t.nodo = true;
            text(' ');
          }
          text(' ');
          if (s.ariaq === 1 || s.ariaq === 2) {
            text(' ');
            t.stopall = true;
            text(' ');
            t.ariaphase = true;
            text(' ');
          }
          text(' ');
          if (s.girlid === 11 && s.quest_aria <= 2 && s.busy === 0) {
            text(' ');
            t.ariano = 1;
            text(' ');
          }
          text(' ');
          if (s.quest_cat >= 15 && s.quest_cat <= 18 && s.girlid === 13) {
            t.nointer = true;
            s.busy = 56;
          }
          text('  ');
          if (s.quest_cat === 10 || s.quest_cat === 13 || s.quest_cat === 19) {
            text(' ');
            if (s.girlid === 13) {
              s.busy = 0;
            }
            text(' ');
          }
          text('  ');
          if (
            t.npc.age >= 18 &&
            t.health <= 9 &&
            t.stopall !== true &&
            t.ariano !== 1 &&
            t.nointer !== true &&
            t.npc.girlid !== 13 &&
            t.npc.bondage <= 0
          ) {
            text(' ');
            t.genevent = 6;
            text(' ');
          }
          text(' ');
          if (s.stimcheck2 === 1) {
            text(' ');
            t.genevent = 7;
            text(' ');
          }
          text(' ');
          t.endok = true;
          text(' ');
          include('ClothCheck');
          text(' ');
          include('Checker');
          text(' ');
          if (s.unsetter === true) {
            text(' ');
            delete s.justexp;
            text(' ');
            delete s.proc;
            text(' ');
            delete s.seat;
            text(' ');
            delete s.forced;
            text(' ');
            delete s.passon;
            text(' ');
            delete s.detected;
            text(' ');
            delete s.chance2;
            text(' ');
            delete s.refresh;
            text(' ');
            delete s.refreshdone;
            text(' ');
            delete s.badblow;
            text(' ');
            delete s.unsetter;
            text(' ');
            delete s.blowjobfail;
            text(' ');
            delete s.haddinner;
            text(' ');
            delete s.gifts;
            text(' ');
            delete s.treattime;
            text(' ');
            delete s.giving;
            text(' ');
          }
          text(' ');
          if (s.failed === undefined) {
            s.failed = 0;
          }
          text(' ');
          s.interacting = true;
          text(' ');
          include('ResetAllValues');
          text(' ');
          s.adpos = 0;
          text(' ');
          s.refuse1 = false;
          text(' ');
          s.refuse2 = false;
          text(' ');
          s.refuse3 = false;
          text(' ');
          s.refuse4 = false;
          text(' ');
          s.refuse6 = false;
          text(' ');
          s.refuse6b = false;
          text(' ');
          s.refuse7 = false;
          text(' ');
          s.refuse7b = false;
          text(' ');
          s.refuse7c = false;
          text(' ');
          s.refuse8a = false;
          text(' ');
          s.refuse8 = false;
          text(' ');
          s.refuse9 = false;
          text(' ');
          s.refuse10 = false;
          text(' ');
          s.refuse11 = false;
          text(' ');
          s.makeoutrounds = 0;
          text(' ');
          s.passionsex = false;
          text(' ');
          delete s.gounc;
          text(' ');
          delete s.nakedinterro;
          text(' ');
          delete s.connorcheck;
          text(' ');
          delete s.mouthready;
          text(' ');
          delete s.cumcom;
          text(' ');
          delete s.dids;
          text(' ');
          delete s.deeprounds;
          text(' ');
          delete s.showerblockcum;
          text('  ');
          if (s.cumbuild <= 3) {
            s.fuckcount = 10;
          }
          text(' ');
          if (s.cumbuild >= 4 && s.cumbuild <= 8) {
            s.fuckcount = 8;
          }
          text(' ');
          if (s.cumbuild >= 9 && s.cumbuild <= 12) {
            text(' ');
            s.fuckcount = 7;
          }
          text(' ');
          if (s.cumbuild >= 13 && s.cumbuild <= 18) {
            s.fuckcount = 6;
          }
          text(' ');
          if (s.cumbuild >= 19 && s.cumbuild <= 24) {
            text(' ');
            s.fuckcount = 5;
          }
          text(' ');
          if (s.cumbuild >= 25 && s.cumbuild <= 29) {
            s.fuckcount = 4;
          }
          text(' ');
          if (s.cumbuild >= 30) {
            s.fuckcount = 3;
          }
          text(' ');
          s.interacting = true;
          text(' ');
          s.cancelact = false;
          text(' ');
          s.bondrounds = 0;
          text(' ');
          if (s.groperound >= 1) {
            s.groperound -= 1;
          }
          text(' ');
          s.virgindildo = -1;
          text(' ');
          s.dildo = 0;
          text(' ');
          s.genround = 0;
          text(' ');
          s.fingerbutt = 0;
          text(' ');
          s.cleancounter = 0;
          text(' ');
          s.comesfromchange = false;
          text(' ');
          s.normsuggest = false;
          text(' ');
          s.domsuggest = false;
          text(' ');
          s.bondcat = 0;
          text(' ');
          delete s.dildoing;
          text(' ');
          delete s.adildoing;
          text(' ');
          delete s.thrash;
          text(' ');
          delete s.readyspank;
          text(' ');
          delete s.otherel;
          text(' ');
          s.pic = 0;
          text(' ');
          delete s.wenttosed;
          text(' ');
          delete s.edunaked;
          text(' ');
          delete s.readybutt;
          text(' ');
          s.gotooral = false;
          text(' ');
          s.gotopussy = false;
          text(' ');
          s.gotoanal = false;
          text(' ');
          s.pussynow = false;
          text(' ');
          s.oralnow = false;
          text(' ');
          s.analnow = false;
          text(' ');
          s.hadoral = false;
          text(' ');
          s.hadanal = false;
          text(' ');
          s.hadpussy = false;
          text(' ');
          s.whipping = false;
          text(' ');
          s.spanking = false;
          text(' ');
          s.landedstrikes = 0;
          text(' ');
          s.undressed = false;
          text(' ');
          s.saidpout = 0;
          text(' ');
          s.oralstate = 0;
          text(' ');
          s.oralwhips = 0;
          text(' ');
          delete s.inchance;
          text(' ');
          delete s.bondspecial1;
          text(' ');
          delete s.forcecloth;
          text(' ');
          delete s.saynow;
          text(' ');
          delete s.ismaking;
          text(' ');
          delete s.washcockrounds;
          text(' ');
          delete s.throatcum;
          text(' ');
          delete s.facecum;
          text(' ');
          delete s.mouthcum;
          text(' ');
          delete s.pussycum;
          text(' ');
          delete s.asscum;
          text(' ');
          delete s.free;
          text(' ');
          delete s.freed;
          text(' ');
          delete s.freed2;
          text(' ');
          delete s.action1c;
          text(' ');
          delete s.action2c;
          text(' ');
          delete s.action3c;
          text(' ');
          delete s.action4c;
          text(' ');
          delete s.action5c;
          text(' ');
          delete s.badaccept;
          text(' ');
          delete s.bondready;
          text(' ');
          delete s.offcloth;
          text(' ');
          delete s.badaccept;
          text(' ');
          delete s.askedsex;
          text(' ');
          delete s.incine;
          text(' ');
          delete s.talk4;
          text(' ');
          delete s.saidfear;
          text(' ');
          s.analrounds = 0;
          text(' ');
          s.oralrounds = 0;
          text(' ');
          s.pussyrounds = 0;
          text(' ');
          s.noshow = true;
          text(' ');
          if (s.procbondbirth === 1) {
            s.procbondbirth = 2;
          }
          text(' ');
          if (s.scarefactor >= 30) {
            s.scarefactor = 30;
          }
          text(' ');
          if (s.afraid >= 100) {
            s.afraid = 100;
          }
          text(' ');
          include('WeatherTimeEffect');
          text(' ');
          include('Checker');
          text('  ');
          if (s.arenatravel === 2) {
            text(' ');
            addmins(18);
            text(' ');
            s.daycount += 3;
            text(' ');
            delete s.arenatravel;
            text(' ');
          }
          text(' ');
          s.checkbusy = true;
          text(' ');
          include('BusyEngine');
          delete s.checkbusy;
          if (s.uncheck === true && s.avatarunc === true) {
            text(' ');
            s.avatarunc = false;
            text(' ');
            s.avataruncpass = true;
            text(' ');
            delete s.uncheck;
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            if (t.thechancellor === true) {
              text('Chancellor ');
            }
            show(s.girlname, '$girlname');
            if (setup.raanaUniqueNpcRememberV16136(t.npc) && setup.raanaModuleEnabledV16146('unique_indicator')) {
              html('<span class="raana-unique-star-v16136" title="Unique NPC" aria-label="Unique NPC">★</span>');
            }
          });
          if (t.npc.girlid === 49) {
            text(' ');
            t.blocksex = true;
            text(' ');
            t.blockstrip = true;
            text(' ');
            t.bofors = true;
            text(' ');
            t.noarmor = true;
            text(' ');
            show(t.girlname, '_girlname');
            html(
              ' is currently outside in your yard, guarded by its two crew members, Captain Elton Darnik and Belter Tihany.  <br>' +
                '<br>' +
                " There's also an ethanol-powered trolley nearby, ready to take the gun out on field expeditions. ",
            );
            t.ran = random(1, 5);
            html('<br><br><strong>Cpt. Darnik:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('Sir!');
              }
              text(' ');
              if (t.ran === 2) {
                text('Bel! Give me that grease-jar. We need to fix the cluster holder.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Commander ');
                show(s.pcLastName, '$pcLastName');
                text('! What are your orders?');
              }
              text(' ');
              if (t.ran === 4) {
                text('Commander!');
              }
              text(' ');
              if (t.ran === 5) {
                text('Commander ');
                show(s.pcLastName, '$pcLastName');
                text('. Are we heading out?');
              }
              text(' ');
            });
            text(' ');
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
          }
          text(' ');
          if (t.girlid === 217 && s.ownceleste === 1) {
            html(
              ' <strong>Erica:</strong> <em>' +
                "I can't really settle in here when I know Celeste is still living over at Major Templin's house. Please, I beg you, bring my daughter home.</em>" +
                '<br><br><em><strong>' +
                'All interactions with Erica are disabled until you add Celeste Sunderland to your household!</strong>' +
                '</em> ',
            );
            t.stopall = true;
            text(' ');
            t.nointer = true;
            text(' ');
          }
          text(' ');
          if (s.prisact >= 1) {
            text(' ');
            include('PrisEngine');
            text(' ');
            delete s.prisact;
            text(' ');
            t.prisact = true;
            text(' ');
          }
          text(' ');
          if (s.avatarunc === true && s.returned === 0) {
            el('div', { class: 'center' }, () => {
              el('div', { class: 'tex16px red' }, () => {
                show(s.girlname, '$girlname');
                text(' is unconscious!');
              });
            });
            html('<br><br>');
          }
          text(' ');
          if (t.npc.transformed >= 1 && t.npc.girlid !== 353) {
            text(' ');
            show(t.girlname, '_girlname');
            text(' is idling in a corner, looking like ');
            if (t.sex === 0) {
              text("she's");
            } else {
              text("he's");
            }
            text(' completely unaware of  ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' surroundings. <br><br>');
            t.ranp = random(1, 5);
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ranp === 1) {
                text('(Low, grumbling sound)');
              }
              text(' ');
              if (t.ranp === 2) {
                text('Uuhh.. ');
                if (t.npc.girlid === 1) {
                  text('Mr... Mr... R... Rooob...');
                }
              }
              text(' ');
              if (t.ranp === 3) {
                text('Uuuuuuuuuuu...');
              }
              text(' ');
              if (t.ranp === 4) {
                text('Grrahh...');
              }
              text(' ');
              if (t.ranp === 5) {
                text('Uuuuuuggghhh...');
              }
              text(' ');
            });
            t.nointer = true;
            t.imprisononly = true;
            html('<br><br>');
            el('strong', {}, () => {
              el('em', {}, () => {
                text('NOTE! The presence of ');
                show(t.girlname, '_girlname');
                text(
                  " negatively affects all living household NPC's Happiness (-2/day) down to a minimum of 50 - if their WILLPOWER is 39 or less!",
                );
              });
            });
            text(' ');
            t.transformed = 1;
            text(' ');
          }
          text(' ');
          if (
            s.applied !== true &&
            s.gavefood !== true &&
            s.avatarunc === false &&
            t.temptag !== true &&
            s.gifts !== true &&
            t.transformed !== 1
          ) {
            text(' ');
            if (s.returned >= 1) {
              text(' ');
              include('ReturnTexts');
              text(' ');
            }
            text(' ');
            if (s.returned === 0 && t.prisact !== true && t.genevent === undefined) {
              text(' ');
              include('BusyEngine');
              text(' ');
            }
            text(' ');
            if (
              s.returned === 0 &&
              s.busy === 0 &&
              s.strippedsl !== true &&
              t.prisact !== true &&
              t.ariaphase !== true &&
              t.nodo !== true &&
              t.thechancellor !== true &&
              t.genevent === undefined &&
              t.lanc === undefined &&
              t.bofors === undefined
            ) {
              text(' ');
              if (t.catsay !== true) {
                text(' ');
                if (s.ver >= 10830) {
                  text(' ');
                  if (t.npc.status <= 2 || (t.npc.title === 5 && (t.npc.status === 9 || t.npc.status === 10))) {
                    text('  ');
                    if (t.npc.title === 5 && t.npc.status === 9) {
                      t.block59 = true;
                    }
                    text(' ');
                    if (t.npc.title === 5) {
                      text('  ');
                      include('CrawlDoEngine');
                      text(' ');
                    } else {
                      text(' ');
                      if (t.sex === 0 && t.age >= 18) {
                        text(' ');
                        include('GirlDoEngine');
                        text(' ');
                      } else {
                        text(' ');
                        include('MaleYouthTexts');
                        text(' ');
                        if (s.health <= 15 && t.npc.age >= 15) {
                          html('<br><br>');
                          el('b', {}, () => {
                            el('em', {}, () => {
                              show(s.girlnames, '$girlnames');
                              html(' <strong>HEALTH</strong> is low! ');
                              if (t.sex === 0) {
                                text('The girl');
                              } else {
                                text('He');
                              }
                              text(' remains conscious but ');
                              if (t.sex === 0) {
                                text('her');
                              } else {
                                text('his');
                              }
                              text(' current physical state will impair ');
                              if (t.sex === 0) {
                                text('her');
                              } else {
                                text('his');
                              }
                              text(' aptitude and alertness throughout the day. ');
                            });
                          });
                          text(' ');
                        }
                        text(' ');
                        if (s.dayblock === 999 && s.daysa >= 2) {
                          html('<br><br>');
                          el('em', {}, () => {
                            el('strong', {}, () => {
                              text(' ');
                              if (s.girldo >= 5 && s.happiness >= 10 && t.nono !== true && t.special !== true) {
                                text(' Despite ');
                                if (t.sex === 0) {
                                  text('her');
                                } else {
                                  text('his');
                                }
                                text(' apparent eagerness to tend to ');
                                if (t.sex === 0) {
                                  text('her');
                                } else {
                                  text('his');
                                }
                                text(' household, ');
                                show(s.girlname, '$girlname');
                                text(' has ');
                                if (t.sex === 0) {
                                  text('her');
                                } else {
                                  text('his');
                                }
                                text(' gear packed and ready for whenever you decide to head out. ');
                              } else {
                                text(' ');
                                show(s.girlnames, '$girlnames');
                                text(' has ');
                                if (t.sex === 0) {
                                  text('her');
                                } else {
                                  text('his');
                                }
                                html(
                                  ' gear nearby, ready to follow you outside within a short notice. <strong><em> </em></strong>',
                                );
                              }
                              text(' ');
                            });
                          });
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (t.npc.status >= 3 && t.genevent !== true && t.stopserf !== true && t.block59 === undefined) {
                    text(' ');
                    include('SerfDoEngine');
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.genevent !== true) {
                    text(' ');
                    include('GirlDoEngine');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                s.tutorial = 172;
                text(' ');
                include('QuestTexts');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.ariaphase === true) {
              text(' ');
              include('GirlDoEngine');
              text(' ');
            }
            text(' ');
            if (
              s.dayblock === 999 &&
              s.sexacts === true &&
              s.returned === 0 &&
              s.strippedsl !== true &&
              t.sex === 0 &&
              t.blocksex !== true &&
              t.genevent !== true
            ) {
              html('<br><br>');
              el('strong', {}, () => {
                html('NOTE!<br> You cannot initiate bondage sessions with combat-ready NPCs. Remove ');
                show(s.girlname, '$girlname');
                text(' as your Follower if you want to take her down to the training room.');
              });
              html('<br><br>');
            }
            text('  ');
            if (t.lanc === true && s.strippedsl !== true) {
              html(
                '<br><br><strong>Philip:</strong> <em>' +
                  "(scared voice) Good Sir, I... I have a proposition for you, if you're interested.</em> ",
              );
            }
            text(' ');
            if (t.arizona === true && s.strippedsl !== true) {
              html(
                ' Arizona seems extremely uspet over her current situation and refuses to take orders from anyone. <br>' +
                  '<br><strong>Arizona:</strong> <em>What, asshole?</em> ',
              );
            }
            text(' ');
            if (t.eve === true) {
              html(
                ' Your newly aquired slave nods obediently as you approach her. <br><br><strong>Eve:</strong> <em>' +
                  "Before I start my chores, Lord, I just want to make it clear that I'm always available, if you need me to pleasure you in any way possible. Just call on me and I'll service you.</em>" +
                  ' ',
              );
              t.npc.callname = 'Lord';
              text(' ');
              s.evefirst = 2;
              text(' ');
            }
            text(' ');
            if (t.iona === true) {
              html(' <strong>Iona:</strong> ');
              el('em', {}, () => {
                text('(Whisper) Hey, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(
                  '. I have an offer. It involves an investment. Meet me in your office whenever you have the time, okay?',
                );
              });
              s.ionafirst = 2;
              html('<br><br><div class="blink_me"><strong>Journal upated!</strong></div>');
            }
            text(' ');
            if (s.strippedsl === true) {
              text(' ');
              include('RanTexts');
              text(' ');
              delete s.strippedsl;
              text(' ');
            }
            text(' ');
            if (t.thechancellor === true && s.busy !== 4) {
              text(' ');
              include('ChDoEngine');
              text(' ');
            }
            text(' ');
            if (t.genevent >= 1) {
              text(' ');
              include('GenDoEngine');
              text(' ');
            }
            text(' ');
            if (s.agedays === 0 && t.blockbirth === undefined) {
              html('<br><br>');
              el('center', {}, () => {
                el('strong', {}, () => {
                  el('div', { class: 'green' }, () => {
                    text("It's ");
                    show(s.girlnames, '$girlnames');
                    text(' birthday today!');
                  });
                  html(
                    '<br> Gifts, Golden Dragon dinner dates and evenings at the cinema might<br>' +
                      ' present you with unique dialogues and noticeable Happiness and Affection boosts. ',
                  );
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.applied === true) {
            text('  ');
            s.ownstimb -= 1;
            text(' ');
            delete s.applied;
            text(' ');
          }
          text(' ');
          if (s.gifts === true) {
            text(' ');
            include('GiftEngine');
            text(' ');
          }
          text(' ');
          include('Checker');
          text(' ');
          if (t.def === true) {
            if (t.defscore === undefined) {
              t.defscore = 2;
            }
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            text(' ');
            el('strong', {}, () => {
              text('Defiance (+');
              show(t.defscore, '_defscore');
              text(')');
            });
            text(' has increased! ');
            s.defcount += t.defscore;
            text(' ');
          }
          text(' ');
          if (
            s.action <= 0 &&
            t.lube !== true &&
            t.npc.sex === 0 &&
            t.blocksex !== true &&
            t.npc.pregnant <= 0 &&
            t.blocksex2 !== true &&
            t.nosemen !== true &&
            t.stopch !== true &&
            t.catsay !== true &&
            s.oldint === 1
          ) {
            el('div', { class: 'spemeter2' }, () => {
              el('meter', { class: 'cum', value: String(t.npc.seload), min: '0', max: '10' });
            });
            el('div', { class: 'vag' }, () => {
              el('div', { class: 'tex12px' }, () => {
                hovertip(
                  () => {
                    text('Semen (');
                    show(t.npc.seload, '_npc.seload');
                    text('/10)');
                  },
                  () => {
                    text(' ');
                    image(s.imgpath + 'Butt/womb.png');
                    text(' ');
                  },
                );
              });
            });
          }
          text(' ');
          if (s.sexacts !== true && s.gifts !== true && t.nospells !== true && t.stopch !== true && s.oldint === 1) {
            el('div', { class: 'bellplace2' }, () => {
              el('div', { class: 'row' }, () => {
                if (s.occult3 >= 100) {
                  text(' ');
                  t.mind = true;
                  text(' ');
                  include('OccultSkill');
                  text(' ');
                  delete t.mind;
                  text(' ');
                  hovertip(
                    () => {
                      html('<center>- Mind Melt -</center> Effect: -');
                      show(t.eff, '_eff');
                      html(' WILL<br> Cost: -');
                      show(t.cost, '_cost');
                      text(' WILL');
                    },
                    () => {
                      el('div', { class: 'resholdersmall' }, () => {
                        imageLink(s.imgpath + 'Butt/slbutt45.png', 'Interact', () => {
                          s.willpower -= t.eff;
                          t.npc.willpower -= t.eff;
                          s.masterwill -= t.cost;
                          s.mindmelt = true;
                        });
                      });
                    },
                  );
                  text(' ');
                }
                html('<div class="resholdersmall"> </div>');
                if (s.occult6 >= 100) {
                  text(' ');
                  t.aff = true;
                  text(' ');
                  include('OccultSkill');
                  text(' ');
                  delete t.aff;
                  text(' ');
                  hovertip(
                    () => {
                      html('<center>- Affinity  -</center> Effect: +');
                      show(t.eff2, '_eff2');
                      html(' Aff.<br> Cost: -');
                      show(t.cost2, '_cost2');
                      text(' WILL');
                    },
                    () => {
                      el('div', { class: 'resholdersmall padd20right' }, () => {
                        imageLink(s.imgpath + 'Butt/slbutt46.png', 'Interact', () => {
                          s.masterlove += t.eff2;
                          t.npc.masterlove += t.eff2;
                          s.masterwill -= t.cost2;
                          s.mindmelt = true;
                        });
                      });
                    },
                  );
                  text(' ');
                }
              });
            });
          }
          s.returned = 0;
        });
        el('div', { class: 'pic' }, () => {
          if (t.intimg >= 1) {
            text(' ');
            if (t.npc.girlid >= 100) {
              text(' ');
              image(s.imgpath + 'AvRan/Av' + s.girlid + '/interact' + t.intimg + '.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Av' + s.girlid + '/interact' + t.intimg + '.jpg');
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            include('TalkTraits');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (t.genevent === 4) {
              text(' ');
              if (s.rachpos === 0) {
                text(' ');
                link('Yeah, no problem', 'Interact', () => {
                  s.rachpos = 1;
                });
                text(' ');
                link('No! Take that down!', 'Interact', () => {
                  s.rachpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.genevent === 5) {
              text(' ');
              if (s.staceyspec1 === 1) {
                text(' ');
                link("You'll also be serving me sexually", 'Interact', () => {
                  s.staceyspec1 = 2;
                });
                text(' ');
                link("I'll find something for you", 'Interact', () => {
                  s.staceyspec1 = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.lanc === true) {
              text(' ');
              link('Alright?', 'MScaving', () => {
                s.mscaving = 55;
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (t.arizona === true) {
              text(' ');
              link('Confront', 'MScaving', () => {
                s.mscaving = 56;
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (t.ariano >= 1) {
              text(' ');
              link('Hey, calm down!', 'Interact', () => {
                s.aris = 1;
                s.quest_aria = 3;
              });
              text(' ');
              link('Shut up!', 'Interact', () => {
                s.aris = 2;
                s.quest_aria = 3;
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 8) {
              text(' ');
              link('Yeah, sure', 'M2Scaving', () => {
                s.m2scaving = 47;
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 11) {
              text(' ');
              action('comfort', () => {
                text(' ');
                goto('Interact');
                text(' ');
                s.dengihome = 2;
                text(' ');
              });
              text(' ');
              action('ignore', () => {
                text(' ');
                goto('Interact');
                text(' ');
                s.dengihome = 3;
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 16 && s.valksay1 !== undefined) {
              text(' ');
              action('you may prove yourself', () => {
                text(' ');
                goto('Interact');
                text(' ');
                s.valksay1 = 1;
                text(' ');
              });
              text(' ');
              action('you are my slave!', () => {
                text(' ');
                goto('Interact');
                text(' ');
                s.valksay1 = 2;
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 18 && s.katsay1 === 1) {
              text(' ');
              link('A friend', 'Interact', () => {
                s.katsay1 = 2;
              });
              text(' ');
              link('A servant', 'Interact', () => {
                s.katsay1 = 3;
              });
              text(' ');
              link('A concubine', 'Interact', () => {
                s.katsay1 = 4;
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 19) {
              text(' ');
              link("let's go", 'M4Scaving', () => {
                s.m4scaving = 30;
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 20 && s.junosay1 === 1) {
              text(' ');
              link('A friend', 'Interact', () => {
                s.junosay1 = 2;
              });
              text(' ');
              link('A slave-servant', 'Interact', () => {
                s.junosay1 = 3;
              });
              text(' ');
              link('A concubine', 'Interact', () => {
                s.junosay1 = 4;
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 21 && s.rosenasay === 1) {
              text(' ');
              link('A friend', 'Interact', () => {
                s.rosenasay = 2;
              });
              text(' ');
              link('A slave-servant', 'Interact', () => {
                s.rosenasay = 3;
              });
              text(' ');
              link('A concubine', 'Interact', () => {
                s.rosenasay = 4;
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 22 && s.maesay1 === 1) {
              text(' ');
              link('a clean slate', 'Interact', () => {
                s.maesay1 = 2;
              });
              text(' ');
              link('A slave-servant', 'Interact', () => {
                s.maesay1 = 3;
              });
              text(' ');
              link('A floor crawler', 'Interact', () => {
                s.maesay1 = 4;
              });
              text(' ');
            }
            text(' ');
            if (s.bondage >= 1 && s.bondage <= 9) {
              text(' ');
              link('Bondage', 'Bondagemaster');
              text(' ');
            }
            text(' ');
            if (
              s.sexacts === true &&
              s.gifts !== true &&
              t.sex === 0 &&
              t.bld !== true &&
              t.blss !== true &&
              t.npc.away !== true &&
              t.justwbed !== true
            ) {
              text(' ');
              if (s.busy === 0 && t.ariano === undefined) {
                text(' ');
                if (
                  s.hascummed === false &&
                  s.tempstamina >= 1 &&
                  s.health >= 1 &&
                  s.avatarunc === false &&
                  s.bondage <= 0 &&
                  t.justwbed !== true
                ) {
                  text(' ');
                  if (s.cancelmakeout === false) {
                    link('Start seduction', 'Seduceini', () => {
                      s.sedrounds = 0;
                      s.saynow = 0;
                    });
                  } else {
                    html('<p class="usedpass">Start seduction</p>');
                  }
                  text(' ');
                  link('Request sex', 'Sextime', () => {
                    s.comesfromsed = false;
                    s.comesfromint = true;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">Start seduction</p><p class="usedpass">Request sex</p>');
                }
                text(' ');
                if (t.bondokey === true && s.stampoints >= 4 && s.dayblock !== 999) {
                  link('Bondage', 'Bondagemaster');
                }
                text(' ');
                if (
                  t.status <= 3 ||
                  t.npc.willpower <= 9 ||
                  setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 40 ||
                  t.npc.masterlove >= 75
                ) {
                  text(' ');
                  link('Spanking', 'SpankEngine', () => {
                    s.action = 0;
                    s.spankwho = 1;
                    s.gropedass = 0;
                  });
                  text(' ');
                }
                text(' ');
                if (s.stampoints >= 4) {
                  link('Threesome', 'ThreeEngine');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.imprisononly === true) {
              text(' ');
              link('Events & activities', 'EventEngine');
              text(' ');
            }
            text(' ');
            if (
              s.sexacts === false &&
              s.busy === 0 &&
              s.avatarunc === false &&
              s.gifts !== true &&
              t.ariano === undefined &&
              t.ariaanswer !== true &&
              t.nointer !== true
            ) {
              text('  ');
              if (s.girlid === 52 && s.nomayortalk === 1) {
                link('Mayor assignment', 'M3Scaving', () => {
                  s.m3scaving = 47;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                t.talkblock = true;
              }
              text(' ');
              if (
                t.sex === 0 &&
                t.blss !== true &&
                t.incestblock !== true &&
                t.npc.mychild !== true &&
                s.cens === undefined &&
                t.bhd === undefined &&
                t.blss === undefined &&
                t.talkblock === undefined
              ) {
                text(' ');
                link('Sexual options', 'Interact', () => {
                  s.sexacts = true;
                });
              }
              text(' ');
              if (
                t.sex === 0 &&
                t.incestblock !== true &&
                t.npc.mychild !== true &&
                s.cens === 1 &&
                t.blss !== true &&
                t.talkblock === undefined
              ) {
                if (s.cancelmakeout === false) {
                  link('Start seduction', 'Seduceini', () => {
                    s.sedrounds = 0;
                    s.saynow = 0;
                  });
                } else {
                  html('<p class="usedpass">Start seduction</p>');
                }
              }
              text(' ');
              if (t.imprisononly !== true && t.talkblock === undefined) {
                text(' ');
                link('Events & activities', 'EventEngine');
                text(' ');
              }
              text(' ');
              if (t.talkblock === undefined) {
                text(' ');
                link('Gifts & food', 'Interact', () => {
                  s.gifts = true;
                });
                text(' ');
                link('Talk', 'Talk');
                text(' ');
                link('Inventory', 'SlaveInventory', () => {
                  s.action = 1;
                });
                text(' ');
                link('Applicants', 'SlaveInventory', () => {
                  s.action = 2;
                  s.showapp = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.gifts === true) {
              text(' ');
              t.endok = false;
              text(' ');
              if (s.treattime !== true) {
                text(' ');
                if (t.npc.giftsgiven <= 3) {
                  text(' ');
                  if (s.ownteddy >= 1 && t.sex === 0) {
                    link('Give teddy bear', 'Interact', () => {
                      s.ownteddy -= 1;
                      s.giving = 3;
                      t.npc.giftsgiven += 1;
                    });
                  }
                  text(' ');
                  if (s.ownnecklace1 >= 1 && t.sex === 0) {
                    link('Give cheap trinket', 'Interact', () => {
                      s.ownnecklace1 -= 1;
                      s.giving = 4;
                      t.npc.giftsgiven += 1;
                    });
                  } else {
                    html('<p class="usedpass">Give cheap trinket</p>');
                  }
                  text('  ');
                  if (s.ownimpflowers >= 1 && t.sex === 0) {
                    link('Give imp. flowers', 'Interact', () => {
                      s.ownimpflowers -= 1;
                      s.giving = 7;
                      t.npc.giftsgiven += 1;
                    });
                  }
                  text(' ');
                } else {
                  html('<p class="usedpass">Give cheap trinket</p><p class="usedpass">Give nice trinket</p>');
                }
                text(' ');
                link('Give treat', 'Interact', () => {
                  s.treattime = true;
                  s.giving = 0;
                  t.npc.giftsgiven += 1;
                });
                text(' ');
                if (s.hunger <= 79 && s.foodstuff >= 1) {
                  link('Give ration', 'Interact', () => {
                    s.foodstuff -= 1;
                    s.giving = 6;
                  });
                } else {
                  html('<p class="usedpass">Give ration</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.treattime === true) {
                text(' ');
                if (s.ownchoco >= 1 && s.hunger <= 99) {
                  link('Chocolate bar', 'Interact', () => {
                    s.giving = 1;
                  });
                } else {
                  html('<p class="usedpass">Chocolate bar</p>');
                }
                text(' ');
                if (s.owncandybowl >= 1 && s.hunger <= 99) {
                  link('Bowl of candy', 'Interact', () => {
                    s.giving = 2;
                  });
                } else {
                  html('<p class="usedpass">Bowl of candy</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.sexacts !== true && s.gifts !== true) {
              text(' ');
              if (s.busy >= 1 || s.avatarunc === true || t.nointer === true) {
                text(' ');
                if (t.dayblock === 25) {
                  text(' ');
                  link('Manage NPC', 'Arena', () => {
                    s.managearslave = true;
                    s.action4 = true;
                    s.arenaplace = 1;
                    s.action = 1;
                    s.nodel = true;
                    s.arenatravel = 1;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (t.hideopaq === undefined) {
                    html('<p class="usedpass">sexual options</p>');
                    if (t.imprisononly !== true) {
                      html('<p class="usedpass">Events &amp; activities</p>');
                    }
                    html('<p class="usedpass">Talk</p><p class="usedpass">Inventory</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.ariaanswer === true) {
              text(' ');
              link('Thank you', 'Interact', () => {
                s.ariaq = 1;
              });
              text(' ');
              if (t.npc.status <= 3) {
                link("You're still my slave", 'Interact', () => {
                  s.ariaq = 2;
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (
              s.busy === 0 &&
              s.sexacts === false &&
              s.gifts !== true &&
              t.ariano === undefined &&
              t.ariaanswer !== true
            ) {
              text(' ');
              if (
                s.health >= 1 &&
                s.tempstamina >= 1 &&
                s.avatarunc === false &&
                s.bondage === 0 &&
                t.nointer !== true &&
                t.justwbed !== true
              ) {
                text(' ');
                if (
                  t.npc.traitsecret >= 1 &&
                  s.quest_interro <= 6 &&
                  (s.quest_interro2 === undefined || s.quest_interro2 === 0)
                ) {
                  link('Interrogation', 'M2Scaving', () => {
                    s.m2scaving = 5;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                }
                text(' ');
                if (t.npc.girlid === 45 && s.quest_stacey === 201) {
                  link('process relic', 'M2Scaving', () => {
                    s.m2scaving = 35;
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                }
                text(' ');
                link('Education', 'Tutor');
                text(' ');
                if (s.mch.bathroom.level >= 1) {
                  t.showergood = true;
                }
                text(' ');
                if (s.mch.bathroom.level >= 2) {
                  t.bathgood = true;
                }
                text(' ');
                if (
                  t.sex === 0 &&
                  t.blocksex !== true &&
                  t.npc.mychild !== true &&
                  t.blocksex2 !== true &&
                  s.cens === undefined
                ) {
                  text(' ');
                  if (t.npc.refuseshower !== true && t.bld !== true && t.blss === undefined) {
                    link('take a shower', 'Bathroom', () => {
                      s.gonnashower = true;
                      s.action = 2;
                      s.comesfromintera = true;
                      s.dids = 1;
                    });
                  } else {
                    html('<p class="usedpass">take a shower</p>');
                  }
                  text(' ');
                  if (t.bathgood === true && t.bld !== true) {
                    text(' ');
                    if (t.npc.refuseshower !== true && t.bld !== true && t.blss === undefined) {
                      if (setup.raanaLaraBathInvitationV16130(StateApi.variables, t.npc)) {
                        link('take a bath', 'RaanaLaraBathV16130_1', () => {
                          s.gonnashower = true;
                          s.action = 4;
                          s.action10 = false;
                          s.comesfromintera = true;
                          s.dids = 2;
                          s.bathroom = s.mch.bathroom.level2 >= 2 ? 4 : 3;
                          s.refuseshower = false;
                          s.raanaLaraBathInviteKeyV16130 = s.c_npc;
                        });
                      } else {
                        link('take a bath', 'Bathroom', () => {
                          s.gonnashower = true;
                          s.action = 2;
                          s.comesfromintera = true;
                          s.dids = 2;
                        });
                      }
                    } else {
                      html('<p class="usedpass">take a bath</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.girlid === 13 && s.quest_cat === 6 && s.dayblock === 0) {
                  link('Laboratory assignment', 'Interact', () => {
                    s.busy = 55;
                  });
                }
                text(' ');
                if (s.girlid === 13 && s.quest_cat === 10 && s.busy <= 0 && s.bondage <= 0) {
                  link('Check progress', 'Scaving', () => {
                    s.scaving = 30;
                    s.adpos = 0;
                  });
                }
                text(' ');
                if (s.girlid === 13 && s.quest_cat === 13 && s.busy <= 0 && s.bondage <= 0) {
                  link('Academy findings?', 'Scaving', () => {
                    s.scaving = 31;
                    s.adpos = 0;
                  });
                }
                text(' ');
                if (s.girlid === 13 && s.quest_cat === 19 && s.busy <= 0 && s.bondage <= 0) {
                  link('Mastersphere findings?', 'Scaving', () => {
                    s.scaving = 32;
                    s.adpos = 0;
                  });
                }
                text(' ');
                if (t.bj === true && s.hascummed !== true && s.cumbuild >= 1) {
                  text(' ');
                  link('quick blowjob', 'Sextime', () => {
                    s.quickbj = true;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.busy === 4 && t.sex === 0 && t.genevent === undefined) {
              text(' ');
              link('Approach bed', 'Sleep', () => {
                s.action = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.sexacts === true && s.busy === 0) {
              text(' ');
              link('Back', 'Interact', () => {
                s.sexacts = false;
              });
              text(' ');
            }
            text(' ');
            if (s.bondage >= 1) {
              text(' ');
              link('Set free', 'Interact', () => {
                s.tied = false;
                s.oralgag = false;
                s.gagged = false;
                s.ballgag = false;
                s.clamped = false;
                s.analhook = false;
                s.returned = 18;
                s.sexacts = false;
                s.uncheck = true;
                s.groperound = 0;
                s.bdsmfree = s.bondage;
                s.checkelstimmed = true;
              });
              text(' ');
              if (s.foodstuff >= 1 && s.hunger <= 34) {
                text(' ');
                link('give food', 'Interact', () => {
                  s.hunger += 15;
                  s.eat = true;
                  s.foodstuff -= 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.ownstim >= 1 || s.ownstimb >= 1) {
              text(' ');
              if (s.health <= 9 && s.gifts !== true && s.busy === 0) {
                text(' ');
                if (t.npc.traitstima >= 100) {
                  html('<p class="usedpass">Tendstim allergy!</p>');
                } else {
                  text(' ');
                  link('Use Tendstim!', 'Interact', () => {
                    s.health += 20;
                    s.applied = true;
                    s.stimmed = true;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.gifts === true && s.treattime !== true) {
              text(' ');
              link('Back', 'Interact', () => {
                s.unsetter = true;
              });
              text(' ');
            }
            text(' ');
            if (s.treattime === true) {
              text(' ');
              link('Back', 'Interact', () => {
                s.treattime = false;
                s.giving = 0;
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 18 && s.katsay1 >= 2) {
              text(' ');
              link('leave', 'Home', () => {
                s.katsay1 = 99;
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 20 && s.junosay1 >= 2) {
              text(' ');
              link('leave', 'Home', () => {
                s.junosay1 = 99;
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 21 && s.rosenasay >= 2) {
              text(' ');
              link('leave', 'Home', () => {
                s.rosenasay = s.rosenasay += 10;
              });
              text(' ');
            }
            text(' ');
            if (t.genevent === 22 && s.maesay1 >= 2) {
              text(' ');
              link('leave', 'Home', () => {
                s.maesay1 = s.maesay1 += 10;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('LockedPark');
        });
        delete s.aris;
        delete s.firstsay;
        delete s.showethnu;
        delete s.abortedspank;
        delete s.strippedsl;
        delete s.stimcheck2;
        delete s.punok;
      });
    });
  });
}
