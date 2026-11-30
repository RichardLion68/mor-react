// Migrated from Twine passage "Scaving" (tags: no-transition gray).
import { action, el, goto, html, image, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Scaving', tags: ['no-transition', 'gray'] };

export default function p_Scaving() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          text(' ');
          if (s.addissid >= 1) {
            text(' ');
            include('AddIssid');
            text(' ');
          }
          text(' ');
          s.noshow = true;
          text(' ');
          include('WeatherTimeEffect');
          delete s.superhealth;
          t.nogo = true;
          t.head = 'Somewhere on Raana';
          if (s.scaving === 1 || s.scaving === 99) {
            t.head = 'DRAINAGE PIPE';
          }
          if (s.scaving === 2 && s.lookjune !== true) {
            t.head = 'OLD HOUSE';
          }
          if (s.lookjune === true) {
            t.head = "ARTHUR'S PARK";
          }
          if (s.scaving === 3) {
            t.head = 'BARON & SONS';
          }
          if (s.scaving === 4) {
            t.head = 'OLD CLUBHOUSE';
          }
          if (s.scaving === 5) {
            t.head = 'WATER RESERVOIR';
          }
          if (s.scaving === 6) {
            t.head = 'TEMPLE OF YIDHRA';
          }
          if (s.scaving === 7) {
            t.head = 'MARSTON SWAMPS';
          }
          if (s.scaving === 8) {
            t.head = 'GENERAL STORE';
          }
          if (s.scaving === 9 || s.scaving === 10) {
            t.head = "PREACHER'S POND";
          }
          if (s.scaving === 11 || s.scaving === 12) {
            t.head = "IMOGEN'S BARROW";
          }
          if (s.scaving === 14) {
            t.head = 'CRYSTAL BRIDGE';
          }
          if (s.scaving === 15) {
            t.head = 'WILLIAMS STREET';
          }
          if (s.scaving === 16) {
            t.head = 'SERPENT PARK';
          }
          if (s.scaving === 17) {
            t.head = 'REDHAVEN';
          }
          if (s.scaving === 18) {
            t.head = 'RAVEN WOODS';
          }
          if (s.scaving === 19) {
            t.head = 'RED RIVER';
          }
          if (s.scaving === 20) {
            t.head = 'HAMILTON JAIL';
          }
          if (s.scaving === 25) {
            t.head = '$prosti[10]';
          }
          if (s.scaving === 30 || s.scaving === 31 || s.scaving === 32) {
            t.head = 'REDHAVEN';
          }
          if (s.scaving === 34) {
            t.head = 'WHITEHAVEN ACADEMY';
          }
          if (s.scaving === 37) {
            t.head = 'BANK OF IKAANOS';
          }
          if (s.scaving === 39) {
            t.head = "RED DEVIL'S HQ";
          }
          if (s.scaving === 40) {
            t.head = 'BELIAL GUNS';
          }
          if (s.scaving === 41 || s.scaving === 42) {
            if (s.wopos === 6) {
              t.head = "FURRY'S TAVERN";
            }
            if (s.wopos === 61) {
              t.head = 'DIVINE JUICES';
            }
          }
          if (s.scaving === 43) {
            t.head = 'The ACADEMY';
          }
          if (s.scaving === 44) {
            t.head = "Girl's dorms";
          }
          if (s.scaving === 45) {
            t.head = 'The belows';
          }
          if (s.scaving === 46 || s.scaving === 47) {
            t.head = 'KELLER HOUSE';
          }
          if (s.scaving === 48) {
            t.head = "Preacher's Hall";
          }
          if (s.scaving === 51) {
            t.head = 'Stokke Hills';
          }
          if (s.scaving === 52) {
            t.head = "Dakota's Room";
          }
          if (s.scaving === 53) {
            t.head = "Dean's Office";
          }
          if (s.scaving === 54 || s.scaving === 66) {
            t.head = 'MY HOUSE';
          }
          if (s.scaving === 55) {
            if (s.adpos <= 7) {
              t.head = 'Old assembly plant';
            } else {
              t.head = "Aimee's Goods";
            }
          }
          if (s.scaving === 56) {
            t.head = "Aimee's Goods";
          }
          if (s.scaving === 58) {
            t.head = 'cyker hall';
          }
          if (s.scaving === 59) {
            t.head = 'Highwaymen';
          }
          if (s.scaving === 60 || s.scaving === 61) {
            t.head = 'Marston swamps';
          }
          if (s.scaving === 62) {
            t.head = 'THE HOLY VIRGIN';
          }
          if (s.scaving === 63) {
            t.head = 'LECTURE ROOM';
          }
          if (s.scaving === 64) {
            t.head = 'THE CIGAR ROOM';
          }
          if (s.scaving === 65 || s.scaving === 69) {
            t.head = 'HOUSE MCCLUNG';
          }
          if (s.scaving === 67) {
            t.head = 'whitehaven';
          }
          if (s.scaving === 68) {
            t.head = 'the wetlands';
          }
          if (s.scaving === 70) {
            t.head = 'Mrs. $pcLastName';
          }
          if (s.scaving === 71) {
            t.head = 'the tillingasts';
          }
          if (s.scaving === 72) {
            t.head = 'the underworld';
          }
          if (s.scaving === 73) {
            t.head = 'Escape attempt!';
          }
          if (s.scaving === 74) {
            t.head = 'the living room';
          }
          if (s.scaving === 79) {
            t.head = 'SG Police Department';
          }
          if (s.scaving === 80) {
            t.head = 'Esterhazy Tower';
          }
          if (s.scaving === 82) {
            t.head = 'Waterside shack';
          }
          el('div', { class: 'headsign' }, () => {
            show(t.head, '_head');
            text(' ');
            if (s.scaving === 58) {
              html('<br><div class="tex16px center padd10top"><strong>FACTION HQ (CYKER)</strong></div>');
            }
          });
          include('ScavEngineTexts');
          text(' ');
          if (s.scaving === 41) {
            text(' ');
            t.bhtavern = true;
            text(' ');
            include('RanTexts');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.scaving === 99) {
            text(' ');
            image(s.imgpath + 'qpics/stokke01.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 1) {
            text(' ');
            if (s.action2 !== true) {
              image(s.imgpath + 'qpics/stokke0.jpg');
            }
            text(' ');
            if (s.action2 === true) {
              image(s.imgpath + 'qpics/stokke02.jpg');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 2) {
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              if (s.stokkespec3 !== 2 && t.waitunset !== true) {
                text(' ');
                if (s.intalk === true) {
                  text(' ');
                  image(s.imgpath + 'qpics/stokkehouse_juno.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/stokkehouse.jpg');
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Av4/campwait.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              if (s.inspecten !== true) {
                text(' ');
                image(s.imgpath + 'qpics/stokke1_0.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/stokke1_1.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              if (s.open !== true) {
                text(' ');
                if (t.inspectdoor !== true) {
                  text(' ');
                  if (s.stokkespec4 <= 3) {
                    text(' ');
                    image(s.imgpath + 'qpics/stokke1_0.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'qpics/stokke1_2.jpg');
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  include('KeyPad');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.open === true) {
                text(' ');
                image(s.imgpath + 'qpics/stokke1_2_1.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/stokke1_4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 3 && t.inspectdoor !== true) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/oldgate1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 && s.adpos2 === 0) {
              text(' ');
              image(s.imgpath + 'qpics/oldgate2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos2 === 1 && s.adpos === 1) {
              text(' ');
              if (s.open !== true) {
                text(' ');
                image(s.imgpath + 'qpics/stokke1_2.jpg');
                text(' ');
              } else {
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/oldgate3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 3 && t.inspectdoor === true) {
            text(' ');
            if (s.open !== true) {
              text(' ');
              include('KeyPad');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/stokke1_2_1.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 5) {
            text(' ');
            if (s.adpos === 0 && t.inspectdoor !== true) {
              text(' ');
              image(s.imgpath + 'Exterior/hulk1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/stokke1_2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 3) {
              text(' ');
              image(s.imgpath + 'Exterior/hulk2.jpg');
              text(' ');
            }
            text(' ');
            if (t.inspectdoor === true) {
              text(' ');
              if (s.open !== true) {
                text(' ');
                include('KeyPad');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/stokke1_2_1.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 6) {
            text(' ');
            if (s.adpos === 0 || s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/yid1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/yid2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/yidstat.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/yid3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/yid3b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6 && t.inroom !== true) {
              text(' ');
              image(s.imgpath + 'qpics/yid4.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6 && t.inroom === true) {
              text(' ');
              image(s.imgpath + 'qpics/yid5.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/yid6.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 8 || s.adpos === 12) {
              text(' ');
              image(s.imgpath + 'qpics/yid4.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 50) {
              text(' ');
              image(s.imgpath + 'qpics/yid7.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 7) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/crate.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/crate2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 8) {
            text(' ');
            image(s.imgpath + 'Interiors/business.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 9) {
            text(' ');
            image(s.imgpath + 'Exterior/pondlook.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 11) {
            text(' ');
            if (t.inspectdoor !== true && s.adpos <= 0) {
              text(' ');
              image(s.imgpath + 'qpics/door2.jpg');
              text(' ');
            }
            text(' ');
            if (t.inspectdoor === true) {
              text(' ');
              if (s.open !== true) {
                text(' ');
                include('KeyPad');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/stokke1_2_1.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              if (t.kathere === true) {
                text(' ');
                image(s.imgpath + 'qpics/barrow1kat.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/barrow1.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              if (t.kathere === true) {
                text(' ');
                image(s.imgpath + 'qpics/barrow2kat.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/barrow2.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/barrow3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 12) {
            text(' ');
            image(s.imgpath + 'Interiors/abandonedcar.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 14) {
            text(' ');
            image(s.imgpath + 'Exterior/cbridge.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 15) {
            text(' ');
            if (t.pic === 1) {
              text(' ');
              image(s.imgpath + 'qpics/pai1.jpg');
              text(' ');
            }
            text(' ');
            if (t.pic === 2) {
              text(' ');
              image(s.imgpath + 'qpics/pai2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 16) {
            text(' ');
            image(s.imgpath + 'qpics/pai3.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 18) {
            text(' ');
            if (s.adpos2 === 0) {
              text(' ');
              image(s.imgpath + 'Av6/dig.jpg');
              text(' ');
            } else {
              text(' ');
              if (s.nsfw === undefined) {
                text(' ');
                image(s.imgpath + 'Av6/dignude.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 19) {
            text(' ');
            image(s.imgpath + 'qpics/avonmore.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 20) {
            text(' ');
            if (s.adpos <= 1) {
              text(' ');
              if (t.anselhere === true) {
                text(' ');
                image(s.imgpath + 'qpics/jailansel.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/jail.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text('  ');
              image(s.imgpath + 'qpics/empris.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 3) {
              text('  ');
              image(s.imgpath + 'qpics/embro.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 21 && s.quest_aria === 3) {
            text(' ');
            image(s.imgpath + 'qpics/coraboat.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 21 && s.quest_aria !== 3) {
            text(' ');
            image(s.imgpath + 'qpics/coraboat2.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 37) {
            text(' ');
            image(s.imgpath + 'Interiors/bank.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 59) {
            text(' ');
            if (s.wopos === 3) {
              text(' ');
              image(s.imgpath + 'Exterior/highwaymen.jpg');
              text(' ');
            }
            text(' ');
            if (s.wopos === 10) {
              text(' ');
              image(s.imgpath + 'Exterior/highwaymen2.jpg');
              text(' ');
            }
            text(' ');
            if (s.wopos === 59) {
              text(' ');
              image(s.imgpath + 'Exterior/highwaymen3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.pic === 3) {
            text(' ');
            image(s.imgpath + 'qpics/cat3.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 4) {
            text(' ');
            image(s.imgpath + 'qpics/cat4.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 6) {
            text('  ');
            image(s.imgpath + 'qpics/cat4.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 9) {
            text('  ');
            image(s.imgpath + 'qpics/cat9.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 99) {
            text(' ');
            image(s.imgpath + 'Interiors/academy1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 10) {
            text('  ');
            image(s.imgpath + 'qpics/cat10.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 11) {
            text('  ');
            image(s.imgpath + 'qpics/tut1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 12) {
            text('  ');
            image(s.imgpath + 'qpics/tut2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 13) {
            text('  ');
            image(s.imgpath + 'qpics/tut3.jpg');
            text(' ');
          }
          text(' ');
          if (s.nsfw === undefined) {
            text(' ');
            if (s.pic === 14) {
              text('  ');
              image(s.imgpath + 'qpics/tut4.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 15) {
              text('  ');
              image(s.imgpath + 'qpics/tut5.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 16) {
              text('  ');
              image(s.imgpath + 'qpics/tut6.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.pic === 17) {
            text('  ');
            image(s.imgpath + 'qpics/tut7.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 18 && s.event <= 0) {
            text('  ');
            image(s.imgpath + 'qpics/tut8.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 1900) {
            text('  ');
            if (s.wopos === 6) {
              text(' ');
              image(s.imgpath + 'Interiors/tavask1b.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/tavask2b.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.pic === 19) {
            text('  ');
            image(s.imgpath + 'Interiors/tavask1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 20) {
            text('  ');
            image(s.imgpath + 'Interiors/tavask2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 21) {
            text('  ');
            if (t.anselhere === true && t.budhere === true) {
              t.gang = true;
            }
            text(' ');
            if (t.anselhere === true && s.npc.av30.state === 0) {
              t.gang = true;
            }
            text(' ');
            if (s.weatherroll <= 5 && t.gang === undefined) {
              text(' ');
              image(s.imgpath + 'Interiors/furry_val1.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/furry_val2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.pic === 22) {
            text('  ');
            if (s.weatherroll <= 5) {
              text(' ');
              image(s.imgpath + 'Interiors/furry_crawl1.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/furry_crawl2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.pic === 30) {
            text('  ');
            image(s.imgpath + 'qpics/bro1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 31) {
            text('  ');
            image(s.imgpath + 'qpics/bro2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 32) {
            text('  ');
            image(s.imgpath + 'qpics/bro3.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 33) {
            text('  ');
            image(s.imgpath + 'qpics/bro4.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 34) {
            text('  ');
            image(s.imgpath + 'qpics/bro5.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 35) {
            text('  ');
            image(s.imgpath + 'qpics/bro6.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 36) {
            text('  ');
            image(s.imgpath + 'qpics/bro7.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 37) {
            text('  ');
            image(s.imgpath + 'qpics/brosara1.jpg');
            text(' ');
            s.pic = 34;
            text(' ');
          }
          text(' ');
          if (s.pic === 38) {
            text('  ');
            image(s.imgpath + 'qpics/brosara2.jpg');
            text(' ');
            s.pic = 34;
            text(' ');
          }
          text(' ');
          if (s.pic === 39) {
            text('  ');
            image(s.imgpath + 'qpics/brotalk1.jpg');
            text(' ');
            s.pic = 34;
            text(' ');
          }
          text(' ');
          if (s.pic === 40) {
            text('  ');
            image(s.imgpath + 'qpics/brosara3.jpg');
            text(' ');
            s.pic = 34;
            text(' ');
          }
          text('  ');
          if (s.pic === 45) {
            text('  ');
            image(s.imgpath + 'qpics/mich1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 46) {
            text('  ');
            image(s.imgpath + 'qpics/mich2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 47) {
            text('  ');
            image(s.imgpath + 'qpics/mich3.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 48) {
            text('  ');
            image(s.imgpath + 'qpics/mich4.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 49) {
            text('  ');
            image(s.imgpath + 'qpics/mich5.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 50) {
            text('  ');
            image(s.imgpath + 'qpics/mich6.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 51) {
            text('  ');
            image(s.imgpath + 'qpics/mich7.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 52) {
            text('  ');
            image(s.imgpath + 'qpics/mich9.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 53) {
            text('  ');
            image(s.imgpath + 'qpics/mich10.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 54) {
            text('  ');
            image(s.imgpath + 'qpics/mich11.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 55 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/mich12.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 56 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/mich13.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 57 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/mich14.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 58 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/mich15.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 59 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/mich16.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 60 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/mich17.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 61) {
            text('  ');
            image(s.imgpath + 'qpics/mich18.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 62) {
            text('  ');
            image(s.imgpath + 'qpics/mich19.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 63) {
            text('  ');
            image(s.imgpath + 'qpics/dak1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 64) {
            text('  ');
            image(s.imgpath + 'qpics/dak2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 65) {
            text('  ');
            image(s.imgpath + 'qpics/dak3.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 66) {
            text('  ');
            if (s.aimstore[2] >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/dak5.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/dak4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.pic === 67) {
            text(' ');
            image(s.imgpath + 'Interiors/academy1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 68) {
            text('  ');
            image(s.imgpath + 'qpics/aim1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 69) {
            text('  ');
            image(s.imgpath + 'qpics/aim2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 70) {
            text('  ');
            image(s.imgpath + 'qpics/aim3.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 71) {
            text('  ');
            image(s.imgpath + 'qpics/aim4.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 72) {
            text('  ');
            image(s.imgpath + 'qpics/aim5.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 711) {
            text('  ');
            image(s.imgpath + 'qpics/aim4b.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 73) {
            text('  ');
            image(s.imgpath + 'qpics/aim6.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 74) {
            text('  ');
            image(s.imgpath + 'qpics/aim7.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 75) {
            text('  ');
            image(s.imgpath + 'qpics/aim8.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 76) {
            text('  ');
            image(s.imgpath + 'qpics/aim9.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 77) {
            text('  ');
            image(s.imgpath + 'qpics/aim10.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 78) {
            text('  ');
            image(s.imgpath + 'qpics/aim11.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 79) {
            text('  ');
            image(s.imgpath + 'qpics/aim12.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 80) {
            text('  ');
            image(s.imgpath + 'qpics/aim13.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 81 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/aim14.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 82 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/aim15.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 83 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/aim16.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 84 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/aim17.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 85 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/aim18.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 86 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'qpics/aim19.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 87) {
            text('  ');
            image(s.imgpath + 'qpics/isle1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 88) {
            text('  ');
            image(s.imgpath + 'qpics/isle2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 89) {
            text('  ');
            if (t.dunhamhere === true) {
              text(' ');
              image(s.imgpath + 'qpics/isle3dunham.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/isle3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.pic === 90) {
            text('  ');
            image(s.imgpath + 'qpics/isle4.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 91) {
            text('  ');
            image(s.imgpath + 'qpics/isle5.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 93) {
            text('  ');
            image(s.imgpath + 'qpics/swampaband1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 94 || s.pic === 95) {
            text('  ');
            image(s.imgpath + 'qpics/swampaband2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 100) {
            text('  ');
            image(s.imgpath + 'qpics/priest.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 101) {
            text('  ');
            image(s.imgpath + 'Interiors/orph3.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 102) {
            text('  ');
            image(s.imgpath + 'Interiors/sta1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 103) {
            text('  ');
            image(s.imgpath + 'Interiors/sta2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 104) {
            text('  ');
            image(s.imgpath + 'Interiors/sta3.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 105) {
            text('  ');
            image(s.imgpath + 'Interiors/sta4.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 106) {
            text('  ');
            image(s.imgpath + 'Interiors/sta5.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 107) {
            text('  ');
            image(s.imgpath + 'Interiors/sta6.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 108) {
            text('  ');
            image(s.imgpath + 'Interiors/sta7.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 109) {
            text('  ');
            image(s.imgpath + 'Interiors/sta8.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 110) {
            text('  ');
            image(s.imgpath + 'Interiors/sta9.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 111) {
            text('  ');
            image(s.imgpath + 'qpics/bro11.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 112) {
            text('  ');
            image(s.imgpath + 'qpics/bro12.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 113) {
            text('  ');
            image(s.imgpath + 'qpics/wetto1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 116) {
            text('  ');
            if (s.event <= 0) {
              text(' ');
              if (s.adpos !== 2) {
                text(' ');
                image(s.imgpath + 'Interiors/staart1.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/starpal.jpg');
                text('  ');
              }
              text(' ');
            } else {
              text(' ');
              include('GenSell');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.pic === 118) {
            text('  ');
            image(s.imgpath + 'AvRan/Av204/quest1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 119) {
            text('  ');
            image(s.imgpath + 'AvRan/Av204/quest2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 120) {
            text('  ');
            image(s.imgpath + 'Interiors/underworld1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 121) {
            text('  ');
            image(s.imgpath + 'Interiors/underworld2.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 64) {
            text('  ');
            if (t.bside === true) {
              text(' ');
              image(s.imgpath + 'qpics/bro10b.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/bro10.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.pic === 122) {
            text('  ');
            image(s.imgpath + 'Interiors/sgpddesk.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 123) {
            text('  ');
            image(s.imgpath + 'Interiors/sgpd2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 124) {
            text('  ');
            image(s.imgpath + 'qpics/aisha27.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 125) {
            text('  ');
            image(s.imgpath + 'qpics/aisha28.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 126) {
            text('  ');
            image(s.imgpath + 'qpics/aisha29.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 40 && s.event >= 1) {
            text(' ');
            include('GenBuy');
            text(' ');
          }
          text(' ');
          if (s.scaving === 58) {
            text('  ');
            image(s.imgpath + 'Interiors/cyker.jpg');
            text(' ');
          }
          text(' ');
          if (s.scaving === 73) {
            text(' ');
            if (t.girlid >= 300) {
              text(' ');
              if (t.escgood !== true) {
                text(' ');
                image(s.imgpath + 'AvGen/esc1guy.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'AvGen/esc2guy.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (t.girlid === 1 || t.girlid === 11) {
                text(' ');
                t.noran = true;
                text(' ');
              } else {
                text(' ');
                t.girlid = 'Gen';
                text(' ');
              }
              text(' ');
              if (t.escgood !== true) {
                text(' ');
                image(s.imgpath + 'Av' + t.girlid + '/esc1.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Av' + t.girlid + '/esc2.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.scaving === 82) {
            text('  ');
            image(s.imgpath + 'qpics/tuner.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.scaving === 99) {
              text(' ');
              link('Enter drainage pipe', 'Scaving', () => {
                s.scaving = 1;
                s.music = 6;
                s.break = true;
              });
              text(' ');
              link('Leave', 'Stokke');
              text(' ');
            }
            text(' ');
            if (s.scaving === 1) {
              text(' ');
              if (s.stokkespec2 !== 1 && s.action2 !== true) {
                link('Take loot', 'AdLoot', () => {
                  s.looting = 1;
                  s.stokkespec2 = 1;
                });
              }
              text(' ');
              if (s.action2 !== true) {
                link('Inspect wall', 'Scaving', () => {
                  s.action2 = true;
                });
              }
              text(' ');
              if (s.action2 === true) {
                link('Back', 'Scaving', () => {
                  s.action2 = false;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 2) {
              text(' ');
              if (s.adpos === 1 && s.stokkespec3 !== 2) {
                text(' ');
                if (s.adpos2 === 0 && s.ownjuno === 0 && s.stokkespec3 !== 1) {
                  text(' ');
                  link('Approach girl', 'Scaving', () => {
                    s.adpos2 = 1;
                    s.intalk = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos2 >= 1 && s.adpos2 <= 2) {
                  text(' ');
                  if (s.talk2 !== true) {
                    link("What's your name?", 'Scaving', () => {
                      s.adpos2 = 2;
                    });
                  }
                  text(' ');
                  if (s.talk3 !== true) {
                    link('What are you doing here?', 'Scaving', () => {
                      s.adpos2 = 3;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos2 === 3) {
                  text(' ');
                  if (t.okadd === true) {
                    text(' ');
                    link('You need a place to live?', 'Scaving', () => {
                      s.adpos2 = 4;
                      s.action10 = true;
                    });
                    text(' ');
                    link("You're coming with me!", 'Scaving', () => {
                      s.adpos2 = 4;
                      s.action10b = true;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (t.okadd !== true) {
                    html(
                      '<p class="usedpass">You need a place to live?</p><p class="usedpass">You\'re coming with me!</p>',
                    );
                  }
                  text(' ');
                  link('Free girl', 'Scaving', () => {
                    s.adpos2 = 6;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos2 === 4 && t.okadd === true) {
                  text(' ');
                  link('Add girl to household', 'Scaving', () => {
                    s.adpos2 = 5;
                  });
                  text(' ');
                }
                text('  ');
              }
              text(' ');
              if (s.stokkespec3 === 2 && s.lookjune === true) {
                text(' ');
                if (t.okadd === true) {
                  link('Add girl to household', 'Scaving', () => {
                    s.stokkespec3 = 3;
                  });
                }
                text(' ');
                s.stokkespec3 = 1;
                text(' ');
                delete s.lookjune;
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                if (s.inspecten !== true) {
                  text(' ');
                  link('Enter stairs', 'Scaving', () => {
                    s.adpos = 3;
                    s.adpos2 = 0;
                    s.showgate = true;
                  });
                  text(' ');
                  link('Inspect engravings', 'Scaving', () => {
                    s.adpos2 = 2;
                    s.inspecten = true;
                  });
                  text(' ');
                }
                text('  ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                if (s.stokkespec4 === 1) {
                  text(' ');
                  if (s.adpos2 !== 1) {
                    text(' ');
                    link('Hail bandits', 'Scaving', () => {
                      s.adpos2 = 1;
                    });
                    text(' ');
                    link('Attack bandits', 'CombatRoom', () => {
                      s.combat = 2;
                      s.stokkespec4 = 3;
                    });
                  }
                  text(' ');
                  if (s.adpos2 === 1) {
                    text(' ');
                    link('Fuck!', 'CombatRoom', () => {
                      s.combat = 2;
                      s.stokkespec4 = 3;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.stokkespec4 === 3) {
                  text(' ');
                  if (s.open !== true) {
                    text(' ');
                    if (s.adpos2 !== 3) {
                      link('Use keypad', 'Scaving', () => {
                        s.adpos2 = 3;
                      });
                    }
                    text(' ');
                    if (s.complevel >= 1) {
                      link('Attempt hacking', 'HackEngine', () => {
                        s.termlevel = 2;
                        s.hacking = 0;
                        s.string1b = 4;
                        s.string2b = 2;
                        s.string3b = 1;
                        s.string4b = 8;
                      });
                    }
                    text(' ');
                  } else {
                    text(' ');
                    link('Enter', 'Scaving', () => {
                      s.adpos = 4;
                      s.adpos2 = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                  t.goup = true;
                  text(' ');
                }
                text('  ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.stokkespec4 !== 4 && s.adpos2 === 0) {
                  link('Take loot', 'AdLoot', () => {
                    s.looting = 7;
                    s.stokkespec4 = 4;
                  });
                }
                text(' ');
                if (s.stokkespec1 !== true) {
                  text(' ');
                  if (s.adpos2 === 0) {
                    text(' ');
                    link('Inspect metal', 'Scaving', () => {
                      s.adpos2 = 1;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.adpos2 === 1) {
                    text(' ');
                    link('Take it', 'Scaving', () => {
                      s.adpos2 = 2;
                      s.stokkespec1 = true;
                      s.ownhulcparts += 1;
                    });
                    text(' ');
                    link('Leave it', 'Scaving', () => {
                      s.adpos2 = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                t.goup = true;
                text('  ');
              }
              text('  ');
            }
            text(' ');
            if (s.scaving === 3) {
              text(' ');
              if (s.adpos === 0) {
                link('Enter building', 'Scaving', () => {
                  s.adpos = 1;
                  s.break = true;
                  s.music = 5;
                  s.dooropen2 = true;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                if (s.adpos2 !== 1 && s.open !== true && s.adpos2 !== 2) {
                  link('Inspect door', 'Scaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
                if (s.adpos2 === 1 && s.open !== true) {
                  text(' ');
                  link('Use keypad', 'Scaving', () => {
                    s.adpos2 = 2;
                  });
                  text(' ');
                  if (s.open !== true && s.complevel >= 1) {
                    link('Attempt hacking', 'HackEngine', () => {
                      s.termlevel = 3;
                      s.string1b = 2;
                      s.string2b = 5;
                      s.string3b = 2;
                      s.string4b = 9;
                      s.hacking = 0;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.open === true) {
                  text(' ');
                  link('Enter', 'Scaving', () => {
                    s.adpos = 2;
                    s.adpos2 = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                if (s.wateryspec3 === 1) {
                  link('Take loot', 'AdLoot', () => {
                    s.adpos2 = 1;
                    s.looting = 8;
                  });
                }
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.scaving === 4) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Enter factory', 'Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                  s.dooropen2 = true;
                  s.break = true;
                  s.music = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 2) {
                text(' ');
                if (s.broloot === 1) {
                  link('Take loot', 'Scaving', () => {
                    s.action1 = true;
                    s.noclick = true;
                  });
                }
                text(' ');
                if (s.adpos2 !== 1) {
                  link('Inspect symbol', 'Scaving', () => {
                    s.adpos2 = 1;
                    s.event = 0;
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">Inspect symbol</p>');
                }
                text(' ');
                link('Investigate factory', 'Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.lidhealth >= 1) {
                  text(' ');
                  if (t.nomores !== true) {
                    text(' ');
                    link('Strike hatch!', 'Scaving', () => {
                      s.actions2 = 1;
                    });
                    text(' ');
                  } else {
                    html('<p class="usedpass">Strike hatch!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="usedpass">Strike hatch!</p>');
                  link('Enter cellar', 'Scaving', () => {
                    s.adpos = 5;
                    s.softstair = true;
                    s.pic = 34;
                    s.noclick = true;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                if (s.quest_bro === 3) {
                  link('Take loot', 'AdLoot', () => {
                    s.looting = 9;
                  });
                }
                text(' ');
                if (s.adpos3 === 0) {
                  link('Spend time', 'Scaving', () => {
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">Spend time</p>');
                }
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.scaving === 5) {
              text(' ');
              if (s.hulk1 === undefined) {
                text(' ');
                s.hulk1 = random(1, 9);
                text(' ');
                s.hulk2 = random(1, 9);
                text(' ');
                s.hulk3 = random(0, 9);
                text(' ');
                s.hulk4 = random(1, 9);
                text(' ');
              }
              text(' ');
              if (s.adpos === 0) {
                link('Inspect door', 'Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1 && s.open !== true) {
                text(' ');
                link('Use keypad', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                if (s.open !== true && s.complevel >= 1) {
                  link('Attempt hacking', 'HackEngine', () => {
                    s.termlevel = 2;
                    s.string1b = s.hulk1;
                    s.string2b = s.hulk2;
                    s.string3b = s.hulk3;
                    s.string4b = s.hulk4;
                    s.hacking = 0;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.open === true && s.adpos <= 2) {
                text(' ');
                link('Enter', 'Scaving', () => {
                  s.adpos = 3;
                  s.adpos2 = 0;
                  s.break = true;
                  s.music = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('Open pump lid', 'Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Poison water', 'Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 6) {
              text(' ');
              if (s.ver >= 10830) {
                text(' ');
                if (s.npc.av18.state >= 1 && s.npc.av19.state >= 1) {
                  s.nokids = true;
                }
                text(' ');
                if (s.npc.av18.state === 0 || s.npc.av19.state === 0) {
                  delete s.nokids;
                }
                text(' ');
                if (t.okadd === true) {
                  t.addok = true;
                }
                text(' ');
              } else {
                text(' ');
                if (s.is_1[1] === 0 || s.is_2[1] === 0) {
                  t.addok = true;
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 3) {
                text(' ');
                if (s.adpos !== 2 && s.quest_yid === undefined && s.nokids !== true) {
                  link('Investigate voices', 'Scaving', () => {
                    s.adpos = 2;
                  });
                }
                text(' ');
                if (s.quest_yid >= 1 && s.nokids !== true && t.addok === true) {
                  link('Children (interact)', 'Scaving', () => {
                    s.adpos = 50;
                  });
                }
                text(' ');
                if (s.adpos !== 3) {
                  link('Investigate statue', 'Scaving', () => {
                    s.adpos = 3;
                  });
                } else {
                  html('<p class="usedpass">Investigate statue</p>');
                }
                text(' ');
                if (s.quest_yid >= 1 && s.quest_yid <= 2) {
                  link('Investigate door', 'Scaving', () => {
                    s.adpos = 4;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                if (s.action2 !== true && s.action1 !== true) {
                  link('What are you doing here?', 'Scaving', () => {
                    s.adpos2 = 2;
                    s.action2 = true;
                  });
                }
                text(' ');
                if (s.adpos2 === 3 || s.adpos2 === 1) {
                  link('Return', 'Scaving', () => {
                    s.adpos = 1;
                  });
                }
                text(' ');
                if (s.adpos2 === 2) {
                  link('What gateway?', 'Scaving', () => {
                    s.adpos2 = 3;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Unlock door', 'Scaving', () => {
                  s.adpos = 5;
                  s.dooropen2 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('Enter', 'Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                if (s.action3 !== true) {
                  link('Investigate chamber', 'Scaving', () => {
                    s.action3 = true;
                    s.dooropen2 = true;
                  });
                }
                text(' ');
                if (s.action3 === true && s.action4 !== true) {
                  link('Search corpse', 'AdLoot', () => {
                    s.looting = 10;
                  });
                }
                text(' ');
                if (s.action4 === true && s.action3 === true) {
                  link('Continue through corridor', 'Scaving', () => {
                    s.adpos = 7;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('Fuck!', 'CombatRoom', () => {
                  s.combat = 105;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8 && s.abwon !== true) {
                text(' ');
                link('Continue through tunnel', 'Scaving', () => {
                  s.adpos = 12;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                if (s.adpos3 === 1) {
                  link('Leave', 'Kasey');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 50) {
                text(' ');
                if (s.action5 !== true && t.addok === true) {
                  link('Background', 'Scaving', () => {
                    s.action5 = true;
                  });
                } else {
                  html('<p class="usedpass">Background</p>');
                }
                text(' ');
                if (s.action6 !== true && s.foodstuff >= 5 && t.addok === true && s.gavewrix === undefined) {
                  link('Give rations (x5)', 'Scaving', () => {
                    s.action6 = true;
                    s.action5 = false;
                    s.gavewrix = true;
                  });
                } else {
                  html('<p class="usedpass">Give rations (x5)</p>');
                }
                text(' ');
                if (s.addkids === undefined) {
                  text(' ');
                  if (s.ver >= 10830) {
                    text(' ');
                    include('Laika');
                    text(' ');
                    include('Loden');
                    text(' ');
                    if (s.npc.av18.state === 0) {
                      text(' ');
                      link('Interact (Laika)', 'RoamAdd', () => {
                        s.c_npc = 'av18';
                      });
                      text(' ');
                    }
                    text(' ');
                    if (s.npc.av19.state === 0) {
                      text(' ');
                      link('Interact (Loden)', 'RoamAdd', () => {
                        s.c_npc = 'av19';
                      });
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.is_1[1] === 0) {
                      link('Add (Laika) to household', 'Scaving', () => {
                        s.addissid = 1;
                        s.is_1[1] = 1;
                      });
                    }
                    text(' ');
                    if (s.is_2[1] === 0) {
                      link('Add (Loden) to household', 'Scaving', () => {
                        s.addissid = 2;
                        s.is_2[1] = 1;
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  link('Wanna come live at my place?', 'Scaving', () => {
                    s.addkids = 1;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 7) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Open crate', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Take loot', 'AdLoot', () => {
                  s.looting = 11;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 8) {
              text(' ');
              if (s.booster === 1) {
                link('Donovan sent me', 'Scaving', () => {
                  s.booster = 2;
                });
              }
              text(' ');
              if (s.booster === 2) {
                link('Show me', 'Scaving', () => {
                  s.booster = 3;
                });
              }
              text(' ');
              if (s.booster >= 3) {
                text(' ');
                if (s.cash >= 1000 && s.boosters >= 1) {
                  link('Purchase DX ($1,000)', 'Scaving', () => {
                    s.ownbooster += 1;
                    s.cash -= 1000;
                    s.boosters -= 1;
                  });
                } else {
                  html('<p class="usedpass">Purchase DX ($1,000)</p>');
                }
                text(' ');
                if (s.cash >= 6 && s.foodprice <= 5) {
                  link('Purchase ration ($6)', 'Scaving', () => {
                    s.foodstuff += 1;
                    s.cash -= 6;
                  });
                } else {
                  html('<p class="usedpass">Rations (out of stock!)</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 11) {
              text(' ');
              if (s.open !== true && s.adpos === 0) {
                text(' ');
                link('Use terminal', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                if (s.open !== true && s.complevel >= 1) {
                  link('Attempt hacking', 'HackEngine', () => {
                    s.termlevel = 4;
                    s.string1b = s.barrow1;
                    s.string2b = s.barrow2;
                    s.string3b = s.barrow3;
                    s.string4b = s.barrow4;
                    s.hacking = 0;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.open === true && s.adpos === 1) {
                text(' ');
                link('Enter barrow', 'Scaving', () => {
                  s.adpos = 2;
                  s.break = true;
                  s.music = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 || s.adpos === 3 || s.adpos === 4) {
                text(' ');
                if (s.lootbarrow !== 1) {
                  link('Take loot', 'Scaving', () => {
                    s.adpos = 4;
                  });
                }
                text(' ');
                if (s.adpos2 !== 3) {
                  link('Inspect light', 'Scaving', () => {
                    s.adpos2 = 3;
                    s.adpos = 3;
                  });
                } else {
                  html('<p class="usedpass">inspect light</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 12) {
              text(' ');
              if (s.barrowspec1 === 1) {
                link('Take loot', 'Scaving', () => {
                  s.adpos = 1;
                  s.barrowspec1 = 2;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 15) {
              text(' ');
              if (s.action === 0) {
                link("Enter Mr. Pai's apartment", 'Scaving', () => {
                  s.action = 1;
                  s.dooropen1 = true;
                });
              }
              text(' ');
              if (s.action === 2) {
                link('Search room', 'Scaving', () => {
                  s.action = 3;
                });
              }
              text(' ');
              if (s.action === 3) {
                text(' ');
                if (s.action2b !== true) {
                  link('Take loot', 'Scaving', () => {
                    s.action2 = true;
                    s.take = 1;
                  });
                } else {
                  html('<p class="usedpass">Take loot</p>');
                }
                text(' ');
                if (s.action3b !== true) {
                  link('Look at paper', 'Scaving', () => {
                    s.action3 = true;
                  });
                } else {
                  html('<p class="usedpass">Look at paper</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 16) {
              text(' ');
              if (s.action <= 1) {
                text(' ');
                link('I need something for this!', 'Scaving', () => {
                  s.action = 2;
                });
                text(' ');
                link('I wish you all the best!', 'Scaving', () => {
                  s.action = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.action === 3) {
                text(' ');
                link('Take hidden cache', 'Scaving', () => {
                  s.action = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 18) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Alright', 'Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 0;
                });
                text(' ');
                link('Do it naked!', 'Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Take gold', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 19) {
              text(' ');
              link('Exit boat', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.scaving === 20) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (s.broway === undefined) {
                  link('I have a girl to pick up', 'Scaving', () => {
                    s.adpos = 1;
                  });
                } else {
                  link('Regarding my slave', 'Scaving', () => {
                    s.adpos = 8;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 && s.broname !== undefined) {
                text(' ');
                link('Continue', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('Who are you, girl?', 'Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3 && s.broway === undefined) {
                text(' ');
                link('Fatherly', 'Scaving', () => {
                  s.broway = 1;
                });
                text(' ');
                link('Ordinary', 'Scaving', () => {
                  s.broway = 2;
                });
                text(' ');
                link('Perverted', 'Scaving', () => {
                  s.broway = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.broway >= 1 && s.adpos === 3) {
                text(' ');
                link('Continue', 'Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.action2 !== true) {
                  link('Household focus', 'Scaving', () => {
                    s.action2 = true;
                    s.adpos = 5;
                  });
                } else {
                  html(
                    '<p class="usedpassfull>Intense workouts</p><</if>> <<if $action3 isnot true>>' +
                      '[[Combat focus|Scaving][$action3 to true, $adpos to 5]]<<else>><p class=" usedpassfull>' +
                      'Intense workouts</p>',
                  );
                }
                text(' ');
                if (s.action4 !== true) {
                  link('Academic focus', 'Scaving', () => {
                    s.action4 = true;
                    s.adpos = 5;
                  });
                } else {
                  html(
                    '<p class="usedpassfull>Intense workouts</p><</if>> <<if $action5 isnot true>>' +
                      '[[Fuck toy|Scaving][$action5 to true, $adpos to 5]]<<else>><p class=" usedpassfull>' +
                      'Intense workouts</p>',
                  );
                }
                text(' ');
                if (s.action6 !== true) {
                  link('Wilderness focus', 'Scaving', () => {
                    s.action6 = true;
                    s.adpos = 5;
                  });
                } else {
                  text('<p class="usedpassfull>Intense workouts</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5 || s.adpos === 8 || s.adpos === 9) {
                text(' ');
                t.out20 = true;
                text(' ');
                if (s.adpos !== 9) {
                  text(' ');
                  link("YOu'll have to stay here for awhile", 'Scaving', () => {
                    s.adpos = 9;
                  });
                  text(' ');
                  if (s.cash >= 150) {
                    if (t.okadd === true) {
                      link('Add to household', 'Scaving', () => {
                        s.adpos = 10;
                        s.noclick = true;
                      });
                    } else {
                      html('<p class="usedpass">Add to household</p>');
                    }
                  } else {
                    html('<p class="usedpass">Not enough cash ($150)!</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 21) {
              text(' ');
              link('Exit boat', 'Corazon');
              text(' ');
            }
            text(' ');
            if (s.scaving === 25) {
              text(' ');
              if (t.cracc !== true) {
                text(' ');
                if (s.round === 1) {
                  link('Continue', 'Scaving', () => {
                    s.round = 2;
                  });
                }
                text(' ');
                if (s.round === 2 && s.prostgirls >= 1) {
                  link('Next girl', 'Scaving');
                }
                text(' ');
                if (s.round === 2 && s.prostgirls <= 0) {
                  link('End', 'Scaving', () => {
                    s.round = 3;
                  });
                }
                text(' ');
              } else {
                text(' ');
                if (s.cracked !== true) {
                  link('Abort', 'Scaving', () => {
                    s.round = 3;
                    s.prostgirls = 0;
                    s.cracked = true;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.round === 3 && s.cracked !== true && s.action9 !== true) {
                text(' ');
                link('Good job!', 'Scaving', () => {
                  s.event1 = true;
                });
                text(' ');
                link('You need to improve', 'Scaving', () => {
                  s.event2 = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 30) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Encourage', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('Frighten', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 34) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Donate', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('License', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1 && s.adpos2 === 0) {
                text(' ');
                link('Sole credit', 'Scaving', () => {
                  s.adpos2 = 2;
                  s.applaud = true;
                });
                text(' ');
                link('Share credit with Caitlin', 'Scaving', () => {
                  s.adpos2 = 1;
                  s.applaud = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 37) {
              text(' ');
              if (s.action === 1) {
                text(' ');
                if (s.loan === undefined && s.credit >= 2000) {
                  link('Take loan', 'Scaving', () => {
                    s.action = 2;
                  });
                }
                text(' ');
                if (s.ver >= 10830) {
                  text(' ');
                  include('Armand');
                  text(' ');
                  if (s.npc.av21.state === 0) {
                    text(' ');
                    link('Hire Accountant', 'RoamAdd', () => {
                      s.c_npc = 'av21';
                    });
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.is_4[1] === 0) {
                    link('Hire accountant', 'IssidInt', () => {
                      s.activeissid = 4;
                      s.action = 0;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action === 2) {
                text(' ');
                link('Cancel', 'Scaving', () => {
                  s.action = 1;
                });
                text(' ');
                link('Confirm', 'Scaving', () => {
                  s.action = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.action === 5) {
                text(' ');
                link('Cancel', 'Scaving', () => {
                  s.action = 1;
                });
                text(' ');
                link('Hire!', 'Scaving', () => {
                  s.addissid = 4;
                  s.action = 1;
                  s.is_4[1] = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 39) {
              text(' ');
              if (s.quest_tut <= 5) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  s.pic = 11;
                  text(' ');
                  link('Persuade', 'Scaving', () => {
                    s.adpos = 1;
                    s.pic = 12;
                  });
                  text(' ');
                  link('Threaten!', 'Scaving', () => {
                    s.adpos = 2;
                    s.pic = 12;
                  });
                  text(' ');
                  s.adpos2 = 0;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 2) {
                text(' ');
                link('Alright!', 'Scaving', () => {
                  s.adpos = 8;
                  s.adpos2 = 1;
                  s.pic = 13;
                });
                text(' ');
                link('No thanks', 'Scaving', () => {
                  s.adpos = 5;
                  s.adpos2 = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text(' ');
                link('Start!', 'Scaving', () => {
                  s.adpos = 3;
                  s.pic = 14;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">Start!</p>');
                link('Cum!', 'Scaving', () => {
                  s.adpos = 4;
                  s.pic = 15;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Continue', 'Scaving', () => {
                  s.adpos = 5;
                  s.pic = 16;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('Fight', 'CombatRoom', () => {
                  s.quest_tut = 6;
                  s.combat = 131;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_tut >= 6) {
                text(' ');
                link('Leave', 'Marston');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 40) {
              text(' ');
              t.nogo = false;
              text(' ');
              if (s.adpos !== 1) {
                link('Browse Items', 'Scaving', () => {
                  s.adpos = 1;
                });
              } else {
                html('<p class="usedpass">Browse items</p>');
              }
              text(' ');
              link('Exit store', 'Stokke');
              text(' ');
            }
            text(' ');
            if (s.scaving === 41) {
              text(' ');
              if (s.adpos !== 1 && s.adpos2 === 0) {
                link('Ask contacts', 'Scaving', () => {
                  s.adpos = 1;
                });
              } else {
                html('<p class="usedpass">Ask contacts</p>');
              }
              text(' ');
              if (s.adpos2 !== 1 && s.cash >= 150 && t.telling !== true) {
                link('Bribe (-$150)', 'Scaving', () => {
                  s.adpos2 = 1;
                  s.cash -= 150;
                });
              } else {
                html('<p class="usedpass">Bribe (-$150)</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 43) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (s.quest_miche === 2 && t.michhere === true) {
                  text(' ');
                  link('About Miss Adrienne Keller', 'Scaving', () => {
                    s.adpos = 1;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                    s.michtalke = true;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.michtalke === true) {
                text(' ');
                if (s.adpos === 1) {
                  text(' ');
                  if (s.adpos2 === 0) {
                    link('I need access to her room', 'Scaving', () => {
                      s.adpos2 = 1;
                    });
                  } else {
                    html('<p class="usedpass">I need access to her room</p>');
                  }
                  text(' ');
                  if (s.adpos3 === 0) {
                    link('Tell me about her patron', 'Scaving', () => {
                      s.adpos3 = 1;
                    });
                  } else {
                    html('<p class="usedpass">Tell em about her patron</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 44) {
              text(' ');
              if (s.quest_miche <= 4) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link("Enter Adrienne's room", 'Scaving', () => {
                    s.adpos2 = 0;
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos2 === 0) {
                  text(' ');
                  link('Search room', 'Scaving', () => {
                    s.adpos2 = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos2 === 1) {
                  text(' ');
                  if (s.quest_miche === 3) {
                    link('Take notes', 'Scaving', () => {
                      s.quest_miche = 4;
                    });
                  }
                  text(' ');
                  if (s.action1 !== true) {
                    link('Take clothes', 'Scaving', () => {
                      s.action1 = true;
                    });
                  } else {
                    html('<p class="usedpass">Take loot</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.quest_miche === 5) {
                text(' ');
                if (s.adpos3 === 0) {
                  text(' ');
                  link('Please, continue', 'Scaving', () => {
                    s.adpos3 = 1;
                  });
                  text(' ');
                  link("Talk! Or I'll make you regret it!", 'Scaving', () => {
                    s.adpos3 = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos3 >= 1) {
                  text(' ');
                  link('Thank you!', 'Scaving', () => {
                    s.adpos3 = 3;
                  });
                  text(' ');
                  link("Now that wasn't so hard, right?", 'Scaving', () => {
                    s.adpos3 = 4;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 45) {
              text(' ');
              s.clueshow = true;
              text(' ');
              if (s.quest_miche >= 4) {
                t.clue1 = 2;
                t.settut = 210;
              }
              text(' ');
              if (s.quest_miche >= 8) {
                t.clue2 = 1;
                t.setac = 10;
              }
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Left corridor (Rooms)', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('Right corridor (The hall)', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                if (s.quest_miche === 6) {
                  text(' ');
                  if (s.adpos2 !== 1) {
                    link("We're looking for Adrienne Keller", 'Scaving', () => {
                      s.adpos2 = 1;
                    });
                  } else {
                    html('<p class="usedpass">We\'re looking for Adrienne Keller</p>');
                  }
                  text(' ');
                  if (t.bribe === true) {
                    link('Bribe (-$100)', 'Scaving', () => {
                      s.cash -= 100;
                      s.adpos2 = 2;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                if (s.quest_miche === 7) {
                  link('Enter room', 'Scaving', () => {
                    s.adpos = 3;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                if (s.quest_miche === 7) {
                  link('Take diary', 'Scaving', () => {
                    s.quest_miche = 8;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 46) {
              text(' ');
              s.clueshow = true;
              text(' ');
              t.clue1 = 2;
              t.settut = 210;
              text(' ');
              t.clue2 = 1;
              t.setac = 10;
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Ask about Adrienne', 'Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 0;
                });
                text(' ');
                t.okgo46 = true;
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                if (s.action1 !== true) {
                  link('Persuade', 'Scaving', () => {
                    s.action1 = true;
                  });
                } else {
                  html('<p class="usedpass">Persuade</p>');
                }
                text(' ');
                if (s.action2 !== true) {
                  link('Threaten', 'Scaving', () => {
                    s.action2 = true;
                  });
                } else {
                  html('<p class="usedpass">Threaten</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text('  ');
                link('No hard feelings', 'Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                t.okgo46 = true;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 47) {
              text(' ');
              if (s.adpos !== 1) {
                link('Thanks', 'Scaving', () => {
                  s.adpos = 1;
                });
              } else {
                html('<p class="usedpass">Thanks</p>');
              }
              text(' ');
            }
            text('  ');
            if (s.scaving === 48) {
              text(' ');
              if (s.quest_miche === 12) {
                text(' ');
                t.madstop = true;
                text(' ');
                if (s.adpos === 0 && s.action3 !== true) {
                  link('I need an audience', 'Scaving', () => {
                    s.action3 = true;
                  });
                }
                text(' ');
                if (s.adpos === 0 && s.action3 === true) {
                  link('Wait', 'Scaving', () => {
                    s.adpos = 1;
                  });
                }
                text(' ');
                if (s.adpos === 1) {
                  link('About Adrienne Keller', 'Scaving', () => {
                    s.adpos = 2;
                  });
                }
                text(' ');
                if (s.adpos === 2) {
                  text(' ');
                  link('Alright', 'Scaving', () => {
                    s.adpos = 0;
                    s.quest_miche = 13;
                  });
                  text(' ');
                  if (s.adpos2 !== 1) {
                    link('What if I kill you?', 'Scaving', () => {
                      s.adpos2 = 1;
                      s.action1 = true;
                    });
                  } else {
                    html('<p class="usedpass">What if I kill you?</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.quest_miche === 13) {
                text(' ');
                t.madstop = true;
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link('Offer Michelle', 'Scaving', () => {
                    s.adpos = 1;
                    s.adpos2 = 0;
                  });
                  text(' ');
                  if (s.nogamble === undefined) {
                    link('Play cards', 'Scaving', () => {
                      s.adpos = 99;
                      s.adpos2 = 0;
                    });
                  } else {
                    html('<p class="usedpass">Play cards</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos === 1) {
                  text(' ');
                  link('Continue', 'Scaving', () => {
                    s.adpos = 2;
                    s.quest_miche = 14;
                    s.stopvir = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 99) {
                  text(' ');
                  if (s.adpos2 === 0) {
                    link('Begin', 'Scaving', () => {
                      s.adpos2 = 1;
                    });
                  }
                  text(' ');
                  if (s.adpos2 === 1) {
                    link('Next round', 'Scaving', () => {
                      s.adpos2 = 2;
                    });
                  }
                  text(' ');
                  if (s.adpos2 === 2) {
                    link('Final round', 'Scaving', () => {
                      s.adpos2 = 3;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.scaving === 48 && t.madstop !== true) {
              text(' ');
              if (s.quest_catho3 === 4) {
                link('Regarding the helmet of Charlemagne', 'M3Scaving', () => {
                  s.m3scaving = 51;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.music = 1;
                  s.break = true;
                });
              }
              text(' ');
            }
            text('  ');
            if (s.scaving === 48 && t.madstop !== true) {
              text(' ');
              if (s.quest_catho3 === 5) {
                text(' ');
                if (s.cash >= 50000) {
                  link('Buy relic (-$50,000)', 'M3Scaving', () => {
                    s.m3scaving = 52;
                    s.adpos = 0;
                    s.adpos2 = 0;
                  });
                } else {
                  html('<p class="usedpass">insufficient funds ($50,000)</p>');
                }
                text(' ');
                link('Regarding christian slave', 'M3Scaving', () => {
                  s.m3scaving = 52;
                  s.adpos = 1;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 50) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link("You'll be a welcomed addition!", 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link("You'll have to work hard", 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 51) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Intervene', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('Ignore and leave', 'Stokke', () => {
                  s.aimstore[1] = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Threaten', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                if (s.cash >= 50) {
                  link("Pay Dakota's debt ($50)", 'Scaving', () => {
                    s.adpos = 3;
                  });
                } else {
                  html('<p class="usedpass">Pay cash ($50)</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Speak to Dakota', 'Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('I could help you and your sister', 'Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                if (s.adpos2 !== 1) {
                  link('Are you two alone?', 'Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">Are you two alone?</p>');
                }
                text(' ');
                if (s.adpos3 !== 1) {
                  link('Tell me about your sister', 'Scaving', () => {
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">Tell me about your sister</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos >= 5) {
                text(' ');
                if (s.adpos !== 7) {
                  link('Good luck and good bye', 'Scaving', () => {
                    s.adpos = 7;
                  });
                } else {
                  html('<p class="usedpass">Good luck and good bye</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 52) {
              text(' ');
              if (s.quest_aim >= 7 && s.quest_aim <= 51 && s.daksex >= 1 && s.adpos === 0) {
                text(' ');
                if (s.hascummed !== true && s.dakwait === undefined) {
                  link('Request sex', 'Scaving', () => {
                    s.scaving = 52;
                    s.adpos = 1;
                    s.dakwait = 1;
                  });
                } else {
                  html('<p class="usedpass">REquest sex</p>');
                }
                text(' ');
                link('Wanna come live at my place?', 'Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                t.noleave = true;
                text(' ');
                link('Begin!', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                t.noleave = true;
                text(' ');
                link('Cum!', 'Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                include('GirlCheck');
                text(' ');
                if (s.aimstore[1] >= 60) {
                  text(' ');
                  if (t.okadd === true) {
                    text(' ');
                    link('Add to household!', 'Scaving', () => {
                      s.adpos = 8;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 53) {
              text(' ');
              if (s.adpos !== 1) {
                text(' ');
                link('Confirm!', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('On second thought', 'Academy', () => {
                  s.pic = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 54) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Is everything alright?', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Let me handle this', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link("I can't help you", 'Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 55) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Enter assembly plant', 'Scaving', () => {
                  s.adpos = 1;
                });
                text('  ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Enter room', 'Scaving', () => {
                  s.adpos = 2;
                  s.dooropen2 = true;
                });
                text(' ');
                link('Continue', 'Scaving', () => {
                  s.adpos = 3;
                  s.thump = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                if (s.aimloot2 === 1) {
                  link('Investigate plaques', 'Scaving', () => {
                    s.aimloot2 = 2;
                  });
                }
                text(' ');
                if (s.aimloot === 1) {
                  link('Take loot', 'Scaving', () => {
                    s.aimloot = 2;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('Approach', 'Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
                link('Sneak (Stealth)', 'Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Approach', 'Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
                link('Attack!', 'CombatRoom', () => {
                  s.combat = 135;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('Threaten', 'Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
                link('Attack!', 'CombatRoom', () => {
                  s.combat = 135;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                if (t.aton === true) {
                  text(' ');
                  link('Attack!', 'CombatRoom', () => {
                    s.combat = 135;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Free Dakota', 'Scaving', () => {
                    s.adpos = 7;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text('  ');
                link('Compensation? (monetary)', 'Scaving', () => {
                  s.adpos = 11;
                });
                text(' ');
                link('Happy to help!', 'Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 56) {
              text(' ');
              if (s.adpos <= 2) {
                text(' ');
                if (s.action1 !== true) {
                  link('Socialize (Dakota)', 'Scaving', () => {
                    s.action1 = true;
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">Socialize (Dakota)</p>');
                }
                text(' ');
                if (s.action2 !== true) {
                  link('Socialize (Guys)', 'Scaving', () => {
                    s.action2 = true;
                    s.adpos = 2;
                  });
                } else {
                  html('<p class="usedpass">Socialize (Guys)</p>');
                }
                text(' ');
                if (s.action1 === true) {
                  link('Court (Dakota)', 'Scaving', () => {
                    s.adpos = 4;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.chance >= 1) {
                  text(' ');
                  link('Go upstairs', 'Scaving', () => {
                    s.adpos = 5;
                    s.softstair = true;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Continue', 'Scaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('Start sex', 'Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                html('<p class="usedpass">Start sex</p>');
                link('Cum!', 'Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('Do this again?', 'Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
                link('Thanks', 'Scaving', () => {
                  s.adpos = 9;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 57) {
              text(' ');
            }
            text(' ');
            if (s.scaving === 59) {
              text(' ');
              if (t.pass === true) {
                text(' ');
                if (s.wopos === 3) {
                  text(' ');
                  link('Continue', 'West');
                  text(' ');
                }
                text(' ');
                if (s.wopos === 10) {
                  text(' ');
                  link('Continue', 'Marston');
                  text(' ');
                }
                text(' ');
                if (s.wopos === 59) {
                  text(' ');
                  link('Continue', 'Marston');
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.wopos === 3) {
                  text(' ');
                  link('Pay $50', 'West', () => {
                    s.cash -= 50;
                  });
                  text(' ');
                }
                text(' ');
                if (s.wopos === 10) {
                  text(' ');
                  link('Pay $40', 'Marston', () => {
                    s.cash -= 40;
                  });
                  text(' ');
                }
                text(' ');
                if (s.wopos === 59) {
                  text(' ');
                  link('Pay $60', 'Marston', () => {
                    s.cash -= 60;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              link('Attack!', 'CombatRoom');
              text(' ');
            }
            text(' ');
            if (s.scaving === 60) {
              text(' ');
              if (s.adpos === 0) {
                link('Enter', 'Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Enter vault', 'Scaving', () => {
                  s.adpos = 3;
                  s.adpos2 = -1;
                });
                text(' ');
                link('Enter room', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 && s.swamploot1 === 1) {
                text(' ');
                link('Take loot', 'Scaving', () => {
                  s.swamploot1 = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                if (s.adpos2 === -1) {
                  text(' ');
                  if (s.chance >= 1) {
                    text(' ');
                    link('Continue', 'Scaving', () => {
                      s.adpos2 = 0;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.chance <= 0) {
                    html('<p class="usedpass">Enter vault</p>');
                    link('Try again!', 'Scaving', () => {
                      s.adpos2 = -1;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos2 !== 2 && s.adpos2 !== -1) {
                  text(' ');
                  if (s.adpos2 <= 0) {
                    link('Investigate room', 'Scaving', () => {
                      s.adpos2 = 1;
                    });
                  } else {
                    html('<p class="usedpass">Investigate room</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos2 >= 1 && s.ownidol1 === undefined) {
                  text(' ');
                  if (s.adpos2 === 1 && s.quest_bro === 9) {
                    link('Investigate writings', 'Scaving', () => {
                      s.adpos2 = 2;
                    });
                  }
                  text(' ');
                  if (s.adpos2 === 2) {
                    link('Copy writings', 'Scaving', () => {
                      s.adpos2 = 3;
                      s.take = 1;
                      s.ownidol1 = 1;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 61) {
              text(' ');
              s.clueshow = true;
              text(' ');
              t.settut = 222;
              text(' ');
              if (s.swamploot2 === 2) {
                t.clue2 = 5;
              }
              text(' ');
              if (s.adpos === 0) {
                link('Enter building', 'Scaving', () => {
                  s.dooropen1 = true;
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                link('Search rooms', 'Scaving', () => {
                  s.adpos = 2;
                });
              }
              text(' ');
              if (s.adpos === 2 && s.swamploot2 === 1 && t.nofind !== true) {
                text(' ');
                link('Take incense burner', 'Scaving', () => {
                  s.take = 1;
                  s.swamploot2 = 2;
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 62) {
              text(' ');
              s.clueshow = true;
              text(' ');
              t.settut = 222;
              text(' ');
              if (s.swamploot2 >= 2) {
                t.clue2 = 5;
              }
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Ask about incense burner', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('I found it in an abandoned house', 'Scaving', () => {
                  s.adpos = 2;
                  s.swamploot2 = 3;
                });
                text(' ');
                link("It's been in my family for ages", 'Scaving', () => {
                  s.adpos = 3;
                  s.swamploot2 = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3 || s.adpos === 2) {
                text(' ');
                link("I'll keep it", 'Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
                link('Offer burner (gift)', 'Scaving', () => {
                  s.adpos = 6;
                  s.take = 1;
                });
                text(' ');
                link('Offer burner (money)', 'Scaving', () => {
                  s.adpos = 5;
                  s.removebutt = true;
                  s.cash += 500;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 63) {
              text(' ');
              if (s.quest_bro === 8) {
                text(' ');
                link('Ask about Joseph (bribe, -$100)', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                if (s.adpos !== 2) {
                  link('Ask about Joseph (Manipulate)', 'Scaving', () => {
                    s.adpos = 2;
                  });
                } else {
                  html('<p class="usedpass">Ask about Joseph (Manipulate)</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 64) {
              text(' ');
              if (s.adpos === 0) {
                link('Show copy', 'Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Found it in Marston Swamps', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('Found it in an old library', 'Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 65) {
              text(' ');
              if (s.adpos === 0) {
                link('Knock on door', 'Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Present yourself (politely)', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('Present yourself (charm)', 'Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 || s.adpos === 3) {
                text(' ');
                link('Show copy', 'Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.adpos2 !== 1 && s.action1 !== true) {
                  link('What is this?', 'Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">What is this?</p>');
                }
                text(' ');
                if (s.adpos2 !== 2 && s.action2 !== true) {
                  link('Did you know Joseph?', 'Scaving', () => {
                    s.adpos2 = 2;
                  });
                } else {
                  html('<p class="usedpass">Did you know Joseph?</p>');
                }
                text(' ');
                if (s.adpos2 !== 3 && s.action3 !== true) {
                  link("What's your story?", 'Scaving', () => {
                    s.adpos2 = 3;
                  });
                } else {
                  html('<p class="usedpass">What\'s your story?</p>');
                }
                text(' ');
                if (s.action1 === true) {
                  link('Alright, deal!', 'Scaving', () => {
                    s.adpos = 5;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link("I'll be waiting", 'Scaving', () => {
                  s.quest_bro = 12;
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 66) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link("Let's hear it!", 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">let\'s hear it!</p>');
                link('Great job! (polite)', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('Great job! (charm)', 'Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 || s.adpos === 3) {
                text(' ');
                if (s.adpos2 !== 1) {
                  link('Join expedition?', 'Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">Join expedition?</p>');
                }
                text(' ');
                if (s.adpos3 !== 1 && s.action1 !== true) {
                  link('Payment?', 'Scaving', () => {
                    s.adpos3 = 1;
                  });
                }
                text(' ');
                if (s.adpos3 === 1) {
                  text(' ');
                  link('Reveal location', 'Scaving', () => {
                    s.adpos3 = 2;
                  });
                  text(' ');
                  if (s.cash >= 1000) {
                    link('Pay $1,000', 'Scaving', () => {
                      s.adpos3 = 3;
                      s.cash -= 1000;
                    });
                  } else {
                    html('<p class="usedpass">Pay $1,000</p>');
                  }
                  text(' ');
                  link("There's not gonna be any money!", 'Scaving', () => {
                    s.adpos3 = 4;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 67) {
              text(' ');
              s.clueshow = true;
              text(' ');
              t.settut = 224;
              text(' ');
              if (s.atlow === 3) {
                t.clue1 = 2;
              }
              text(' ');
              if (s.adpos <= 3) {
                text(' ');
                if (s.action1 !== true) {
                  link("I'm looking for Mr. Atlow", 'Scaving', () => {
                    s.adpos = 1;
                  });
                }
                text(' ');
                if (s.action1 === true) {
                  text(' ');
                  if (s.action2 !== true) {
                    link('When did he disappear?', 'Scaving', () => {
                      s.adpos = 2;
                    });
                  } else {
                    html('<p class="usedpass">When did he disappear?</p>');
                  }
                  text(' ');
                  if (s.action3 !== true) {
                    link('Any strange visitors?', 'Scaving', () => {
                      s.adpos = 3;
                    });
                  } else {
                    html('<p class="usedpass">Any strange visitors?</p>');
                  }
                  text(' ');
                  if (s.action1 === true) {
                    link('Need access to room', 'Scaving', () => {
                      s.adpos = 4;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.mcpower >= 10 || s.chance >= 1) {
                  link('Continue', 'Scaving', () => {
                    s.adpos = 6;
                  });
                }
                text(' ');
                if (s.mcpower <= 9 && s.chance <= 0) {
                  link('Bribe ($50)', 'Scaving', () => {
                    s.adpos = 5;
                    s.cash -= 50;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                link('Continue', 'Scaving', () => {
                  s.adpos = 6;
                });
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('Search room', 'Scaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('Take letter', 'Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 68) {
              html('<p class="usedpass">Enter (WIP)</p>');
            }
            text(' ');
            if (s.scaving === 69) {
              text(' ');
              if (s.event <= 0) {
                text(' ');
                link('Sell artifacts', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_rpal === 1) {
                text(' ');
                link('Show palace hieroglyphs', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 71) {
              text(' ');
              if (s.urchready === undefined) {
                text(' ');
                if (s.adpos === 0 && s.urchready === undefined) {
                  text(' ');
                  link('What happened?', 'Scaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 1) {
                  text(' ');
                  if (s.adpos2 !== 1) {
                    link('Not much we can do about it', 'Scaving', () => {
                      s.adpos2 = 1;
                    });
                  } else {
                    html('<p class="usedpass">Not much we can do about it</p>');
                  }
                  text(' ');
                  link('Live at my place?', 'Scaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                  link('Stupid cunt! Be gone!', 'Scaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.urchready === 1 && t.noadd !== true) {
                text(' ');
                s.adpos = 2;
                text(' ');
                link('Add to household', 'Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 72) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Continue', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Enter', 'Maps', () => {
                  s.wopos = 73;
                  s.dooropen2 = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 74) {
              text(' ');
              if (s.adpos === -1) {
                text(' ');
                link('Continue', 'Scaving', () => {
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('oral sex', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('vaginal sex', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                if (s.adpos === 1 || s.adpos === 2) {
                  text(' ');
                  link('Continue (hard!)', 'Scaving', () => {
                    s.adpos2 = 1;
                  });
                  text(' ');
                  link('continue (normal)', 'Scaving', () => {
                    s.adpos2 = 2;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos2 >= 1) {
                text(' ');
                if (s.adpos === 1) {
                  text(' ');
                  link('Cum (deepthroat)', 'Scaving', () => {
                    s.adpos = 3;
                    s.adpos2 = 1;
                  });
                  text(' ');
                  link('Cum (mouth)', 'Scaving', () => {
                    s.adpos = 3;
                    s.adpos2 = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 2) {
                  text(' ');
                  link('Cum!', 'Scaving', () => {
                    s.adpos = 3;
                    s.adpos2 = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('Continue', 'Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 78) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Anal', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('Vaginal', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1 && s.adpos2 === 0) {
                text(' ');
                link('Cum!', 'Scaving', () => {
                  s.adpos2 = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 79) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Mission completed', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Mission completed</p>');
                link('Alright!', 'Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 80) {
              text(' ');
              if (s.adpos === 0) {
                link('Go to penthouse', 'Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                link('Break through door', 'Scaving', () => {
                  s.adpos = 2;
                });
              }
              text(' ');
              if (s.adpos >= 2) {
                text(' ');
                if (s.quest_ai === 14) {
                  html('<p class="usedpass">Break through door</p>');
                  link('Declare enslavement', 'Scaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                  link('Set them free', 'Scaving', () => {
                    s.adpos = 4;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (s.quest_ai !== 16) {
                    text(' ');
                    if (s.amirloot4 === 0) {
                      if (t.okadd === true) {
                        link('Add Aisha to household', 'Scaving', () => {
                          s.adpos = 6;
                        });
                      } else {
                        html('<p class="usedpass">Household full!</p>');
                      }
                    }
                    text(' ');
                    if (t.okadd === true && s.amirloot5 === 0) {
                      if (t.okadd === true) {
                        link('Add girl to household', 'Scaving', () => {
                          s.adpos = 7;
                        });
                      } else {
                        html('<p class="usedpass">Household full!</p>');
                      }
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.amirloot3 === 0 && s.adpos >= 2) {
                link('Take loot', 'Scaving', () => {
                  s.adpos = 5;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 82) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Hail the man', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('Attack!', 'CombatRoom', () => {
                  s.combat = 169;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Hail the man</p>');
                link('Attack!', 'CombatRoom', () => {
                  s.combat = 169;
                });
                text(' ');
                link('Withdraw (cancel bounty)', 'Docks', () => {
                  s.tuner = 99;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.scaving === 1 && s.action2 !== true) {
              link('Return', 'Stokke', () => {
                s.break = true;
                s.music = 1;
              });
            }
            text(' ');
            if (s.scaving === 2) {
              text(' ');
              if (s.adpos === 1 && s.adpos2 !== 3 && s.adpos2 !== 4) {
                text(' ');
                if (t.returned !== true) {
                  link('Enter building', 'Scaving', () => {
                    s.adpos = 2;
                    s.adpos2 = 0;
                    s.stepsin = true;
                    s.intalk = false;
                    s.break = true;
                    s.music = 5;
                  });
                }
                text(' ');
                link('Leave', 'Stokke');
                text(' ');
              }
              text(' ');
              if (s.inspecten === true) {
                text(' ');
                action('Back', () => {
                  text(' ');
                  goto('Scaving');
                  text(' ');
                  delete s.inspecten;
                  text(' ');
                  s.adpos2 = 0;
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (s.inspecten !== true && s.adpos === 2) {
                text(' ');
                link('Leave building', 'Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 0;
                  s.music = 1;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3 && s.stokkespec4 >= 3) {
                t.goup = true;
              }
              text(' ');
              if (t.goup === true) {
                text(' ');
                link('Return to ground level', 'Scaving', () => {
                  s.adpos = 2;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 3) {
              text(' ');
              if (s.adpos === 0) {
                link('Leave', 'Watery');
              }
              text(' ');
              if (t.inspectdoor === true) {
                link('Back', 'Scaving', () => {
                  s.adpos2 = 0;
                });
              }
              text(' ');
              if (s.adpos >= 1 && t.inspectdoor !== true) {
                link('Exit building', 'Watery', () => {
                  s.music = 2;
                  s.break = true;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 4) {
              text(' ');
              if (s.adpos >= 5) {
                link('Return upstairs', 'Scaving', () => {
                  s.adpos = 2;
                  s.action3 = true;
                  s.pic = 31;
                  s.adpos2 = 0;
                });
              }
              text(' ');
              if (s.adpos <= 4) {
                link('Leave', 'Stokke', () => {
                  s.break = true;
                  s.music = 1;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 5) {
              text(' ');
              link('Leave', 'Kasey', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 6) {
              text(' ');
              if (s.adpos <= 5 && s.adpos !== 2) {
                text(' ');
                link('Leave', 'Kasey', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 50) {
                text(' ');
                link('Back', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_yid === 3 && s.adpos >= 4 && s.adpos !== 7 && s.adpos !== 50) {
                text(' ');
                link('Return to surface', 'Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 7 || s.scaving === 8) {
              text(' ');
              link('Leave', 'Marston');
              text(' ');
            }
            text(' ');
            if (s.scaving === 9 || s.scaving === 10) {
              text(' ');
              link('Return', 'Pond');
              text(' ');
            }
            text(' ');
            if (s.scaving === 12 || s.scaving === 13) {
              text(' ');
              link('Leave', 'Barrow');
              text(' ');
            }
            text(' ');
            if (s.scaving === 11) {
              text(' ');
              link('Leave', 'Barrow', () => {
                s.break = true;
                s.music = 13;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 14 || t.out20 === true) {
              text(' ');
              if (s.action1 === true) {
                text(' ');
                link('Leave', 'Red');
                text(' ');
              } else {
                text(' ');
                link('Leave', 'Hamilton');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 15) {
              text(' ');
              if (s.oldmonk === 3 || s.action === 0) {
                link('Leave', 'Docks');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 16 && s.action >= 2) {
              text(' ');
              link('Leave', 'Kasey');
              text(' ');
            }
            text(' ');
            if (s.scaving === 17 && s.chance >= 1) {
              text(' ');
              link('Back', 'Red');
              text(' ');
            }
            text(' ');
            if (s.scaving === 17 && s.chance <= 0) {
              text(' ');
              link('Back', 'CombatRoom');
              text(' ');
            }
            text(' ');
            if (s.scaving === 18 && s.adpos === 2) {
              text(' ');
              link('Back', 'Crows');
              text(' ');
            }
            text(' ');
            if (s.scaving === 22 || s.scaving === 23) {
              text(' ');
              link('Back', 'Corazon');
              text(' ');
            }
            text(' ');
            if (s.scaving === 25 && s.round === 3) {
              text(' ');
              action('Return', () => {
                text(' ');
                goto('Home');
                text(' ');
                s.cash += s.toti;
                text(' ');
                delete s.toti;
                text(' ');
                delete s.totgain;
                text(' ');
                delete s.tips;
                text(' ');
                delete s.cracked;
                text(' ');
                delete s.prostgirls;
                text(' ');
                delete s.prostgirls2;
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 30 || s.scaving === 31 || s.scaving === 32) {
              text(' ');
              if (s.adpos >= 1 || s.scaving === 31 || s.scaving === 32) {
                text(' ');
                link('Leave', 'Home');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos2 >= 1 && s.scaving === 34) {
              link('Leave', 'Whitehaven');
            }
            text(' ');
            if (s.scaving === 37) {
              text(' ');
              if (s.quest_armand >= 7 && s.quest_armand <= 9 && t.armandhere !== true) {
                text(' ');
                link('investigate vault', 'M2Scaving', () => {
                  s.adpos = 0;
                  s.m2scaving = 48;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_armand === 13) {
                text(' ');
                link('about the heist', 'M2Scaving', () => {
                  s.adpos = 0;
                  s.m2scaving = 51;
                });
                text(' ');
              }
              text(' ');
              link('Leave', 'Heights');
              text(' ');
            }
            text(' ');
            if (s.scaving === 40) {
              text(' ');
              if (s.beltask1 === 1) {
                if (s.ownknife >= 20) {
                  action('Deliver x20 knives', () => {
                    goto('Scaving');
                    s.cash += 2000;
                    s.deliv = 1;
                    s.removebutt = true;
                    s.ownknife -= 20;
                    delete s.beltask1;
                  });
                } else {
                  html('<p class="usedpass">Deliver x20 knives</p>');
                }
              }
              text(' ');
              if (s.beltask2 === 1) {
                if (s.ownsword >= 10) {
                  action('Deliver x10 swords', () => {
                    goto('Scaving');
                    s.cash += 2000;
                    s.removebutt = true;
                    s.ownsword -= 10;
                    delete s.beltask2;
                    s.deliv = 2;
                  });
                } else {
                  html('<p class="usedpass">Deliver x10 swords</p>');
                }
              }
              text(' ');
              if (s.beltask3 === 1) {
                if (s.owncrossbow >= 20) {
                  action('Deliver x20 crossbows', () => {
                    goto('Scaving');
                    s.cash += 2400;
                    s.removebutt = true;
                    s.owncrossbow -= 20;
                    delete s.beltask3;
                    s.deliv = 3;
                  });
                } else {
                  html('<p class="usedpass">Deliver x20 crossbows</p>');
                }
              }
              text(' ');
              if (s.beltask4 >= 1) {
                text(' ');
                if (s.beltask4 === 1) {
                  if (s.ownpistol >= 25) {
                    action('Deliver x25 pistols', () => {
                      goto('Scaving');
                      s.removebutt = true;
                      s.adpos = 3;
                      s.ownpistol -= 25;
                    });
                  } else {
                    html('<p class="usedpass">Deliver x25 pistols</p>');
                  }
                }
                text(' ');
              }
              text(' ');
              if (
                s.beltask1 === undefined &&
                s.beltask2 === undefined &&
                s.beltask3 === undefined &&
                s.beltask4 === undefined
              ) {
                text(' ');
                if (s.adpos !== 2) {
                  link('Any more jobs?', 'Scaving', () => {
                    s.adpos = 2;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 41 || s.scaving === 42) {
              text(' ');
              if (s.wopos === 6) {
                link('Back', 'Furrys');
              }
              text(' ');
              if (s.wopos === 61) {
                link('Back', 'Juices');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 43) {
              text(' ');
              if (s.adpos === 0 || s.quest_miche === 3) {
                text(' ');
                action('back', () => {
                  text(' ');
                  goto('Academy');
                  text(' ');
                  delete s.michtalke;
                  text(' ');
                  delete s.adpos;
                  text(' ');
                  delete s.adpos2;
                  text(' ');
                  delete s.adpos3;
                  text(' ');
                  delete s.taye;
                  text(' ');
                  delete s.taye2;
                  text(' ');
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 44) {
              text(' ');
              if (s.quest_miche === 4) {
                link('Leave room', 'Scaving', () => {
                  s.quest_miche = 5;
                });
              }
              text(' ');
              if (s.quest_miche === 6) {
                link('Leave dorms', 'Whitehaven');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 45 && t.bribe !== true && s.quest_miche !== 8) {
              text(' ');
              if (s.adpos >= 1) {
                link('Back to Hallway', 'Scaving', () => {
                  s.adpos = 0;
                });
              }
              text(' ');
              if (s.adpos === 0) {
                link('Exit The Belows', 'Whitehaven', () => {
                  s.music = 1;
                  s.break = true;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 46) {
              text(' ');
              if (s.action1 === true && s.action2 === true && s.adpos === 1) {
                link('Leave', 'Scaving', () => {
                  s.scaving = 47;
                  s.adpos = 0;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 && s.scaving === 47) {
              t.okgo47 = true;
            }
            text(' ');
            if (t.okgo47 === true || t.okgo46 === true) {
              text(' ');
              link('Leave', 'Heights');
              text(' ');
            }
            text(' ');
            if (s.scaving === 48) {
              text(' ');
              if (s.quest_miche === 13 || s.quest_miche === 14 || t.again === true) {
                t.mich_go = true;
              }
              text(' ');
              if (t.mich_go === true && s.adpos === 0) {
                text(' ');
                link('Faction overview', 'Factions', () => {
                  s.activefac = 6;
                });
                text(' ');
                link('Leave', 'Pond', () => {
                  s.break = true;
                  s.music = 13;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 50 && s.adpos >= 1) {
              text(' ');
              if (s.ver >= 10830) {
                text(' ');
                link('Leave', 'Pond');
                text(' ');
              } else {
                text(' ');
                link('Leave', 'IssidInt', () => {
                  s.activeissid = 11;
                  s.pic = 0;
                  s.action = 0;
                  s.return = 'Pond';
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 51 && s.adpos >= 6) {
              text(' ');
              link('Leave', 'Stokke');
              text(' ');
            }
            text(' ');
            if (s.scaving === 52 && t.noleave !== true) {
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('Back', 'Scaving', () => {
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              } else {
                text(' ');
                link('Back', 'Aig', () => {
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 53) {
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Leave', 'Whitehaven', () => {
                  s.pic = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 54) {
              text(' ');
              if (s.adpos >= 2) {
                text(' ');
                link('Leave', 'Red', () => {
                  s.pic = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 55) {
              text(' ');
              if (s.adpos <= 1 || s.adpos === 7) {
                link('Leave', 'Stokke', () => {
                  s.break = true;
                  s.music = 1;
                });
              }
              text(' ');
              if (s.adpos === 2) {
                link('Leave room', 'Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos >= 9 && s.adpos !== 12) {
                link('Leave', 'Aig', () => {
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              }
              text(' ');
              if (s.adpos === 12) {
                link('Leave', 'Stokke', () => {
                  s.music = 1;
                  s.break = true;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 56) {
              text(' ');
              if (s.action1 === true && s.action2 === true && s.adpos <= 2) {
                t.leaveok = true;
              }
              text(' ');
              if (s.adpos === 3 || s.adpos >= 7 || t.leaveok === true) {
                text(' ');
                link('Leave party', 'Stokke');
                text(' ');
              }
              text(' ');
              if (s.action10 !== true && s.adpos <= 2) {
                text(' ');
                if (s.cash >= 1000) {
                  link('Give lavish present ($1000)', 'Scaving', () => {
                    s.adpos = -2;
                  });
                }
                text(' ');
                if (s.cash >= 150) {
                  link('Give small present ($150)', 'Scaving', () => {
                    s.adpos = -1;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 57) {
              text(' ');
              if (s.wopos === 3) {
                text(' ');
                link('Return', 'Red');
                text(' ');
              }
              text(' ');
              if (s.wopos === 60) {
                text(' ');
                link('Return', 'Watery');
                text(' ');
              }
              text(' ');
              if (s.wopos === 92) {
                text(' ');
                link('Return', 'Heights');
                text(' ');
              }
              text(' ');
              if (s.wopos === 105) {
                text(' ');
                link('Return', 'Pond');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 58) {
              text(' ');
              link('Faction overview', 'Factions', () => {
                s.activefac = 3;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 59) {
              text(' ');
              if (s.wopos === 3) {
                text(' ');
                link('Return', 'Red');
                text(' ');
              }
              text(' ');
              if (s.wopos === 10) {
                text(' ');
                link('Return', 'West');
                text(' ');
              }
              text(' ');
              if (s.wopos === 59) {
                text(' ');
                link('Return', 'Swamps');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 60) {
              text(' ');
              if (s.adpos === 0 || s.adpos === 1) {
                text(' ');
                link('Leave', 'Swamps', () => {
                  s.music = 1;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('Go back', 'Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 3) {
                text(' ');
                link('Go back', 'Scaving', () => {
                  s.adpos = 1;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.scaving === 61) {
              text(' ');
              link('Leave', 'Swamps', () => {
                s.music = 1;
                s.break = true;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 62 && s.adpos >= 4) {
              text(' ');
              link('Return', 'Church');
              text(' ');
            }
            text(' ');
            if (s.scaving === 63 && s.quest_bro === 9) {
              text(' ');
              link('Return', 'Orphan');
              text(' ');
            }
            text(' ');
            if (s.scaving === 64 && s.quest_bro === 11) {
              text(' ');
              link('Return', 'HisSoc');
              text(' ');
            }
            text(' ');
            if (s.scaving === 65 && s.quest_bro === 12) {
              text(' ');
              link('LEave', 'Crows');
              text(' ');
            }
            text(' ');
            if (s.scaving === 66 && s.quest_bro === 15) {
              text(' ');
              link('Leave', 'Red');
              text(' ');
            }
            text(' ');
            if (s.scaving === 67 && s.atlow === 3) {
              text(' ');
              link('Leave', 'Whitehaven');
              text(' ');
            }
            text(' ');
            if (s.scaving === 68) {
              text(' ');
              link('Leave', 'Swamps');
              text(' ');
            }
            text(' ');
            if (s.scaving === 69) {
              text(' ');
              link('Leave', 'Crows');
              text(' ');
            }
            text(' ');
            if (s.scaving === 70) {
              text(' ');
              link('Back', 'WInt');
              text(' ');
            }
            text(' ');
            if (s.scaving === 71 && s.adpos >= 2) {
              text(' ');
              link('Return', 'Red');
              text(' ');
            }
            text(' ');
            if (s.scaving === 72 && s.adpos === 0) {
              text(' ');
              link('Return', 'Stokke');
              text(' ');
            }
            text(' ');
            if (s.scaving === 73 && s.adpos === 1) {
              text(' ');
              link('Return', 'Autosave2');
              text(' ');
            }
            text(' ');
            if (s.scaving === 78 && s.adpos2 === 1) {
              text(' ');
              include('ResetAllValues');
              text(' ');
              t.interactno = true;
              text(' ');
              link('Return', 'IssidInt', () => {
                s.pic = 0;
                s.adpos = 0;
                s.adpos2 = 0;
                s.activeissid = 3;
              });
              text(' ');
            }
            text(' ');
            if (s.scaving === 79 && s.quest_ai === 14) {
              text(' ');
              link('Leave', 'Hamilton');
              text(' ');
            }
            text(' ');
            if (s.scaving === 80 && s.adpos >= 3 && s.quest_ai >= 15) {
              text(' ');
              link('Leave', 'Crows');
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (s.scaving !== 78 && t.interactno !== true && t.escaping !== true) {
              text(' ');
              if (s.clueshow === undefined) {
                text(' ');
                if (s.scaving !== 25) {
                  text(' ');
                  include('InteractStart');
                  text(' ');
                } else {
                  html('<br><br>');
                  el('div', { class: 'ecobox' }, () => {
                    el('div', { class: 'padd30left tex15px left' }, () => {
                      el('div', { class: 'row' }, () => {
                        html(
                          '<div class="econame"> <strong>WORKING GIRLS:</strong><br> <strong>TONIGHT\'S GAINS:</strong><br>' +
                            " <strong>TONIGHT'S TIPS:</strong><br> </div>",
                        );
                        el('div', { class: 'econr' }, () => {
                          show(s.prostgirls2, '$prostgirls2');
                          html('<br> $');
                          show(s.totgain, '$totgain');
                          html('<br> $');
                          show(s.tips, '$tips');
                        });
                      });
                    });
                  });
                }
                text(' ');
              } else {
                text(' ');
                include('Clues');
                text(' ');
              }
              text(' ');
            }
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
        s.removebutt = false;
      });
    });
  });
}
