// Migrated from Twine passage "SlavePics" (tags: nobr).
import { action, capture, el, hovertip, image, include, s, setup, t, text } from '../../api';

export const meta = { name: 'SlavePics', tags: ['nobr'] };

export default function p_SlavePics() {
  if (s.nsfw === undefined) {
    text(' ');
    t.belted = t.npc.belted;
    text(' ');
    t.tempgirlid = s.girlid;
    text(' ');
    t.whhat = s.girlid;
    text(' ');
    t.tempwear = s.av_wear;
    text(' ');
    t.tempwill = s.willpower;
    text(' ');
    t.temphappy = s.happiness;
    text(' ');
    t.tempsadist = s.likesadist;
    text(' ');
    t.templove = s.masterlove;
    text(' ');
    t.tempscare = s.scarefactor;
    text(' ');
    t.tempbondage = s.bondage;
    text(' ');
    if (t.tempbondage === undefined) {
      t.tempbondage = 0;
    }
    text(' ');
    t.armorwear = s.av_armorwear;
    text(' ');
    t.body = s.body;
    text(' ');
    t.nightblock = s.nightblock;
    text(' ');
    t.girlid = s.girlid;
    text(' ');
    t.naked = s.naked;
    text(' ');
    t.dayblock = s.dayblock;
    text(' ');
    t.traitrel = s.traitrel;
    text(' ');
    t.nipir = s.nipir;
    text(' ');
    t.clitpir = s.clitpir;
    text(' ');
    t.collared = s.collared;
    text('  ');
    if (t.npc.girlid !== 353 && t.npc.transformed >= 1) {
      text(' ');
      t.tempgirlid = 353;
      text(' ');
    }
    text(' ');
    if (s.sandman === 1) {
      text(' ');
      include('PicCheck');
      text(' ');
    }
    text(' ');
    if (s.nipir === 2 || s.nipir === 0) {
      t.nipir = 0;
    }
    text(' ');
    if (s.clitpir === 2 || s.clitpir === 0) {
      t.clitpir = 0;
    }
    text(' ');
    t.nichain = t.npc.nipchain;
    text(' ');
    if (t.npc.pregnant >= 200) {
      t.tempwear = 'preg';
    }
    text(' ');
    if (t.crouch === true) {
      t.tempwear = 'crouch';
    }
    text('  ');
    if (s.ownskimpybox >= 1) {
      text(' ');
      if (
        t.girlid === 1 ||
        t.girlid === 7 ||
        t.girlid === 8 ||
        t.girlid === 9 ||
        t.girlid === 10 ||
        t.girlid === 11 ||
        t.girlid === 13 ||
        t.girlid === 16 ||
        t.girlid === 17 ||
        t.npc.girlid === 28 ||
        t.girlid === 32 ||
        t.girlid === 42 ||
        t.girlid === 50 ||
        t.girlid === 51 ||
        t.girlid === 52 ||
        t.girlid === 115 ||
        t.girlid === 140
      ) {
        text(' ');
        t.revealing = true;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.noscriptedcloth === undefined) {
      text('  ');
      if (t.npc.girlid === 1 || t.npc.girlid === 2) {
        text(' ');
        if (t.npc.wear === 'formal2' && (t.npc.likesadist >= 60 || s.corfester >= 150)) {
          text(' ');
          t.loinb = true;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 2) {
        text(' ');
        if (t.npc.wear === 'holiday' && t.npc.likesadist >= 80) {
          text(' ');
          t.holidayb = true;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 3) {
        text(' ');
        if (t.npc.wear === 'maid' && (t.npc.likesadist >= 60 || s.corfester >= 150)) {
          text(' ');
          t.maidb = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (
      t.npc.girlid === 7 ||
      t.npc.girlid === 9 ||
      t.npc.girlid === 51 ||
      t.npc.girlid === 13 ||
      t.npc.girlid === 52 ||
      t.npc.girlid === 17 ||
      t.npc.girlid === 54 ||
      t.npc.girlid === 138 ||
      t.npc.girlid === 211 ||
      t.npc.girlid === 32 ||
      t.npc.girlid === 104 ||
      t.npc.girlid === 352 ||
      t.npc.girlid === 128 ||
      t.npc.girlid === 194 ||
      t.npc.girlid === 42 ||
      t.npc.girlid === 140 ||
      t.npc.girlid === 179 ||
      t.npc.girlid === 219
    ) {
      text(' ');
      t.unique = true;
      text(' ');
      t.uniquename = 'Unique dress';
      text(' ');
      if (t.npc.girlid === 7) {
        t.uniquename = 'Emcity undies';
      }
      text(' ');
      if (t.npc.girlid === 9) {
        t.uniquename = 'Buena Chica';
      }
      text(' ');
      if (t.npc.girlid === 13) {
        t.uniquename = 'Nurse outfit';
      }
      text(' ');
      if (t.npc.girlid === 17) {
        t.uniquename = 'Lanjuri';
      }
      text(' ');
      if (t.npc.girlid === 32) {
        t.uniquename = 'Raikan coat';
        if (t.npc.likesadist >= 60) {
          t.lewdunique = true;
        }
      }
      text(' ');
      if (t.npc.girlid === 42) {
        t.uniquename = 'Exquisite underwear';
      }
      text(' ');
      if (t.npc.girlid === 51) {
        t.uniquename = 'Pre-Severance dress';
      }
      text(' ');
      if (t.npc.girlid === 52) {
        t.uniquename = 'Adventure outfit';
      }
      text(' ');
      if (t.npc.girlid === 54) {
        t.uniquename = "Squire's gown";
      }
      text(' ');
      if (t.npc.girlid === 104) {
        t.uniquename = 'Em City lace';
      }
      text(' ');
      if (t.npc.girlid === 128) {
        t.uniquename = 'Loinwrap';
      }
      text(' ');
      if (t.npc.girlid === 138) {
        t.uniquename = 'Amber underwear';
      }
      text(' ');
      if (t.npc.girlid === 140) {
        t.uniquename = 'New Eden formal';
      }
      text(' ');
      if (t.npc.girlid === 194) {
        t.uniquename = 'Em City skirt';
      }
      text(' ');
      if (t.npc.girlid === 211) {
        t.uniquename = 'Shadowborn';
      }
      text(' ');
      if (t.npc.girlid === 219) {
        t.uniquename = 'Red Belt date-wear';
      }
      text(' ');
      if (t.npc.girlid === 352) {
        t.uniquename = 'Encore black';
      }
      text(' ');
    }
    text(' ');
    if (t.npc.girlid === 11 && t.npc.traitsmr >= 1) {
      text(' ');
      t.unique = true;
      text(' ');
      t.uniquename = 'Seneca outfit';
      text(' ');
    }
    text('  ');
    if (t.npc.girlid === 54 && t.npc.likesadist >= 60) {
      text(' ');
      t.unique2 = true;
      text(' ');
      t.uniquename2 = 'Unique dress';
      text(' ');
      if (t.npc.girlid === 54) {
        t.uniquename2 = 'Revealing gown';
      }
      text(' ');
    }
    text('  ');
    if (t.npc.sex === 0 && (t.npc.girlid <= 140 || t.npc.girlid >= 200)) {
      text(' ');
      t.hasbelted = true;
      text(' ');
    }
    text('  ');
    if (
      t.npc.sex === 0 &&
      (t.npc.girlid <= 140 || t.npc.girlid >= 200 || t.npc.girlid === 138 || t.npc.girlid === 204)
    ) {
      text(' ');
      t.hashakusan = true;
      text(' ');
    }
    text('  ');
    if (s.state === 0) {
      text('  ');
      t.img = 'C:/Telsior/Pics/Av' + t.tempgirlid + '/';
      text(' ');
      if (s.sandman === 1 && t.npcok === true) {
        text(' ');
        t.img = 'C:/Telsior/Mods/Sandman/Pics/Av' + t.tempgirlid + '/';
        text(' ');
      }
      text(' ');
    } else {
      text('  ');
      t.img = 'Pics/Av' + t.tempgirlid + '/';
      text(' ');
      if (s.sandman === 1 && t.npcok === true) {
        text(' ');
        t.img = 'Mods/Sandman/Pics/Av' + t.tempgirlid + '/';
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.nightblock === 0) {
      delete s.showbe;
    }
    text('  ');
    if (t.tempgirlid >= 100) {
      text('  ');
      t.ranok = true;
      text('  ');
      if (t.tempgirlid >= 100) {
        t.simplein = true;
      }
      text('  ');
      if (t.npc.raanaFirstTitan === true) {
        delete t.simplein;
        t.turning = true;
      }
      text('   ');
      if (
        t.tempgirlid <= 101 ||
        t.tempgirlid === 105 ||
        t.tempgirlid === 106 ||
        t.tempgirlid === 107 ||
        t.tempgirlid === 110 ||
        t.tempgirlid === 112 ||
        t.tempgirlid === 132 ||
        t.tempgirlid === 138 ||
        t.tempgirlid === 212 ||
        t.tempgirlid === 218 ||
        t.tempgirlid === 201 ||
        t.tempgirlid === 204 ||
        t.tempgirlid === 205 ||
        t.tempgirlid === 206 ||
        t.tempgirlid === 207 ||
        t.tempgirlid === 208 ||
        t.tempgirlid === 209 ||
        t.tempgirlid === 210 ||
        t.tempgirlid === 211 ||
        t.tempgirlid === 213 ||
        t.tempgirlid === 214 ||
        t.tempgirlid === 215 ||
        t.tempgirlid === 217 ||
        t.tempgirlid === 219 ||
        t.npc.girlid === 352
      ) {
        delete t.simplein;
        t.turning = true;
      }
      text('  ');
      if (t.npc.girlid === 352 || t.npc.girlid === 350 || t.npc.girlid === 354) {
        text(' ');
        delete t.simplein;
        text(' ');
        delete t.ranok;
        text(' ');
        t.fullrandiemale = true;
        text(' ');
      }
      text('  ');
      if (
        t.npc.girlid === 327 ||
        t.npc.girlid === 328 ||
        t.npc.girlid === 329 ||
        t.npc.girlid === 338 ||
        t.npc.girlid === 339 ||
        t.npc.girlid === 340
      ) {
        text(' ');
        t.butlers = true;
        text(' ');
      }
      text('  ');
      if (s.state === 0) {
        text(' ');
        t.img = 'C:/Telsior/Pics/AvRan/Av' + t.tempgirlid + '/';
        text(' ');
        if (s.sandman === 1 && t.npcok === true) {
          t.img = 'C:/Telsior/Mods/Sandman/Pics/Av' + t.tempgirlid + '/';
        }
        text(' ');
      } else {
        text(' ');
        t.img = 'Pics/AvRan/Av' + t.tempgirlid + '/';
        text(' ');
        if (s.sandman === 1 && t.npcok === true) {
          t.img = 'Mods/Sandman/Pics/Av' + t.tempgirlid + '/';
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    t.show = 0;
    text('  ');
    if (t.npc.build === 1 && t.armorwear !== 'none') {
      t.show = 1;
    }
    text('  ');
    if (t.naked === true && t.tempwear !== 'harness' && t.tempwear !== 'harness2') {
      text(' ');
      if (s.inspect === true || s.inspectbody === true) {
        t.show = 2;
      }
      text(' ');
    }
    text('  ');
    if (t.naked === true) {
      text(' ');
      if (s.showbe === 1 || t.plugged === true) {
        t.show = 5;
      }
      text(' ');
    }
    text('  ');
    if (t.tempbondage >= 1 && t.tempbondage <= 9) {
      t.show = 3;
    }
    text('  ');
    if (t.tempbondage >= 10) {
      t.pris = true;
    }
    text('  ');
    if (t.tempgirlid >= 100) {
      text(' ');
      if (s.state === 0) {
        text(' ');
        t.img = 'C:/Telsior/Pics/AvRan/Av' + t.tempgirlid + '/';
        text(' ');
        if (s.sandman === 1 && t.npcok === true) {
          t.img = 'C:/Telsior/Mods/Sandman/Pics/AvRan/Av' + t.tempgirlid + '/';
        }
        text(' ');
      } else {
        text(' ');
        t.img = 'Pics/AvRan/Av' + t.tempgirlid + '/';
        text(' ');
        if (s.sandman === 1 && t.npcok === true) {
          t.img = 'Mods/Sandman/Pics/AvRan/Av' + t.tempgirlid + '/';
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (
      t.tempgirlid >= 100 &&
      t.tempwear !== 'casual' &&
      t.tempwear !== 'undies' &&
      t.tempwear !== 'naked' &&
      t.speca !== true &&
      t.ranok !== true &&
      t.fullrandiemale !== true
    ) {
      text(' ');
      t.tempbondage = 0;
      text(' ');
      if (s.state === 0) {
        text(' ');
        t.img = 'C:/Telsior/Pics/AvRan/Body1/';
        text(' ');
      } else {
        text(' ');
        t.img = 'Pics/AvRan/Body1/';
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.av_armorwear === 'none') {
      delete s.armorshow;
    }
    text('  ');
    if (t.pris === true) {
      el('div', { class: 'pris' }, () => {
        image(s.imgpath + 'AvGen/pris.png');
      });
    }
    text(' ');
    if (t.goldendress === true) {
      text(' ');
      t.show = 88;
      text(' ');
    }
    text(' ');
    if (t.show === 88) {
      text(' ');
      image(setup.raanaLaraAvAPicV1690(t.img, 'inter_golden.png', t.npc));
      text(' ');
    }
    text('  ');
    t.raanaLaraWardrobeV1693 = '';
    text(' ');
    if (
      t.npc !== undefined &&
      t.npc.raanaFirstTitan === true &&
      t.age >= 18 &&
      (t.tempbondage === 0 || t.tempbondage >= 10) &&
      t.naked !== true &&
      s.inspect !== true &&
      s.inspectbody !== true
    ) {
      text(' ');
      t.raanaLaraWardrobeV1693 = setup.raanaLaraWardrobeBaseV1693(t.show, t.tempwear, t.armorwear, t.npc);
      text(' ');
    }
    text(' ');
    if (t.raanaLaraWardrobeV1693 !== '') {
      text(' ');
      el(
        'span',
        {
          class: 'raana-lara-preview-v1693',
          'data-base': String(t.raanaLaraWardrobeV1693),
          'data-body': String(t.body),
        },
        () => {
          image(setup.raanaLaraWardrobeUrlV1693(t.raanaLaraWardrobeV1693, t.body));
        },
      );
      text(' ');
      capture(['raanaLaraWardrobeV1693'], () => {
        el(
          'div',
          {
            class: 'turn lighthover raana-lara-turn-v1693',
            style: String(setup.raanaLaraHasRearV1693(t.raanaLaraWardrobeV1693) ? '' : 'display:none'),
          },
          () => {
            hovertip('Turn around', () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/turn.png');
                },
                () => {
                  setup.raanaLaraChangeV1693(t.raanaLaraWardrobeV1693, 'turn');
                },
              );
            });
          },
        );
      });
      text(' ');
    }
    text(' ');
    if (t.show === 0 && t.raanaLaraWardrobeV1693 === '') {
      text(' ');
      if (t.tempbondage === 0 || t.tempbondage >= 10) {
        text(' ');
        if (t.tempwear === 'casual') {
          text(' ');
          if (t.tempgirlid <= 17 || t.tempgirlid === 42) {
            text(' ');
            if (t.templove >= 10 && t.tempscare <= 1 && t.temphappy >= 10 && t.tempgirlid !== 17) {
              text(' ');
              t.specasual = true;
              text(' ');
            }
            text(' ');
            if (t.tempwill <= 0) {
              t.willer = true;
            }
            text(' ');
            if (t.tempgirlid === 17 && t.traitrel === 8) {
              text(' ');
              t.specasual = true;
              text(' ');
              t.willer = false;
              text(' ');
            }
            text(' ');
            if (t.tempgirlid === 17 && t.traitrel !== 8) {
              text(' ');
              t.specasual = false;
              text(' ');
              t.willer = false;
              text(' ');
            }
            text(' ');
            if (t.tempgirlid === 1 && t.tempwill <= 14) {
              t.espec = true;
            }
            text(' ');
            if (t.tempgirlid === 1 && t.tempwill <= 14 && t.temphappy >= 70) {
              t.espec = false;
            }
            text(' ');
            if (t.tempgirlid === 11 && s.quest_aria >= 20 && s.quest_aria <= 98) {
              t.espec = true;
            }
            text(' ');
            if (t.espec !== true) {
              text(' ');
              if (t.specasual === true) {
                text(' ');
                image(setup.raanaLaraAvAPicV1690(t.img, 'inter_casual.png', t.npc));
                text(' ');
              } else {
                text(' ');
                if (t.willer !== true) {
                  text(' ');
                  image(setup.raanaLaraAvAPicV1690(t.img, 'inter_casual2.png', t.npc));
                  text(' ');
                } else {
                  text(' ');
                  image(setup.raanaLaraAvAPicV1690(t.img, 'inter_casual.png', t.npc));
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'inter_casual3.png', t.npc));
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.age <= 14) {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'inter_casual_kid.png', t.npc));
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'inter_casual.png', t.npc));
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'eden') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_eden.png', t.npc));
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'formal') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_formal.png', t.npc));
          text(' ');
        }
        text('  ');
        if (t.tempwear === 'formal2') {
          text(' ');
          if (t.loinb === true) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_formal2b.png', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_formal2.png', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'crouch') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_crouch.png', t.npc));
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'unique') {
          text(' ');
          if (t.lewdunique === true) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_uniquelewd.png', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_unique.png', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'unique2') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_unique2.png', t.npc));
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'riding') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_riding.png', t.npc));
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'maid') {
          text(' ');
          if (t.sex === 1 && t.npc.girlid >= 99 && t.fullrandiemale !== true && t.butlers === undefined) {
            text('  ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_casual.png', t.npc));
            text(' ');
          } else {
            text(' ');
            if (t.maidb === true) {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'inter_maidb.png', t.npc));
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'inter_maid.png', t.npc));
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'undies') {
          text(' ');
          if (t.age <= 14) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_undies_kid.png', t.npc));
            text(' ');
          } else {
            text(' ');
            if (t.blocksex !== true) {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'inter_undies.png', t.npc));
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'inter_casual.png', t.npc));
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'string') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_string.png', t.npc));
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'lake') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_lake.png', t.npc));
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'templin') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_templin.png', t.npc));
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'reveal') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_reveal.png', t.npc));
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'holiday') {
          text(' ');
          if (t.holidayb === true) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_holidayb.png', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_holiday.png', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'lace') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_string2.png', t.npc));
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'preg') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_preg.png', t.npc));
          text(' ');
        }
        text('  ');
        if (t.tempwear === 'harness') {
          text(' ');
          if (t.tempgirlid >= 18 && t.tempgirlid <= 299) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_harness.png', t.npc));
            text(' ');
            t.nobelow = true;
            text(' ');
          }
          text('  ');
          if (t.tempgirlid === 9 || t.tempgirlid === 14) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_harness.png', t.npc));
            text(' ');
            t.nobelow = true;
            text(' ');
          }
          text(' ');
          if (t.nobelow !== true) {
            text(' ');
            if (t.tempgirlid <= 99) {
              text(' ');
              if (t.tempwill >= 5 && t.tempsadist <= 39 && t.templove <= 69) {
                text(' ');
                image(setup.raanaLaraAvAPicV1690(t.img, 'inter_harness.png', t.npc));
                text(' ');
              } else {
                text(' ');
                image(setup.raanaLaraAvAPicV1690(t.img, 'inter_harness2.png', t.npc));
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text('  ');
        if (
          t.tempgirlid === 1 ||
          t.tempgirlid === 2 ||
          t.tempgirlid === 4 ||
          t.tempgirlid === 5 ||
          t.tempgirlid === 6 ||
          t.tempgirlid === 8 ||
          t.tempgirlid === 10 ||
          t.tempgirlid === 11 ||
          t.tempgirlid === 12 ||
          t.tempgirlid === 13 ||
          t.tempgirlid === 14 ||
          t.tempgirlid === 15 ||
          t.tempgirlid === 16 ||
          t.tempgirlid === 18 ||
          t.tempgirlid === 20 ||
          t.tempgirlid === 22 ||
          t.tempgirlid === 28 ||
          t.tempgirlid === 32 ||
          t.tempgirlid === 35 ||
          t.tempgirlid === 42 ||
          t.tempgirlid === 45 ||
          t.tempgirlid === 50 ||
          t.tempgirlid === 52 ||
          t.tempgirlid === 55 ||
          t.tempgirlid === 56 ||
          t.tempgirlid === 184 ||
          t.tempgirlid === 204 ||
          t.tempgirlid === 213
        ) {
          text(' ');
          if (t.collared >= 1) {
            t.harnew = 1;
          }
          text(' ');
          if (t.collared >= 1 && t.nichain >= 1) {
            t.harnew = 2;
          }
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'harness2') {
          text(' ');
          if (t.harnew === undefined && (t.tempgirlid >= 18 || t.tempgirlid === 14)) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_harness2.png', t.npc));
            text(' ');
            t.nobelow = true;
            text(' ');
          }
          text(' ');
          if (t.tempgirlid === 9) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_harness2.png', t.npc));
            text(' ');
            t.nobelow = true;
            text(' ');
          }
          text(' ');
          if (t.harnew >= 1) {
            delete t.nobelow;
          }
          text(' ');
          if (t.nobelow === undefined) {
            text(' ');
            if (t.tempgirlid <= 99 || t.tempgirlid === 184 || t.npc.girlid === 204 || t.npc.girlid === 213) {
              text(' ');
              if (t.harnew === undefined) {
                text(' ');
                if (t.tempwill >= 5 && t.tempsadist <= 39 && t.templove <= 69 && t.tempgirlid <= 99) {
                  text(' ');
                  image(setup.raanaLaraAvAPicV1690(t.img, 'inter_harnessb.png', t.npc));
                  text(' ');
                } else {
                  text(' ');
                  image(setup.raanaLaraAvAPicV1690(t.img, 'inter_harness2b.png', t.npc));
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (t.harnew === 1) {
                  image(setup.raanaLaraAvAPicV1690(t.img, 'inter_harness2_10.png', t.npc));
                }
                text(' ');
                if (t.harnew === 2) {
                  image(setup.raanaLaraAvAPicV1690(t.img, 'inter_harness2_11.png', t.npc));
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
        if (t.tempwear === 'hakusan') {
          text(' ');
          if (t.hashakusan === true) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_hakusan.png', t.npc));
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_naked.png', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.tempwear === 'naked') {
          text(' ');
          if (t.tempgirlid === 7 && s.dayblock === 999) {
            t.nudecombat = true;
          }
          text(' ');
          if (t.hasbelted === true && t.npc.belted >= 1) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inter_belt.png', t.npc));
            text(' ');
          } else {
            text(' ');
            if (t.tempgirlid <= 17) {
              text(' ');
              if (t.nudecombat !== true) {
                text(' ');
                if (t.templove >= 20 && t.tempscare <= 1 && t.temphappy >= 10 && t.tempsadist <= 39) {
                  text(' ');
                  image(setup.raanaLaraAvAPicV1690(t.img, 'inter_naked.png', t.npc));
                  text(' ');
                } else {
                  text(' ');
                  if (t.tempwill >= 10 && t.tempsadist <= 39) {
                    text(' ');
                    image(setup.raanaLaraAvAPicV1690(t.img, 'inter_naked2.png', t.npc));
                    text(' ');
                  } else {
                    text(' ');
                    image(setup.raanaLaraAvAPicV1690(t.img, 'inter_naked3.png', t.npc));
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                image(setup.raanaLaraAvAPicV1690(t.img, 'inter_naked4.png', t.npc));
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'inter_naked.png', t.npc));
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text('   ');
        if (t.simplenude === true) {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_naked.png', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.show === 3) {
      text(' ');
      if (t.tempbondage === 1) {
        text(' ');
        if (t.tempgirlid <= 17 || t.tempgirlid === 42 || t.tempgirlid === 45 || t.tempgirlid === 52) {
          text(' ');
          if (s.tempstamina >= 1 && s.health >= 1) {
            text(' ');
            if (s.willpower <= 4 && s.arousal <= 2) {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'rackneutral.png', t.npc));
              text(' ');
            }
            text(' ');
            if (s.willpower >= 5 && s.arousal <= 2) {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'rackneutral.png', t.npc));
              text(' ');
            }
            text(' ');
            if (s.arousal >= 3) {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'rackneutral.png', t.npc));
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'rackneutral.png', t.npc));
            text(' ');
          }
          text(' ');
        } else {
          text('  ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_naked.png', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.tempbondage === 3) {
        text(' ');
        if (t.tempgirlid <= 17) {
          text(' ');
          if (s.tempstamina >= 1 && s.health >= 1) {
            text(' ');
            if (s.willpower <= 4 && s.arousal <= 2) {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'stoolneutral.png', t.npc));
              text(' ');
            }
            text(' ');
            if (s.willpower >= 5 && s.arousal <= 2) {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'stoolneutral.png', t.npc));
              text(' ');
            }
            text(' ');
            if (s.arousal >= 3) {
              text(' ');
              image(setup.raanaLaraAvAPicV1690(t.img, 'stoolneutral.png', t.npc));
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'stoolneutral.png', t.npc));
            text(' ');
          }
          text(' ');
        } else {
          text('  ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'inter_naked.png', t.npc));
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.show === 2) {
      text(' ');
      if (t.simplein === true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'inspect000.png', t.npc));
        text(' ');
      }
      text(' ');
      if (t.simplein !== true) {
        text(' ');
        if (t.girlid <= 90 || t.ranok === true) {
          text(' ');
          if (t.collared === 0 && t.nipir === 0 && t.clitpir === 0) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inspect000.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.collared === 1 && t.nipir === 0 && t.clitpir === 0 && t.nichain === 0) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inspect100.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.collared === 0 && t.nipir === 1 && t.clitpir === 0) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inspect010.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.collared === 1 && t.nipir === 1 && t.clitpir === 0) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inspect110.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.collared === 1 && t.nipir === 1 && t.clitpir === 1) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inspect111.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.collared === 1 && t.nipir === 0 && t.clitpir === 0 && t.nichain === 1) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inspect120.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.collared === 1 && t.nipir === 0 && t.clitpir === 1 && t.nichain === 1) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inspect121.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.collared === 1 && t.nipir === 0 && t.clitpir === 1 && t.nichain === 0) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inspect101.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.collared === 0 && t.nipir === 1 && t.clitpir === 1) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inspect011.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.collared === 0 && t.nipir === 0 && t.clitpir === 1) {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'inspect001.png', t.npc));
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlid >= 91 && t.ranok !== true && t.simplein !== true) {
        text(' ');
        image(setup.raanaLaraAvAPicV1690(t.img, 'inter_naked.png', t.npc));
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.show === 1 && t.raanaLaraWardrobeV1693 === '') {
    text(' ');
    if (t.age <= 14) {
      text('  ');
      image(setup.raanaLaraAvAPicV1690(t.img, 'kidarmor.png', t.npc));
      text('  ');
    } else {
      text('  ');
      if (t.simplein === true) {
        delete t.ranok;
      }
      text('  ');
      if (
        t.npc.girlid === 179 ||
        t.npc.girlid === 180 ||
        t.npc.girlid === 202 ||
        t.npc.girlid === 211 ||
        t.npc.girlid === 212
      ) {
        t.ranok = true;
      }
      text('  ');
      if (t.tempgirlid >= 100 && t.ranok !== true && t.npc.sex === 0) {
        text('  ');
        if (t.armorwear !== 'hulc' && t.armorwear !== 'wega') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'combat.png', t.npc));
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (t.tempgirlid >= 300 && t.fullrandiemale !== true) {
        text(' ');
        if (t.armorwear !== 'hulc' && t.armorwear !== 'wega') {
          text(' ');
          image(setup.raanaLaraAvAPicV1690(t.img, 'combat.png', t.npc));
          text(' ');
        } else {
          text(' ');
        }
        text(' ');
      } else {
        text('  ');
        if (t.ranok === true || s.girlid <= 99 || t.fullrandiemale === true) {
          text(' ');
          if (t.armorwear === 'leather') {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'leather.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.armorwear === 'padded') {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'padded.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.armorwear === 'hleather') {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'hleather.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.armorwear === 'combat') {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'combat.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.armorwear === 'weave') {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'weave.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.armorwear === 'duraplate') {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'duraplate.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.armorwear === 'stealth') {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'stealth.png', t.npc));
            text(' ');
          }
          text(' ');
          if (t.armorwear === 'aet') {
            text(' ');
            image(setup.raanaLaraAvAPicV1690(t.img, 'aet.png', t.npc));
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text('  ');
      if (t.armorwear === 'wega' && t.girlid !== 27) {
        text('  ');
        if (t.npc.sex === 0) {
          text(' ');
          image(setup.raanaLaraGenericArmorV1695('wega.png', t.body, t.npc, t.age, s.imgpath + 'AvGen/wegafem.png'));
          text(' ');
        } else {
          text(' ');
          image(setup.raanaAppearanceArmorV16171('wega.png', t.npc, t.age, s.imgpath + 'AvGen/wegamale.png'));
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.armorwear === 'wega' && t.girlid === 27) {
        text(' ');
        image(s.imgpath + 'Av27/inter_casual.png');
        text(' ');
      }
      text(' ');
      if (t.armorwear === 'hulc') {
        text(' ');
        if (s.state === 0) {
          text(' ');
          t.img = 'C:/Telsior/Pics/AvGen/hulc' + t.body + '';
          text(' ');
        } else {
          text(' ');
          t.img = 'Pics/AvGen/hulc' + t.body + '';
          text(' ');
        }
        text(' ');
        image(setup.raanaLaraGenericArmorV1695('hulc.png', t.body, t.npc, t.age, t.img + '.png'));
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.girlid <= 90 || t.turning === true) {
    text(' ');
    t.turnok = true;
    text(' ');
  }
  text(' ');
  if (t.turnok === true) {
    text(' ');
    if (t.show === 5) {
      text(' ');
      image(setup.raanaLaraAvAPicV1690(t.img, 'plugged.png', t.npc));
      text(' ');
    }
    text(' ');
  }
  delete s.armorshow;
}
