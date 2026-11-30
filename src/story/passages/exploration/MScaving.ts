// Migrated from Twine passage "MScaving" (tags: menu gray no-transition nobr).
import { action, el, goto, html, image, include, link, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'MScaving', tags: ['menu', 'gray', 'no-transition', 'nobr'] };

export default function p_MScaving() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          text(' ');
          if (s.mscaving === 24 || s.mscaving === 25) {
            text(' ');
            include('NewLoad');
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            if (s.mscaving === 1) {
              text('the living room');
            }
            text(' ');
            if (s.mscaving === 2) {
              text('Drenner village');
            }
            text(' ');
            if (s.mscaving === 3) {
              html(
                'house carozza <br><div class="tex16px center padd10top"><strong>FACTION HQ (CAROZZA)</strong></div>' +
                  '<div class="tex6px"><br></div>',
              );
            }
            text(' ');
            if (s.mscaving === 4 || s.mscaving === 5) {
              text('divine juices');
            }
            text(' ');
            if (s.mscaving === 6 || s.mscaving === 8) {
              text('BALTOR HOTEL');
            }
            text(' ');
            if (s.mscaving === 7) {
              text("Haruki's store");
            }
            text(' ');
            if (s.mscaving === 9) {
              text('Hunt research');
            }
            text(' ');
            if (s.mscaving === 10) {
              text('Burakumin Ichi ');
              t.nogo = true;
            }
            text(' ');
            if (s.mscaving === 11) {
              text('LIVING ROOM');
            }
            text(' ');
            if (s.mscaving === 12 || s.mscaving === 13) {
              text('winton town house');
            }
            text(' ');
            if (s.mscaving === 14) {
              text("magistrate's office");
            }
            text(' ');
            if (s.mscaving === 15 || s.mscaving === 17 || s.mscaving === 19) {
              text('tumbleweed ave.');
            }
            text(' ');
            if (s.mscaving === 16) {
              text('Abandoned buildings');
            }
            text(' ');
            if (s.mscaving === 18) {
              text('Stokke court house');
            }
            text(' ');
            if (s.mscaving === 20) {
              text('The yard');
            }
            text(' ');
            if (s.mscaving === 21) {
              text('Palace gates');
            }
            text(' ');
            if (s.mscaving === 22) {
              text('Oakton house');
            }
            text(' ');
            if (s.mscaving === 23) {
              text("Caitlin's clinic");
            }
            text(' ');
            if (s.mscaving === 24) {
              text('The café');
            }
            text(' ');
            if (s.mscaving === 25) {
              text('The restaurant');
            }
            text(' ');
            if (s.mscaving === 26) {
              text('The ICe household');
            }
            text(' ');
            if (s.mscaving === 27) {
              text('The backyard');
            }
            text(' ');
            if (s.mscaving === 28) {
              text("Rosita's room");
            }
            text(' ');
            if (s.mscaving === 29) {
              text("Furry's room");
            }
            text(' ');
            if (s.mscaving === 30) {
              text('Harbor Park');
            }
            text(' ');
            if (s.mscaving === 31) {
              html('Hanging out <br><div class="tex5px"><br></div>');
              el('div', { class: 'tex15px' }, () => {
                text('(');
                show(s.hangname, '$hangname');
                text(')');
              });
            }
            text(' ');
            if (s.mscaving === 34) {
              text('The boardwalks');
              t.nogo = true;
            }
            text(' ');
            if (s.mscaving === 35) {
              text("magistrate's office");
              t.nogo = true;
            }
            text(' ');
            if (s.mscaving === 36) {
              text('Scrapper tom');
              t.nogo = true;
            }
            text(' ');
            if (s.mscaving === 37) {
              text("Piker's pond");
              t.nogo = true;
            }
            text(' ');
            if (s.mscaving === 38) {
              text("Cole's Canyon");
              t.nogo = true;
            }
            text(' ');
            if (s.mscaving === 39) {
              text('Lower Decks');
              t.nogo = true;
            }
            text(' ');
            if (s.mscaving === 40) {
              text('Droid Bar');
              t.nogo = true;
            }
            text(' ');
            if (s.mscaving === 41) {
              text('Depths of Darkmere');
              t.nogo = true;
            }
            text(' ');
            if (s.mscaving === 42) {
              text('Slave chambers');
              t.nogo = true;
            }
            text(' ');
            if (s.mscaving === 43) {
              text('Ambush!');
              t.nogo = true;
            }
            text(' ');
            if (
              s.mscaving === 44 ||
              s.mscaving === 46 ||
              s.mscaving === 47 ||
              s.mscaving === 50 ||
              s.mscaving === 52 ||
              s.mscaving === 55 ||
              s.mscaving === 56 ||
              s.mscaving === 58 ||
              s.mscaving === 63 ||
              s.mscaving === 1004 ||
              s.mscaving === 70 ||
              s.mscaving === 80 ||
              s.mscaving === 1005 ||
              s.mscaving === 1006 ||
              s.mscaving === 1007 ||
              s.mscaving === 1008
            ) {
              text('the office');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text(' ');
            if (s.mscaving === 45) {
              text("Rambler's Cliff");
            }
            text(' ');
            if (s.mscaving === 48 || s.mscaving === 62) {
              text('Republic palace');
              t.nogo = true;
            }
            text(' ');
            if (s.mscaving === 49 || s.mscaving === 59 || s.mscaving === 60 || s.mscaving === 61) {
              text('USS Seneca');
              t.nogo = true;
              t.nomenu = true;
            }
            text(' ');
            if (s.mscaving === 51) {
              text("Furry's office");
              t.nogo = true;
              t.nomenu = true;
            }
            text(' ');
            if (s.mscaving === 53) {
              text('Ancient tomb');
              t.nogo = true;
              t.nomenu = true;
            }
            text(' ');
            if (s.mscaving === 54 || s.mscaving === 57) {
              text('The palace');
              t.nogo = true;
              t.nomenu = true;
            }
            text(' ');
            if (s.mscaving === 64) {
              text('Barrow Woods');
              t.nogo = true;
              t.nomenu = true;
            }
            text(' ');
            if (s.mscaving === 65) {
              text("Furry's Stable");
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text(' ');
            if (s.mscaving === 66 || s.mscaving === 67) {
              text('Zapin fields');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text(' ');
            if (s.mscaving === 68 || s.mscaving === 71 || s.mscaving === 73) {
              text('Golden Dragon');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text(' ');
            if (s.mscaving === 69) {
              text('Blaylock house');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text(' ');
            if (s.mscaving === 72) {
              text('Historical Society');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text(' ');
            if (s.mscaving === 74) {
              text('The academy');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text(' ');
            if (s.mscaving === 76) {
              text('Dajin Gardens');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text(' ');
            if (s.mscaving === 77) {
              text('Old bunker');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text(' ');
            if (s.mscaving === 78) {
              text('Sentinel Hill');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
              if (s.oldone4 === 19) {
                text(' ');
                if (s.riteday <= 0 && s.daycount >= 200) {
                  t.prow = true;
                }
              }
            }
            text(' ');
            if (s.mscaving === 79) {
              text("Cob's homestead");
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text('  ');
            if (s.mscaving === 1002) {
              text('Marston Swamp Fort');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text('  ');
            if (s.mscaving === 1003) {
              t.display = s.faction.viking.standing;
              if (s.aesss1 >= 1) {
                t.display += s.aesss1;
              }
              text('Odensborg');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
              html('<br><div class="tex6px"><br></div>');
              el('div', { class: 'tex15px' }, () => {
                html('<strong>Standing:</strong> ');
                show(t.display, '_display');
              });
            }
            text('  ');
            if (s.mscaving === 1009) {
              text("Preacher's Hall");
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
            text('  ');
            if (s.mscaving === 1010) {
              text('the iron chapel');
              t.nogo = true;
              t.nomenu = true;
              t.nointer = true;
            }
          });
          include('MScavingTexts');
          text(' ');
          if (s.mscaving === 999) {
            text(' ');
            include('Che');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 22 || s.mscaving === 23) {
            text(' ');
            include('InvEngine');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 34) {
            text(' ');
            t.boardwalk = true;
            text(' ');
            include('RanTexts');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.mscaving === 1002) {
            text(' ');
            image(s.imgpath + 'qpics/cera103.jpg');
            text(' ');
          }
          text('  ');
          if (s.mscaving === 1003) {
            text(' ');
            if (t.npc.sex === 0) {
              text(' ');
              if (t.valkyria === true) {
                text(' ');
                image(s.imgpath + 'qpics/aes3b.jpg');
                text(' ');
              } else {
                text(' ');
                if (s.nsfw === undefined) {
                  text(' ');
                  image(s.imgpath + 'qpics/aes3.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/aes4.jpg');
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.mscaving === 1004 || s.mscaving === 1008) {
            text(' ');
            image(s.imgpath + 'Exterior/zapin.jpg');
            text(' ');
          }
          text('  ');
          if (s.mscaving === 1005 || s.mscaving === 1006) {
            text(' ');
            image(s.imgpath + 'Exterior/kahsend.jpg');
            text(' ');
          }
          text('  ');
          if (s.mscaving === 1007) {
            text(' ');
            image(s.imgpath + 'Exterior/loc_kahill.jpg');
            text(' ');
          }
          text('  ');
          if (s.mscaving === 1009 && s.nsfw === undefined) {
            text(' ');
            image(s.imgpath + 'Interiors/doorvirgins.jpg');
            text(' ');
          }
          text('  ');
          if (s.mscaving === 1010) {
            text(' ');
            image(s.imgpath + 'Interiors/ironorder.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 22) {
            text(' ');
            if (s.event === 0) {
              text(' ');
              image(s.imgpath + 'Av6/roaming3.jpg');
              text(' ');
            } else {
              text(' ');
              include('InvEngine2');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 23) {
            text(' ');
            if (s.event === 0) {
              text(' ');
              image(s.imgpath + 'Av13/clin' + s.inve.cat.main + '.jpg');
              text(' ');
            } else {
              text(' ');
              include('InvEngine2');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.nsfw === undefined) {
            text(' ');
            if (s.mpic === 1) {
              text(' ');
              image(s.imgpath + 'Issids/Is1/sex1.jpg');
              text(' ');
            }
            text(' ');
            if (s.mpic === 2) {
              text(' ');
              image(s.imgpath + 'Issids/Is1/sex2.jpg');
              text(' ');
            }
            text(' ');
            if (s.mpic === 3) {
              text(' ');
              image(s.imgpath + 'Issids/Is1/sex3.jpg');
              text(' ');
            }
            text(' ');
            if (s.mpic === 4) {
              text('  ');
              image(s.imgpath + 'Issids/Is1/sex4.jpg');
              text(' ');
            }
            text(' ');
            if (s.mpic === 5) {
              text('  ');
              image(s.imgpath + 'Issids/Is1/sex5.jpg');
              text(' ');
            }
            text(' ');
            if (s.mpic === 6) {
              text('  ');
              image(s.imgpath + 'Issids/Is1/sex6.jpg');
              text(' ');
            }
            text(' ');
            if (s.mpic === 7) {
              text('  ');
              image(s.imgpath + 'Issids/Is1/sex7.jpg');
              text(' ');
            }
            text(' ');
            if (s.mpic === 8) {
              text('  ');
              image(s.imgpath + 'Issids/Is1/sex8.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mpic === 10) {
            text(' ');
            image(s.imgpath + 'Exterior/drenner.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 11) {
            text(' ');
            image(s.imgpath + 'Exterior/drennermeat.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 12) {
            text(' ');
            image(s.imgpath + 'Exterior/drennerskin.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 13) {
            text(' ');
            image(s.imgpath + 'Exterior/drennerskin.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 14) {
            text(' ');
            image(s.imgpath + 'Exterior/carozza.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 15) {
            text(' ');
            image(s.imgpath + 'qpics/baltor1.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 16) {
            text(' ');
            image(s.imgpath + 'qpics/baltor2.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 17) {
            text(' ');
            image(s.imgpath + 'qpics/baltor3.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 18) {
            text(' ');
            image(s.imgpath + 'qpics/baltor4.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 19) {
            text(' ');
            image(s.imgpath + 'qpics/baltor5.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 20) {
            text(' ');
            image(s.imgpath + 'Interiors/raistore2.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 9 && s.adpos <= 2) {
            text(' ');
            if (s.adpos === 0) {
              text('  ');
              image(s.imgpath + 'Interiors/hunt3.jpg');
              text(' ');
              if (s.mpic === 20) {
                text(' ');
                image(s.imgpath + 'Interiors/raistore2.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              include('KeyPad3');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 9 && s.adpos >= 3 && s.adpos !== 8) {
            text(' ');
            if (s.mpic === 21) {
              text('  ');
              image(s.imgpath + 'Interiors/hunt4.jpg');
              text(' ');
            }
            text(' ');
            if (s.mpic === 22) {
              text('  ');
              image(s.imgpath + 'Interiors/hunt5.jpg');
              text(' ');
            }
            text(' ');
            if (s.mpic === 23) {
              text('  ');
              image(s.imgpath + 'Interiors/hunt6.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 9 && s.adpos === 8) {
            text(' ');
            include('KeyPad3');
            text(' ');
          }
          text(' ');
          if (s.mpic === 24) {
            text('  ');
            image(s.imgpath + 'Interiors/hunt7.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 25) {
            text('  ');
            image(s.imgpath + 'Interiors/hunt8.jpg');
            text(' ');
          }
          text(' ');
          if (s.event <= 0 && s.mscaving === 10) {
            text('  ');
            if (s.inve.bura.main === 0) {
              text(' ');
              image(s.imgpath + 'Exterior/bura1.jpg');
              text(' ');
            }
            text(' ');
            if (s.inve.bura.main === 1) {
              text(' ');
              image(s.imgpath + 'Exterior/bura1.jpg');
              text(' ');
            }
            text(' ');
            if (s.inve.bura.main >= 2) {
              text(' ');
              image(s.imgpath + 'Exterior/bura1.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 10 && s.event >= 1) {
            text(' ');
            include('InvEngine2');
            text(' ');
          }
          text(' ');
          if (s.mpic === 26) {
            text('  ');
            image(s.imgpath + 'Interiors/elin1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 122 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'Issids/Is3/presex.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 123 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'Issids/Is3/vag1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 124 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'Issids/Is3/vag2.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 125 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'Issids/Is3/anal1.jpg');
            text(' ');
          }
          text(' ');
          if (s.pic === 126 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'Issids/Is3/anal2.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 12 || s.mscaving === 13) {
            text('  ');
            image(s.imgpath + 'qpics/winton1.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 14) {
            text('  ');
            image(s.imgpath + 'Interiors/townmagistrate.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 27) {
            text('  ');
            image(s.imgpath + 'qpics/aisha1.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 28) {
            text('  ');
            image(s.imgpath + 'qpics/aisha2.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 29) {
            text('  ');
            image(s.imgpath + 'qpics/aisha3.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 293) {
            text('  ');
            image(s.imgpath + 'qpics/aisha3b.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 30) {
            text('  ');
            image(s.imgpath + 'qpics/aisha4.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 31) {
            text('  ');
            image(s.imgpath + 'qpics/aisha5.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 32) {
            text('  ');
            image(s.imgpath + 'qpics/aisha6.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 33) {
            text('  ');
            image(s.imgpath + 'qpics/aisha7.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 34) {
            text('  ');
            image(s.imgpath + 'qpics/aisha8.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 35) {
            text('  ');
            image(s.imgpath + 'qpics/aisha9.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 36) {
            text('  ');
            image(s.imgpath + 'qpics/aisha10.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 37) {
            text('  ');
            image(s.imgpath + 'qpics/aisha11.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 38) {
            text('  ');
            image(s.imgpath + 'qpics/aisha12.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 39) {
            text('  ');
            image(s.imgpath + 'qpics/aisha13.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 21) {
            text('  ');
            image(s.imgpath + 'Exterior/palacegate.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 24) {
            text('  ');
            t.wpic = t.npc.actnpc;
            text(' ');
            t.wpic += 1;
            text(' ');
            if (t.npc !== undefined && t.npc.raanaFirstTitan === true) {
              html(' <img src="setup.raanaLaraScenePicV16119(&quot;wcaf.jpg&quot;, &quot;AvGen/wcaf.jpg&quot;)"> ');
            } else if (t.wpic === 1 || t.wpic === 6 || t.wpic === 16) {
              text(' ');
              image(s.imgpath + 'Av' + t.wpic + '/wcaf.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'AvGen/wcaf.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 25) {
            text('  ');
            t.wpic = t.npc.actnpc;
            text(' ');
            t.wpic += 1;
            text(' ');
            if (t.wpic === 1 || t.wpic === 16) {
              text(' ');
              image(s.imgpath + 'Av' + t.wpic + '/wdine.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'AvGen/wdine.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 28) {
            text('  ');
            image(s.imgpath + 'Interiors/rositadone.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 29) {
            text('  ');
            image(s.imgpath + 'Interiors/meetfurry.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 31) {
            text('   ');
            if (s.hanger <= 17) {
              text(' ');
              if (t.npc.wear === 'naked' || t.npc.wear === 'harness' || t.npc.wear === 'harness') {
                text(' ');
                image(s.imgpath + 'Av' + t.npc.girlid + '/hangout_nude' + '.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Av' + t.npc.girlid + '/hangout' + '.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.hanger === 30) {
              text(' ');
              image(s.imgpath + 'Interiors/hangav' + s.hanger + '.jpg');
              text(' ');
            }
            text(' ');
            if (s.hanger === 36) {
              text(' ');
              if (s.npc.av36.age <= 14) {
                text(' ');
                image(s.imgpath + 'Av36/actyoung1.jpg');
                text(' ');
              } else {
                text(' ');
                if (s.pic === 12) {
                  text(' ');
                  image(s.imgpath + 'Av36/bath.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Av36/actadult1.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.mpic === 40) {
            text('  ');
            image(s.imgpath + 'qpics/rosita1.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 41) {
            text('  ');
            image(s.imgpath + 'qpics/rosita2.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 42) {
            text('  ');
            image(s.imgpath + 'qpics/rosita3.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 43) {
            text('  ');
            image(s.imgpath + 'qpics/cyber1.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 44) {
            text('  ');
            image(s.imgpath + 'qpics/cyber2.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 45) {
            text('  ');
            image(s.imgpath + 'qpics/cyber3.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 46) {
            text('  ');
            image(s.imgpath + 'qpics/rosita4.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 47) {
            text('  ');
            image(s.imgpath + 'Av27/rpg.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 48) {
            text('  ');
            image(s.imgpath + 'Av27/rpg2.jpg');
            text(' ');
          }
          text(' ');
          if (s.mpic === 49 && s.nsfw === undefined) {
            text('  ');
            image(s.imgpath + 'Av25/adele.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 34) {
            text(' ');
            image(s.imgpath + 'Exterior/bpic' + t.bpic + '.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 35) {
            text(' ');
            if (t.magpic === undefined) {
              text(' ');
              image(s.imgpath + 'Interiors/redsmag.jpg');
              text(' ');
            } else if (t.magpic === 1) {
              text(' ');
              image(s.imgpath + 'Interiors/redsmagtalk.jpg');
              text(' ');
            } else if (t.magpic === 2) {
              text(' ');
              image(s.imgpath + 'Interiors/redsmagtalk2.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/redsmag.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 36) {
            text(' ');
            if (t.magpic === undefined) {
              text(' ');
              image(s.imgpath + 'qpics/reds0.jpg');
              text(' ');
            } else if (t.magpic === 1) {
              text(' ');
              image(s.imgpath + 'qpics/reds1.jpg');
              text(' ');
            } else if (t.magpic === 2) {
              text(' ');
              image(s.imgpath + 'qpics/reds2.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/reds0.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 37) {
            text(' ');
            image(s.imgpath + 'qpics/reds3.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 38) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'Exterior/adora1.jpg');
              text(' ');
            } else if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'Exterior/adora2.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/adora3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 39) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/skye1.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/skye2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 40) {
            text(' ');
            if (s.skye_disp === 1) {
              text(' ');
              image(s.imgpath + 'qpics/skye3.jpg');
              text(' ');
            } else if (s.skye_disp === 2) {
              text(' ');
              image(s.imgpath + 'qpics/skye4.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/skye5.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 41) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/skye6.jpg');
              text(' ');
            } else if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/skye7.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/skye8.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.ariapic >= 0) {
            text('  ');
            image(s.imgpath + 'Av11/arias' + t.ariapic + '.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 43) {
            text('  ');
            image(s.imgpath + 'qpics/ezra.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 44) {
            text('  ');
            image(s.imgpath + 'qpics/aria1.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 45) {
            text('  ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'Exterior/rambler.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aria2b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/aria2c.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 46) {
            text('  ');
            image(s.imgpath + 'qpics/aria2.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 47) {
            text('  ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aria3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aria4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 48) {
            text(' ');
            if (s.adpos <= 2) {
              text(' ');
              image(s.imgpath + 'qpics/aria6.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/aria6a.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 1) {
                text(' ');
                image(s.imgpath + 'qpics/aria6b.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 2) {
                text(' ');
                image(s.imgpath + 'qpics/aria6c.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/aria7.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos2 >= 1) {
                text(' ');
                image(s.imgpath + 'qpics/aria7b.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 6 || s.adpos === 12) {
              text(' ');
              include('KeyPad3');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text('  ');
              image(s.imgpath + 'qpics/aria8.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7 || s.adpos === 8) {
              text('  ');
              image(s.imgpath + 'qpics/aria8b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9 || s.adpos === 10) {
              text('  ');
              image(s.imgpath + 'qpics/aria8d.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 11) {
              text('  ');
              image(s.imgpath + 'qpics/aria8e.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 13) {
              text('  ');
              image(s.imgpath + 'qpics/aria9.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 14 && t.comshow !== true) {
              text('  ');
              image(s.imgpath + 'qpics/aria9b.jpg');
              text(' ');
            }
            text(' ');
            if (t.comshow === true) {
              text('  ');
              image(s.imgpath + 'qpics/aria9c.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 16 && s.action10 !== true) {
              text('  ');
              image(s.imgpath + 'qpics/aria6a.jpg');
              text(' ');
            }
            text(' ');
            if (t.stgood === true) {
              text('  ');
              image(s.imgpath + 'qpics/aria6a.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 16 && s.action10 === true) {
              text('  ');
              image(s.imgpath + 'qpics/aria9d.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 49) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aria10b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              if (s.adpos2 === 1) {
                text(' ');
                image(s.imgpath + 'qpics/aria10a.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 2) {
                text(' ');
                image(s.imgpath + 'qpics/aria10b.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 3) {
                text(' ');
                image(s.imgpath + 'qpics/aria10c.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 4) {
                text(' ');
                image(s.imgpath + 'qpics/aria10d.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/aria10e.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              include('KeyPad3');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/aria10f.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/aria10g.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 50) {
            text(' ');
            if (t.skyhere === true) {
              text(' ');
              image(s.imgpath + 'qpics/aria11.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/aria11b.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 51) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'Interiors/meetfurry.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/borsow1.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 52) {
            text(' ');
            image(s.imgpath + 'Av41/tattoos.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 53) {
            text(' ');
            if (s.adpos <= 1) {
              text(' ');
              image(s.imgpath + 'qpics/borsow2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2 && s.adpos !== 4) {
              text(' ');
              image(s.imgpath + 'qpics/borsow3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/borsow4.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 54) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aria12a.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aria12b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/aria12.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/aria12c.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'Interiors/rpalace.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aria13b.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 2) {
              text(' ');
              image(s.imgpath + 'qpics/aria13c.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 3) {
              text(' ');
              image(s.imgpath + 'qpics/aria13d.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 4) {
              text(' ');
              image(s.imgpath + 'qpics/aria13e.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 5) {
              text(' ');
              image(s.imgpath + 'qpics/aria13f.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 6) {
              text(' ');
              image(s.imgpath + 'qpics/aria13g.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 66) {
              text(' ');
              image(s.imgpath + 'qpics/aria13h.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 7) {
              text(' ');
              image(s.imgpath + 'qpics/aria13i.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 8) {
              text(' ');
              image(s.imgpath + 'qpics/aria13j.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 9) {
              text(' ');
              image(s.imgpath + 'qpics/aria13k.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 10) {
              text(' ');
              image(s.imgpath + 'qpics/aria13l.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 11) {
              text(' ');
              image(s.imgpath + 'qpics/aria13m.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 12) {
              text(' ');
              image(s.imgpath + 'qpics/aria13n.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 13) {
              text(' ');
              image(s.imgpath + 'qpics/aria6a.jpg');
              text(' ');
            }
            text(' ');
            if (t.ariapics === 14) {
              text(' ');
              image(s.imgpath + 'qpics/aria13o.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 55) {
            text(' ');
            image(s.imgpath + 'qpics/lanc.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 56) {
            text(' ');
            for (t.cha of values(s.npc)) {
              text(' ');
              if (t.cha.girlid === 213) {
                text(' ');
                if (t.cha.wear === 'naked' || t.cha.wear === 'harness' || t.cha.wear === 'harness2') {
                  text(' ');
                  t.nudearizona = true;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.nudearizona !== true) {
              text(' ');
              image(s.imgpath + 'qpics/arizona1.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/arizona1b.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 57) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aria14.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aria14b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2 || s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/aria14c.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text('  ');
              image(s.imgpath + 'qpics/aria14cc.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text('  ');
              image(s.imgpath + 'qpics/aria14d.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text('  ');
              image(s.imgpath + 'qpics/aria14e.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text('  ');
              image(s.imgpath + 'qpics/aria14f.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text('  ');
              image(s.imgpath + 'qpics/aria14g.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 9) {
              text('  ');
              if (s.adpos3 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/aria14h.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/aria14i.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 58) {
            text(' ');
            image(s.imgpath + 'qpics/ariatalk.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 60) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/aria17.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/aria17b.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aria17c.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              include('KeyPad3');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/aria17c.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/aria17d.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/aria17e.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/aria17f.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 61) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aria17g.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text('  ');
              image(s.imgpath + 'qpics/aria17h.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text('  ');
              image(s.imgpath + 'qpics/aria17i.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 62) {
            text(' ');
            if (s.adpos <= 1) {
              text(' ');
              image(s.imgpath + 'qpics/aria18.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/aria18b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/aria18c.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 63) {
            text(' ');
            if (s.npc.av44.wear === 'naked' || s.npc.av44.wear === 'harness' || s.npc.av44.wear === 'harness2') {
              text(' ');
              image(s.imgpath + 'qpics/iona.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/iona2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 64) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/iona3.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 && s.chance >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/iona4.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 && s.chance <= 0) {
              text(' ');
              image(s.imgpath + 'qpics/iona5.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 65) {
            text(' ');
            if (t.npc !== undefined) {
              text(' ');
              if (t.npc.girlid === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/furrysell_g1.jpg');
                text(' ');
              } else if (t.npc.girlid === 44) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  image(s.imgpath + 'Interiors/furrysell_g44.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Interiors/furrysell_g44b.jpg');
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/furrysell.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/furrysell.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 66) {
            text(' ');
            if (s.adpos2 === 0) {
              text(' ');
              image(s.imgpath + 'qpics/averil1.jpg');
              text(' ');
            } else if (s.adpos2 === 1) {
              text(' ');
              if (s.nsfw === undefined) {
                text(' ');
                image(s.imgpath + 'qpics/averil2.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos2 === 2) {
              text(' ');
              image(s.imgpath + 'qpics/averil3.jpg');
              text(' ');
            } else {
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 67) {
            text(' ');
            image(s.imgpath + 'qpics/averil4.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 68) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_1.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_2.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 2) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_3.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_3b.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 69) {
            text(' ');
            if (s.adpos <= 2) {
              text(' ');
              if (t.nichere === true) {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_4nic.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_4.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_4wait.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 4 && s.action11 !== true) {
              text(' ');
              if (t.nichere === true) {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_4backnic.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_4back.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 4 && s.action11 === true) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_4b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 5) {
              text('  ');
              image(s.imgpath + 'qpics/oldone4_4b.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 6) {
              text('  ');
              image(s.imgpath + 'qpics/oldone4_4c.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_4_cultat.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 8) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_4d.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 70) {
            text(' ');
            image(s.imgpath + 'qpics/oldone4_5.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 71) {
            text(' ');
            if (s.adpos2 === 0) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_6.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_6b.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 72) {
            text(' ');
            image(s.imgpath + 'qpics/oldone4_7.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 73) {
            text(' ');
            image(s.imgpath + 'qpics/oldone4_7b.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 74) {
            text(' ');
            image(s.imgpath + 'qpics/oldone4_7c.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 76) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_10.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_10b.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 77) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_11door.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              include('KeyPad3');
            }
            text(' ');
            if (s.adpos === 2) {
              text(' ');
              if (t.plaq !== true) {
                text(' ');
                if (t.nichere === true) {
                  text(' ');
                  image(s.imgpath + 'qpics/oldone4_11nic.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/oldone4_11.jpg');
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_11spec.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 3) {
              image(s.imgpath + 'qpics/oldone4_11b.jpg');
            }
            text(' ');
            if (s.adpos === 4) {
              image(s.imgpath + 'qpics/oldone4_11c.jpg');
            }
            text(' ');
            if (s.adpos === 5) {
              image(s.imgpath + 'qpics/oldone4_11d.jpg');
            }
            text(' ');
            if (s.adpos === 6) {
              image(s.imgpath + 'qpics/oldone4_11e.jpg');
            }
            text(' ');
            if (s.adpos >= 7) {
              image(s.imgpath + 'qpics/oldone4_11f.jpg');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 78) {
            text(' ');
            if (t.prow !== true) {
              text(' ');
              image(s.imgpath + 'Exterior/sentinel.jpg');
              text(' ');
            } else {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                image(s.imgpath + 'Exterior/loc_raven.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 3) {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_12.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_12b.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_12d.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_12e.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                image(s.imgpath + 'qpics/oldone4_12f.jpg');
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text(' ');
                if (t.nichere === true) {
                  text(' ');
                  image(s.imgpath + 'qpics/oldone4_12endnic.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/oldone4_12end.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.mscaving === 79) {
            text(' ');
            image(s.imgpath + 'Exterior/cobs.jpg');
            text(' ');
          }
          text(' ');
          if (s.mscaving === 80) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_13.jpg');
              text(' ');
            }
            text(' ');
            if (s.adpos >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/oldone4_13b.jpg');
              text(' ');
            }
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.mscaving === 1) {
              text(' ');
              if (s.adpos === -1) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('oral sex', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('vaginal sex', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                if (s.adpos === 1 || s.adpos === 2) {
                  text(' ');
                  link('Continue (hard!)', 'MScaving', () => {
                    s.adpos2 = 1;
                  });
                  text(' ');
                  link('continue (normal)', 'MScaving', () => {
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
                  link('Cum (deepthroat)', 'MScaving', () => {
                    s.adpos = 3;
                    s.adpos2 = 1;
                  });
                  text(' ');
                  link('Cum (mouth)', 'MScaving', () => {
                    s.adpos = 3;
                    s.adpos2 = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 2) {
                  text(' ');
                  link('Cum!', 'MScaving', () => {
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
                link('Continue', 'MScaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 2) {
              text(' ');
              link('Jobs and Rumors', 'MScaving', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 3) {
              text(' ');
              if (s.faction.ikaanos.control <= 39) {
                text(' ');
                link('Assault mansion!', 'Carozza', () => {
                  s.combat = 145;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 4) {
              text(' ');
              if (s.quest_ring <= 2) {
                text(' ');
                if (s.action12 !== true) {
                  link('Threaten', 'MScaving', () => {
                    s.adpos = 1;
                    s.action12 = true;
                  });
                } else {
                  html('<p class="usedpass">Threaten</p>');
                }
                text(' ');
                if (s.action13 !== true) {
                  link('Bribe ($300)', 'MScaving', () => {
                    s.adpos = 2;
                    s.action13 = true;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 5) {
              text(' ');
              link('Ask discretely about ring', 'MScaving', () => {
                s.adpos = 0;
                s.mscaving = 4;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 6) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Enter', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 8) {
                text(' ');
                if (s.quest_ring === 3) {
                  link('Ask around about Mr. Watts', 'MScaving', () => {
                    s.adpos = 8;
                  });
                }
                text(' ');
                if (s.quest_ring === 4) {
                  link('Continue', 'MScaving', () => {
                    s.adpos = 2;
                  });
                }
                text(' ');
                if (s.quest_ring === 6) {
                  link('Approach girl', 'MScaving', () => {
                    s.adpos = 9;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                if (s.adpos2 !== 1) {
                  link('Present yourself', 'MScaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">Present yourself</p>');
                }
                text(' ');
                link('Ask about ring', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                if (s.chance >= 1) {
                  text(' ');
                  link('Alright, thanks.', 'MScaving', () => {
                    s.adpos = 4;
                  });
                  text(' ');
                }
                text(' ');
                if (s.chance <= 0) {
                  text(' ');
                  link('Threaten!', 'MScaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                  link('Bribe ($500)', 'MScaving', () => {
                    s.adpos = 6;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                if (s.chance >= 1) {
                  text(' ');
                  link('Alright, thanks', 'MScaving', () => {
                    s.adpos = 4;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Bribe ($500)', 'MScaving', () => {
                    s.adpos = 6;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 4 || s.adpos === 6) {
                html('<p class="usedpass">Alright, thanks</p><p class="usedpass">Bribe ($500)</p>');
                link('Attack punks!', 'CombatRoom', () => {
                  s.combat = 147;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('Return downstairs', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9 && s.action6 !== true) {
                text(' ');
                link('Ask about ring', 'MScaving', () => {
                  s.action6 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9 && s.action6 === true) {
                html('<p class="usedpass">Ask about ring</p>');
                link('Sorry, house is full!', 'MScaving', () => {
                  s.adpos = 10;
                });
                text(' ');
                if (t.blockadd === undefined) {
                  text(' ');
                  if (t.okadd === true) {
                    link('Add to household', 'MScaving', () => {
                      s.adpos = 11;
                    });
                  } else {
                    html('<p class="usedpass">Add to household</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 8) {
              text(' ');
              if (t.blockadd === undefined) {
                text(' ');
                if (t.okadd === true) {
                  link('Add to household', 'MScaving', () => {
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">Household full!</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 9) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (s.open !== true) {
                  text(' ');
                  link('Try keypad', 'MScaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                  if (s.complevel >= 1) {
                    link('Attempt hacking', 'HackEngine', () => {
                      s.termlevel = 5;
                      s.hacking = 0;
                      s.string1b = s.mairan1;
                      s.string2b = s.mairan2;
                      s.string3b = s.mairan3;
                      s.string4b = s.mairan4;
                      s.returnpas = 1;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.open === true && s.adpos <= 2) {
                text(' ');
                link('Enter', 'MScaving', () => {
                  s.adpos = 3;
                  s.break = true;
                  s.music = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('Continue through corridor', 'MScaving', () => {
                  s.adpos = 4;
                  s.open = false;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.quest_mai !== 5) {
                  html('<p class="usedpass">Continue through corridor</p>');
                  link('Hide!', 'MScaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                  link('Rush and intercept!', 'MScaving', () => {
                    s.adpos = 6;
                  });
                  text(' ');
                }
                text(' ');
                if (s.quest_mai === 5) {
                  text(' ');
                  link('Continue', 'MScaving', () => {
                    s.adpos = 7;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5 && s.chance >= 1) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (t.fight === true) {
                text(' ');
                link('Fight!', 'CombatRoom', () => {
                  s.combat = 148;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                if (s.open !== true) {
                  text(' ');
                  link('Try keypad', 'MScaving', () => {
                    s.adpos = 8;
                  });
                  text(' ');
                  if (s.complevel >= 1) {
                    link('Attempt hacking', 'HackEngine', () => {
                      s.termlevel = 6;
                      s.hacking = 0;
                      s.string1b = s.mairan1b;
                      s.string2b = s.mairan2b;
                      s.string3b = s.mairan3b;
                      s.string4b = s.mairan4b;
                      s.returnpas = 1;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.open === true && s.adpos === 8) {
                text(' ');
                link('Enter vault', 'MScaving', () => {
                  s.adpos = 9;
                  s.open = false;
                  s.dooropen2 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                if (s.ownikoria === undefined) {
                  link('Take ikoria seeds', 'MScaving', () => {
                    s.ownikoria = 1;
                    s.event = 1;
                  });
                } else {
                  html('<p class="usedpass">take ikoria seeds</p>');
                }
                text(' ');
                if (s.owndanugah === undefined) {
                  link('Take danugah spores', 'MScaving', () => {
                    s.owndanugah = 1;
                    s.event = 2;
                  });
                } else {
                  html('<p class="usedpass">take danugah spores</p>');
                }
                text(' ');
                if (s.ownletric === undefined) {
                  link('Take letric seeds', 'MScaving', () => {
                    s.ownletric = 1;
                    s.event = 3;
                  });
                } else {
                  html('<p class="usedpass">take letric seeds</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 10) {
                text(' ');
                link('Run!', 'MScaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 11) {
                text(' ');
                if (s.chance >= 1) {
                  html('<p class="usedpass">Run!</p>');
                  link('Continue', 'Crystal', () => {
                    s.break = true;
                    s.music = 1;
                    s.dooropen2 = true;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">Run!</p>');
                  link('Fuck!', 'CombatRoom', () => {
                    s.combat = 149;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 10) {
              text(' ');
              if (s.inve.bura.standing === 0) {
                text(' ');
                link('No problems!', 'MScaving', () => {
                  s.inve.bura.standing = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.inve.bura.standing === 1) {
                text(' ');
                link('How will you manage?', 'MScaving', () => {
                  s.inve.bura.standing = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.inve.bura.standing === 2) {
                text(' ');
                link("That's good to know!", 'MScaving', () => {
                  s.inve.bura.standing = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 11) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Anal sex', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('Vaginal sex', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1 && s.adpos2 === 0) {
                text(' ');
                link('Cum!', 'MScaving', () => {
                  s.adpos2 = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 12) {
              text(' ');
              t.nogo = true;
              text(' ');
              if (s.adpos <= 1) {
                text(' ');
                if (s.adpos !== 1) {
                  link("What's going on?", 'MScaving', () => {
                    s.adpos = 1;
                    s.quest_winton = 1;
                  });
                } else {
                  html('<p class="usedpass">What\'s going on?</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                link('What will happen to you?', 'MScaving', () => {
                  s.adpos = 2;
                });
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">What will happen to you?</p>');
                link("I'll talk to the magistrate", 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link("Sorry, can't help", 'MScaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 13) {
              text(' ');
              t.nogo = true;
              text(' ');
              if (s.quest_winton !== 5) {
                text(' ');
                if (s.adpos !== 1 && s.quest_winton === 3) {
                  link('Problem solved!', 'MScaving', () => {
                    s.adpos = 1;
                    s.quest_winton = 4;
                  });
                }
                text(' ');
                if (s.adpos >= 0 && t.okadd === true && s.quest_winton >= 4) {
                  link('Add to household', 'MScaving', () => {
                    s.adpos = 2;
                    s.quest_winton = 5;
                  });
                }
                text(' ');
                if (s.adpos === 1 && t.okadd !== true) {
                  html('<p class="usedpass">Add to household</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 14) {
              text(' ');
              if (s.quest_winton === 1) {
                text(' ');
                if (s.adpos === 0) {
                  link('About her contract?', 'MScaving', () => {
                    s.adpos = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.quest_winton === 2 && s.cash >= 10000) {
                text(' ');
                link('Purchase Winton contract', 'MScaving', () => {
                  s.adpos = 2;
                  s.quest_winton = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_winton === 2 && s.cash <= 10000) {
                html('<p class="usedpass">Insufficent funds!</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 15) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Wait', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Wait</p>');
                if (s.adpos2 === 0) {
                  link('Take a drink', 'MScaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">Take a drink</p>');
                }
                text(' ');
                link('You wanted my help?', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">You wanted my help?</p>');
                link("I'll help you", 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                link('Not interested', 'MScaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Leave', 'Palace');
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link("I'll start preparations", 'MScaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                html('<p class="usedpass">I\'ll start preparations</p>');
                link('Greet girls', 'MScaving', () => {
                  s.adpos = 6;
                });
                text(' ');
                link('Leave mansion', 'Palace');
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('Scold', 'MScaving', () => {
                  s.adpos = 7;
                });
                text(' ');
                link('Praise', 'MScaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 7) {
                html('<p class="usedpass">Scold</p><p class="usedpass">Praise</p>');
                link('Leave mansion', 'Palace');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 16) {
              text(' ');
              t.nogo = true;
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Search main building', 'MScaving', () => {
                  s.adpos = 1;
                  s.music = 5;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Search main building</p>');
                link('Attack!', 'CombatRoom', () => {
                  s.combat = 156;
                });
                text(' ');
                link('What are you talking about?', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">Continue</p>');
                link('Defend yourself!', 'CombatRoom', () => {
                  s.combat = 156;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 17) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('He told me a rather interesting story', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('Just a rambling madman', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 2) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">Continue</p>');
                link('Leave', 'Palace');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 18) {
              text(' ');
              if (s.adpos !== 1) {
                text(' ');
                link('Search Building', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              } else {
                html('<p class="usedpass">Search building</p>');
                link('Fuck!', 'CombatRoom', () => {
                  s.combat = 157;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 19) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Knock', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">knock</p>');
                link('Knock again', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">knock</p>');
                link('Knock again', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 20) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Yeah, what do you want?', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">yeah, what do you want?</p>');
                link('Tell all the details', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link('Tell only the basics', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 || s.adpos === 3) {
                text(' ');
                link('continue', 'MScaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                html('<p class="usedpass">continue</p>');
                link('Yes', 'MScaving', () => {
                  s.adpos = 5;
                });
                text(' ');
                link('Sorry, no', 'MScaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 21 && s.credit >= 10000) {
              text(' ');
              link('Continue', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 21 && s.credit <= 9999 && s.quest_bro === 28) {
              text(' ');
              link("Use Irnya's invitation", 'Palace');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 24) {
              text('  ');
              if (s.adpos !== 1) {
                link('Proclaim love', 'MScaving', () => {
                  s.action = 2;
                  s.adpos = 1;
                });
              } else {
                html('<p class="usedpass">Proclaim love</p>');
              }
              text(' ');
              if (s.adpos2 !== 1) {
                link('Socialize', 'MScaving', () => {
                  s.action = 3;
                  s.adpos2 = 1;
                });
              } else {
                html('<p class="usedpass">Socialize</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 25) {
              text('  ');
              if (s.restplace === 0) {
                text(' ');
                if (s.cash >= 500) {
                  link('Golden Dragon ($500)', 'MScaving', () => {
                    s.restplace = 1;
                  });
                } else {
                  html('<p class="usedpass">Golden dragon ($500)</p>');
                }
                text(' ');
                if (s.cash >= 300) {
                  link("Bianchi's ($300)", 'MScaving', () => {
                    s.restplace = 2;
                  });
                } else {
                  html('<p class="usedpass">Golden dragon ($500)</p>');
                }
                text(' ');
                if (s.cash >= 100) {
                  link('Melrose Bar ($100)', 'MScaving', () => {
                    s.restplace = 3;
                  });
                } else {
                  html('<p class="usedpass">Golden dragon ($100)</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.restplace >= 1) {
                text(' ');
                if (s.event === 0) {
                  link('Continue', 'MScaving', () => {
                    s.event = 1;
                    s.eventb = 0;
                  });
                }
                text(' ');
                if (s.event >= 1) {
                  text('  ');
                  if (s.event1b !== true) {
                    link('Socialize', 'MScaving', () => {
                      s.event = 2;
                      s.event1b = true;
                    });
                  } else {
                    html('<p class="usedpass">Socialize</p>');
                  }
                  text(' ');
                  if (s.event2b !== true && s.cash >= 60) {
                    link('Order more wine ($60)', 'MScaving', () => {
                      s.event = 3;
                      s.event2b = true;
                      s.cash -= 60;
                      s.removebutt = true;
                    });
                  } else {
                    html('<p class="usedpass">Order more wine ($60)</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.mscaving === 26) {
              text(' ');
              if (s.adpos === 0) {
                link('Present yourself', 'MScaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                link('I can deal with them', 'MScaving', () => {
                  s.adpos = 2;
                });
              }
              text(' ');
              if (s.adpos === 2) {
                link('Good bye', 'MScaving', () => {
                  s.adpos = 3;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 27) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Frighten', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('Attack!', 'CombatRoom', () => {
                  s.combat = 161;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Frighten</p>');
                if (s.mcpower >= 35) {
                  text(' ');
                  link('Leave', 'Stokke');
                  text(' ');
                }
                text(' ');
                link('Attack!', 'CombatRoom', () => {
                  s.combat = 161;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('Take loot', 'MScaving', () => {
                  s.adpos = 4;
                });
                text(' ');
                if (s.mscaving === 27 && s.adpos >= 3) {
                  text(' ');
                  link('Leave', 'Stokke');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 28) {
              text(' ');
              if (s.adpos === 0) {
                link("It's done", 'MScaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">It\'s done</p>');
                link("I'll see what I can do", 'MScaving', () => {
                  s.adpos = 2;
                });
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">I\'ll see what I can do</p>');
                link('Leave', 'Furrys');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 29) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Add Rosita to household', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 30) {
              text(' ');
              if (s.adpos === 0) {
                link('inspect stone slab', 'MScaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1 && t.strneed <= 0) {
                link('Move stone slab', 'MScaving', () => {
                  s.adpos = 2;
                  s.manhole = true;
                });
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">move stone slab</p>');
                link('Enter stairs', 'MScaving', () => {
                  s.adpos = 3;
                  s.music = 5;
                  s.break = true;
                  s.thump = true;
                });
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">Enter stairs</p>');
                link('Take loot', 'MScaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Read note', 'MScaving', () => {
                  s.adpos = 5;
                });
                html('<p class="usedpass">Take loot</p>');
                link('Leave', 'Stokke', () => {
                  s.music = 1;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                html('<p class="usedpass">read note</p><p class="usedpass">Take loot</p>');
                link('Leave', 'Stokke', () => {
                  s.music = 1;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.anselround === 1) {
              text(' ');
              link('Continue', 'MScaving', () => {
                s.anselround = 2;
              });
              text(' ');
              t.noleave = true;
              text(' ');
            }
            text(' ');
            if (s.sexoffer === 1) {
              text(' ');
              link('Accept', 'MScaving', () => {
                s.sexoffer = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 31) {
              text(' ');
              if (s.hanger <= 17) {
                text(' ');
                if (s.adpos2 === 0 && t.npc.age >= 18 && t.npc.sex === 0 && t.nocuddle === undefined) {
                  link('Cuddle', 'MScaving', () => {
                    s.adpos2 = 1;
                    s.adpos = 1;
                  });
                }
                text('  ');
                if (t.buystuff === true && s.action11b !== true) {
                  text(' ');
                  if (s.cash >= 400) {
                    text(' ');
                    link('purchase gift', 'MScaving', () => {
                      s.action11b = true;
                    });
                    text(' ');
                  } else {
                    html('<p class="usedpass">Insufficient funds ($400)!</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 34) {
              text(' ');
              if (s.bdone === 0) {
                link('Spend time', 'MScaving', () => {
                  s.bdone = 1;
                });
                text(' ');
              } else {
                html('<p class="usedpass">Spend time</p>');
              }
              text(' ');
              if (t.selly === 1) {
                text(' ');
                if (s.cash >= 200) {
                  link('Deal!', 'MScaving', () => {
                    s.action1 = true;
                  });
                } else {
                  html('<p class="usedpass">No cash</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.mscaving === 35) {
              text(' ');
              if (s.quest_reds !== 3) {
                text(' ');
                if (s.adpos === 0 && s.quest_reds <= 5) {
                  link('Speak to magistrate', 'MScaving', () => {
                    s.adpos = 1;
                  });
                }
                text(' ');
                if (s.adpos === 1) {
                  text(' ');
                  if (s.quest_reds === 5) {
                    text(' ');
                    link('About scrapper tom', 'MScaving', () => {
                      s.adpos = 4;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    if (s.quest_reds <= 2) {
                      link('Need any help?', 'MScaving', () => {
                        s.adpos = 2;
                      });
                    }
                    html('<p class="usedpass">Purchase property</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.quest_reds === 8) {
                text(' ');
                link('Inquire about work', 'M2Scaving', () => {
                  s.adpos = 0;
                  s.m2scaving = 25;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_reds === 10) {
                text(' ');
                link('about that wrool cat', 'M2Scaving', () => {
                  s.adpos = 0;
                  s.m2scaving = 28;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 36) {
              text(' ');
              if (s.adpos === 0) {
                link('Enter yard', 'MScaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Enter yard</p>');
                link('present yourself', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('This has to stop', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 3 && s.adpos <= 4) {
                html('<p class="usedpass">this has to stop</p>');
                if (s.chance >= 1) {
                  text(' ');
                  link("I'll see what I can do", 'MScaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link("I'll see what I can do", 'MScaving', () => {
                    s.adpos = 6;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 37 && s.scrapplace === 1) {
              text(' ');
              link('Attack!', 'CombatRoom', () => {
                s.combat = 164;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 38) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Remove debris', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">remove debris</p>');
                link('Take items', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 39) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Present yourself', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">present yourself</p>');
                link("Wanna grab a drink when you're done?", 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 40) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Spend time together', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">spend time together</p>');
                if (s.skye_disp <= 4) {
                  el('p', { class: 'usedpass' }, () => {
                    text('wanna work for me (');
                    show(s.skye_disp, '$skye_disp');
                    text('/5)?');
                  });
                } else {
                  link('wanna work for me?', 'MScaving', () => {
                    s.adpos = 2;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('Got it!', 'MSmap');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 41) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Continue</p>');
                link('Attack!', 'CombatRoom', () => {
                  s.combat = 171;
                });
                text(' ');
                link('Help Mommy! (Retreat)', 'Darkmere');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 42) {
              text(' ');
              if (t.ariaready === true) {
                text(' ');
                link('Initiate sale', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              } else {
                html('<p class="usedpass">initiate sale</p>');
              }
              text(' ');
              if (s.adpos2 !== 2 && s.adpos === 1) {
                text(' ');
                link('sell!', 'MScaving', () => {
                  s.adpos2 = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 2 && s.adpos !== 4) {
                html('<p class="usedpass">sell!</p>');
                link('Confirm', 'MScaving', () => {
                  s.adpos = 4;
                  s.cash += t.price;
                  s.faction.ikaanos.standing += 15;
                  s.faction.kymanto.standing += 25;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 43) {
              text(' ');
              link('Fuck!', 'CombatRoom', () => {
                s.combat = 172;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 44) {
              html('<p class="usedpass">I\'ll help you with the rebellion</p>');
              if (s.adpos !== 1) {
                link("You're staying with me?", 'MScaving', () => {
                  s.adpos = 1;
                });
              } else {
                html('<p class="usedpass">You\'re staying with me?</p>');
              }
              text(' ');
              if (s.adpos !== 2) {
                link('What is "phase two"?', 'MScaving', () => {
                  s.adpos = 2;
                });
              } else {
                html('<p class="usedpass">What is "phase two"?</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 45) {
              text(' ');
              if (s.quest_aria >= 9 && s.quest_aria <= 19 && s.adpos === 0) {
                text(' ');
                if (s.quest_aria <= 9) {
                  text(' ');
                  if (t.ariahere === true) {
                    text(' ');
                    if (s.adpos === 0) {
                      link('Rebel outpost (interact)', 'MScaving', () => {
                        s.activefac = 9;
                        s.quest_aria = 10;
                        s.adpos = 1;
                      });
                    } else {
                      html('<p class="usedpass">Rebel outpost (interact)</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.adpos === 0) {
                    link('Rebel outpost (interact)', 'Factions', () => {
                      s.activefac = 9;
                    });
                  } else {
                    html('<p class="usedpass">Rebel outpost (interact)</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Rebel outpost (interact)</p>');
                link('Continue', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                link('Return', 'MScaving', () => {
                  s.adpos = 0;
                });
                html('<p class="usedpass">Continue</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 47) {
              text(' ');
              if (s.skyecash >= 1 && s.adpos === 0) {
                text(' ');
                link('Of course', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 48) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Greet guards (Charm/Influence)', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('Hide (Stealth)', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 2) {
                text(' ');
                if (s.chance >= 1) {
                  text(' ');
                  link('Continue', 'MScaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                if (s.adpos2 === 0) {
                  link('Investigate statue', 'MScaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">Investigate statue</p>');
                }
                text(' ');
                if (s.adpos2 !== 0) {
                  text(' ');
                  if (s.adpos2 === 1) {
                    link('Look closer', 'MScaving', () => {
                      s.adpos2 = 2;
                    });
                  } else {
                    html('<p class="usedpass">Look closer</p>');
                  }
                  text(' ');
                }
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 4;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.adpos2 === 0) {
                  link('Interact (girls)', 'MScaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">Interact (girls)</p>');
                }
                text(' ');
                if (s.adpos2 === 1) {
                  text(' ');
                  link('Introduce yourself (Charm)', 'MScaving', () => {
                    s.adpos2 = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos2 === 0 || s.adpos2 === 2) {
                  text(' ');
                  link('Continue to access door', 'MScaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                if (s.open !== true) {
                  text(' ');
                  link('Try keypad', 'MScaving', () => {
                    s.adpos = 6;
                  });
                  text(' ');
                  if (s.complevel >= 1) {
                    link('Attempt hacking', 'HackEngine', () => {
                      s.termlevel = 4;
                      s.hacking = 0;
                      s.string1b = 2;
                      s.string2b = 2;
                      s.string3b = 9;
                      s.string4b = 0;
                      s.returnpas = 3;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.open === true && s.adpos === 6) {
                text(' ');
                link('Enter tunnel', 'MScaving', () => {
                  s.adpos = 7;
                  s.open = false;
                  s.dooropen2 = true;
                  s.break = true;
                  s.music = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                html('<p class="usedpass">Continue</p>');
                link('Enter door', 'MScaving', () => {
                  s.adpos = 9;
                  s.adpos2 = 0;
                  s.dooropen1 = true;
                });
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                if (s.adpos2 === 0) {
                  link('Take loot', 'MScaving', () => {
                    s.adpos = 10;
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">Take loot</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 11) {
                text(' ');
                if (s.open !== true) {
                  text(' ');
                  link('Try keypad', 'MScaving', () => {
                    s.adpos = 12;
                  });
                  text(' ');
                  if (s.complevel >= 1) {
                    link('Attempt hacking', 'HackEngine', () => {
                      s.termlevel = 7;
                      s.hacking = 0;
                      s.string1b = 1;
                      s.string2b = 9;
                      s.string3b = 8;
                      s.string4b = 6;
                      s.returnpas = 3;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 12 && s.open === true) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 13;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 13) {
                html('<p class="usedpass">Continue</p>');
                link('enter computer room', 'MScaving', () => {
                  s.adpos = 14;
                  s.adpos3 = 0;
                  s.metalstair = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 14) {
                text(' ');
                if (s.adpos2 === 0) {
                  link('download launch codes', 'MScaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">download launch codes</p>');
                }
                text(' ');
                if (s.adpos3 === 0) {
                  link('take energy cells', 'MScaving', () => {
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">take energy cells</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 16 && s.adpos2 === 0) {
                text(' ');
                if (s.adpos3 === 0) {
                  link('Sneak (Stealth)', 'MScaving', () => {
                    s.adpos2 = 0;
                    s.adpos3 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 16 && s.adpos3 === 1) {
                text(' ');
                link('Looking for my brother', 'MScaving', () => {
                  s.adpos2 = 1;
                  s.adpos = 17;
                });
                text(' ');
                link("Where's the seminar?", 'MScaving', () => {
                  s.adpos2 = 2;
                  s.adpos = 17;
                });
                text(' ');
                link("Dude, where's the party?", 'MScaving', () => {
                  s.adpos2 = 3;
                  s.adpos = 17;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 49) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (t.skyehere === true) {
                  link('Alright, lieutenant', 'MScaving', () => {
                    s.adpos = 2;
                    s.adpos2 = 4;
                    s.action6 = true;
                  });
                }
                text(' ');
                link('Alert! (Manipulate)', 'MScaving', () => {
                  s.adpos = 2;
                  s.adpos2 = 1;
                });
                text(' ');
                link('Break panel (Science)', 'MScaving', () => {
                  s.adpos = 2;
                  s.adpos2 = 2;
                });
                text(' ');
                link('Start fire (Stealth)', 'MScaving', () => {
                  s.adpos = 2;
                  s.adpos2 = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 && s.chance >= 1) {
                text(' ');
                if (s.action6 === true) {
                  html('<p class="usedpass">alright, lieutenant</p>');
                }
                text(' ');
                link('Move to door', 'MScaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                if (s.open !== true) {
                  text(' ');
                  link('Try keypad', 'MScaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                  if (s.complevel >= 1) {
                    link('Attempt hacking', 'HackEngine', () => {
                      s.termlevel = 5;
                      s.hacking = 0;
                      s.string1b = 5;
                      s.string2b = 5;
                      s.string3b = 4;
                      s.string4b = 4;
                      s.returnpas = 4;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5 && s.open === true) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 6;
                  s.adpos2 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('install module', 'MScaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.mscaving === 50) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link("Alright, I'm ready!", 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link("What if I don't want to participate in the attack?", 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">What is I don\'t want to participate...</p>');
                link("Alright, I'll do it!", 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link("Sorry, I can't", 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 51) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (s.cash >= 15000 && t.okadd === true) {
                  link('Purchase (-$15,000)', 'MScaving', () => {
                    s.adpos = 1;
                    s.cash -= 15000;
                  });
                } else {
                  html('<p class="usedpass">Purchase (-$15,000)</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 53) {
              text(' ');
              if (s.quest_valerie === 7) {
                text(' ');
                link('Search for lever (INT)', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_valerie >= 8 && s.adpos <= 1) {
                text(' ');
                link('Enter tomb', 'MScaving', () => {
                  s.adpos = 2;
                  s.break = true;
                  s.music = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">Enter tomb</p>');
                link('Search room', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Fuck!', 'CombatRoom', () => {
                  s.combat = 174;
                });
                text(' ');
                delete s.borsowprowler;
                text(' ');
              }
              text(' ');
              if (s.adpos === 3 || s.adpos === 5) {
                text(' ');
                if (s.borsowprowler === 1) {
                  link('open sarcophagus', 'MScaving', () => {
                    s.adpos = 4;
                  });
                }
                text(' ');
                if (s.quest_valerie === 8) {
                  link('take gold', 'MScaving', () => {
                    s.adpos2 = 1;
                    s.adpos = 3;
                  });
                }
                text(' ');
                if (s.borsowmush === undefined) {
                  link('Harvest fungus', 'MScaving', () => {
                    s.borsowmush = true;
                    s.adpos2 = 2;
                    s.adpos = 3;
                  });
                } else {
                  html('<p class="usedpass">harvest fungus</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 54) {
              text(' ');
              if (s.adpos === 0) {
                link('Wait', 'MScaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">wait</p>');
                link('Continue', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">wait</p><p class="usedpass">continue</p>');
                link('Attack!', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('Move forward!', 'Palace', () => {
                  s.quest_aria = 14;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Victory!', 'Palace', () => {
                  s.quest_aria = 15;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text('  ');
                if (s.adpos2 === 0) {
                  text(' ');
                  link('Inspect first floor', 'MScaving', () => {
                    s.adpos2 = 1;
                    s.adpos3 = 0;
                  });
                  text(' ');
                  link('Inspect top floors', 'MScaving', () => {
                    s.adpos2 = 2;
                    s.adpos3 = 0;
                  });
                  text(' ');
                  link('Inspect gardens', 'MScaving', () => {
                    s.adpos2 = 3;
                    s.adpos3 = 0;
                  });
                  text(' ');
                }
                text('  ');
                if (s.adpos2 === 1) {
                  text(' ');
                  if (s.palloot5 !== true) {
                    link('Take books (library)', 'MScaving', () => {
                      s.adpos3 = 1;
                      s.palloot5 = true;
                    });
                  } else {
                    html('<p class="usedpass">Take books</p>');
                  }
                  text(' ');
                  if (s.palloot1 === undefined) {
                    link('Take valuables', 'MScaving', () => {
                      s.adpos3 = 2;
                      s.palloot1 = true;
                    });
                  } else {
                    html('<p class="usedpass">Take valuables</p>');
                  }
                  text(' ');
                  if (s.action2b !== true) {
                    link("Look at The Red Captain's seat", 'MScaving', () => {
                      s.adpos3 = 9;
                      s.action2b = true;
                    });
                  } else {
                    html('<p class="usedpass">Look at The Red Captain\'s seat</p>');
                  }
                  text(' ');
                }
                text('  ');
                if (s.adpos2 === 2) {
                  text(' ');
                  if (s.ownarizona === undefined) {
                    link('Break into apartment', 'MScaving', () => {
                      s.adpos = 6;
                      s.ownarizona = 0;
                      s.adpos3 = 0;
                    });
                  }
                  text(' ');
                  if (s.palloot2 !== true) {
                    link('Take valuables', 'MScaving', () => {
                      s.adpos3 = 3;
                      s.palloot2 = true;
                    });
                  } else {
                    html('<p class="usedpass">Take valuables</p>');
                  }
                  text(' ');
                }
                text('  ');
                if (s.adpos2 === 3) {
                  text(' ');
                  if (s.palloot3 !== true) {
                    link('Take rare herbs', 'MScaving', () => {
                      s.adpos3 = 4;
                      s.palloot3 = true;
                    });
                  } else {
                    html('<p class="usedpass">Take rare herbs</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (s.adpos === 6) {
                text(' ');
                if (s.adpos3 === 0) {
                  link('Push through!', 'MScaving', () => {
                    s.adpos3 = 1;
                  });
                }
                text(' ');
                if (s.adpos3 === 1) {
                  html('<p class="usedpass">Push through!</p>');
                  link('Surrender!', 'MScaving', () => {
                    s.adpos = 7;
                  });
                  text(' ');
                  link('Fight!', 'CombatRoom', () => {
                    s.combat = 175;
                    s.pallen = 8;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos === 7) {
                link('Fight!', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                link('Leave palace', 'Palace');
              }
              text(' ');
            }
            text('  ');
            if (s.mscaving === 55) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Deal!', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('No way!', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link("I'll have to think about it", 'Interact');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 56) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link("Let's be friends!", 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('You better get used to this!', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                link("You're my fuck-toy!", 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 57) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Board ICS Zephyr', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 2) {
                html('<p class="usedpass">Board ICS Zephyr</p>');
                link('Depart!', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
                if (s.adpos !== 2) {
                  link('Assume 2nd command', 'MScaving', () => {
                    s.adpos = 2;
                    s.action11b = true;
                  });
                } else {
                  html('<p class="usedpass">Assume (2nd) command</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('Board USS Seneca!', 'MSz', () => {
                  s.adpos = 1;
                  s.ariaass = 1;
                });
                html('<p class="usedpass">Depart</p>');
                if (t.ariagood === true) {
                  link("I'd like that!", 'MScaving', () => {
                    s.adpos = 4;
                  });
                }
                text(' ');
                if (s.action6b !== true) {
                  link('Check on Ezra', 'MScaving', () => {
                    s.adpos = 9;
                    s.action6b = true;
                    s.adpos3 = 0;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                html('<p class="usedpass">Continue</p>');
                link('Cum', 'MScaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('Return to control deck', 'MScaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                html('<p class="usedpass">continue</p>');
                link('Board USS Seneca!', 'MSz', () => {
                  s.adpos = 1;
                  s.ariaass = 1;
                });
                text(' ');
                if (t.ariagood === true) {
                  link("I'd like that!", 'MScaving', () => {
                    s.adpos = 4;
                  });
                }
                text(' ');
                if (s.action6b !== true) {
                  link('Check on Ezra', 'MScaving', () => {
                    s.adpos = 9;
                    s.action6b = true;
                    s.adpos3 = 0;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 9) {
                text(' ');
                if (s.adpos3 === 0) {
                  text(' ');
                  link("We're a team", 'MScaving', () => {
                    s.adpos3 = 1;
                  });
                  text(' ');
                  link("What's your fucking problem?", 'MScaving', () => {
                    s.adpos3 = 2;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos3 >= 1) {
                  text(' ');
                  link('Return to control deck', 'MScaving', () => {
                    s.adpos = 8;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 58 && s.adpos === 0) {
              html('<p class="usedpass">continue</p>');
              link('Of course, are you stupid?', 'MScaving', () => {
                s.adpos = 1;
                s.adpos2 = 1;
              });
              text(' ');
              link('Yes, give me the details', 'MScaving', () => {
                s.adpos = 1;
                s.adpos2 = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 59) {
              text(' ');
              link('Move on!', 'MSmap', () => {
                s.msloc = 6;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 60) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Move on!', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                if (s.adpos2 === 0) {
                  link('Give Aria a heated kiss', 'MScaving', () => {
                    s.adpos2 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Try keypad', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
                if (s.complevel >= 1) {
                  link('Attempt hacking', 'HackEngine', () => {
                    s.termlevel = 8;
                    s.hacking = 0;
                    s.string1b = 2;
                    s.string2b = 3;
                    s.string3b = 1;
                    s.string4b = 1;
                    s.returnpas = 5;
                  });
                }
                text(' ');
                link('Blast door', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.open === true && s.adpos === 2) {
                t.go = true;
              }
              text(' ');
              if (s.adpos === 3 || t.go === true) {
                text(' ');
                link('Move into command room', 'MScaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                html('<p class="usedpass">move into command room</p>');
                link('Approach group', 'MScaving', () => {
                  s.adpos = 5;
                  s.break = true;
                  s.music = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                html('<p class="usedpass">Continue</p>');
                link('attack!', 'CombatRoom', () => {
                  s.combat = 175;
                  s.pallen = 10;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 61) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Search rooms', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">search rooms</p>');
                if (s.adpos2 === 0) {
                  text(' ');
                  link('Take all loot', 'MScaving', () => {
                    s.adpos2 = 1;
                  });
                  text(' ');
                  link('Take 1/2 loot', 'MScaving', () => {
                    s.adpos2 = 2;
                  });
                  text(' ');
                  link("It's yours, Aria", 'MScaving', () => {
                    s.adpos2 = 3;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos2 >= 1) {
                  text(' ');
                  link('Inspect girls', 'MScaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.mscaving === 62) {
              text(' ');
              if (s.adpos === 0) {
                html('<p class="usedpass">The red guards\' hall</p>');
                link('Continue', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2) {
                html('<p class="usedpass">Continue</p>');
                link('Leave', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 63) {
              text(' ');
              if (s.ionafirst <= 3) {
                text(' ');
                if (s.cash >= 25000) {
                  link('Alright, do it (-$25,000)!', 'MScaving', () => {
                    s.adpos = 1;
                    s.cash -= 25000;
                    s.ionafirst = 4;
                  });
                } else {
                  html('<p class="usedpass">Insufficient funds ($25,000)!</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 64) {
              text(' ');
              if (s.adpos === 0) {
                link('Go!', 'MScaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1 && s.chance >= 1) {
                text(' ');
                link('Add to household', 'RoamAdd', () => {
                  s.c_npc = 'av44';
                  s.ionafirst = 99;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 && s.chance <= 0) {
                text(' ');
                link('Damn!', 'Barrow', () => {
                  s.ionafirst = 25;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 65) {
              text(' ');
              if (s.adpos === 0) {
                link('Sell!', 'MScaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 66) {
              text(' ');
              if (s.adpos2 === 1) {
                link('How about killing him?', 'MScaving', () => {
                  s.adpos2 = 2;
                });
              }
              text(' ');
              if (s.adpos2 === 0) {
                link('Tell me more about Yoshida', 'MScaving', () => {
                  s.adpos2 = 1;
                });
              } else {
                html('<p class="usedpass">Tell me more about Yoshida</p>');
              }
              text(' ');
              if (s.adpos === 0) {
                link('Continue!', 'Maps');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 67) {
              text(' ');
              if (s.adpos === 0) {
                link('Who are you?', 'MScaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 68) {
              text(' ');
              if (s.adpos === 0) {
                link('Sit at table', 'MScaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 1 || s.adpos === 2) {
                text(' ');
                if (s.action10b !== true) {
                  link("How's work?", 'MScaving', () => {
                    s.adpos = 2;
                  });
                } else {
                  html('<p class="usedpass">How\'s work?</p>');
                }
                text(' ');
                link('Why did you call on me?', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                text(' ');
                link('Who are these men?', 'MScaving', () => {
                  s.adpos = 4;
                });
                text(' ');
                link("I'll get right to it (leave)", 'Crystal', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 4) {
                html('<p class="usedpass">Who are these men?</p>');
                link('Take care, professor (leave)', 'Crystal', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 69) {
              text(' ');
              if (s.adpos <= 3) {
                text(' ');
                if (s.adpos3 <= 2) {
                  link('Wait 30 mins', 'MScaving', () => {
                    s.adpos3 += 1;
                    s.adpos = 3;
                  });
                } else {
                  html('<p class="usedpass">wait 30 mins</p>');
                }
                text(' ');
                link('knock on front door', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                if (s.adpos2 === 0) {
                  link('Investigate house', 'MScaving', () => {
                    s.adpos = 2;
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">Investigate house</p>');
                }
                text(' ');
                if (s.adpos2 === 1) {
                  text(' ');
                  link('go to back door (Stealth)', 'MScaving', () => {
                    s.adpos = 4;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos >= 4 && s.adpos <= 6) {
                text(' ');
                if (s.adpos === 4 && s.action11 !== true) {
                  text(' ');
                  link('enter', 'MScaving', () => {
                    s.adpos = 4;
                    s.action11 = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.action11 === true) {
                  text(' ');
                  if (s.adpos2 === 1 && s.oldone4 <= 7 && s.action10 === true) {
                    link('enter cellar', 'MScaving', () => {
                      s.adpos = 7;
                      s.adpos2 = 1;
                    });
                  }
                  text(' ');
                  if (s.adpos2 === 0 && t.lootme !== true) {
                    link('Investigate bottom floor', 'MScaving', () => {
                      s.adpos = 5;
                      s.adpos2 = 1;
                    });
                  } else {
                    html('<p class="usedpass">Investigate bottom floor</p>');
                  }
                  text(' ');
                  if (s.adpos3 === 0) {
                    link('Investigate upper floor', 'MScaving', () => {
                      s.adpos = 6;
                      s.adpos3 = 1;
                    });
                  } else {
                    html('<p class="usedpass">Investigate upper floor</p>');
                    if (s.action10 !== true) {
                      link('take loot', 'MScaving', () => {
                        s.action10 = true;
                      });
                    }
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.adpos >= 7) {
                text(' ');
                if (s.oldone4 === 6) {
                  link('Help!', 'CombatRoom', () => {
                    s.combat = 180;
                    s.oldone4 = 7;
                  });
                }
                text(' ');
                if (s.oldone4 === 7) {
                  link('Search cellar', 'MScaving', () => {
                    s.adpos = 9;
                    s.oldone4 = 8;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 70) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Ask about "expedition"', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 71) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Here is what happened', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Here is what happened</p>');
                link('Who was Kessian?', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 72) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('The Enlightened circle?', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 74) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Ask about Kessian and The Void Seekers', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
                link('Alright, good bye!', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">Ask about Kessian and The Void Seekers</p>');
                link('Alright, good bye!', 'MScaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 76) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Approach girl', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1) {
                html('<p class="usedpass">Approach girl</p>');
                if (s.adpos2 !== 1) {
                  link('Who are you?', 'MScaving', () => {
                    s.adpos = 2;
                    s.adpos2 = 1;
                  });
                }
                text(' ');
                if (s.adpos3 !== 1) {
                  link('Noticed anything strange about the professor?', 'MScaving', () => {
                    s.adpos = 3;
                    s.adpos3 = 1;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 77) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (s.open !== true) {
                  text(' ');
                  link('Try keypad', 'MScaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                  if (s.complevel >= 1) {
                    link('Attempt hacking', 'HackEngine', () => {
                      s.termlevel = 4;
                      s.hacking = 0;
                      s.string1b = 5;
                      s.string2b = 5;
                      s.string3b = 5;
                      s.string4b = 5;
                      s.returnpas = 1;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 1 && s.open === true) {
                link('Enter bunker', 'MScaving', () => {
                  s.adpos = 2;
                  s.music = 6;
                  s.break = true;
                });
              }
              text('  ');
              if (s.adpos === 2) {
                text('  ');
                link('Continue', 'MScaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 3) {
                html('<p class="usedpass">Continue</p>');
                link('Go left', 'MScaving', () => {
                  s.adpos = 4;
                });
                text(' ');
                link('Go right', 'MScaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('open door', 'MScaving', () => {
                  s.adpos = 6;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                html('<p class="usedpass">open door</p>');
                link('One of your students', 'MScaving', () => {
                  s.adpos = 7;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 7) {
                text(' ');
                if (s.adpos2 === 0) {
                  link('About the expedition', 'MScaving', () => {
                    s.adpos = 8;
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">About the expedition</p>');
                }
                text(' ');
                if (s.adpos3 === 0 && s.foodstuff >= 6) {
                  link('give rations', 'MScaving', () => {
                    s.adpos = 9;
                    s.adpos3 = 1;
                    s.foodstuff -= 6;
                    s.take = 1;
                  });
                } else {
                  html('<p class="usedpass">give rations</p>');
                }
                text(' ');
                if (s.adpos4 !== 1) {
                  link('why did they take you here?', 'MScaving', () => {
                    s.adpos = 10;
                    s.adpos4 = 1;
                  });
                } else {
                  html('<p class="usedpass">why did they take you here?</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 78) {
              text(' ');
              if (t.prow === true) {
                text(' ');
                if (s.adpos === 0) {
                  link('Climb hill', 'MScaving', () => {
                    s.adpos = 1;
                    s.music = 5;
                    s.break = true;
                  });
                }
                text(' ');
                if (s.adpos === 1) {
                  html('<p class="usedpass">climb hill</p>');
                  link('Attack!', 'MScaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                  link('Wait', 'MScaving', () => {
                    s.adpos = 3;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 2) {
                  text(' ');
                  link('Engage!', 'CombatRoom', () => {
                    s.combat = 183;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 3) {
                  text(' ');
                  link('Attack!', 'MScaving', () => {
                    s.adpos = 2;
                  });
                  text(' ');
                  link('Wait more', 'MScaving', () => {
                    s.adpos = 4;
                  });
                  html('<p class="usedpass">wait</p>');
                }
                text(' ');
                if (s.adpos === 4) {
                  text(' ');
                  link('Continue', 'MScaving', () => {
                    s.adpos = 5;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 5) {
                  text(' ');
                  link('Attack beast', 'MScaving', () => {
                    s.adpos = 6;
                  });
                  html('<p class="usedpass">wait more</p>');
                  link('Flee (end quest)', 'Raven', () => {
                    s.oldone4 = 99;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos === 6) {
                  text(' ');
                  link('Engage!', 'CombatRoom', () => {
                    s.combat = 184;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.prow !== true) {
                text(' ');
                if (s.mcrel.faith === 6 && s.sentipray === undefined) {
                  link('Pray', 'MScaving', () => {
                    s.adpos = 88;
                    s.sentipray = true;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 79 && s.faction.ikaanos.prosp >= 20 && s.cobloot === undefined && s.adpos === 0) {
              text(' ');
              link('Gather resources', 'MScaving', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 80) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Go to office', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                if (s.adpos2 === 0) {
                  link('the void seekers?', 'MScaving', () => {
                    s.adpos = 2;
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">the void seekers?</p>');
                }
                text(' ');
                if (s.adpos3 === 0) {
                  link('the pentagram?', 'MScaving', () => {
                    s.adpos = 3;
                    s.adpos3 = 1;
                  });
                } else {
                  html('<p class="usedpass">the pentagram?</p>');
                }
                text(' ');
                if (s.adpos4 === 0) {
                  link('the data?', 'MScaving', () => {
                    s.adpos = 4;
                    s.adpos4 = 1;
                  });
                } else {
                  html('<p class="usedpass">the data?</p>');
                }
                text(' ');
                if (s.sawvoidmonster === true) {
                  if (s.adpos5 !== 1) {
                    link('the monster?', 'MScaving', () => {
                      s.adpos = 5;
                      s.adpos5 = 1;
                    });
                  } else {
                    html('<p class="usedpass">the monster?</p>');
                  }
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.mscaving === 80 && s.adpos >= 1) {
              text(' ');
              link('Good day, professor', 'Home');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 78 && s.adpos === 8) {
              text(' ');
              link('Leave', 'Raven');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 78) {
              text(' ');
              if (s.adpos === 0 || s.adpos === 88) {
                text(' ');
                link('Leave', 'Raven');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 77 && s.oldone4 === 19) {
              text(' ');
              link('Leave', 'Reds', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 77 && s.adpos <= 1) {
              text(' ');
              link('Leave', 'Reds');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 77 && s.adpos === 4) {
              text(' ');
              link('Back', 'MScaving', () => {
                s.adpos = 3;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 76 && s.adpos >= 1) {
              text(' ');
              link('Leave', 'Whitehaven');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 74 && s.adpos === 2) {
              text(' ');
              link('Leave', 'Whitehaven');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 73) {
              text(' ');
              link('Leave', 'Crystal', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 72) {
              text(' ');
              link('Alright, take care!', 'HisSoc');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 71) {
              text(' ');
              if (s.adpos2 === 0 && s.cash >= 100) {
                text(' ');
                link('Order drinks ($100)', 'MScaving', () => {
                  s.adpos2 = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                link('Leave', 'Crystal', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 70) {
              text(' ');
              link('Back', 'Interact');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 69) {
              text(' ');
              if (s.adpos >= 10 && s.oldone4 >= 9 && s.action7 === true) {
                t.lok = true;
              }
              text(' ');
              if (s.adpos <= 2 || t.lok === true) {
                text(' ');
                link('Leave house', 'Whitehaven', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 68) {
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                if (s.adpos2 === 0 && s.cash >= 500) {
                  link('order food (-$500)', 'MScaving', () => {
                    s.adpos2 = 1;
                    s.action2 = true;
                    s.cash -= 500;
                  });
                }
                text(' ');
                if (s.adpos3 === 0 && s.cash >= 200) {
                  link('order drinks (-$200)', 'MScaving', () => {
                    s.adpos3 = 1;
                    s.action2 = true;
                    s.cash -= 200;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 1 && s.adpos === 4) {
              text(' ');
              link('Return', 'IssidInt');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 2) {
              text(' ');
              link('Leave', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 3) {
              text(' ');
              link('Faction overview', 'Factions', () => {
                s.activefac = 16;
              });
              text(' ');
              link('Leave', 'Whitehaven');
              text(' ');
            }
            text(' ');
            if (s.quest_ring === 3 && s.mscaving === 4) {
              text(' ');
              link('Back', 'Juices', () => {
                s.event = 44;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 6 && s.adpos <= 0) {
              text(' ');
              link('Leave', 'Watery');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 6 && s.quest_ring === 6 && s.adpos !== 1 && s.adpos <= 8) {
              text(' ');
              link('Back', 'MScaving', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 6 && s.adpos >= 9 && s.action6 === true) {
              text(' ');
              link('Leave', 'Watery');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 7) {
              text(' ');
              link('Return', 'Haruki');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 8) {
              text(' ');
              link('Leave', 'Watery');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 9) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Leave', 'Crystal');
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Back', 'MScaving', () => {
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 8) {
                text(' ');
                link('Back', 'MScaving', () => {
                  s.adpos = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7 && s.open !== true) {
                text(' ');
                link('Leave building', 'Crystal', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9 && s.ownletric >= 1 && s.ownikoria >= 1 && s.owndanugah >= 1) {
                text(' ');
                link('Leave vault', 'MScaving', () => {
                  s.adpos = 10;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 10 && s.inve.bura.standing >= 3) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Location menu', 'MScaving', () => {
                  s.adpos = 1;
                  s.actinv = 3;
                });
                text(' ');
                link('Leave', 'Raikan');
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                link('Back', 'MScaving', () => {
                  s.adpos = 0;
                  s.event = 0;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 11 && s.adpos2 === 1) {
              text(' ');
              include('ResetAllValues');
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
            if (s.mscaving === 12) {
              text(' ');
              if (s.quest_winton >= 1 && s.adpos >= 3) {
                link('Leave', 'Crows');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 13 && s.quest_winton >= 4) {
              text(' ');
              link('Leave', 'Crows');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 14) {
              text(' ');
              link('Leave', 'Hamilton');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 16) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Leave', 'Swamps');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 19 && s.adpos >= 1) {
              text(' ');
              link('Leave', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 20 && s.adpos >= 5) {
              text(' ');
              link('Leave', 'Red');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 21) {
              text(' ');
              link('Return to Crystal Heights', 'Heights');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 22 || s.mscaving === 23) {
              text(' ');
              link('Return', 'RoamAdd');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 24) {
              text(' ');
              link('Return', 'Interact');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 25) {
              text(' ');
              link('Return', 'Interact', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 26 && s.quest_rosita === 2) {
              text(' ');
              link('Leave', 'Marston');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 29) {
              text(' ');
              link('Leave', 'Red', () => {
                s.intalk = false;
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 30) {
              text(' ');
              if (s.adpos <= 1) {
                link('Leave', 'Stokke');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 27 && s.adpos >= 4) {
              text(' ');
              link('Leave', 'Stokke');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 31 && t.noleave !== true) {
              text(' ');
              action('Return', () => {
                text(' ');
                goto('Interact');
                text(' ');
                s.returned = 21;
                text(' ');
                delete s.hangname;
                text(' ');
                delete s.sexoffer;
                text(' ');
                delete s.hanger;
                text(' ');
                delete s.checkingstats;
                text(' ');
                delete s.anselround;
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 32 || s.mscaving === 33) {
              text(' ');
              link('Return', 'House', () => {
                s.action = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 34) {
              text(' ');
              link('Return', 'Reds');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 35) {
              text(' ');
              link('Faction overview', 'Factions', () => {
                s.activefac = 19;
              });
              text(' ');
              link('Leave', 'Reds');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 36) {
              text(' ');
              if (s.adpos === 0 || s.adpos >= 5) {
                link('Leave', 'Reds');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 37 && t.notleave !== true) {
              text(' ');
              link('Leave', 'Reds');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 38 && s.adpos === 2) {
              text(' ');
              link('Leave', 'Swamps');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 39) {
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                link('Leave', 'MSmap', () => {
                  s.msloc = 6;
                  s.gateopen = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 40) {
              text(' ');
              link('Leave', 'MSmap', () => {
                s.didskye = true;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 41 && s.adpos >= 2) {
              text(' ');
              link('Leave', 'Darkmere');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 42) {
              text(' ');
              link('Leave', 'Kymanto');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 44 || s.mscaving === 46 || t.skyleave === true) {
              text(' ');
              link('Leave', 'Home');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 45 && s.adpos === 0) {
              text(' ');
              link('Leave', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 48) {
              text(' ');
              if (t.le === true) {
                text(' ');
                link('Leave', 'Palace', () => {
                  s.break = true;
                  s.music = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6 && s.open !== true) {
                text(' ');
                link('Return', 'MScaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 9 || s.adpos === 10) {
                text(' ');
                link('Return and Continue', 'MScaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 1 && s.adpos >= 14 && s.adpos <= 16) {
                text(' ');
                link('Return to gardens', 'MScaving', () => {
                  s.adpos = 16;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                  s.music = 1;
                  s.break = true;
                  s.softstair = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 12 && s.open !== true) {
                text(' ');
                link('Return', 'MScaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 18) {
                text(' ');
                link('Leave palace', 'Palace');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 49) {
              text(' ');
              if (s.adpos <= 2) {
                text(' ');
                link('Return', 'MSmap');
                text(' ');
              }
              text(' ');
              if (s.adpos === 5 && s.open !== true) {
                text(' ');
                link('Return', 'MScaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('Leave', 'MSmap');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 50 && s.adpos !== 2 && s.adpos !== 0) {
              text(' ');
              link('Return', 'Interact');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 51) {
              text(' ');
              link('Leave', 'Furrys', () => {
                s.intalk = false;
                s.adpos = 0;
                s.action4 = false;
                s.action5 = false;
                s.talk1 = false;
                s.talk2 = false;
                s.intalk = false;
                s.event4 = false;
                s.event7 = false;
                s.comesback = true;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 52) {
              text(' ');
              link('Back', 'Interact');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 53) {
              text(' ');
              if (s.adpos <= 1 || s.adpos === 3 || s.adpos === 5) {
                text(' ');
                link('Leave', 'Swamps');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 54) {
              text(' ');
              if (s.adpos2 >= 1 && s.adpos2 <= 3 && s.adpos !== 6 && s.adpos !== 7 && s.adpos !== 9) {
                link('Back', 'MScaving', () => {
                  s.adpos2 = 0;
                });
              }
              text(' ');
              if (s.adpos === 9) {
                link('Back', 'MScaving', () => {
                  s.adpos2 = 0;
                  s.adpos = 5;
                });
              }
              text(' ');
              if (s.adpos2 === 0 && s.adpos !== 6 && s.adpos !== 8 && s.quest_aria >= 15 && s.adpos >= 5) {
                link("I'm done here!", 'MScaving', () => {
                  s.adpos = 8;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 55 || s.mscaving === 56) {
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                link('Back', 'Interact');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.mscaving === 58 && s.adpos === 1) {
              text(' ');
              link('Back', 'Home');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 60 && s.adpos === 2 && s.open !== true) {
              text(' ');
              link('Back', 'MScaving', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.mscaving === 61 && s.adpos >= 2) {
              text(' ');
              link('Back', 'MSmap', () => {
                s.msloc = 30;
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 3 && s.mscaving === 62) {
              text(' ');
              link('Leave', 'Palace');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 63 && s.ionafirst !== 4) {
              text(' ');
              link('Back', 'Interact');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 63 && s.ionafirst === 4) {
              text(' ');
              link('Back', 'Home');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 65) {
              text(' ');
              link('Back', 'Home');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 67) {
              text(' ');
              if (s.adpos === 0) {
                html('<p class="usedpass">Continue</p>');
              }
              text(' ');
              link('Leave', 'Maps');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 79) {
              text(' ');
              link('Leave', 'Raven');
              text(' ');
            }
            text('  ');
            if (s.mscaving === 1002) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('Donate', 'MScaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                action('Leave', () => {
                  text(' ');
                  goto('SMenu2');
                  text(' ');
                  delete s.activeslot;
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                link('Leave', 'SMenu2');
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.mscaving === 1003) {
              text(' ');
              if (s.adpos === 0 && t.nodonate === undefined) {
                text(' ');
                link('sell', 'MScaving', () => {
                  s.adpos = 1;
                  s.cash += t.cash;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                action('Leave', () => {
                  text(' ');
                  goto('SMenu2');
                  text(' ');
                  delete s.activeslot;
                  text(' ');
                  delete s.aesss1;
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                link('Leave', 'SMenu2');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (setup.raanaModuleEnabledV16146('zapin')) {
              text('  ');
              if (s.mscaving === 1004) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  if (t.workerfull === undefined) {
                    link('Transfer (worker)!', 'MScaving', () => {
                      s.adpos = 1;
                    });
                  } else {
                    html('<p class="usedpass">worker (full!)</p>');
                  }
                  text(' ');
                  if (t.guard === true) {
                    link('Transfer (guard)!', 'MScaving', () => {
                      s.adpos = 1;
                      s.guardsend = true;
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos >= 1) {
                  text(' ');
                  action('Leave', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.activeslot;
                    text(' ');
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Leave', 'SMenu2');
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.mscaving === 1008 || s.mscaving === 1009 || s.mscaving === 1010) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link('Transfer!', 'MScaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos >= 1) {
                  text(' ');
                  action('Leave', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.activeslot;
                    text(' ');
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Leave', 'SMenu2');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text('  ');
              if (s.mscaving === 1004 || s.mscaving === 1008 || s.mscaving === 1009 || s.mscaving === 1010) {
                text(' ');
                if (s.adpos === 0) {
                  text(' ');
                  link('Transfer!', 'MScaving', () => {
                    s.adpos = 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.adpos >= 1) {
                  text(' ');
                  action('Leave', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.activeslot;
                    text(' ');
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Leave', 'SMenu2');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.mscaving === 1005 || s.mscaving === 1006 || s.mscaving === 1007) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                if (t.workerfull === undefined) {
                  link('Transfer (worker)!', 'MScaving', () => {
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="usedpass">worker (full!)</p>');
                }
                text(' ');
                if (t.guard === true) {
                  link('Transfer (guard)!', 'MScaving', () => {
                    s.adpos = 1;
                    s.guardsend = true;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.adpos >= 1) {
                text(' ');
                action('Leave', () => {
                  text(' ');
                  goto('SMenu2');
                  text(' ');
                  delete s.activeslot;
                  text(' ');
                });
                text(' ');
              } else {
                text(' ');
                link('Leave', 'SMenu2');
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (
              s.mscaving !== 11 &&
              s.mscaving !== 48 &&
              s.mscaving !== 49 &&
              s.mscaving !== 44 &&
              s.mscaving !== 69 &&
              s.mscaving !== 31
            ) {
              text(' ');
              include('InteractStart');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 69) {
              text(' ');
              if (s.oldone4 >= 9) {
                t.clue1 = 3;
                t.clue2 = 2;
                t.settut = 277;
              }
              text(' ');
              if (s.action7 === true) {
                t.clue3 = 2;
                t.settut = 277;
              }
              text(' ');
              include('Clues');
              text(' ');
            }
            text(' ');
            if (s.mscaving === 48 || s.mscaving === 49) {
              el('div', { class: 'interactbox' }, () => {
                el('center', {}, () => {
                  html('<strong>SUSPICIOUS ACTIVITY COUNTER</strong><br>');
                  show(s.ariasus, '$ariasus');
                  text('/10 ');
                });
              });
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
          if (s.mscaving !== 3 && s.mscaving !== 6) {
            text(' ');
            include('HomeGo');
            text(' ');
          } else {
            text(' ');
            include('LockedPark');
            text(' ');
          }
        });
      });
    });
  });
}
