// Migrated from Twine passage "PEngine2" (tags: gray nobr no-transition).
import { action, el, goto, html, image, include, link, random, s, show, t, text, values } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'PEngine2', tags: ['gray', 'nobr', 'no-transition'] };

export default function p_PEngine2() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          el('div', { class: 'headsign' }, () => {
            if (s.event === 1) {
              if (s.pfocus === 1) {
                text('GAMING NIGHT');
              }
              if (s.pfocus === 2) {
                text('TV-NIGHT');
              }
              if (s.pfocus === 5) {
                text('RPG NIGHT');
              }
            }
            if (s.event === 2) {
              text('DINNER NIGHT');
              s.masterhunger = 75;
            }
            if (s.event === 3) {
              text(' ');
              if (s.pfocus === 1) {
                text('PARTY! (Country)');
              }
              text(' ');
              if (s.pfocus === 2) {
                text('PARTY! (Pop Music)');
              }
              text(' ');
              if (s.pfocus === 3) {
                text('EIGHTIES PARTY!');
              }
              text(' ');
              if (s.pfocus === 4) {
                text('ROCK PARTY!');
              }
              text(' ');
              if (s.pfocus === 5) {
                text('TRANCE PARTY!');
              }
              text(' ');
            }
          });
          s.wopos = 9999;
          t.noint = true;
          t.nogo = true;
          t.lux = 0;
          t.chfactor = 0;
          if (s.event === 2) {
            text(' ');
            if (s.action3 === true) {
              t.lux += 1;
            }
            text(' ');
            if (s.action4 === true) {
              t.lux += 2;
            }
            text(' ');
            if (s.action5 === true) {
              t.lux += 5;
            }
            text(' ');
            if (s.action6 === true) {
              t.lux += 2;
            }
            text(' ');
            if (s.action7 === true) {
              t.lux += 2;
            }
            text(' ');
          }
          if (s.event === 1) {
            text(' ');
            if (s.action1 === true) {
              t.lux += 3;
            }
            text(' ');
            if (s.action2 === true) {
              t.lux += 5;
            }
            text(' ');
            if (s.action3 === true) {
              t.lux += 5;
            }
            text(' ');
            if (s.action4 === true) {
              t.lux += 3;
            }
            text(' ');
          }
          if (s.event === 3) {
            text(' ');
            if (s.action1 === true) {
              t.chfactor += 2;
              t.lux += 2;
            } else {
              t.lux -= 2;
            }
            text(' ');
            if (s.action2 === true) {
              t.chfactor -= 2;
              t.lux += 1;
            } else {
              t.lux -= 2;
            }
            text(' ');
            if (s.action4 === true) {
              t.chfactor -= 2;
              t.lux += 3;
            } else {
              t.lux -= 2;
            }
            text(' ');
            if (s.action5 === true) {
              t.chfactor += 15;
              t.lux += 15;
            } else {
              t.lux -= 2;
            }
            text(' ');
            if (s.action6 === true) {
              t.chfactor += 15;
              t.lux += 10;
            } else {
              t.lux -= 4;
            }
            text(' ');
            if (s.guests >= 6) {
              t.chfactor += 3;
            }
            text(' ');
            if (s.guests >= 15) {
              t.chfactor += 5;
            }
            text(' ');
            if (s.guests >= 25) {
              t.chfactor += 5;
            }
            text(' ');
          }
          if (t.lux <= 0) {
            t.lux = 0;
          }
          if (s.badnight === true) {
            t.lux -= 10;
          }
          s.infgain = 0;
          if (s.event >= 2) {
            text(' ');
            if (s.guests >= 3) {
              text(' ');
              s.infgain += t.lux;
              text(' ');
            }
            text(' ');
            if (s.guests >= 15) {
              text(' ');
              s.infgain += t.lux;
              text(' ');
            }
            text(' ');
            if (s.guests >= 20) {
              text(' ');
              s.infgain += t.lux;
              text(' ');
            }
            text(' ');
            if (s.guests >= 30) {
              text(' ');
              s.infgain += t.lux;
              text(' ');
            }
            text(' ');
          }
          t.fcs = 0;
          t.serve = 0;
          t.guests = 0;
          t.fems = 0;
          t.guys = 0;
          for (t.che of values(s.npc)) {
            text('  ');
            if (t.che.raanaFirstTitan === true && t.che.atparty >= 1) {
              t.laraParty129 = true;
            }
            text(' ');
            if (t.che.atparty === 1) {
              t.guests += 1;
              text(' ');
              if (t.che.girlid === 1) {
                t.lovhere = true;
              }
              text('  ');
              if (t.che.girlid === 6) {
                t.michhere = true;
              }
              text('  ');
              if (t.che.girlid === 7) {
                t.nichere = true;
              }
              text('  ');
              if (t.che.girlid === 11) {
                t.ariahere = true;
              }
              text('  ');
              if (t.che.girlid === 25) {
                t.spacehere = true;
              }
              text('  ');
              if (t.che.girlid === 26) {
                t.anselhere = true;
              }
              text('  ');
              if (t.che.girlid === 28) {
                t.adrihere = true;
              }
              text('  ');
              if (t.che.girlid === 30) {
                t.budhere = true;
                if (s.event === 3) {
                  t.chfactor += 5;
                }
              }
              text('  ');
              if (t.che.girlid === 31) {
                t.riflehere = true;
              }
              text('  ');
              if (t.che.girlid === 212) {
                t.adorahere = true;
              }
              text('  ');
              if (t.che.girlid === 27) {
                t.aydenhere = true;
              }
              text('   ');
              if (t.che.age <= 17) {
                t.blocksex = true;
              }
              text(' ');
            }
            text(' ');
            if (t.che.atparty === 2) {
              t.serve += 1;
            }
            text(' ');
            if (t.che.atparty === 3) {
              t.fcs += 1;
            }
            text(' ');
            if (t.che.sex === 0 && t.che.atparty === 1) {
              t.fems += 1;
            }
            text(' ');
            if (t.che.sex === 1 && t.che.atparty === 1) {
              t.guys += 1;
            }
            text(' ');
          }
          text(' ');
          t.lux += t.serve;
          text('  ');
          if (t.serve >= 3) {
            text(' ');
            s.infgain += t.serve;
            text('  ');
          }
          text('  ');
          for (t.main of values(s.npc)) {
            text(' ');
            if (t.main.busy === 0 && t.main.mainatt >= 1 && t.main.atparty === 3) {
              text(' ');
              t.mainatt = t.main.girlid;
              text(' ');
              t.mainatt_girlname = t.main.girlname;
              text(' ');
              t.mainatt_likesadist = t.main.likesadist;
              text(' ');
              t.mainatt_oralxp = t.main.oralxp;
              text(' ');
              t.mainatt_lesbian = t.main.lesbian;
              text(' ');
            }
            text(' ');
            if (t.main.atparty === 3 && t.fcs <= 1) {
              text(' ');
              t.mainatt = t.main.girlid;
              text(' ');
              t.mainatt_girlname = t.main.girlname;
              text(' ');
              t.mainatt_likesadist = t.main.likesadist;
              text(' ');
              t.mainatt_oralxp = t.main.oralxp;
              text(' ');
              t.mainatt_lesbian = t.main.lesbian;
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.guests === 1) {
            text(' ');
            for (t.np of values(s.npc)) {
              text(' ');
              if (t.np.atparty === 1) {
                text(' ');
                t.girlname = t.np.girlname;
                text(' ');
                t.willpower = t.np.willpower;
                text(' ');
                t.likesadist = t.np.likesadist;
                text(' ');
                t.age = t.np.age;
                text(' ');
                t.days = t.np.daysa;
                text(' ');
                t.masterlove = t.np.masterlove;
                text(' ');
                t.scarefactor = t.np.scarefactor;
                text(' ');
                t.girlids = t.np.girlid;
                text(' ');
                t.girlid = t.np.girlid;
                text(' ');
                t.mychild = t.np.mychild;
                text(' ');
                s.sandman = t.np.sandman;
                text(' ');
                t.sex = t.np.sex;
                text(' ');
                t.daysa = t.np.daysa;
                text(' ');
                t.wear = t.np.wear;
                text(' ');
                t.aca = t.np.aca;
                text(' ');
                t.tech = t.np.tech;
                text(' ');
                t.back1 = t.np.back1;
                text(' ');
                t.back3 = t.np.back3;
                text(' ');
                t.traitrel = t.np.traitrel;
                text(' ');
                t.back1 = t.np.back1;
                text(' ');
                t.back3 = t.np.back3;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.timparty >= 1 || s.rooparty >= 1) {
              text(' ');
              if (s.timparty >= 1) {
                text(' ');
                t.girlname = 'Tim Walton';
                text(' ');
              } else {
                text(' ');
                t.girlname = 'Abbot Roo';
                text(' ');
              }
              text(' ');
              t.willpower = 60;
              text(' ');
              t.likesadist = 5;
              text(' ');
              t.age = 50;
              text(' ');
              t.days = 60;
              text(' ');
              t.masterlove = 20;
              text(' ');
              t.scarefactor = 0;
              text(' ');
              t.girlids = 399;
              text(' ');
              t.girlid = 9999;
              text(' ');
              t.sex = 1;
              text(' ');
              t.daysa = 0;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          t.ran = random(1, 5);
          text(' ');
          t.ran2 = random(1, 5);
          text(' ');
          t.ran3 = random(1, 3);
          text(' ');
          t.ran4 = random(1, 4);
          text(' ');
          t.ran5 = random(1, 3);
          text(' ');
          t.chroll = random(1, 90);
          text(' ');
          t.ran6 = random(1, 4);
          text(' ');
          t.ran7 = random(1, 4);
          text(' ');
          t.ran8 = random(1, 4);
          text(' ');
          if (s.state === 0) {
            text('  ');
            t.lor = s.npc.av20.atparty;
            text(' ');
            t.space = s.npc.av25.atparty;
            text(' ');
          }
          text('  ');
          if (t.guys <= 0 && t.fems >= 2) {
            text(' ');
            t.femonly = true;
            text(' ');
            t.pussies = 0;
            text(' ');
            for (t.lesb of values(s.npc)) {
              text(' ');
              if (t.lesb.atparty === 1 && t.lesb.likesadist >= 40) {
                text(' ');
                t.golesb = true;
                text(' ');
                t.pussies += 1;
                text(' ');
              }
              text(' ');
              if (t.lesb.atparty === 1 && t.lesb.likesadist <= 39 && t.lesb.lesbian >= 40) {
                text(' ');
                t.golesb = true;
                text(' ');
                t.pussies += 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.event === 1) {
            include('ChillTexts');
          }
          text(' ');
          if (s.event === 2) {
            include('DinnerTexts');
          }
          text(' ');
          if (s.event === 3) {
            include('PartyTexts2');
          }
          text(' ');
          if (s.sayevent === 3) {
            include('JokeTexts');
            delete s.sayevent;
            addmins(6);
            s.daycount += 1;
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.fcevent === 1) {
            text('  ');
            if (t.mainatt === 1 || t.mainatt === 16 || t.mainatt === 32) {
              t.orgchillcomp = true;
            }
            text('   ');
            if (
              t.mainatt <= 2 ||
              t.mainatt === 5 ||
              t.mainatt === 13 ||
              t.mainatt === 14 ||
              t.mainatt === 15 ||
              t.mainatt === 32
            ) {
              t.orgdinecomp = true;
            }
            text('  ');
            if (
              t.mainatt <= 5 ||
              t.mainatt === 7 ||
              t.mainatt === 10 ||
              t.mainatt === 11 ||
              t.mainatt === 13 ||
              t.mainatt === 14 ||
              t.mainatt === 16 ||
              t.mainatt === 32
            ) {
              t.orgpartycomp = true;
            }
            text('  ');
          }
          if (t.golesb === true) {
            text(' ');
            if (t.mainatt === 28 || t.mainatt === 40) {
              t.main = true;
            }
            text(' ');
          }
          if (s.pic <= 0 || s.pic === undefined) {
            text(' ');
            if (s.fcevent !== 1) {
              text('  ');
              if (s.event === 1) {
                text(' ');
                if (s.pfocus === 1) {
                  text(' ');
                  image(s.imgpath + 'Home/ensys2.jpg');
                  text(' ');
                }
                text(' ');
                if (s.pfocus === 2) {
                  text(' ');
                  image(s.imgpath + 'Home/ensys.jpg');
                  text(' ');
                }
                text(' ');
                if (s.pfocus === 5) {
                  text(' ');
                  if (s.rpgnight <= 2) {
                    text(' ');
                    image(s.imgpath + 'Home/rpg.jpg');
                    text(' ');
                  } else if (s.rpgnight === 3) {
                    text(' ');
                    image(s.imgpath + 'Home/rpg2.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Home/rpg3.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.event === 2 && s.guests === 1) {
                text(' ');
                if (
                  t.sex === 0 ||
                  t.girlid === 19 ||
                  t.girlid === 23 ||
                  t.girlid === 27 ||
                  t.girlid === 29 ||
                  t.girlid === 30 ||
                  t.girlid === 26 ||
                  t.girlid === 31 ||
                  t.girlid === 33 ||
                  t.girlid === 34 ||
                  t.girlid === 354
                ) {
                  text(' ');
                  if (s.sandman >= 1) {
                    text(' ');
                    t.img = 'C:/Telsior/Mods/Sandman/Pics/';
                    text(' ');
                  } else {
                    text(' ');
                    t.img = 'C:/Telsior/Pics/';
                    text(' ');
                  }
                  text('  ');
                  if (t.np !== undefined && t.np.raanaFirstTitan === true) {
                    text(' ');
                    image('Mods/HouseWars/AvA/dine.jpg');
                    text(' ');
                  } else if (t.girlid <= 99) {
                    text(' ');
                    if (s.sandman >= 1) {
                      text(' ');
                      image(t.img + 'Av' + t.girlid + '/dine.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Av' + t.girlid + '/dine.jpg');
                      text(' ');
                    }
                    text(' ');
                  } else if (t.girlid === 212) {
                    text(' ');
                    image(s.imgpath + 'AvRan/Av212/dine.jpg');
                    text(' ');
                  } else if (t.girlid === 128) {
                    text(' ');
                    if (t.wear === 'naked') {
                      text(' ');
                      image(s.imgpath + 'AvRan/Av128/dinenude.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'AvRan/Av128/dine.jpg');
                      text(' ');
                    }
                    text(' ');
                  } else if (t.girlid >= 100) {
                    text(' ');
                    image(t.img + 'AvRan/' + 'Av' + t.girlid + '/dine.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    if (s.weatherroll <= 3) {
                      text(' ');
                      image(s.imgpath + 'AvGen/dine.jpg');
                      text(' ');
                    } else if (s.weatherroll >= 4 && s.weatherroll <= 6) {
                      text(' ');
                      image(s.imgpath + 'AvGen/dine2.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Home/dinner.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'AvGen/genmaledine.jpg');
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.event === 2 && s.guests >= 2) {
                text(' ');
                if (s.timparty === 1 && s.rooparty === 1 && s.guests <= 9) {
                  text(' ');
                  if (t.adorahere === true) {
                    text(' ');
                    image(s.imgpath + 'AvGen/granddine_ad.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'AvGen/granddine.jpg');
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'AvGen/' + t.dineid + '_dine.jpg');
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.event === 3) {
                text(' ');
                if (t.laraParty129 === true && (s.pfocus === 2 || s.pfocus === 5)) {
                  text(' ');
                  image('Mods/HouseWars/AvA/larahouseparty.jpg');
                  text(' ');
                } else if (s.pfocus >= 1) {
                  text(' ');
                  if (t.partsoc === undefined) {
                    text(' ');
                    image(s.imgpath + 'Home/rave.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Home/partsoc.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
            text('  ');
            if (s.event === 1) {
              text(' ');
              if (s.fcevent === 1 && t.femonly !== true) {
                text(' ');
                s.fcevent = 99;
                text(' ');
                if (t.mainatt >= 1) {
                  text(' ');
                  if (t.orgchillcomp === true) {
                    text(' ');
                    image(s.imgpath + 'Av' + t.mainatt + '/chillorgy.jpg');
                    text('  ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'AvGen/fc_chillsmall.jpg');
                    text('  ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.guests >= 2) {
                    text(' ');
                    image(s.imgpath + 'AvGen/fc_chill.jpg');
                    text('  ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'AvGen/fc_chillsmall.jpg');
                    text('  ');
                  }
                  text(' ');
                }
                text(' ');
                s.fcevent = 99;
                text(' ');
              }
              text(' ');
              if (s.fcevent === 1 && t.femonly === true) {
                text(' ');
                s.fcevent = 99;
                text(' ');
                if (t.golesb === true) {
                  text(' ');
                  if (t.main === true) {
                    text(' ');
                    image(s.imgpath + 'Av' + t.mainatt + '/lesbchillorgy.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    if (t.fcs >= 2) {
                      text(' ');
                      image(s.imgpath + 'AvGen/fc_lesbchill.jpg');
                      text('  ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'AvGen/fc_lesbchillsingle.jpg');
                      text('  ');
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Home/ensys.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.event === 2) {
              text(' ');
              if (s.fcevent === 1 && t.femonly !== true) {
                text(' ');
                s.fcevent = 99;
                text(' ');
                if (t.mainatt >= 1) {
                  text(' ');
                  if (t.orgdinecomp === true) {
                    text(' ');
                    image(s.imgpath + 'Av' + t.mainatt + '/dineorgy.jpg');
                    text('  ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'AvGen/fc_dinesmall.jpg');
                    text('  ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.guests >= 2) {
                    text(' ');
                    image(s.imgpath + 'AvGen/fc_dine.jpg');
                    text('  ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'AvGen/fc_dinesmall.jpg');
                    text('  ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.fcevent === 1 && t.femonly === true) {
                text(' ');
                s.fcevent = 99;
                text(' ');
                if (t.golesb === true) {
                  text(' ');
                  if (t.main === true) {
                    text(' ');
                    image(s.imgpath + 'Av' + t.mainatt + '/lesbdineorgy.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    if (t.fcs >= 2) {
                      text(' ');
                      image(s.imgpath + 'AvGen/fc_lesbdine.jpg');
                      text('  ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'AvGen/fc_lesbdinesingle.jpg');
                      text('  ');
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'AvGen/dinebad.jpg');
                  text('  ');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.event === 3) {
              text(' ');
              if (s.fcevent === 1 && t.femonly !== true) {
                text(' ');
                s.fcevent = 99;
                text(' ');
                if (t.mainatt >= 1) {
                  text(' ');
                  if (t.orgpartycomp === true) {
                    text(' ');
                    image(s.imgpath + 'Av' + t.mainatt + '/partyorgy.jpg');
                    text('  ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'AvGen/fc_party.jpg');
                    text('  ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.guests >= 2) {
                    text(' ');
                    image(s.imgpath + 'AvGen/fc_party.jpg');
                    text('  ');
                  } else {
                    text('  ');
                  }
                  text(' ');
                }
                text(' ');
                s.fcevent = 99;
                text(' ');
              }
              text(' ');
              if (s.fcevent === 1 && t.femonly === true) {
                text(' ');
                s.fcevent = 99;
                text(' ');
                if (t.golesb === true) {
                  text(' ');
                  if (t.main === true) {
                    text(' ');
                    image(s.imgpath + 'Av' + t.mainatt + '/lesbpartyorgy.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'AvGen/fc_lesbparty.jpg');
                    text('  ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Home/rave.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text('   ');
          if (s.pic >= 100) {
            t.nocut = true;
          }
          text(' ');
          if (s.pic === 101) {
            image(s.imgpath + 'Av1/mem1.jpg');
          }
          text(' ');
          if (s.pic === 102) {
            image(s.imgpath + 'Av1/mem2.jpg');
          }
          text(' ');
          if (s.pic === 109) {
            image(s.imgpath + 'Av1/mem3.jpg');
          }
          text(' ');
          if (s.pic === 106 && s.nsfw === undefined) {
            image(s.imgpath + 'Av6/mem2.jpg');
          }
          text(' ');
          if (s.pic === 108 && s.nsfw === undefined) {
            image(s.imgpath + 'Av11/mem2.jpg');
          }
          text(' ');
          if (s.pic === 107 && s.nsfw === undefined) {
            image(s.imgpath + 'Av11/mem1.jpg');
          }
          text(' ');
          if (s.pic === 110 && s.nsfw === undefined) {
            image(s.imgpath + 'Av13/mem1.jpg');
          }
          text(' ');
          if (s.pic === 120) {
            image(s.imgpath + 'Av42/mem1.jpg');
          }
          text(' ');
          if (s.pic === 121) {
            image(s.imgpath + 'Av42/mem2.jpg');
          }
          text(' ');
          if (s.pic === 122) {
            image(s.imgpath + 'Av56/mem1.jpg');
          }
          text('  ');
          if (t.nocut !== true) {
            el('div', { class: 'sexcutter' }, () => {
              image(s.imgpath + 'Butt/sexcutter.png');
            });
            el('div', { class: 'activestats' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'stat1' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><strong>GUESTS</strong><div class="vsmalltex"><hr color="black">' +
                      '</div><div class="vsmalltex"><br></div>',
                  );
                  el('div', { class: 'stattext' }, () => {
                    show(s.guests, '$guests');
                  });
                });
                el('div', { class: 'stat2' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><strong>MAIDS</strong><div class="vsmalltex"><hr color="black">' +
                      '</div><div class="vsmalltex"><br></div>',
                  );
                  el('div', { class: 'stattext' }, () => {
                    show(t.serve, '_serve');
                  });
                });
                el('div', { class: 'stat3' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><strong>CRAWLERS</strong><div class="vsmalltex"><hr color="black">' +
                      '</div><div class="vsmalltex"><br></div>',
                  );
                  el('div', { class: 'stattext' }, () => {
                    show(t.fcs, '_fcs');
                  });
                });
                el('div', { class: 'stat4' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><strong>INF. GAIN</strong><div class="vsmalltex"><hr color="black">' +
                      '</div><div class="vsmalltex"><br></div>',
                  );
                  el('div', { class: 'stattext' }, () => {
                    if (s.infgain >= 0) {
                      text('+');
                    }
                    show(s.infgain, '$infgain');
                  });
                });
                el('div', { class: 'stat4-5' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><strong>CHAOS MOD</strong><div class="vsmalltex"><hr color="black">' +
                      '</div><div class="vsmalltex"><br></div>',
                  );
                  el('div', { class: 'stattext' }, () => {
                    if (t.chfactor <= 5) {
                      show(t.chfactor, '_chfactor');
                      text('%');
                    } else {
                      el('div', { class: 'red' }, () => {
                        show(t.chfactor, '_chfactor');
                        text('%');
                      });
                    }
                  });
                });
                el('div', { class: 'stat5' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><strong>TOTAL MOD</strong><div class="vsmalltex padd5right">' +
                      '<hr color="black"></div><div class="vsmalltex"><br></div>',
                  );
                  el('div', { class: 'stattext' }, () => {
                    if (t.lux >= 0) {
                      text('+');
                    }
                    show(t.lux, '_lux');
                  });
                });
              });
            });
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (t.blockall !== true) {
              text(' ');
              if (s.round <= 2) {
                link('Continue', 'PEngine2', () => {
                  s.round += 1;
                });
                text(' ');
              } else {
                text(' ');
                if (s.round === 4) {
                  text(' ');
                  action('End event', () => {
                    text(' ');
                    goto('Home');
                    text(' ');
                    include('PartyUnsetter');
                    text(' ');
                    if (s.cashtot >= 1) {
                      s.cash -= s.cashtot;
                    }
                    text(' ');
                    if (s.infgain >= -100) {
                      s.credit += s.infgain;
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text('  ');
            if (s.event === 1 && t.blockall !== true) {
              text(' ');
              if (s.round >= 3) {
                text(' ');
                if (s.pfocus === 1) {
                  text('  ');
                  if (s.partsoc === undefined) {
                    link('Socialize', 'PEngine2', () => {
                      s.partsoc = 1;
                      s.round = 4;
                    });
                  } else {
                    html('<p class="usedpass">Socialize (guests)</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.joke === undefined) {
                  link('Tell joke', 'PEngine2', () => {
                    s.sayevent = 3;
                    s.joke = 1;
                    s.round = 4;
                  });
                } else {
                  html('<p class="usedpass">Tell joke</p>');
                }
                text(' ');
                if (s.pfocus !== 5) {
                  text('  ');
                  if (t.fcs >= 1 && t.blocksex !== true && s.fcs >= 1) {
                    text(' ');
                    if (s.fcevent === undefined) {
                      link('use crawlers', 'PEngine2', () => {
                        s.fcevent = 1;
                        s.round = 4;
                      });
                    } else {
                      html('<p class="usedpass">use floor crawler</p>');
                    }
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
            text('  ');
            if (s.event === 2) {
              text(' ');
              if (s.round >= 3) {
                text(' ');
                if (s.partsoc === undefined) {
                  link('Socialize', 'PEngine2', () => {
                    s.partsoc = 1;
                    s.round = 4;
                  });
                } else {
                  html('<p class="usedpass">Socialize (guests)</p>');
                }
                text(' ');
                if (s.joke === undefined) {
                  link('Tell joke', 'PEngine2', () => {
                    s.sayevent = 3;
                    s.joke = 1;
                    s.round = 4;
                  });
                } else {
                  html('<p class="usedpass">Tell joke</p>');
                }
                text(' ');
                if (s.guests <= 1 && s.sayevent === undefined) {
                  link('Ask about background', 'PEngine2', () => {
                    s.sayevent = 5;
                    s.round = 4;
                  });
                } else {
                  html('<p class="usedpass">ask about background</p>');
                }
                text(' ');
                if (t.fcs >= 1 && t.blocksex !== true && s.fcs >= 1) {
                  text(' ');
                  if (s.fcevent === undefined) {
                    link('use crawlers', 'PEngine2', () => {
                      s.fcevent = 1;
                      s.round = 4;
                    });
                  } else {
                    html('<p class="usedpass">use floor crawler</p>');
                  }
                }
                text(' ');
              }
              text('   ');
            }
            text('  ');
            if (s.event === 3) {
              text(' ');
              if (s.round === 2) {
                text(' ');
                if (s.partsoc === undefined) {
                  link('Socialize', 'PEngine2', () => {
                    s.partsoc = 1;
                  });
                } else {
                  html('<p class="usedpass">Socialize (guests)</p>');
                }
                text(' ');
                if (t.fcs >= 1 && t.blocksex !== true && s.fcs >= 1) {
                  text(' ');
                  if (s.fcevent === undefined) {
                    link('use crawlers', 'PEngine2', () => {
                      s.fcevent = 1;
                    });
                  } else {
                    html('<p class="usedpass">use floor crawler</p>');
                  }
                }
                text(' ');
              }
              text('   ');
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
          include('HomeGo');
        });
        delete s.pic;
      });
    });
  });
}
