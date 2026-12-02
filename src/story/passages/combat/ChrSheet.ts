// Migrated from Twine passage "ChrSheet".
import {
  action,
  audio,
  el,
  hovertip,
  html,
  image,
  include,
  popup,
  print,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';
import { net } from '../../lib/spy';
import { openOps } from '../../lib/spy-reports';
import { arc as spyderArc } from '../../lib/spy-spyder';
import { date } from '../../widgets';

export const meta = { name: 'ChrSheet', tags: [] };

export default function p_ChrSheet() {
  if (s.chpagez === undefined) {
    s.chpagez = 1;
  }
  t.masterbeauty = s.masterbeauty;
  t.mastercharm = s.mastercharm;
  if (s.mcwear === 'robe') {
    t.mastercharm += 1;
  }
  if (s.mcwear === 'suit') {
    t.mastercharm += 2;
    t.masterbeauty += 2;
  }
  if (s.mcwear === 'ironcape') {
    t.mastercharm += 2;
    t.masterbeauty += 1;
  }
  if (s.mcjew === 'necklace3') {
    t.mastercharm += 1;
    t.masterbeauty += 2;
  }
  if (s.mcjew === 'necklace4') {
    t.mastercharm += 2;
    t.masterbeauty += 2;
  }
  if (s.mcjew === 'necklace5') {
    t.mastercharm += 3;
    t.masterbeauty += 3;
  }
  if (s.mcjew === 'herald') {
    t.mastercharm += 5;
    t.masterbeauty += 1;
  }
  el('div', { id: 'chwrapper' }, () => {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'ch1' }, () => {
        if (s.chpagez === 1) {
          el('div', { class: 'attriholderthin' }, () => {
            html('<div class="tex14px">STRENGTH</div><div class="tex9px"><br></div>');
            show(s.masterstrength, '$masterstrength');
          });
          el('div', { class: 'attriholderthin' }, () => {
            html('<div class="tex14px">DEXTERITY</div><div class="tex9px"><br></div>');
            show(s.masterdex, '$masterdex');
          });
          el('div', { class: 'attriholderthin' }, () => {
            html('<div class="tex14px">INTELLIGENCE</div><div class="tex9px"><br></div>');
            show(s.masterint, '$masterint');
          });
          html('<br><div class="tex4px"><br></div>');
          el('div', { class: 'attriholderthin' }, () => {
            html('<div class="tex14px">WILLPOWER</div><div class="tex9px"><br></div>');
            show(s.masterwill, '$masterwill');
          });
          el('div', { class: 'attriholderthin' }, () => {
            html('<div class="tex14px">CHARISMA</div><div class="tex9px"><br></div>');
            show(t.mastercharm, '_mastercharm');
          });
          el('div', { class: 'attriholderthin' }, () => {
            html('<div class="tex14px">BEAUTY</div><div class="tex9px"><br></div>');
            show(t.masterbeauty, '_masterbeauty');
          });
          html('<br><div class="tex4px"><br></div>');
          el('div', { class: 'attriholderthin' }, () => {
            html('<div class="tex14px">HEALTH</div><div class="tex12px"><br></div>');
            el('div', { class: 'tex12px' }, () => {
              show(s.masterhealth, '$masterhealth');
              text('/');
              show(s.mastermaxhealth, '$mastermaxhealth');
            });
          });
          el('div', { class: 'attriholderthin' }, () => {
            html('<div class="tex14px">STAMINA</div><div class="tex11px"><br></div>');
            el('div', { class: 'tex13px' }, () => {
              show(s.stampoints, '$stampoints');
              text('/');
              show(s.masterstamina, '$masterstamina');
            });
          });
          html('<div class="tex2px"><br></div>');
          image(s.imgpath + 'ch/chsplitter.png');
          html(
            '<div class="tex1px"><br></div><div class="skillname"> Academics:<br> Administration:<br>' +
              ' Medicine:<br> Science:<br> Occult:<br> Melee combat:<br> Ranged combat:<br> Stealth:<br>' +
              ' Survival:<br> Gambling:<br> Performance:<br> Artisan:<br> Blacksmithing:<br> Manipulate:<br>' +
              '  Copulation:<br> Bondage:<br> Flagellation:<br> Kissing:<br> </div>',
          );
          el('div', { class: 'skill' }, () => {
            show(s.aca, '$aca');
            html('<br>');
            if (s.masteradmin === undefined) {
              text('0');
            } else {
              show(s.masteradmin, '$masteradmin');
            }
            html('<br>');
            show(s.medicine, '$medicine');
            html('<br>');
            show(s.tech, '$tech');
            html('<br>');
            show(s.occult, '$occult');
            html('<br>');
            show(s.melee, '$melee');
            html('<br>');
            show(s.ranged, '$ranged');
            html('<br>');
            show(s.masterstealth, '$masterstealth');
            html('<br>');
            show(s.survival, '$survival');
            html('<br>');
            show(s.gambling, '$gambling');
            html('<br>');
            show(s.performance, '$performance');
            html('<br>');
            show(s.artisan, '$artisan');
            html('<br>');
            show(s.blacksmith, '$blacksmith');
            html('<br>');
            show(s.manipulate, '$manipulate');
            html('<br>');
            show(s.fuckskill, '$fuckskill');
            html('<br>');
            show(s.bondskill, '$bondskill');
            html('<br>');
            show(s.whipskill, '$whipskill');
            html('<br>');
            show(s.kisskill, '$kisskill');
            html('<br>');
          });
        }
        text(' ');
        if (s.chpagez >= 2) {
          html(
            '<div class="tex6px"><br></div><div class="chname"><div class="tex8px"><br></div>' +
              'TRAITS &amp; DISADVANTAGES</div><br>',
          );
          s.traitsList = [];
          include('MCTraits');
          t.traitsPerPage = 23;
          t.totalTraitPages = Math.ceil(s.traitsList.length / t.traitsPerPage);
          t.currentPage = s.chpagez - 2;
          t.startIndex = t.currentPage * t.traitsPerPage;
          t.endIndex = t.startIndex + t.traitsPerPage;
          t.pageTraits = s.traitsList.slice(t.startIndex, t.endIndex);
          el('div', { class: 'left padd40left text16px' }, () => {
            el('strong', {}, () => {
              el('div', { class: 'padd10left' }, () => {
                for (t.trait of values(t.pageTraits)) {
                  text('     ');
                  if (t.trait.tip) {
                    hovertip(
                      () => show(t.trait.tip),
                      () => {
                        text(' ');
                        show(t.trait.name, '_trait.name');
                        text(' ');
                      },
                    );
                    html('<br>');
                  } else {
                    show(t.trait.name, '_trait.name');
                    html('<br>');
                  }
                  text('    ');
                }
              });
            });
          });
        }
        el('div', { class: 'traitselb' }, () => {
          image(s.imgpath + 'Butt/traitsel.png');
        });
        el('div', { class: 'traitsel lighthover' }, () => {
          action(
            () => {
              image(s.imgpath + 'Butt/traitsel.png');
            },
            () => {
              text('    ');
              if (s.chpagez === 1) {
                text('     ');
                s.chpagez = 2;
                text('   ');
              } else {
                text('     ');
                t.totalTraitPages = Math.ceil(s.traitsList.length / t.traitsPerPage);
                text('     ');
                s.chpagez = s.chpagez + 1;
                text('     ');
                if (s.chpagez > t.totalTraitPages + 1) {
                  text('        ');
                  s.chpagez = 1;
                  text('     ');
                }
                text('   ');
              }
              text('   ');
              popup('ChrSheet');
              text(' ');
            },
          );
        });
      });
      el('div', { class: 'ch2' }, () => {
        html('<div class="tex6px"><br></div>');
        el('div', { class: 'chname' }, () => {
          html('<div class="tex8px"><br></div>');
          show(s.pcFirstName, '$pcFirstName');
          text(' ');
          show(s.pcLastName, '$pcLastName');
        });
        html('<br>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'personalinfo' }, () => {
            html('<strong>Age:</strong> ');
            show(s.masterage, '$masterage');
            text(' ');
            el('em', {}, () => {
              text('(+');
              show(s.mastage, '$mastage');
              text(' days)');
            });
            html('<br><strong>Faith:</strong> ');
            if (s.mcrel.faith <= 1) {
              text('Atheist');
            } else if (s.mcrel.faith <= 3) {
              text('Two Moons');
            } else if (s.mcrel.faith === 4) {
              text('Aesir');
            } else if (s.mcrel.faith === 5) {
              text('Christian');
            } else if (s.mcrel.faith === 6) {
              text('Elder Cult');
            } else if (s.mcrel.faith === 8) {
              text('Muslim');
            } else if (s.mcrel.faith === 9) {
              text('Hindu');
            } else if (s.mcrel.faith === 10) {
              text('Red Tide');
            } else if (s.mcrel.faith === 11) {
              text('Adem worshipper');
            }
            html('<br><strong>Power:</strong> ');
            print(setup.formatNumber(s.mcpower));
            html('<br><strong>Influence:</strong> ');
            print(setup.formatNumber(s.credit));
            html('<br><strong>Game days:</strong> ');
            print(setup.formatNumber(s.days));
            html('<br><strong>Game date:</strong> ');
            date();
          });
          el('div', { class: 'personalpic' }, () => {
            if (s.charpic === undefined) {
              s.charpic = 2;
            }
            if (s.ver >= 10830) {
              text('  ');
              image(s.imgpath + 'Player/schar' + s.charpic + '.jpg');
              text(' ');
            } else {
              text(' ');
              if (s.background <= 100) {
                text(' ');
                if (s.masterage <= 34) {
                  text(' ');
                  image(s.imgpath + 'ch/age1.jpg');
                  text(' ');
                }
                text(' ');
                if (s.masterage >= 35 && s.masterage <= 45) {
                  text(' ');
                  image(s.imgpath + 'ch/age2.jpg');
                  text(' ');
                }
                text(' ');
                if (s.masterage >= 46) {
                  text(' ');
                  image(s.imgpath + 'ch/age3.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.background === 101) {
                image(s.imgpath + 'Player/en1.png');
              }
              text(' ');
              if (s.background === 102) {
                image(s.imgpath + 'Player/en2.png');
              }
              text(' ');
              if (s.background === 103) {
                image(s.imgpath + 'Player/en3.png');
              }
              text(' ');
              if (s.background === 104) {
                image(s.imgpath + 'Player/en4.png');
              }
              text(' ');
              if (s.background === 105) {
                image(s.imgpath + 'Player/en5.png');
              }
              text(' ');
              if (s.background === 106) {
                image(s.imgpath + 'Player/en6.png');
              }
              text('  ');
            }
          });
        });
        html('<div class="tex10px"><br></div><br><br>');
        if (s.journal === 0) {
          html('<div class="journalmaintext"> Open<br> journal </div>');
          el('div', { class: 'journalmaintextlink' }, () => {
            el('b', {}, () => {
              action(
                () => {
                  html('Open<br>journal');
                },
                () => {
                  s.journal = 1;
                  s.tutorial = 0;
                  popup('ChrSheet');
                },
              );
              html('<br>');
            });
          });
          if (s.state === 0) {
            html('<img src="Pics/ch/journalback.png">');
          }
          text(' ');
          if (s.state === 1) {
            html('<img src="Pics/ch/journalback.png">');
          }
          text(' ');
        }
        text(' ');
        if (s.journal === 1) {
          el('div', { class: 'journalholder' }, () => {
            if (s.tutorial === 0) {
              el('div', { class: 'written' }, () => {
                // spy network: open operations and leverage (see lib/spy-reports.ts)
                if (spyderArc()?.stage === 'hunt') {
                  html('<div class="invholder">SPY: THE SPYDER</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('SPY: THE SPYDER', () => {
                      s.tutorial = 17002;
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                for (const op of openOps()) {
                  if (op.type === 'warning') continue;
                  const head = `SPY: ${op.title.toUpperCase()}`;
                  html(`<div class="invholder">${head}</div>`);
                  el('div', { class: 'invitem' }, () => {
                    action(head, () => {
                      s.tutorial = 17001;
                      net().view = op.id;
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                if (setup.raanaLaraJournalV16102() !== '') {
                  html('<div class="invholder">THE BLADE\'S LEGACY</div>');
                  el('div', { class: 'invitem' }, () => {
                    action("THE BLADE'S LEGACY", () => {
                      s.tutorial = 16102;
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.disp_kym === 1) {
                  html('<div class="invholder">A NEW START</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('A NEW START', () => {
                      s.tutorial = 10;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_aria >= 7 && s.quest_aria <= 19) {
                  html('<div class="invholder">NEW WORLD ORDER</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('NEW WORLD ORDER', () => {
                      s.tutorial = 17;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.enstart >= 2 && s.enstart <= 5) {
                  html('<div class="invholder">THE INHERITANCE</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE INHERITANCE', () => {
                      s.tutorial = 182;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_bro >= 0 && s.quest_bro <= 45) {
                  html('<div class="invholder">THE LAST RELATIVE</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE LAST RELATIVE', () => {
                      s.tutorial = 37;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_bro >= 50 && s.quest_bro <= 52) {
                  html('<div class="invholder">LADY WERNADSKA</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('LADY WERNADSKA', () => {
                      s.tutorial = 388;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_mstones >= 1 && s.quest_mstones <= 19) {
                  html('<div class="invholder">THE MAGIC STONES</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE MAGIC STONES', () => {
                      s.tutorial = 16;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_rosita >= 1 && s.quest_rosita <= 3 && s.ownrosita === undefined) {
                  html('<div class="invholder">THE GOONIES</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE GOONIES', () => {
                      s.tutorial = 27;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.disp_kym >= 2 && s.disp_kym <= 7) {
                  html('<div class="invholder">THE SHROUDED HOUSE</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE SHROUDED HOUSE', () => {
                      s.tutorial = 10;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest1 >= 3 && s.quest1 <= 9) {
                  html('<div class="invholder">HEADKILLERS CREW</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('HEADKILLERS CREW', () => {
                      s.tutorial = 13;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.disp_walton >= 26 && s.disp_walton <= 39) {
                  html('<div class="invholder">A HUNDRED GUNS</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('A HUNDRED GUNS', () => {
                      s.tutorial = 12;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_stacey >= 1 && s.quest_stacey <= 201) {
                  html('<div class="invholder">THE RELIC HUNT!</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE RELIC HUNT!', () => {
                      s.tutorial = 314;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.disp_walton === 101) {
                  html('<div class="invholder">A HUNDRED GUNS</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('A HUNDRED GUNS', () => {
                      s.tutorial = 12;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_ms >= 1 && s.quest_ms <= 10) {
                  html('<div class="invholder">THE GOLDEN SEAL</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE GOLDEN SEAL', () => {
                      s.tutorial = 14;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_head >= 1 && s.quest_head <= 6) {
                  html('<div class="invholder">THE INDENTURED SISTER</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE INDENTURED SISTER', () => {
                      s.tutorial = 323;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_tori >= 3 && s.quest_tori <= 12) {
                  html('<div class="invholder">THE HELM FAMILY</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE HELM FAMILY', () => {
                      s.tutorial = 283;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_amel >= 2 && s.quest_amel <= 7) {
                  html('<div class="invholder">ASHBURY ESTATES</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('ASHBURY ESTATES', () => {
                      s.tutorial = 185;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_aria >= 1 && s.quest_aria <= 4) {
                  html('<div class="invholder">SLAVEMASTERS OF RAANA</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('SLAVEMASTERS OF RAANA', () => {
                      s.tutorial = 17;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_smr >= 7 && s.quest_smr <= 62) {
                  html('<div class="invholder">SLAVEMASTERS OF RAANA</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('SLAVEMASTERS OF RAANA', () => {
                      s.tutorial = 340;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_dengi >= 4 && s.quest_dengi <= 8) {
                  html('<div class="invholder">THE SCOURGE OF RAANA</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE SCOURGE OF RAANA', () => {
                      s.tutorial = 300;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_reb >= 1 && s.quest_reb <= 4 && s.ownreb === 1) {
                  html('<div class="invholder">THE HIDDEN GLADE</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE HIDDEN GLADE', () => {
                      s.tutorial = 173;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.ionafirst >= 2 && s.ionafirst <= 24 && s.npc.av44.state >= 0) {
                  html('<div class="invholder">IRISH BUSINESS</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('IRISH BUSINESS', () => {
                      s.tutorial = 262;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_aim >= 3 && s.quest_aim <= 6) {
                  html('<div class="invholder">A SISTERLY DILEMMA</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('A SISTERLY DILEMMA', () => {
                      s.tutorial = 220;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_black >= 1 && s.quest_black <= 3) {
                  html('<div class="invholder">THE SUNDERLANDS</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE SUNDERLANDS', () => {
                      s.tutorial = 293;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_oldone !== 10) {
                  text(' ');
                  if (s.quest_oldone <= 19 || s.quest_oldone === 90) {
                    html('<div class="invholder">PROWLER IN THE DEPTHS</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('PROWLER IN THE DEPTHS', () => {
                        s.tutorial = 24;
                        text(' ');
                        popup('ChrSheet');
                      });
                      html('<br><div class="smalltex"><br></div>');
                    });
                    html('<br>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.oldone2 <= 9 || s.oldone3 <= 6) {
                  html('<div class="invholder">PROWLER IN THE DEPTHS 2</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('PROWLER IN THE DEPTHS 2', () => {
                      s.tutorial = 44;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.oldone4 >= 4 && s.oldone4 <= 22) {
                  t.showold4 = true;
                }
                text(' ');
                if (s.oldone4 === 99) {
                  t.showold4 = true;
                }
                text(' ');
                if (t.showold4 === true) {
                  html('<div class="invholder">PROWLER IN THE DEPTHS 3</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('PROWLER IN THE DEPTHS 3', () => {
                      s.tutorial = 275;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.disp_kym >= 10 && s.disp_kym <= 16) {
                  html('<div class="invholder">PRICE OF POWER</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('PRICE OF POWER', () => {
                      s.tutorial = 18;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_swg >= 1 && s.quest_swg <= 4) {
                  html('<div class="invholder">SWG.R22</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('SWG.R22', () => {
                      s.tutorial = 297;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_ai >= 1 && s.quest_ai <= 14) {
                  html('<div class="invholder">IN THE NAME OF GOD</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('IN THE NAME OF GOD', () => {
                      s.tutorial = 235;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_book >= 1 && s.quest_book !== 99) {
                  html('<div class="invholder">THE SECRET GARDEN</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE SECRET GARDEN', () => {
                      s.tutorial = 15;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_miche >= 1 && s.quest_miche <= 13) {
                  html('<div class="invholder">LOST GIRLS</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('LOST GIRLS', () => {
                      s.tutorial = 20;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.westraiders >= 1) {
                  html('<div class="invholder">WESTSIDE RAIDERS</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('WESTSIDE RAIDERS', () => {
                      s.tutorial = 21;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.delivery1 >= 1) {
                  html('<div class="invholder">DEVIOUS DELIVERY</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('DEVIOUS DELIVERY', () => {
                      s.tutorial = 22;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.delivery2 >= 1) {
                  html('<div class="invholder">MAGIC MUSHROOMS</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('MAGIC MUSHROOMS', () => {
                      s.tutorial = 23;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_nic >= 5 && s.quest_nic <= 9) {
                  html('<div class="invholder">NICOLES DEBT</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('NICOLES DEBT', () => {
                      s.tutorial = 26;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_ill >= 2 && s.quest_ill <= 5) {
                  html('<div class="invholder">THE ILLARIAN PROPHESY</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE ILLARIAN PROPHESY', () => {
                      s.tutorial = 26;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_interro2 >= 1) {
                  html('<div class="invholder">INTERROGATION RESULTS</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('INTERROGATION RESULTS', () => {
                      s.tutorial = 287;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_valerie >= 1 && s.quest_valerie <= 8) {
                  html('<div class="invholder">THE BORSOW GAL</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE BORSOW GAL', () => {
                      s.tutorial = 33;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.wateryspec4 >= 1 && s.wateryspec4 <= 2) {
                  html('<div class="invholder">GOLDEN PAPERS</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('GOLDEN PAPERS', () => {
                      s.tutorial = 34;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_tut >= 1 && s.quest_tut <= 9) {
                  html('<div class="invholder">GETTING MY BEARINGS</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('GETTING MY BEARINGS', () => {
                      s.tutorial = 209;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_reds >= 2 && s.quest_reds <= 5) {
                  html('<div class="invholder">REDHAVEN ADVENTURES</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('REDHAVEN ADVENTURES', () => {
                      s.tutorial = 242;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_reds >= 9 && s.quest_reds <= 10) {
                  html('<div class="invholder">REDHAVEN ADVENTURES II</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('REDHAVEN ADVENTURES II', () => {
                      s.tutorial = 305;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.disp_nika >= 7 && s.disp_nika <= 9) {
                  html('<div class="invholder">A HOLIDAY GIFT</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('A HOLIDAY GIFT', () => {
                      s.tutorial = 31;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_hulk >= 1 && s.kaseyen5 >= 1) {
                  html('<div class="invholder">TAKING DOWN THE HULK</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('TAKING DOWN THE HULK', () => {
                      s.tutorial = 38;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_ave >= 1 && s.quest_ave <= 2) {
                  html('<div class="invholder">CAMP YOSHIDA</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('CAMP YOSHIDA', () => {
                      s.tutorial = 264;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_clea >= 2 && s.quest_clea <= 3) {
                  html('<div class="invholder">THE LIBERATOR</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE LIBERATOR', () => {
                      s.tutorial = 292;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_skye === 5) {
                  html('<div class="invholder">REVENGE!</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('REVENGE!', () => {
                      s.tutorial = 251;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_space >= 1 && s.quest_space <= 5) {
                  html('<div class="invholder">THE LOST SQUADRON</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE LOST SQUADRON', () => {
                      s.tutorial = 319;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_yid >= 1 && s.quest_yid <= 4) {
                  html('<div class="invholder">THE TEMPLE OF DOOM</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE TEMPLE OF DOOM', () => {
                      s.tutorial = 40;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_lovi >= 1 && s.quest_lovi <= 14) {
                  html('<div class="invholder">THE VAULT</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE VAULT', () => {
                      s.tutorial = 179;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_mai >= 1 && s.quest_mai <= 9) {
                  html('<div class="invholder">MY BELOVED FATHER</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('MY BELOVED FATHER', () => {
                      s.tutorial = 231;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_sera >= 1 && s.quest_sera <= 6) {
                  html('<div class="invholder">FORT SERA</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('FORT SERA', () => {
                      s.tutorial = 226;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.pq[6] >= 3 && s.pq[6] <= 5) {
                  html('<div class="invholder">TALES FROM REDHAVEN</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('TALES FROM REDHAVEN', () => {
                      s.tutorial = 42;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_armand >= 7 && s.quest_armand <= 13) {
                  html('<div class="invholder">A DELICATE MATTER</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('A DELICATE MATTER', () => {
                      s.tutorial = 333;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_ring >= 1 && s.quest_ring <= 7) {
                  html('<div class="invholder">THE RING</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE RING', () => {
                      s.tutorial = 230;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_cat >= 2 && s.quest_cat <= 22) {
                  html('<div class="invholder">THE BLIND HUNT</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE BLIND HUNT', () => {
                      s.tutorial = 170;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.mcsenateask >= 1 && s.mcsenateask2 === true) {
                  html('<div class="invholder">POLITICAL ENVOY</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('POLITICAL ENVOY', () => {
                      s.tutorial = 344;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_ellen >= 1 && s.quest_ellen <= 9 && s.npc.av50.state >= 1) {
                  html('<div class="invholder">THE DETECTIVE</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE DETECTIVE', () => {
                      s.tutorial = 347;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_catho3 >= 1 && s.quest_catho3 <= 6) {
                  html('<div class="invholder">THE RELIC</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE RELIC', () => {
                      s.tutorial = 355;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_catho4 >= 1 && s.quest_catho4 <= 6) {
                  html('<div class="invholder">THE KNIGHT</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE KNIGHT', () => {
                      s.tutorial = 357;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_catho5 >= 1 && s.quest_catho5 <= 5) {
                  html('<div class="invholder">THE SEED</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE SEED', () => {
                      s.tutorial = 359;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_catho10 >= 3 && s.quest_catho10 <= 5) {
                  html('<div class="invholder">THE HUNT</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE HUNT', () => {
                      s.tutorial = 362;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if ((s.quest_catho11 >= 3 && s.quest_catho11 <= 5) || (s.quest_catho11 >= 7 && s.quest_catho11 <= 13)) {
                  html('<div class="invholder">THE SAINT</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE SAINT', () => {
                      s.tutorial = 364;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_aes2 >= 1 && s.quest_aes2 <= 3) {
                  html('<div class="invholder">THE OUTPOST</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE OUTPOST', () => {
                      s.tutorial = 367;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_aes3 >= 1 && s.quest_aes3 <= 3) {
                  html('<div class="invholder">THE VALKYRIA</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE VALKYRIA', () => {
                      s.tutorial = 368;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_aes4 >= 1 && s.quest_aes4loc !== undefined) {
                  html('<div class="invholder">THE WOLF OATH</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE WOLF OATH', () => {
                      s.tutorial = 369;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_safranek >= 2 && s.quest_safranek <= 20) {
                  html('<div class="invholder">THE EXPERIMENT</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('THE EXPERIMENT', () => {
                      s.tutorial = 404;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
                text(' ');
                if (s.quest_docscav >= 1) {
                  html('<div class="invholder">SILKLEAF HARVEST </div>');
                  el('div', { class: 'invitem' }, () => {
                    action('SILKLEAF HARVEST', () => {
                      s.tutorial = 405;
                      text(' ');
                      popup('ChrSheet');
                    });
                    html('<br><div class="smalltex"><br></div>');
                  });
                  html('<br>');
                }
              });
              html('<div class="journalback"> Close </div>');
              el('div', { class: 'journalbacklink' }, () => {
                el('b', {}, () => {
                  action('Close', () => {
                    s.journal = 0;
                    popup('ChrSheet');
                  });
                  html('<br>');
                });
              });
            }
            text(' ');
            if (s.tutorial >= 1) {
              text(' ');
              include('QuestTexts');
              html('<div class="journalback"> Back </div>');
              el('div', { class: 'journalbacklink' }, () => {
                el('b', {}, () => {
                  action('Back', () => {
                    s.tutorial = 0;
                    text(' ');
                    popup('ChrSheet');
                  });
                  html('<br>');
                });
              });
            }
          });
          image(s.imgpath + '/ch/journalopen.png');
          text(' ');
        }
      });
      el('div', { class: 'ch3' }, () => {
        html('<div class="tex6px"><br></div>');
        el('div', { class: 'chname' }, () => {
          html('<div class="tex8px"><br></div>');
          if (s.newweapons === true) {
            if (s.invshow === 1) {
              text('weapons');
            } else if (s.invshow === 2) {
              text('armor & clothes');
            } else {
              text('weapons');
            }
          } else {
            text('Equipped Armament');
          }
        });
        el('div', { class: 'armsholder' }, () => {
          if (s.newweapons === true) {
            text(' ');
            if (s.invshow !== 2) {
              text(' ');
              include('WpSlots');
              text(' ');
            }
            text(' ');
          } else {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'armsname22' }, () => {
                html('<br><div class="tex5px"><br></div>');
                el('div', { class: 'padd10left' }, () => {
                  if (s.activeweapon === 'crossbow') {
                    html('Crossbow<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'pistol') {
                    html('9mm Pistol<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'rifle') {
                    html('.30-06 Rifle<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'shotgun') {
                    html('Shotgun<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'automaticrifle') {
                    html('Automatic Rifle<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'revolver') {
                    html('.45 Revolver<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'coil') {
                    html('Coilgun<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'plasma') {
                    html('Plasma Rifle<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'prifle') {
                    html('Pipe Gun<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'rifle50') {
                    html('.50 cal Rifle<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'gl') {
                    html('G. launcher<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'cybercannon') {
                    html('Cyber Cannon<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'minigun') {
                    html('Minigun<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'neme') {
                    html('Nemesis SR-C<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'r55') {
                    html('R-55 Revolver<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'fists') {
                    html('Unarmed<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'whipstick') {
                    html('Whipping Cane<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'knife') {
                    html('Combat knife<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'sword') {
                    html('Sword<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'staff') {
                    html('Combat staff<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'sledge') {
                    html('Sledgehammer<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'powerkatana') {
                    html('Power katana<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'gsword') {
                    html('Great sword<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'waki') {
                    html('Wakizashi<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'spear') {
                    html('Spear<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'mal') {
                    html('Sacred Mallet<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'iceblade') {
                    html('Ice Dragon<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'gaxe') {
                    html('Great axe<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'azuk') {
                    html('Sword of Azuk<br><br>');
                  }
                });
              });
              el('div', { class: 'armsvalue' }, () => {
                html('<div class="tex4px"><br></div> DAMAGE<br><div class="tex4px"><br></div>');
                el('div', { class: 'tex15px' }, () => {
                  if (s.activeweapon === 'crossbow') {
                    html('11/15<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'pistol') {
                    html('15/18<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'rifle') {
                    html('30/20<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'shotgun') {
                    html('12/26<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'automaticrifle') {
                    html('38<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'revolver') {
                    html('20/32<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'coil') {
                    html('45<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'plasma') {
                    html('60<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'neme') {
                    html('63<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'prifle') {
                    html('25/15<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'rifle50') {
                    html('45/30<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'gl') {
                    html('62*<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'cybercannon') {
                    html('96<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'minigun') {
                    html('85*<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'r55') {
                    html('35/45<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'fists') {
                    html('2<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'whipstick') {
                    html('5<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'knife') {
                    html('7<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'sword') {
                    html('13<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'staff') {
                    html('9<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'ss') {
                    html('13<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'sledge') {
                    html('15<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'powerkatana') {
                    html('28<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'gsword') {
                    html('38<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'azuk') {
                    html('50<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'gaxe') {
                    html('40<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'iceblade') {
                    html('30<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'waki') {
                    html('12<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'spear') {
                    html('11<br><br>');
                  }
                  text(' ');
                  if (s.activeweapon === 'mal') {
                    if (s.mcrel.faith === 5 && s.mcrel.devotion >= 100) {
                      text('50');
                    } else {
                      text('30');
                    }
                    html('<br><br>');
                  }
                });
              });
              el('div', { class: 'armsvalue' }, () => {
                html('<div class="tex4px"><br></div>');
                if (s.rangedequip === true) {
                  text('A. P.');
                }
                if (s.meleeequip === true) {
                  text('Speed');
                }
                html('<br><div class="tex4px"><br></div>');
                el('div', { class: 'tex15px' }, () => {
                  if (s.activeweapon === 'crossbow') {
                    text('No');
                  }
                  text(' ');
                  if (s.activeweapon === 'pistol') {
                    text('Yes');
                  }
                  text(' ');
                  if (s.activeweapon === 'rifle') {
                    text('Yes');
                  }
                  text(' ');
                  if (s.activeweapon === 'shotgun') {
                    text('No');
                  }
                  text(' ');
                  if (s.activeweapon === 'automaticrifle') {
                    text('Yes');
                  }
                  text(' ');
                  if (s.activeweapon === 'revolver') {
                    text('Yes');
                  }
                  text(' ');
                  if (s.activeweapon === 'coil') {
                    text('Yes');
                  }
                  text(' ');
                  if (s.activeweapon === 'plasma') {
                    text('No');
                  }
                  text(' ');
                  if (s.activeweapon === 'prifle') {
                    text('No');
                  }
                  text(' ');
                  if (s.activeweapon === 'rifle50') {
                    text('Yes');
                  }
                  text(' ');
                  if (s.activeweapon === 'gl') {
                    text('No');
                  }
                  text(' ');
                  if (s.activeweapon === 'cybercannon') {
                    text('Yes');
                  }
                  text(' ');
                  if (s.activeweapon === 'minigun') {
                    text('Yes');
                  }
                  text(' ');
                  if (s.activeweapon === 'neme') {
                    text('No');
                  }
                  text(' ');
                  if (s.activeweapon === 'r55') {
                    text('Yes');
                  }
                  text(' ');
                  if (s.activeweapon === 'fists') {
                    text('Fast');
                  }
                  text(' ');
                  if (s.activeweapon === 'whipstick') {
                    text('Fast');
                  }
                  text(' ');
                  if (s.activeweapon === 'knife') {
                    text('Fast');
                  }
                  text(' ');
                  if (s.activeweapon === 'sword') {
                    text('Med.');
                  }
                  text(' ');
                  if (s.activeweapon === 'staff') {
                    text('Med.');
                  }
                  text(' ');
                  if (s.activeweapon === 'ss') {
                    text('Fast');
                  }
                  text(' ');
                  if (s.activeweapon === 'sledge') {
                    text('Slow');
                  }
                  text(' ');
                  if (s.activeweapon === 'powerkatana') {
                    text('Med.');
                  }
                  text(' ');
                  if (s.activeweapon === 'gsword') {
                    text('Slow');
                  }
                  text(' ');
                  if (s.activeweapon === 'gaxe') {
                    text('Slow');
                  }
                  text(' ');
                  if (s.activeweapon === 'iceblade') {
                    text('Fast');
                  }
                  text(' ');
                  if (s.activeweapon === 'waki') {
                    text('Fast');
                  }
                  text(' ');
                  if (s.activeweapon === 'spear') {
                    text('Med.');
                  }
                  text(' ');
                  if (s.activeweapon === 'mal') {
                    text('Slow');
                  }
                  text(' ');
                  if (s.activeweapon === 'azuk') {
                    text('Slow');
                  }
                });
              });
            });
          }
          text('  ');
          t.showarm = true;
          text(' ');
          if (s.newweapons === true) {
            delete t.showarm;
            if (s.invshow === 2) {
              t.showarm = true;
            }
          }
          text(' ');
          if (t.showarm === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'armsname22' }, () => {
                html('<br><div class="tex5px"><br></div>');
                el('div', { class: 'padd10left' }, () => {
                  if (s.armorwear === 'none') {
                    html('Unprotected<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'padded') {
                    html('Padded Armor<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'leather') {
                    html('Leather Armor<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'hleather') {
                    html('Heavy Leather<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'combat') {
                    html('Combat Armor<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'duraplate') {
                    html('DuraPlate<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'weave') {
                    html('Combat Weave<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'stealth') {
                    html('Stealth Armor<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'hulc') {
                    html('H.U.L.C. Armor<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'wega') {
                    html('W.E.G.A. Armor<br><br>');
                  }
                });
              });
              el('div', { class: 'armsvalue' }, () => {
                html('<div class="tex4px"><br></div> SOAK<br><div class="tex4px"><br></div>');
                el('div', { class: 'tex15px' }, () => {
                  if (s.armorwear === 'none') {
                    html('0<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'padded') {
                    show(s.paddedsoak, '$paddedsoak');
                    html('/5<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'leather') {
                    show(s.leathersoak, '$leathersoak');
                    html('/10<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'hleather') {
                    show(s.hleathersoak, '$hleathersoak');
                    html('/14<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'combat') {
                    if (s.combatsoak >= 22) {
                      el('div', { class: 'green' }, () => {
                        show(s.combatsoak, '$combatsoak');
                      });
                    } else {
                      show(s.combatsoak, '$combatsoak');
                    }
                    html('/21<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'duraplate') {
                    show(s.durasoak, '$durasoak');
                    html('/35<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'weave') {
                    show(s.weavesoak, '$weavesoak');
                    html('/23<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'stealth') {
                    show(s.stealthsoak, '$stealthsoak');
                    html('/17<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'hulc') {
                    show(s.hulcsoak, '$hulcsoak');
                    text('/');
                    show(s.hulcmaxsoak, '$hulcmaxsoak');
                    html('<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'wega') {
                    show(s.wegasoak, '$wegasoak');
                    html('/43<br><br>');
                  }
                });
              });
              el('div', { class: 'armsvalue' }, () => {
                html('<div class="tex4px"><br></div> DEXTERITY<br><div class="tex4px"><br></div>');
                el('div', { class: 'tex15px' }, () => {
                  if (s.armorwear === 'none') {
                    html('0<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'padded') {
                    html('-2<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'leather') {
                    html('-10<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'hleather') {
                    html('-15<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'combat') {
                    html('-30<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'duraplate') {
                    html('-36<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'weave') {
                    html('-3<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'stealth') {
                    html('0<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'hulc') {
                    html('-25<br><br>');
                  }
                  text(' ');
                  if (s.armorwear === 'wega') {
                    html('-20<br><br>');
                  }
                });
              });
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'armsname22' }, () => {
                html('<br><div class="tex5px"><br></div>');
                el('div', { class: 'padd10left' }, () => {
                  if (s.mcwear === 'casual') {
                    html('Casual clothes<br><br>');
                  }
                  text(' ');
                  if (s.mcwear === 'robe') {
                    html('Robe<br><br>');
                  }
                  text(' ');
                  if (s.mcwear === 'suit') {
                    html('Formal suit<br><br>');
                  }
                  text(' ');
                  if (s.mcwear === 'ironcape') {
                    html('Knight cape<br><br>');
                  }
                });
              });
              el('div', { class: 'armsvalue' }, () => {
                html('<div class="tex4px"><br></div> CHARISMA<br><div class="tex4px"><br></div>');
                el('div', { class: 'tex15px' }, () => {
                  if (s.mcwear === 'casual') {
                    html('+0<br><br>');
                  }
                  text(' ');
                  if (s.mcwear === 'robe') {
                    html('+1<br><br>');
                  }
                  text(' ');
                  if (s.mcwear === 'suit') {
                    html('+2<br><br>');
                  }
                  text(' ');
                  if (s.mcwear === 'ironcape') {
                    html('+2<br><br>');
                  }
                });
              });
              el('div', { class: 'armsvalue' }, () => {
                html('<div class="tex4px"><br></div> BEAUTY<br><div class="tex4px"><br></div>');
                el('div', { class: 'tex15px' }, () => {
                  if (s.mcwear === 'casual') {
                    html('+0<br><br>');
                  }
                  text(' ');
                  if (s.mcwear === 'robe') {
                    html('+0<br><br>');
                  }
                  text(' ');
                  if (s.mcwear === 'suit') {
                    html('+2<br><br>');
                  }
                  text(' ');
                  if (s.mcwear === 'ironcape') {
                    html('+1<br><br>');
                  }
                });
              });
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'armsname22' }, () => {
                html('<br><div class="tex5px"><br></div>');
                el('div', { class: 'padd10left' }, () => {
                  if (s.mcjew === 'necklace1') {
                    html('Cheap necklace<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'necklace3') {
                    html('Gold necklace<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'necklace4') {
                    html('Diam. necklace<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'necklace5') {
                    html('Emb. necklace<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'herald') {
                    html('Family necklace<br><br>');
                  }
                });
              });
              el('div', { class: 'armsvalue' }, () => {
                html('<div class="tex4px"><br></div> CHARISMA<br><div class="tex4px"><br></div>');
                el('div', { class: 'tex15px' }, () => {
                  if (s.mcjew === 'necklace1') {
                    html('+0<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'necklace3') {
                    html('+1<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'necklace4') {
                    html('+2<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'necklace5') {
                    html('+3<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'herald') {
                    html('+5<br><br>');
                  }
                });
              });
              el('div', { class: 'armsvalue' }, () => {
                html('<div class="tex4px"><br></div> BEAUTY<br><div class="tex4px"><br></div>');
                el('div', { class: 'tex15px' }, () => {
                  if (s.mcjew === 'necklace1') {
                    html('+0<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'necklace3') {
                    html('+2<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'necklace4') {
                    html('+2<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'necklace5') {
                    html('+3<br><br>');
                  }
                  text(' ');
                  if (s.mcjew === 'herald') {
                    html('+1<br><br>');
                  }
                });
              });
            });
          }
        });
        if (s.invshow !== 2) {
          el('div', { class: 'invplace2' }, () => {
            el('div', { class: 'chname' }, () => {
              html('<div class="tex8px"><br></div>');
              if (s.invshow === 3) {
                text('Inventory');
              }
              if (s.invshow === 1) {
                if (s.invside === 1) {
                  text('Ranged');
                } else {
                  text('Melee');
                }
                text(' Weapons');
              }
              if (s.invshow === 2) {
                text('armor');
              }
              if (s.invshow === 4) {
                text('storage');
              }
            });
          });
        }
        el('div', { class: 'invbody' }, () => {
          el('div', { class: 'padd20left' }, () => {
            if (s.invside === undefined) {
              s.invside = 1;
            }
            if (s.invshow === 1) {
              text(' ');
              if (s.ownpistol >= 1 && t.showpist === true) {
                text(' ');
                if (s.activeweapon !== 'pistol' || s.newweapons === true) {
                  el('div', { class: 'invholder' }, () => {
                    text('9MM PISTOL [');
                    show(s.a9mm, '$a9mm');
                    text('] ');
                    if (s.ownpistol >= 2) {
                      text('x');
                      show(s.ownpistol, '$ownpistol');
                    }
                  });
                  el('div', { class: 'invitem' }, () => {
                    action(
                      () => {
                        text('9MM PISTOL [');
                        show(s.a9mm, '$a9mm');
                        text('] ');
                        if (s.ownpistol >= 2) {
                          text('x');
                          show(s.ownpistol, '$ownpistol');
                        }
                      },
                      () => {
                        s.activeweapon = 'pistol';
                        s.rangedequip = true;
                        s.meleeequip = false;
                        s.take = 1;
                        popup('ChrSheet');
                      },
                    );
                  });
                } else {
                  text('9MM PISTOL [');
                  show(s.a9mm, '$a9mm');
                  text('] ');
                  if (s.ownpistol >= 2) {
                    text('x');
                    show(s.ownpistol, '$ownpistol');
                  }
                }
                html('<br>');
              }
              text(' ');
              if (s.specom !== 1 && s.specom !== 3) {
                text('  ');
                if (s.invside === 1) {
                  text(' ');
                  if (s.ownpistol >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'pistol' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('9MM PISTOL [');
                        show(s.a9mm, '$a9mm');
                        text('] ');
                        if (s.ownpistol >= 2) {
                          text('x');
                          show(s.ownpistol, '$ownpistol');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('9MM PISTOL [');
                            show(s.a9mm, '$a9mm');
                            text('] ');
                            if (s.ownpistol >= 2) {
                              text('x');
                              show(s.ownpistol, '$ownpistol');
                            }
                          },
                          () => {
                            s.activeweapon = 'pistol';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('9MM PISTOL [');
                      show(s.a9mm, '$a9mm');
                      text('] ');
                      if (s.ownpistol >= 2) {
                        text('x');
                        show(s.ownpistol, '$ownpistol');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownautorifle >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'automaticrifle' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('AUTOMATIC RIFLE [');
                        show(s.a556, '$a556');
                        text('] ');
                        if (s.ownautorifle >= 2) {
                          text('x');
                          show(s.ownautorifle, '$ownautorifle');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('AUTOMATIC RIFLE [');
                            show(s.a556, '$a556');
                            text('] ');
                            if (s.ownautorifle >= 2) {
                              text('x');
                              show(s.ownautorifle, '$ownautorifle');
                            }
                          },
                          () => {
                            s.activeweapon = 'automaticrifle';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('AUTOMATIC RIFLE [');
                      show(s.a556, '$a556');
                      text('] ');
                      if (s.ownautorifle >= 2) {
                        text('x');
                        show(s.ownautorifle, '$ownautorifle');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.own50c >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'rifle50' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('.50 cal RIFLE [');
                        show(s.a50, '$a50');
                        text('] ');
                        if (s.own50c >= 2) {
                          text('x');
                          show(s.own50c, '$own50c');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('.50 cal RIFLE [');
                            show(s.a50, '$a50');
                            text('] ');
                            if (s.own50c >= 2) {
                              text('x');
                              show(s.own50c, '$own50c');
                            }
                          },
                          () => {
                            s.activeweapon = 'rifle50';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('.50 cal RIFLE [');
                      show(s.a50, '$a50');
                      text('] ');
                      if (s.own50c >= 2) {
                        text('x');
                        show(s.own50c, '$own50c');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owncyber >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'cybercannon' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('CYBER CANNON [');
                        show(s.awega, '$awega');
                        text('] ');
                        if (s.owncyber >= 2) {
                          text('x');
                          show(s.owncyber, '$owncyber');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('CYBER CANNON [');
                            show(s.awega, '$awega');
                            text('] ');
                            if (s.owncyber >= 2) {
                              text('x');
                              show(s.owncyber, '$owncyber');
                            }
                          },
                          () => {
                            s.activeweapon = 'cybercannon';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('CYBER CANNON [');
                      show(s.awega, '$awega');
                      text('] ');
                      if (s.owncyber >= 2) {
                        text('x');
                        show(s.owncyber, '$owncyber');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owncrossbow >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'crossbow' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('CROSSBOW [');
                        show(s.bolts, '$bolts');
                        text('] ');
                        if (s.owncrossbow >= 2) {
                          text('x');
                          show(s.owncrossbow, '$owncrossbow');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('CROSSBOW [');
                            show(s.bolts, '$bolts');
                            text('] ');
                            if (s.owncrossbow >= 2) {
                              text('x');
                              show(s.owncrossbow, '$owncrossbow');
                            }
                          },
                          () => {
                            s.activeweapon = 'crossbow';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('CROSSBOW [');
                      show(s.bolts, '$bolts');
                      text('] ');
                      if (s.owncrossbow >= 2) {
                        text('x');
                        show(s.owncrossbow, '$owncrossbow');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownplasma >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'plasma' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('PLASMA RIFLE [');
                        show(s.aenergy, '$aenergy');
                        text('] ');
                        if (s.ownplasma >= 2) {
                          text('x');
                          show(s.ownplasma, '$ownplasma');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('PLASMA RIFLE [');
                            show(s.aenergy, '$aenergy');
                            text('] ');
                            if (s.ownplasma >= 2) {
                              text('x');
                              show(s.ownplasma, '$ownplasma');
                            }
                          },
                          () => {
                            s.activeweapon = 'plasma';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('PLASMA RIFLE [');
                      show(s.aenergy, '$aenergy');
                      text('] ');
                      if (s.ownplasma >= 2) {
                        text('x');
                        show(s.ownplasma, '$ownplasma');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owngl >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'gl' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('GRENADE LAUNCHER [');
                        show(s.agl, '$agl');
                        text('] ');
                        if (s.owngl >= 2) {
                          text('x');
                          show(s.owngl, '$owngl');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('GRENADE LAUNCHER [');
                            show(s.agl, '$agl');
                            text('] ');
                            if (s.owngl >= 2) {
                              text('x');
                              show(s.owngl, '$owngl');
                            }
                          },
                          () => {
                            s.activeweapon = 'gl';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('GRENADE LAUNCHER [');
                      show(s.agl, '$agl');
                      text('] ');
                      if (s.owngl >= 2) {
                        text('x');
                        show(s.owngl, '$owngl');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownprifle >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'prifle' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('PIPE GUN [');
                        show(s.a9mm, '$a9mm');
                        text('] ');
                        if (s.ownprifle >= 2) {
                          text('x');
                          show(s.ownprifle, '$ownprifle');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('PIPE GUN [');
                            show(s.a9mm, '$a9mm');
                            text('] ');
                            if (s.ownprifle >= 2) {
                              text('x');
                              show(s.ownprifle, '$ownprifle');
                            }
                          },
                          () => {
                            s.activeweapon = 'prifle';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('PIPE GUN [');
                      show(s.a9mm, '$a9mm');
                      text('] ');
                      if (s.ownprifle >= 2) {
                        text('x');
                        show(s.ownprifle, '$ownprifle');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owncoil >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'coil' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('COILGUN [');
                        show(s.acoil, '$acoil');
                        text('] ');
                        if (s.owncoil >= 2) {
                          text('x');
                          show(s.owncoil, '$owncoil');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('COILGUN [');
                            show(s.acoil, '$acoil');
                            text('] ');
                            if (s.owncoil >= 2) {
                              text('x');
                              show(s.owncoil, '$owncoil');
                            }
                          },
                          () => {
                            s.activeweapon = 'coil';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('COILGUN [');
                      show(s.acoil, '$acoil');
                      text('] ');
                      if (s.owncoil >= 2) {
                        text('x');
                        show(s.owncoil, '$owncoil');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownrevolver >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'revolver' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('.45 REVOLVER [');
                        show(s.a45, '$a45');
                        text('] ');
                        if (s.ownrevolver >= 2) {
                          text('x');
                          show(s.ownrevolver, '$ownrevolver');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('.45 REVOLVER [');
                            show(s.a45, '$a45');
                            text('] ');
                            if (s.ownrevolver >= 2) {
                              text('x');
                              show(s.ownrevolver, '$ownrevolver');
                            }
                          },
                          () => {
                            s.activeweapon = 'revolver';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('.45 REVOLVER [');
                      show(s.a45, '$a45');
                      text('] ');
                      if (s.ownrevolver >= 2) {
                        text('x');
                        show(s.ownrevolver, '$ownrevolver');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownr55 >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'r55' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('R-55 REVOLVER [');
                        show(s.a50, '$a50');
                        text('] ');
                        if (s.ownr55 >= 2) {
                          text('x');
                          show(s.ownr55, '$ownr55');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('R-55 REVOLVER [');
                            show(s.a50, '$a50');
                            text('] ');
                            if (s.ownrevolver >= 2) {
                              text('x');
                              show(s.ownr55, '$ownr55');
                            }
                          },
                          () => {
                            s.activeweapon = 'r55';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('R-55 REVOLVER [');
                      show(s.a50, '$a50');
                      text('] ');
                      if (s.ownr55 >= 2) {
                        text('x');
                        show(s.ownr55, '$ownr55');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownrifle >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'rifle' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('RIFLE [');
                        show(s.a306, '$a306');
                        text('] ');
                        if (s.ownrifle >= 2) {
                          text('x');
                          show(s.ownrifle, '$ownrifle');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('RIFLE [');
                            show(s.a306, '$a306');
                            text('] ');
                            if (s.ownrifle >= 2) {
                              text('x');
                              show(s.ownrifle, '$ownrifle');
                            }
                          },
                          () => {
                            s.activeweapon = 'rifle';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('RIFLE [');
                      show(s.a306, '$a306');
                      text('] ');
                      if (s.ownrifle >= 2) {
                        text('x');
                        show(s.ownrifle, '$ownrifle');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownneme >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'neme' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('NEMESIS SR-C [');
                        show(s.a50srr, '$a50srr');
                        text('] ');
                        if (s.ownneme >= 2) {
                          text('x');
                          show(s.ownneme, '$ownneme');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('NEMESIS SR-C [');
                            show(s.a50srr, '$a50srr');
                            text('] ');
                            if (s.ownneme >= 2) {
                              text('x');
                              show(s.ownneme, '$ownneme');
                            }
                          },
                          () => {
                            s.activeweapon = 'neme';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('NEMESIS SR-C [');
                      show(s.a50srr, '$a50srr');
                      text('] ');
                      if (s.ownneme >= 2) {
                        text('x');
                        show(s.ownneme, '$ownneme');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownshotgun >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'shotgun' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('SHOTGUN [');
                        show(s.a12g, '$a12g');
                        text('] ');
                        if (s.ownshotgun >= 2) {
                          text('x');
                          show(s.ownshotgun, '$ownshotgun');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('SHOTGUN [');
                            show(s.a12g, '$a12g');
                            text('] ');
                            if (s.ownshotgun >= 2) {
                              text('x');
                              show(s.ownshotgun, '$ownshotgun');
                            }
                          },
                          () => {
                            s.activeweapon = 'shotgun';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('SHOTGUN [');
                      show(s.a12g, '$a12g');
                      text('] ');
                      if (s.ownshotgun >= 2) {
                        text('x');
                        show(s.ownshotgun, '$ownshotgun');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownminigun >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'mingun' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('MINIGUN [');
                        show(s.a556, '$a556');
                        text('] ');
                        if (s.ownminigun >= 2) {
                          text('x');
                          show(s.ownminigun, '$ownminigun');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('MINIGUN [');
                            show(s.a556, '$a556');
                            text('] ');
                            if (s.ownminigun >= 2) {
                              text('x');
                              show(s.ownminigun, '$ownminigun');
                            }
                          },
                          () => {
                            s.activeweapon = 'minigun';
                            s.rangedequip = true;
                            s.meleeequip = false;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('MINIGUN [');
                      show(s.a556, '$a556');
                      text('] ');
                      if (s.ownminigun >= 2) {
                        text('x');
                        show(s.ownminigun, '$ownminigun');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.newweapons !== true) {
                    text(' ');
                    if (s.activeweapon !== 'fists') {
                      html('<div class="invholder">UNARMED</div>');
                      el('div', { class: 'invitem' }, () => {
                        action('UNARMED', () => {
                          s.activeweapon = 'fists';
                          s.rangedequip = false;
                          s.meleeequip = true;
                          s.fisteq = true;
                          popup('ChrSheet');
                        });
                      });
                      html('<br>');
                    }
                    text(' ');
                  }
                  text('  ');
                }
                text(' ');
                if (s.invside === 2) {
                  text(' ');
                  if (s.ownknife >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'knife' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('COMBAT KNIFE ');
                        if (s.ownknife >= 2) {
                          text('x');
                          show(s.ownknife, '$ownknife');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('COMBAT KNIFE ');
                            if (s.ownknife >= 2) {
                              text('x');
                              show(s.ownknife, '$ownknife');
                            }
                          },
                          () => {
                            s.activeweapon = 'knife';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            s.addingwp = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('COMBAT KNIFE ');
                      if (s.ownknife >= 2) {
                        text('x');
                        show(s.ownknife, '$ownknife');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownstaff >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'staff' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('COMBAT STAFF ');
                        if (s.ownstaff >= 2) {
                          text('x');
                          show(s.ownstaff, '$ownstaff');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('COMBAT STAFF ');
                            if (s.ownstaff >= 2) {
                              text('x');
                              show(s.ownstaff, '$ownstaff');
                            }
                          },
                          () => {
                            s.activeweapon = 'staff';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('COMBAT STAFF ');
                      if (s.ownstaff >= 2) {
                        text('x');
                        show(s.ownstaff, '$ownstaff');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownsword >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'sword' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('SWORD ');
                        if (s.ownsword >= 2) {
                          text('x');
                          show(s.ownsword, '$ownsword');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('SWORD ');
                            if (s.ownsword >= 2) {
                              text('x');
                              show(s.ownsword, '$ownsword');
                            }
                          },
                          () => {
                            s.activeweapon = 'sword';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('SWORD ');
                      if (s.ownsword >= 2) {
                        text('x');
                        show(s.ownsword, '$ownsword');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owngsword >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'gsword' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('GREAT SWORD ');
                        if (s.owngsword >= 2) {
                          text('x');
                          show(s.owngsword, '$owngsword');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('GREAT SWORD ');
                            if (s.owngsword >= 2) {
                              text('x');
                              show(s.owngsword, '$owngsword');
                            }
                          },
                          () => {
                            s.activeweapon = 'gsword';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('GREAT SWORD ');
                      if (s.owngsword >= 2) {
                        text('x');
                        show(s.owngsword, '$owngsword');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownazuk >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'azuk' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('SWORD OF AZUK ');
                        if (s.ownazuk >= 2) {
                          text('x');
                          show(s.ownazuk, '$ownazuk');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('SWORD OF AZUK ');
                            if (s.owngsword >= 2) {
                              text('x');
                              show(s.ownazuk, '$ownazuk');
                            }
                          },
                          () => {
                            s.activeweapon = 'azuk';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('SWORD OF AZUK ');
                      if (s.ownazuk >= 2) {
                        text('x');
                        show(s.ownazuk, '$ownazuk');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owngaxe >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'gaxe' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('GREAT AXE ');
                        if (s.owngaxe >= 2) {
                          text('x');
                          show(s.owngaxe, '$owngaxe');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('GREAT AXE ');
                            if (s.owngaxe >= 2) {
                              text('x');
                              show(s.owngaxe, '$owngaxe');
                            }
                          },
                          () => {
                            s.activeweapon = 'gaxe';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('GREAT AXE ');
                      if (s.owngaxe >= 2) {
                        text('x');
                        show(s.owngaxe, '$owngaxe');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownpowerkatana >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'powerkatana' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('POWER KATANA ');
                        if (s.ownpowerkatana >= 2) {
                          text('x');
                          show(s.ownpowerkatana, '$ownpowerkatana');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('POWER KATANA ');
                            if (s.ownpowerkatana >= 2) {
                              text('x');
                              show(s.ownpowerkatana, '$ownpowerkatana');
                            }
                          },
                          () => {
                            s.activeweapon = 'powerkatana';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('POWER KATANA ');
                      if (s.ownpowerkatana >= 2) {
                        text('x');
                        show(s.ownpowerkatana, '$ownpowerkatana');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owniceblade >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'iceblade' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('ICE DRAGON ');
                        if (s.owniceblade >= 2) {
                          text('x');
                          show(s.owniceblade, '$owniceblade');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('ICE DRAGON ');
                            if (s.owniceblade >= 2) {
                              text('x');
                              show(s.owniceblade, '$owniceblade');
                            }
                          },
                          () => {
                            s.activeweapon = 'iceblade';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('ICE DRAGON ');
                      if (s.owniceblade >= 2) {
                        text('x');
                        show(s.owniceblade, '$owniceblade');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownmal >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'mal' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('SACRED MALLET ');
                        if (s.ownmal >= 2) {
                          text('x');
                          show(s.ownmal, '$ownmal');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('SACRED MALLET ');
                            if (s.ownmal >= 2) {
                              text('x');
                              show(s.ownmal, '$ownmal');
                            }
                          },
                          () => {
                            s.activeweapon = 'mal';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('SACRED MALLET ');
                      if (s.ownmal >= 2) {
                        text('x');
                        show(s.ownmal, '$ownmal');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownsledge >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'sledge' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('SLEDGEHAMMER ');
                        if (s.ownsledge >= 2) {
                          text('x');
                          show(s.ownsledge, '$ownsledge');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('SLEDGEHAMMER ');
                            if (s.ownsledge >= 2) {
                              text('x');
                              show(s.ownsledge, '$ownsledge');
                            }
                          },
                          () => {
                            s.activeweapon = 'sledge';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('SLEDGEHAMMER ');
                      if (s.ownsledge >= 2) {
                        text('x');
                        show(s.ownsledge, '$ownsledge');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownspear >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'spear' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('SPEAR ');
                        if (s.ownspear >= 2) {
                          text('x');
                          show(s.ownspear, '$ownspear');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('SPEAR ');
                            if (s.ownspear >= 2) {
                              text('x');
                              show(s.ownspear, '$ownspear');
                            }
                          },
                          () => {
                            s.activeweapon = 'spear';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('SPEAR ');
                      if (s.ownspear >= 2) {
                        text('x');
                        show(s.ownspear, '$ownspear');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownss >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'ss' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('THE SILVER SWORD ');
                        if (s.ownss >= 2) {
                          text('x');
                          show(s.ownss, '$ownss');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('THE SILVER SWORD ');
                            if (s.ownss >= 2) {
                              text('x');
                              show(s.ownss, '$ownss');
                            }
                          },
                          () => {
                            s.activeweapon = 'ss';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('The SILVER SWORD ');
                      if (s.ownss >= 2) {
                        text('x');
                        show(s.ownss, '$ownss');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownwaki >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'waki' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('WAKIZASHI ');
                        if (s.ownwaki >= 2) {
                          text('x');
                          show(s.ownwaki, '$ownwaki');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('WAKIZASHI ');
                            if (s.ownwaki >= 2) {
                              text('x');
                              show(s.ownwaki, '$ownwaki');
                            }
                          },
                          () => {
                            s.activeweapon = 'waki';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('WAKIZASHI ');
                      if (s.ownwaki >= 2) {
                        text('x');
                        show(s.ownwaki, '$ownwaki');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownwhipstick >= 1) {
                    text(' ');
                    if (s.activeweapon !== 'whipstick' || s.newweapons === true) {
                      el('div', { class: 'invholder' }, () => {
                        text('WHIPPING CANE ');
                        if (s.ownwhipstick >= 2) {
                          text('x');
                          show(s.ownwhipstick, '$ownwhipstick');
                        }
                      });
                      el('div', { class: 'invitem' }, () => {
                        action(
                          () => {
                            text('WHIPPING CANE ');
                            if (s.ownwhipstick >= 2) {
                              text('x');
                              show(s.ownwhipstick, '$ownwhipstick');
                            }
                          },
                          () => {
                            s.activeweapon = 'whipstick';
                            s.rangedequip = false;
                            s.meleeequip = true;
                            s.take = 1;
                            popup('ChrSheet');
                          },
                        );
                      });
                    } else {
                      text('WHIPPING CANE ');
                      if (s.ownwhipstick >= 2) {
                        text('x');
                        show(s.ownwhipstick, '$ownwhipstick');
                      }
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.activeweapon !== 'fists' && s.newweapons !== true) {
                    html('<div class="invholder">UNARMED</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('UNARMED', () => {
                        s.activeweapon = 'fists';
                        s.rangedequip = false;
                        s.meleeequip = true;
                        s.fisteq = true;
                        popup('ChrSheet');
                      });
                    });
                    html('<br>');
                  }
                  text('  ');
                }
                text('  ');
              }
              text('  ');
            }
            text(' ');
            if (s.invshow === 2) {
              html('<br><div class="tex16px"><strong>- ARMOR -</strong></div>');
              el('div', { class: 'padd5left' }, () => {
                if (s.ownleather === true) {
                  text(' ');
                  if (s.armorwear !== 'leather') {
                    html('<div class="invholder">LEATHER ARMOR</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('LEATHER ARMOR', () => {
                        s.armorwear = 'leather';
                        s.armorsoak = s.leathersoak;
                        s.equip = true;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('LEATHER ARMOR');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.owncombat === true) {
                  text(' ');
                  if (s.armorwear !== 'combat') {
                    html('<div class="invholder">COMBAT ARMOR</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('COMBAT ARMOR', () => {
                        s.armorwear = 'combat';
                        s.armorsoak = s.combatsoak;
                        s.equip = true;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('COMBAT ARMOR');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownhleather === true) {
                  text(' ');
                  if (s.armorwear !== 'hleather') {
                    html('<div class="invholder">HEAVY LEATHER ARMOR</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('HEAVY LEATHER ARMOR', () => {
                        s.armorwear = 'hleather';
                        s.armorsoak = s.hleathersoak;
                        s.equip = true;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('HEAVY LEATHER ARMOR');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownpadded === true) {
                  text(' ');
                  if (s.armorwear !== 'padded') {
                    html('<div class="invholder">PADDED ARMOR</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('PADDED ARMOR', () => {
                        s.armorwear = 'padded';
                        s.armorsoak = s.paddedsoak;
                        s.equip = true;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('PADDED ARMOR');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownduraplate === true) {
                  text(' ');
                  if (s.armorwear !== 'duraplate') {
                    html('<div class="invholder">DURAPLATE</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('DURAPLATE', () => {
                        s.armorwear = 'duraplate';
                        s.armorsoak = s.durasoak;
                        s.equip = true;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('DURAPLATE');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownweave === true) {
                  text(' ');
                  if (s.armorwear !== 'weave') {
                    html('<div class="invholder">COMBAT WEAVE</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('COMBAT WEAVE', () => {
                        s.armorwear = 'weave';
                        s.armorsoak = s.weavesoak;
                        s.equip = true;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('COMBAT WEAVE');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownstealth === true) {
                  text(' ');
                  if (s.armorwear !== 'stealth') {
                    html('<div class="invholder">STEALTH ARMOR</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('STEALTH ARMOR', () => {
                        s.armorwear = 'weave';
                        s.armorsoak = s.stealthsoak;
                        s.equip = true;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('STEALTH ARMOR');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownwega === true) {
                  text(' ');
                  if (s.armorwear !== 'wega') {
                    html('<div class="invholder">W.E.G.A. ARMOR</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('W.E.G.A. ARMOR', () => {
                        s.armorwear = 'wega';
                        s.armorsoak = s.wegasoak;
                        s.equip = true;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('W.E.G.A. ARMOR');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownhulc === true) {
                  text(' ');
                  if (s.armorwear !== 'hulc') {
                    html('<div class="invholder">H.U.L.C. ARMOR</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('H.U.L.C. ARMOR', () => {
                        s.armorwear = 'hulc';
                        s.armorsoak = s.hulcsoak;
                        s.equip = true;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('H.U.L.C. ARMOR');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.armorwear !== 'none') {
                  html('<div class="invholder">REMOVE ARMOR</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('REMOVE ARMOR', () => {
                      s.armorwear = 'none';
                      s.armorsoak = 0;
                      popup('ChrSheet');
                    });
                  });
                } else {
                  text(' REMOVE ARMOR ');
                }
                html('<br>');
              });
              if (s.mcwore === 'suit') {
                text(' ');
                s.ownsuit += 1;
                text(' ');
              }
              delete s.mcwore;
              if (s.mcjewhad === 'necklace1') {
                text(' ');
                s.ownnecklace1 += 1;
                text(' ');
              }
              if (s.mcjewhad === 'necklace2') {
                text(' ');
                s.ownnecklace2 += 1;
                text(' ');
              }
              if (s.mcjewhad === 'necklace3') {
                text(' ');
                s.ownnecklace3 += 1;
                text(' ');
              }
              if (s.mcjewhad === 'necklace4') {
                text(' ');
                s.ownnecklace4 += 1;
                text(' ');
              }
              if (s.mcjewhad === 'necklace5') {
                text(' ');
                s.ownnecklace5 += 1;
                text(' ');
              }
              delete s.mcjewhad;
              html('<br><div class="tex16px"><strong>- CLOTHES -</strong></div>');
              el('div', { class: 'padd5left' }, () => {
                if (s.mcwear !== 'casual') {
                  html('<div class="invholder">CASUAL</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('CASUAL', () => {
                      s.mcwore = s.mcwear;
                      s.mcwear = 'casual';
                      popup('ChrSheet');
                    });
                  });
                } else {
                  text('CASUAL');
                }
                html('<br>');
                if (s.ownrobe >= 1) {
                  text(' ');
                  if (s.mcwear !== 'robe') {
                    html('<div class="invholder">ROBE</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('ROBE', () => {
                        s.mcwore = s.mcwear;
                        s.mcwear = 'robe';
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('ROBE');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.mctraitiron >= 1) {
                  text(' ');
                  if (s.mcwear !== 'ironcape') {
                    html('<div class="invholder">KNIGHT CAPE</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('KNIGHT CAPE', () => {
                        s.mcwore = s.mcwear;
                        s.mcwear = 'ironcape';
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('KNIGHT CAPE');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownsuit >= 1 || s.mcwear === 'suit') {
                  text(' ');
                  if (s.mcwear !== 'suit') {
                    html('<div class="invholder">FORMAL SUIT</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('FORMAL SUIT', () => {
                        s.mcwore = s.mcwear;
                        s.mcwear = 'suit';
                        s.ownsuit -= 1;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('FORMAL SUIT');
                  }
                  html('<br>');
                }
              });
              html('<br><div class="tex16px"><strong>- JEWELRY -</strong></div>');
              el('div', { class: 'padd5left' }, () => {
                if (s.ownnecklace1 >= 1 || s.mcjew === 'necklace1') {
                  text(' ');
                  if (s.mcjew !== 'necklace1') {
                    html('<div class="invholder">CHEAP NECKLACE</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('CHEAP NECKLACE', () => {
                        s.mcjewhad = s.mcjew;
                        s.mcjew = 'necklace1';
                        s.ownnecklace1 -= 1;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('CHEAP NECKLACE');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownnecklace3 >= 1 || s.mcjew === 'necklace3') {
                  text(' ');
                  if (s.mcjew !== 'necklace3') {
                    html('<div class="invholder">GOLD NECKLACE</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('GOLD NECKLACE', () => {
                        s.mcjewhad = s.mcjew;
                        s.mcjew = 'necklace3';
                        s.ownnecklace3 -= 1;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('GOLD NECKLACE');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownnecklace4 >= 1 || s.mcjew === 'necklace4') {
                  text(' ');
                  if (s.mcjew !== 'necklace4') {
                    html('<div class="invholder">DIAMOND NECKLACE</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('DIAMOND NECKLACE', () => {
                        s.mcjewhad = s.mcjew;
                        s.mcjew = 'necklace4';
                        s.ownnecklace4 -= 1;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('DIAMOND NECKLACE');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownnecklace5 >= 1 || s.mcjew === 'necklace5') {
                  text(' ');
                  if (s.mcjew !== 'necklace5') {
                    html('<div class="invholder">EMBRYL NECKLACE</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('EMBRYL NECKLACE', () => {
                        s.mcjewhad = s.mcjew;
                        s.mcjew = 'necklace5';
                        s.ownnecklace5 -= 1;
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('EMBRYL NECKLACE');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.luitalk1 >= 2 || s.mcjew === 'herald') {
                  text(' ');
                  if (s.mcjew !== 'herald') {
                    html('<div class="invholder">FAMILY NECKLACE</div>');
                    el('div', { class: 'invitem' }, () => {
                      action('FAMILY NECKLACE', () => {
                        s.mcjewhad = s.mcjew;
                        s.mcjew = 'herald';
                        popup('ChrSheet');
                      });
                    });
                  } else {
                    text('FAMILY NECKLACE');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.mcjew !== 'none') {
                  html('<div class="invholder">REMOVE JEWELRY</div>');
                  el('div', { class: 'invitem' }, () => {
                    action('REMOVE JEWELRY', () => {
                      s.mcjewhad = s.mcjew;
                      s.mcjew = 'none';
                      popup('ChrSheet');
                    });
                  });
                } else {
                  text(' ');
                }
              });
            }
            text(' ');
            if (s.invshow === 3) {
              text(' ');
              el('strong', {}, () => {
                html(' - GENERAL ITEMS -<br>');
                el('div', { class: 'padd10left' }, () => {
                  if (s.ownanalhook >= 1) {
                    text('Anal hook ');
                    if (s.ownanalhook >= 2) {
                      text('(x');
                      show(s.ownanalhook, '$ownanalhook');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownartifact >= 1) {
                    text('Artifact (common) ');
                    if (s.ownartifact >= 2) {
                      text('(x');
                      show(s.ownartifact, '$ownartifact');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownartifact2 >= 1) {
                    text('Artifact (uncommon) ');
                    if (s.ownartifact2 >= 2) {
                      text('(x');
                      show(s.ownartifact2, '$ownartifact2');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownartifact3 >= 1) {
                    text('Artifact (unique) ');
                    if (s.ownartifact3 >= 2) {
                      text('(x');
                      show(s.ownartifact3, '$ownartifact3');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownbag >= 1) {
                    text('Backpack ');
                    if (s.ownbag >= 2) {
                      text('(x');
                      show(s.ownbag, '$ownbag');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownaplug1 >= 1) {
                    text('Butt plug (small)  ');
                    if (s.ownaplug1 >= 2) {
                      text('(x');
                      show(s.ownaplug1, '$ownaplug1');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownaplug2 >= 1) {
                    text('Butt plug (large) ');
                    if (s.ownaplug2 >= 2) {
                      text('(x');
                      show(s.ownaplug2, '$ownaplug2');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownaplug3 >= 1) {
                    text('Butt plug (The Goliath) ');
                    if (s.ownaplug3 >= 2) {
                      text('(x');
                      show(s.ownaplug3, '$ownaplug3');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownaplug4 >= 1) {
                    text('Butt plug (Embryl) ');
                    if (s.ownaplug4 >= 2) {
                      text('(x');
                      show(s.ownaplug4, '$ownaplug4');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owncandybowl >= 1) {
                    text('Candy bowl ');
                    if (s.owncandybowl >= 2) {
                      text('(x');
                      show(s.owncandybowl, '$owncandybowl');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownchoco >= 1) {
                    text('Chocolate bar ');
                    if (s.ownchoco >= 2) {
                      text('(x');
                      show(s.ownchoco, '$ownchoco');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.delivery1 >= 2 && s.delivery1 <= 4) {
                    html('Crate (x4)<br>');
                  }
                  text(' ');
                  if (s.owndildo >= 1) {
                    text('Dildo set ');
                    if (s.owndildo >= 2) {
                      text('(x');
                      show(s.owndildo, '$owndildo');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownbooster >= 1) {
                    text('DX Injector ');
                    if (s.ownbooster >= 2) {
                      text('(x');
                      show(s.ownbooster, '$ownbooster');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownlesano >= 1) {
                    text('Elixir of Lesano ');
                    if (s.ownlesano >= 2) {
                      text('(x');
                      show(s.ownlesano, '$ownlesano');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownadvoc >= 1) {
                    text('Elixir of Serenity ');
                    if (s.ownadvoc >= 2) {
                      text('(x');
                      show(s.ownadvoc, '$ownadvoc');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownfelani >= 1) {
                    text('Felani fungus ');
                    if (s.ownfelani >= 2) {
                      text('(x');
                      show(s.ownfelani, '$ownfelani');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownfishstick >= 1) {
                    text('Fishing gear ');
                    if (s.ownfishstick >= 2) {
                      text('(x');
                      show(s.ownfishstick, '$ownfishstick');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownelstim >= 1) {
                    text('ENS Module ');
                    if (s.ownelstim >= 2) {
                      text('(x');
                      show(s.ownelstim, '$ownelstim');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owngags >= 1) {
                    text('Gags (full set) ');
                    if (s.owngags >= 2) {
                      text('(x');
                      show(s.owngags, '$owngags');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owntools >= 1) {
                    text('Garden tools ');
                    if (s.owntools >= 2) {
                      text('(x');
                      show(s.owntools, '$owntools');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owngridkey >= 1) {
                    text('Grid keys ');
                    if (s.owngridkey >= 2) {
                      text('(x');
                      show(s.owngridkey, '$owngridkey');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownhaze >= 1) {
                    text('Haze Pills ');
                    if (s.ownhaze >= 2) {
                      text('(x');
                      show(s.ownhaze, '$ownhaze');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownholicron >= 1) {
                    html('Holicron key<br>');
                  }
                  text(' ');
                  if (s.ownclothing >= 1) {
                    html('Holiday dresses x35<br>');
                  }
                  text(' ');
                  if (s.ownimpflowers >= 1) {
                    text('Imperial flowers ');
                    if (s.ownimpflowers >= 2) {
                      text('(x');
                      show(s.ownimpflowers, '$ownimpflowers');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownledger >= 1) {
                    html('Ledger<br>');
                  }
                  text(' ');
                  if (s.ownbreaker >= 1) {
                    text('Mindmancer Injector ');
                    if (s.ownbreaker >= 2) {
                      text('(x');
                      show(s.ownbreaker, '$ownbreaker');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownnecklace1 >= 1) {
                    text('Necklace (cheap) ');
                    if (s.ownnecklace1 >= 2) {
                      text('(x');
                      show(s.ownnecklace1, '$ownnecklace1');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownnecklace3 >= 1) {
                    text('Necklace (gold) ');
                    if (s.ownnecklace3 >= 2) {
                      text('(x');
                      show(s.ownnecklace3, '$ownnecklace3');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownnecklace4 >= 1) {
                    text('Necklace (diamond) ');
                    if (s.ownnecklace4 >= 2) {
                      text('(x');
                      show(s.ownnecklace4, '$ownnecklace4');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownnecklace5 >= 1) {
                    text('Necklace (embryl) ');
                    if (s.ownnecklace5 >= 2) {
                      text('(x');
                      show(s.ownnecklace5, '$ownnecklace5');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownper1 >= 1) {
                    text('DoMe perfume ');
                    if (s.ownper1 >= 2) {
                      text('(x');
                      show(s.ownper1, '$ownper1');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownper2 >= 1) {
                    text('Ra´s Blance perfume ');
                    if (s.ownper2 >= 2) {
                      text('(x');
                      show(s.ownper2, '$ownper2');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownneura >= 1) {
                    text('NeuraClean ');
                    if (s.ownneura >= 2) {
                      text('(x');
                      show(s.ownneura, '$ownneura');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownnipplechains >= 1) {
                    text('Nipple chains ');
                    if (s.ownnipplechains >= 2) {
                      text('(x');
                      show(s.ownnipplechains, '$ownnipplechains');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.quest_rpal >= 1) {
                    html('Palace hieroglyphs (copy)<br>');
                  }
                  text(' ');
                  if (s.ownpentacle >= 1) {
                    text('Pentacle ');
                    if (s.ownpentacle >= 2) {
                      text('(x');
                      show(s.ownpentacle, '$ownpentacle');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.quest_hulk === 1) {
                    html('Poison (very strong)<br>');
                  }
                  text(' ');
                  if (s.ownhandcomp1 >= 1) {
                    text('Portable computer (Mark I) ');
                    if (s.ownhandcomp1 >= 2) {
                      text('(x');
                      show(s.ownhandcomp1, '$ownhandcomp1');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownhandcomp2 >= 1) {
                    text('Portable computer (Mark II) ');
                    if (s.ownhandcomp2 >= 2) {
                      text('(x');
                      show(s.ownhandcomp2, '$ownhandcomp2');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownhandcomp3 >= 1) {
                    text('Portable computer (Mark III) ');
                    if (s.ownhandcomp3 >= 2) {
                      text('(x');
                      show(s.ownhandcomp3, '$ownhandcomp3');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownprospect >= 1) {
                    text('Prospecting gear ');
                    if (s.ownprospect >= 2) {
                      text('(x');
                      show(s.ownprospect, '$ownprospect');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owngale >= 1) {
                    text('Raikan Gale ');
                    if (s.owngale >= 2) {
                      text('(x');
                      show(s.owngale, '$owngale');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownrrc === 1) {
                    html('Red River Circlet<br>');
                  }
                  text(' ');
                  if (s.ownyouth >= 1) {
                    text('Revital ');
                    if (s.ownyouth >= 2) {
                      text('(x');
                      show(s.ownyouth, '$ownyouth');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownrope >= 1) {
                    text('Rope ');
                    if (s.ownrope >= 2) {
                      text('(x');
                      show(s.ownrope, '$ownrope');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownidol >= 1) {
                    text('Religious idol ');
                    if (s.ownidol >= 2) {
                      text('(x');
                      show(s.ownidol, '$ownidol');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.kymsatchel === true) {
                    html('Satchel (for delivery)<br>');
                  }
                  text(' ');
                  if (s.owngateart >= 1) {
                    text('Stargate Cylinder ');
                    if (s.owngateart >= 2) {
                      text('(x');
                      show(s.owngateart, '$owngateart');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownswg === 1) {
                    html('SWG module<br>');
                  }
                  text(' ');
                  if (s.ownteddy >= 1) {
                    text('Teddy bear ');
                    if (s.ownteddy >= 2) {
                      text('(x');
                      show(s.ownteddy, '$ownteddy');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.mech1 >= 1) {
                    text('XT1-MECH control unit ');
                    if (s.mech1 >= 2) {
                      text('(x');
                      show(s.mech1, '$mech1');
                      text(')');
                    }
                    html('<br>');
                  }
                });
                html('<br> - HEALING ITEMS -<br>');
                el('div', { class: 'padd10left' }, () => {
                  if (s.owndoctor >= 1) {
                    text("Doctor's kit ");
                    if (s.owndoctor >= 2) {
                      text('(x');
                      show(s.owndoctor, '$owndoctor');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownointment >= 1) {
                    text('Healing ointment ');
                    if (s.ownointment >= 2) {
                      text('(x');
                      show(s.ownointment, '$ownointment');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownstima >= 1) {
                    text('Combat tendstim ');
                    if (s.ownstima >= 2) {
                      text('(x');
                      show(s.ownstima, '$ownstima');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownstimb >= 1) {
                    text('Tendstim ');
                    if (s.ownstimb >= 2) {
                      text('(x');
                      show(s.ownstimb, '$ownstimb');
                      text(')');
                    }
                    html('<br>');
                  }
                });
                html('<br> - ATTIRE &amp; ARMORS -<br>');
                el('div', { class: 'padd10left' }, () => {
                  if (s.ownslpadded >= 1) {
                    text('(NPC Armor) Padded ');
                    if (s.ownslpadded >= 2) {
                      text('(x');
                      show(s.ownslpadded, '$ownslpadded');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownslleather >= 1) {
                    text('(NPC Armor) Leather ');
                    if (s.ownslleather >= 2) {
                      text('(x');
                      show(s.ownslleather, '$ownslleather');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownslhleather >= 1) {
                    text('(NPC Armor) H. Leather ');
                    if (s.ownslhleather >= 2) {
                      text('(x');
                      show(s.ownslhleather, '$ownslhleather');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownslcombat >= 1) {
                    text('(NPC Armor) Combat ');
                    if (s.ownslcombat >= 2) {
                      text('(x');
                      show(s.ownslcombat, '$ownslcombat');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownslweave >= 1) {
                    text('(NPC Armor) Weave ');
                    if (s.ownslweave >= 2) {
                      text('(x');
                      show(s.ownslweave, '$ownslweave');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownslstealth >= 1) {
                    text('(NPC Armor) Stealth ');
                    if (s.ownslstealth >= 2) {
                      text('(x');
                      show(s.ownslstealth, '$ownslstealth');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownslduraplate >= 1) {
                    text('(NPC Armor) DuraPlate ');
                    if (s.ownslduraplate >= 2) {
                      text('(x');
                      show(s.ownslduraplate, '$ownslduraplate');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownslhulc >= 1) {
                    text('(NPC Armor) H.U.L.C. ');
                    if (s.ownslhulc >= 2) {
                      text('(x');
                      show(s.ownslhulc, '$ownslhulc');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownslwega >= 1) {
                    text('(NPC Armor) W.E.G.A. ');
                    if (s.ownslwega >= 2) {
                      text('(x');
                      show(s.ownslwega, '$ownslwega');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownholiday >= 1) {
                    text('Holiday dress ');
                    if (s.ownholiday >= 2) {
                      text('(x');
                      show(s.ownholiday, '$ownholiday');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownsuit >= 1) {
                    text('Formal suit ');
                    if (s.ownsuit >= 2) {
                      text('(x');
                      show(s.ownsuit, '$ownsuit');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owncuffs >= 1) {
                    text('Handcuffs ');
                    if (s.owncuffs >= 2) {
                      text('(x');
                      show(s.owncuffs, '$owncuffs');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owncha >= 1) {
                    text('Chastity belt ');
                    if (s.owncha >= 2) {
                      text('(x');
                      show(s.owncha, '$owncha');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owncha2 >= 1) {
                    text('Dildo belt ');
                    if (s.owncha2 >= 2) {
                      text('(x');
                      show(s.owncha2, '$owncha2');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownharness >= 1) {
                    text('Karada bondage dress ');
                    if (s.ownharness >= 2) {
                      text('(x');
                      show(s.ownharness, '$ownharness');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownlake >= 1) {
                    text('Lake bikini ');
                    if (s.ownlake >= 2) {
                      text('(x');
                      show(s.ownlake, '$ownlake');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownstring >= 1) {
                    text('Latex strap bikini ');
                    if (s.ownstring >= 2) {
                      text('(x');
                      show(s.ownstring, '$ownstring');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owncollar >= 1) {
                    text('Leather collar ');
                    if (s.owncollar >= 2) {
                      text('(x');
                      show(s.owncollar, '$owncollar');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owngown2 >= 1) {
                    text('Loin dress ');
                    if (s.owngown2 >= 2) {
                      text('(x');
                      show(s.owngown2, '$owngown2');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownmaid >= 1) {
                    text('Maid dress ');
                    if (s.ownmaid >= 2) {
                      text('(x');
                      show(s.ownmaid, '$ownmaid');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owneden >= 1) {
                    text('New Eden gown ');
                    if (s.owneden >= 2) {
                      text('(x');
                      show(s.owneden, '$owneden');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownlace >= 1) {
                    text('String bikini ');
                    if (s.ownlace >= 2) {
                      text('(x');
                      show(s.ownlace, '$ownlace');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownriding >= 1) {
                    text('Training clothes ');
                    if (s.ownriding >= 2) {
                      text('(x');
                      show(s.ownriding, '$ownriding');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownharness2 >= 1) {
                    text('Training harness ');
                    if (s.ownharness2 >= 2) {
                      text('(x');
                      show(s.ownharness2, '$ownharness2');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownhakusan >= 1) {
                    text('Hakusan harness ');
                    if (s.ownhakusan >= 2) {
                      text('(x');
                      show(s.ownhakusan, '$ownhakusan');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownoverall >= 1) {
                    text("Worker's overall ");
                    if (s.ownoverall >= 2) {
                      text('(x');
                      show(s.ownoverall, '$ownoverall');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owngown >= 1) {
                    text('Wrap dress ');
                    if (s.owngown >= 2) {
                      text('(x');
                      show(s.owngown, '$owngown');
                      text(')');
                    }
                    html('<br>');
                  }
                });
                html('<br> - FURNITURE -<br>');
                el('div', { class: 'padd10left' }, () => {
                  if (s.owngchair >= 1) {
                    text('Armchair ');
                    if (s.owngchair >= 2) {
                      text('(x');
                      show(s.owngchair, '$owngchair');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownbed1 >= 1) {
                    text('Single bed ');
                    if (s.ownbed1 >= 2) {
                      text('(x');
                      show(s.ownbed1, '$ownbed1');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownbed2 >= 1) {
                    text('Double bed ');
                    if (s.ownbed2 >= 2) {
                      text('(x');
                      show(s.ownbed2, '$ownbed2');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownmegabed >= 1) {
                    text('Mega bed ');
                    if (s.ownmegabed >= 2) {
                      text('(x');
                      show(s.ownmegabed, '$ownmegabed');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownshelf >= 1) {
                    text('Bookshelf ');
                    if (s.ownshelf >= 2) {
                      text('(x');
                      show(s.ownshelf, '$ownshelf');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owndinnerset >= 1) {
                    text('Dinner table ');
                    if (s.owndinnerset >= 2) {
                      text('(x');
                      show(s.owndinnerset, '$owndinnerset');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownsofa1 >= 1) {
                    text('Sofa ');
                    if (s.ownsofa1 >= 2) {
                      text('(x');
                      show(s.ownsofa1, '$ownsofa1');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.ownsofa2 >= 1) {
                    text('Luxury sofa ');
                    if (s.ownsofa2 >= 2) {
                      text('(x');
                      show(s.ownsofa2, '$ownsofa2');
                      text(')');
                    }
                    html('<br>');
                  }
                  text(' ');
                  if (s.owndesk >= 1) {
                    text('Work desk ');
                    if (s.owndesk >= 2) {
                      text('(x');
                      show(s.owndesk, '$owndesk');
                      text(')');
                    }
                    html('<br>');
                  }
                });
              });
              html('<br><strong>- AMMUNITION -</strong><br>');
              el('div', { class: 'padd10left' }, () => {
                html('<strong>Bolts:</strong> ');
                show(s.bolts, '$bolts');
                html('.<br><strong>9mm:</strong> ');
                show(s.a9mm, '$a9mm');
                html('.<br><strong>30.06:</strong> ');
                show(s.a306, '$a306');
                html('.<br><strong>7.62:</strong> ');
                show(s.a556, '$a556');
                html('.<br><strong>Shells:</strong> ');
                show(s.a12g, '$a12g');
                html('.<br><strong>.45 Colt:</strong> ');
                show(s.a45, '$a45');
                html('.<br><strong>.50 cal:</strong> ');
                show(s.a50, '$a50');
                html('.<br><strong>Grenade rockets:</strong> ');
                show(s.agl, '$agl');
                html('.<br><strong>MAG Pro:</strong> ');
                show(s.acoil, '$acoil');
                html('.<br><strong>Energy cells:</strong> ');
                show(s.aenergy, '$aenergy');
                html('.<br><strong>WEGA cannisters:</strong> ');
                show(s.awega, '$awega');
                text('. ');
              });
            }
            text(' ');
            if (s.invshow === 4) {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/Materials/durasteel.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/Materials/durasteel.png">');
                  }
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>DURASTEEL</strong><br>');
                      show(s.durasteel, '$durasteel');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/Materials/swag.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/Materials/swag.png">');
                  }
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>MERCHANDISE</strong><br>');
                      show(s.swag, '$swag');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/Materials/pelt.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/Materials/pelt.png">');
                  }
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>PELTS</strong><br>');
                      show(s.pelts, '$pelts');
                      text(' units ');
                    });
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  if (s.state === 0) {
                    html('<img src="Pics/Stuff/Materials/foodration.png">');
                  }
                  text(' ');
                  if (s.state === 1) {
                    html('<img src="Pics/Stuff/Materials/foodration.png">');
                  }
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>FOOD RATIONS</strong><br>');
                      show(s.foodstuff, '$foodstuff');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/meat.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>RAW MEAT</strong><br>');
                      show(s.meat, '$meat');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/skins.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>SKINS</strong><br>');
                      show(s.skins, '$skins');
                      text(' units ');
                    });
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/steel.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>STEEL</strong><br>');
                      show(s.steel, '$steel');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/scrap.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>SCRAP</strong><br>');
                      show(s.scrap, '$scrap');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/wood.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>WOOD</strong><br>');
                      show(s.wood, '$wood');
                      text(' units ');
                    });
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/emerald.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>EMERALDS</strong><br>');
                      show(s.emerald, '$emerald');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/diamond.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>DIAMONDS</strong><br>');
                      show(s.diamond, '$diamond');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/embryl.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>EMBRYL</strong><br>');
                      show(s.embryl, '$embryl');
                      text(' units ');
                    });
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/copper.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>COPPER</strong><br>');
                      show(s.copper, '$copper');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/silver.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>SILVER</strong><br>');
                      show(s.silver, '$silver');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/gold.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>GOLD</strong><br>');
                      show(s.gold, '$gold');
                      text(' units ');
                    });
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/copperore.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>COPPER ORE</strong><br>');
                      show(s.copperore, '$copperore');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/silverore.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>SILVER ORE</strong><br>');
                      show(s.silverore, '$silverore');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/goldore.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>GOLD ORE</strong><br>');
                      show(s.goldore, '$goldore');
                      text(' units ');
                    });
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/ironore.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>IRON ORE</strong><br>');
                      show(s.ironore, '$ironore');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/wine.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>WINE</strong><br>');
                      show(s.wine, '$wine');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/tailmeat.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>TAIL MEAT</strong><br>');
                      show(s.tailmeat, '$tailmeat');
                      text(' units ');
                    });
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/leather.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>LEATHER</strong><br>');
                      show(s.leather, '$leather');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/cloth.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>CLOTH</strong><br>');
                      show(s.cloth, '$cloth');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/textile.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>TEXTILES</strong><br>');
                      show(s.textile, '$textile');
                      text(' units ');
                    });
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/gpow.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>GUNPOWDER</strong><br>');
                      show(s.gpow, '$gpow');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/nanites.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>NANITES</strong><br>');
                      show(s.nanites, '$nanites');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/injectors.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>INJECTORS</strong><br>');
                      show(s.injectors, '$injectors');
                      text(' units ');
                    });
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/bane.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>BANE DUNG</strong><br>');
                      show(s.ownbanedung, '$ownbanedung');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/hulcparts.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>H.U.L.C. PARTS</strong><br>');
                      show(s.ownhulcparts, '$ownhulcparts');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/pcores.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>POWER CORES</strong><br>');
                      show(s.pcores, '$pcores');
                      text(' units ');
                    });
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/connect.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>FASTENERS</strong><br>');
                      show(s.connect, '$connect');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/cboards.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>C-BOARDS</strong><br>');
                      show(s.cboards, '$cboards');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/tobacco.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>TOBACCO</strong><br>');
                      show(s.tobacco, '$tobacco');
                      text(' units ');
                    });
                  });
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/apeskull.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>BERYLL SKULL</strong><br>');
                      show(s.ownapeskull, '$ownapeskull');
                      text(' units ');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  image(s.imgpath + 'Stuff/Materials/nstalon.png');
                  el('div', { class: 'tex12px future' }, () => {
                    el('center', {}, () => {
                      html('<strong>N. S. TALON</strong><br>');
                      show(s.nstalon, '$nstalon');
                      text(' units ');
                    });
                  });
                });
                html('<div class="resholder"> </div>');
              });
            }
          });
        });
        el('div', { class: 'invcho' }, () => {
          html('<br>');
          if (s.invshow !== 1555) {
            el('div', { class: 'invselect1 lighthover' }, () => {
              if (s.invside !== 1) {
                text(' ');
                action(
                  () => {
                    image(s.imgpath + 'ch/inv1.png');
                  },
                  () => {
                    text(' ');
                    s.invshow = 1;
                    text(' ');
                    s.invside = 1;
                    text(' ');
                    popup('ChrSheet');
                    text(' ');
                  },
                );
                text(' ');
              } else {
                text(' ');
                action(
                  () => {
                    image(s.imgpath + 'ch/inv1melee.png');
                  },
                  () => {
                    text(' ');
                    s.invshow = 1;
                    text(' ');
                    s.invside = 2;
                    text(' ');
                    popup('ChrSheet');
                    text(' ');
                  },
                );
                text(' ');
              }
            });
            el('div', { class: 'invselect1b' }, () => {
              if (s.invside !== 1) {
                text(' ');
                image(s.imgpath + 'ch/inv1.png');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'ch/inv1melee.png');
                text(' ');
              }
            });
          }
          text('  ');
          if (s.invshow !== 2) {
            el('div', { class: 'invselect2 lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'ch/inv2.png');
                },
                () => {
                  text(' ');
                  s.invshow = 2;
                  text('      ');
                  popup('ChrSheet');
                  text(' ');
                },
              );
            });
            el('div', { class: 'invselect2b' }, () => {
              image(s.imgpath + 'ch/inv2.png');
            });
          }
          text(' ');
          if (s.invshow === 2) {
            el('div', { class: 'opac' }, () => {
              el('div', { class: 'invselect2b' }, () => {
                image(s.imgpath + 'ch/inv2.png');
              });
            });
          }
          text(' ');
          if (s.invshow !== 3) {
            el('div', { class: 'invselect3 lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'ch/inv3.png');
                },
                () => {
                  text(' ');
                  s.invshow = 3;
                  text('      ');
                  popup('ChrSheet');
                  text(' ');
                },
              );
            });
            el('div', { class: 'invselect3b' }, () => {
              image(s.imgpath + 'ch/inv3.png');
            });
          }
          text(' ');
          if (s.invshow === 3) {
            el('div', { class: 'opac' }, () => {
              el('div', { class: 'invselect3b' }, () => {
                image(s.imgpath + 'ch/inv3.png');
              });
            });
          }
          text(' ');
          if (s.invshow !== 4) {
            el('div', { class: 'invselect4 lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'ch/inv4.png');
                },
                () => {
                  text(' ');
                  s.invshow = 4;
                  text('      ');
                  popup('ChrSheet');
                  text(' ');
                },
              );
            });
            el('div', { class: 'invselect4b' }, () => {
              image(s.imgpath + 'ch/inv4.png');
            });
          }
          text(' ');
          if (s.invshow === 4) {
            el('div', { class: 'opac' }, () => {
              el('div', { class: 'invselect4b' }, () => {
                image(s.imgpath + 'ch/inv4.png');
              });
            });
          }
        });
      });
    });
  });
  if (s.take === 1) {
    text(' ');
    audio('gunready', 'volume', 1.5, 'play');
    text(' ');
    delete s.take;
    text(' ');
  }
  if (s.equip === true) {
    text(' ');
    audio('equip', 'volume', 1.5, 'play');
    text(' ');
    delete s.equip;
    text(' ');
  }
}
