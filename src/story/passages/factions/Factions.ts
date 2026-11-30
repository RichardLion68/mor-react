// Migrated from Twine passage "Factions" (tags: nobr gray no-transition menu).
import { action, el, goto, hovertip, html, image, include, link, print, s, setup, show, t, text } from '../../api';

export const meta = { name: 'Factions', tags: ['nobr', 'gray', 'no-transition', 'menu'] };

export default function p_Factions() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      include('MCPower');
      text(' ');
      s.checkedpower = true;
      text(' ');
      s.noclick = true;
      text(' ');
      t.dona = 0;
      text(' ');
      if (s.activefac === 1) {
        text(' ');
        t.fac = s.faction.viking;
        text(' ');
        t.facname = 'AESIR TRIBE';
        text('  ');
        t.facover = true;
        text('  ');
        t.rank = 'Outsider';
        text(' ');
        if (t.fac.standing >= 10) {
          t.rank = 'Krigare';
        }
        text(' ');
        if (s.quest_aeslevel === 1) {
          t.rank = 'Hall Warden';
        }
        text(' ');
        if (s.quest_aeslevel === 2) {
          t.rank = 'Shield Marshal';
        }
        text(' ');
        if (s.quest_aeslevel === 3) {
          t.rank = 'Hersir';
        }
        text(' ');
        if (s.quest_aeslevel >= 4) {
          t.rank = 'Jarl';
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 2) {
        text(' ');
        t.fac = s.faction.kymanto;
        text(' ');
        t.facname = 'THE KYMANTO SYNDICATE';
        text(' ');
        t.dona = 1;
        text(' ');
        if (!setup.raanaModuleEnabledV16146('standing_caps') && t.fac.standing >= 70) {
          t.fac.standing = Math.min(t.fac.standing, setup.raanaStandingCapV16159(t.fac));
          t.capr = true;
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 3) {
        text(' ');
        t.fac = s.faction.cyker;
        text(' ');
        t.facname = 'HOUSE CYKER';
        text(' ');
        if (setup.raanaModuleEnabledV16146('house_donations')) {
          text('  ');
          t.dona = 1;
          text(' ');
        }
        text(' ');
        if (!setup.raanaModuleEnabledV16146('standing_caps') && t.fac.standing >= 70) {
          t.fac.standing = Math.min(t.fac.standing, setup.raanaStandingCapV16159(t.fac));
          t.capr = true;
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 4) {
        text(' ');
        t.fac = s.faction.bel;
        text(' ');
        t.facname = 'HOUSE BELLEMME';
        text(' ');
        if (setup.raanaModuleEnabledV16146('house_donations')) {
          text('  ');
          t.dona = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 5) {
        text(' ');
        t.fac = s.faction.ter;
        text(' ');
        t.facname = 'HOUSE TERESTO';
        text(' ');
        if (setup.raanaModuleEnabledV16146('house_donations')) {
          text('  ');
          t.dona = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 6) {
        text(' ');
        t.fac = s.faction.preacher;
        text(' ');
        t.facname = "PREACHER'S HALL";
        text(' ');
        if (s.quest_miche >= 14) {
          t.dona = 1;
        }
        text(' ');
        if (!setup.raanaModuleEnabledV16146('standing_caps') && t.fac.standing >= 70) {
          t.fac.standing = Math.min(t.fac.standing, setup.raanaStandingCapV16159(t.fac));
          t.capr = true;
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 7) {
        text(' ');
        t.fac = s.faction.bandit;
        text(' ');
        t.facname = 'BANDIT FACTION';
        text(' ');
        t.dona = 1;
        text(' ');
      }
      text(' ');
      if (s.activefac === 8) {
        text(' ');
        t.fac = s.faction.ikaanos;
        text(' ');
        t.facname = 'THE REPUBLIC';
        text(' ');
        if (s.faction.ikaanos.state === 1) {
          text(' ');
          if (!setup.raanaModuleEnabledV16146('standing_caps') && t.fac.standing >= 70) {
            t.fac.standing = Math.min(t.fac.standing, setup.raanaStandingCapV16159(t.fac));
            t.capr = true;
          }
          text(' ');
        }
        text(' ');
        if (s.quest_aria >= 20 && s.faction.ikaanos.state === 2) {
          text(' ');
          if (t.fac.standing >= 80) {
            text(' ');
            t.fac.standing = 80;
            text(' ');
            t.capr = true;
            text(' ');
          }
          text(' ');
          t.ariarep = true;
          text(' ');
        }
        text(' ');
        t.dona = 1;
        text(' ');
      }
      text(' ');
      if (s.activefac === 9) {
        text(' ');
        t.fac = s.faction.rebel;
        text(' ');
        t.facname = 'THE FREEDOM ALLIANCE';
        text(' ');
        if (t.fac.standing >= 90) {
          t.fac.standing = 90;
          t.capr = true;
        }
        text(' ');
        t.dona = 1;
        text(' ');
      }
      text(' ');
      if (s.activefac === 10) {
        text(' ');
        t.fac = s.faction.elder;
        text(' ');
        t.facname = 'KINGDOM OF NEW EDEN';
        text(' ');
      }
      text(' ');
      if (s.activefac === 11) {
        text(' ');
        t.fac = s.faction.moon;
        text(' ');
        t.facname = 'THE CHURCH OF THE TWO MOONS';
        text(' ');
        t.dona = 1;
        text(' ');
        if (s.mcrel.faith === 6) {
          t.dona = 0;
        }
        text(' ');
        if (!setup.raanaModuleEnabledV16146('standing_caps') && t.fac.standing >= 70) {
          t.fac.standing = Math.min(t.fac.standing, setup.raanaStandingCapV16159(t.fac));
          t.capr = true;
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 12) {
        text(' ');
        t.fac = s.faction.christian;
        text(' ');
        t.facname = 'THE CATHOLIC CHURCH';
        text(' ');
        t.facover = true;
        text('  ');
        t.rank = 'Citizen';
        text(' ');
        if (t.fac.standing >= 6) {
          t.rank = 'Lay Brother';
        }
        text(' ');
        if (t.fac.standing >= 40) {
          t.rank = 'Acolyte';
        }
        text(' ');
        if (s.mctraitiron >= 100) {
          t.rank = 'Iron Knight';
        }
        text(' ');
        if (s.mctrait_cathleader >= 100) {
          t.rank = 'Three Wise';
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 13) {
        text(' ');
        include('MCPower');
        text(' ');
        t.fac = s.faction.mc;
        text(' ');
        t.facname = 'House' + ' $pcLastName';
        text(' ');
      }
      text(' ');
      if (s.activefac === 14) {
        text(' ');
        t.fac = s.faction.his;
        text(' ');
        t.facname = 'WHITEHAVEN ACADEMY';
        text(' ');
        if (t.fac.standing >= 10) {
          t.dona = 1;
        }
        text(' ');
        if (!setup.raanaModuleEnabledV16146('standing_caps') && t.fac.standing >= 70) {
          t.fac.standing = Math.min(t.fac.standing, setup.raanaStandingCapV16159(t.fac));
          t.capr = true;
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 15) {
        text(' ');
        t.fac = s.faction.warlord1;
        text(' ');
        t.facname = '$serafort';
        text(' ');
        t.donawep = 0;
        text(' ');
        t.donamoney = 0;
        text(' ');
        if (s.quest_sera >= 3) {
          t.dona = 1;
        }
        text(' ');
        if (s.quest_sera >= 4) {
          t.donawep = 1;
        }
        text(' ');
        if (s.quest_sera >= 5) {
          t.donamoney = 1;
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 16) {
        text(' ');
        t.fac = s.faction.mob;
        text(' ');
        t.facname = 'HOUSE CAROZZA';
        text(' ');
        if (s.credit >= 20000) {
          t.dona = 1;
        }
        text(' ');
        if (setup.raanaHeirStandingCeilingV16143(t.fac, 70) > 70 && t.fac.standing >= 70) {
          t.capr = true;
          t.fac.standing = Math.min(t.fac.standing, setup.raanaHeirStandingCeilingV16143(t.fac, 70));
        } else {
          if (t.fac.standing >= 70) {
            t.fac.standing = 70;
            t.capr = true;
          }
        }
        text(' ');
        if (s.mctraitlaw >= 1) {
          delete t.dona;
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 17) {
        text(' ');
        t.fac = s.faction.ikaanos;
        text(' ');
        if (s.wopos === 20) {
          text(' ');
          t.facname = 'FORT HAMILTON';
          text(' ');
          t.level = 'Class III';
          text(' ');
        }
        text(' ');
        if (s.mcpower >= 15) {
          t.dona = 1;
        }
        text(' ');
        if (
          s.faction.warlord1.men >= 100 &&
          s.quest_sera >= 6 &&
          s.faction.ikaanos.men <= 9999 &&
          (s.mcpower >= 25 || s.credit >= 15000)
        ) {
          text(' ');
          t.fortmenok = true;
          text(' ');
        }
        text(' ');
        if (s.faction.ikaanos.state === 1) {
          text(' ');
          if (!setup.raanaModuleEnabledV16146('standing_caps') && t.fac.standing >= 70) {
            t.fac.standing = Math.min(t.fac.standing, setup.raanaStandingCapV16159(t.fac));
            t.capr = true;
          }
          text(' ');
        }
        text(' ');
        if (s.quest_aria >= 20 && s.faction.ikaanos.state === 2) {
          text(' ');
          if (t.fac.standing >= 80) {
            text(' ');
            t.fac.standing = 80;
            text(' ');
            t.capr = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 18) {
        text(' ');
        t.fac = s.faction.muslim;
        text(' ');
        t.facname = 'THE CALIPHATE';
        text(' ');
        t.dona = 1;
        text(' ');
        if (!setup.raanaModuleEnabledV16146('standing_caps') && t.fac.standing >= 70) {
          t.fac.standing = Math.min(t.fac.standing, setup.raanaStandingCapV16159(t.fac));
          t.capr = true;
        }
        text(' ');
      }
      text(' ');
      if (s.activefac === 19) {
        text(' ');
        t.fac = s.faction.red;
        text(' ');
        t.facname = 'REDHAVEN DISTRICT';
        text(' ');
        t.dona = 0;
        text(' ');
        if (!setup.raanaModuleEnabledV16146('standing_caps') && t.fac.standing >= 70) {
          t.fac.standing = Math.min(t.fac.standing, setup.raanaStandingCapV16159(t.fac));
          t.capr = true;
        }
        text(' ');
      }
      text(' ');
      if (t.facover !== true) {
        text(' ');
        if (t.fac.standing <= 0) {
          text(' ');
          t.rank = 'Outsider';
          text(' ');
        } else if (t.fac.standing <= 14) {
          text(' ');
          t.rank = 'Novice';
          text(' ');
        } else if (t.fac.standing <= 14) {
          text(' ');
          t.rank = 'Adept';
          text(' ');
        } else if (t.fac.standing <= 24) {
          text(' ');
          t.rank = 'Vigilant';
          text(' ');
        } else if (t.fac.standing <= 44) {
          text(' ');
          t.rank = 'Acolyte';
          text(' ');
        } else if (t.fac.standing <= 74) {
          text(' ');
          t.rank = 'Master';
          text(' ');
        } else if (t.fac.standing <= 99) {
          text(' ');
          t.rank = 'High Warden';
          text(' ');
        } else {
          text(' ');
          t.rank = 'Grandmaster';
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.fac.focus === 0) {
        t.focus = 'Agrarian';
      }
      text(' ');
      if (t.fac.focus === 1) {
        t.focus = 'Mercenary';
      }
      text(' ');
      if (t.fac.focus === 2) {
        t.focus = 'Industry';
      }
      text(' ');
      if (t.fac.focus === 3) {
        t.focus = 'Trade';
      }
      text(' ');
      if (t.fac.focus === 4) {
        t.focus = 'Slave trade';
      }
      text(' ');
      if (t.fac.focus === 5) {
        t.focus = 'Crime';
      }
      text(' ');
      if (t.fac.focus === 6) {
        t.focus = 'Prostitution';
      }
      text(' ');
      if (t.fac.focus === 7) {
        t.focus = 'Tech';
      }
      text(' ');
      if (t.fac.focus === 8) {
        t.focus = 'Culture';
      }
      text(' ');
      if (t.fac.focus === 9) {
        t.focus = 'Administration';
      }
      text(' ');
      if (s.standing === 1) {
        t.fac.standfill += 10;
      }
      text(' ');
      if (s.standing === 2) {
        t.fac.standfill += 100;
      }
      text(' ');
      if (s.standing === 3) {
        t.fac.standfill += 1000;
      }
      text(' ');
      if (s.standing === 4) {
        t.fac.standfill += 70;
      }
      text(' ');
      if (s.standing === 5) {
        t.fac.standfill += 120;
      }
      text(' ');
      if (s.standing === 6) {
        t.fac.standfill += 350;
      }
      text(' ');
      if (s.standing === 7) {
        t.fac.standfill += 700;
      }
      text(' ');
      if (s.standing === 8) {
        t.fac.standfill += 100;
      }
      text(' ');
      if (setup.raanaHeirStandingCeilingV16143(t.fac, 150) > 150 && t.fac.standing >= 150) {
        t.capr = true;
        t.fac.standing = Math.min(t.fac.standing, setup.raanaHeirStandingCeilingV16143(t.fac, 150));
      } else {
        if (s.activefac >= 1 && t.fac.standing >= 150) {
          t.capr = true;
          t.fac.standing = 150;
        }
      }
      text('  ');
      if (s.standing <= 3) {
        s.take = 5;
      }
      text(' ');
      if (s.standing >= 4) {
        s.take = 1;
      }
      text(' ');
      if (s.standing >= 1) {
        text(' ');
        if (t.fac.standing <= 20) {
          t.fac.standfill *= 2;
        }
        text(' ');
      }
      text(' ');
      if (t.fac.standfill >= t.fac.power) {
        text(' ');
        if (t.fac.standfill >= t.fac.power * 2) {
          text(' ');
          t.fac.standing += 1;
          text(' ');
          t.fac.power += 1;
          text(' ');
        }
        text(' ');
        if (t.fac.standfill >= t.fac.power * 3) {
          text(' ');
          if (t.fac.standing <= 30) {
            t.fac.standing += 1;
          }
          text(' ');
          t.fac.power += 1;
          text(' ');
        }
        text(' ');
        if (t.fac.standfill >= t.fac.power * 4) {
          text(' ');
          if (t.fac.standing <= 50) {
            t.fac.standing += 1;
          }
          text(' ');
          t.fac.power += 1;
          text(' ');
        }
        text(' ');
        if (t.fac.standfill >= t.fac.power * 5) {
          text(' ');
          if (t.fac.standing <= 80) {
            t.fac.standing += 1;
          }
          text(' ');
          t.fac.power += 1;
          text(' ');
        }
        text(' ');
        t.fac.standfill = 0;
        text(' ');
        t.fac.standing += 1;
        text(' ');
        t.fac.power += 1;
        text(' ');
      }
      text(' ');
      include('NewSounds');
      if (s.standing === 7 && s.wopos === 57) {
        s.seraauto = 25;
      }
      if (s.standing === 4 && s.wopos === 57) {
        s.serasword += 20;
      }
      if (s.activefac === 7 && s.faction.ikaanos.control >= 10) {
        text(' ');
        if (s.standing === 3 || s.standing === 6 || s.standing === 7 || s.standing === 6) {
          s.faction.ikaanos.control -= 1;
        }
        text(' ');
      }
      if (s.activefac === 11 && s.faction.ikaanos.corruption >= 31) {
        text(' ');
        if (s.standing === 3) {
          s.faction.ikaanos.corruption -= 1;
        }
        text(' ');
      }
      if (s.activefac === 12 && s.faction.ikaanos.corruption >= 31 && t.fac.power >= 200) {
        text(' ');
        if (s.standing === 3) {
          s.faction.ikaanos.corruption -= 1;
        }
        text(' ');
      }
      if (s.activefac === 17) {
        text(' ');
        if (s.standing <= 3 && s.faction.ikaanos.control <= 29) {
          s.faction.ikaanos.control += 1;
        }
        text(' ');
        if (s.standing >= 4 && s.standing <= 7 && s.faction.ikaanos.control <= 59) {
          s.faction.ikaanos.control += 1;
        }
        text(' ');
      }
      delete s.standing;
      el('div', { class: 'row' }, () => {
        el('div', { class: 'introleft2' }, () => {
          html('<div class="paddslleft"> <div class="headsign">faction overview</div> </div>');
          el('center', {}, () => {
            el('div', { class: 'tex19px paddslleft' }, () => {
              el('strong', {}, () => {
                show(t.facname, '_facname');
              });
              if (s.activefac === 17) {
                text(' (');
                show(t.level, '_level');
                text(')');
              }
            });
          });
          html('<br><br>');
          setup.raanaEnsureLoyalty();
          t.raanaLoyaltyKey = null;
          t.raanaLoyaltyName = '';
          if (s.activefac === 1) {
            t.raanaLoyaltyKey = 'aesir';
            t.raanaLoyaltyName = 'AESIR';
          }
          if (s.activefac === 2) {
            t.raanaLoyaltyKey = 'kymanto';
            t.raanaLoyaltyName = 'KYMANTO';
          }
          if (s.activefac === 3) {
            t.raanaLoyaltyKey = 'cyker';
            t.raanaLoyaltyName = 'CYKER';
          }
          if (s.activefac === 6) {
            t.raanaLoyaltyKey = 'preacher';
            t.raanaLoyaltyName = 'PREACHER';
          }
          if (s.activefac === 7) {
            t.raanaLoyaltyKey = 'underworld';
            t.raanaLoyaltyName = 'UNDERWORLD';
          }
          if (s.activefac === 12) {
            t.raanaLoyaltyKey = 'catholic';
            t.raanaLoyaltyName = 'CATHOLIC';
          }
          if (s.activefac === 14) {
            t.raanaLoyaltyKey = 'whitehaven';
            t.raanaLoyaltyName = 'WHITEHAVEN';
          }
          if (s.activefac === 16) {
            t.raanaLoyaltyKey = 'carozza';
            t.raanaLoyaltyName = 'CAROZZA';
          }
          if (s.activefac === 18) {
            t.raanaLoyaltyKey = 'caliphate';
            t.raanaLoyaltyName = 'CALIPHATE';
          }
          if (setup.raanaFactionLoyaltyEnabledV16160() && t.raanaLoyaltyKey !== null) {
            el('center', {}, () => {
              el('div', { class: 'tex16px' }, () => {
                el('strong', {}, () => {
                  show(t.raanaLoyaltyName, '_raanaLoyaltyName');
                  text(' LOYALTY:');
                });
                text(' ');
                print(setup.raanaLoyaltyGet(t.raanaLoyaltyKey));
                text('/200');
                if (setup.raanaModuleEnabledV16146('faction_income')) {
                  html(' &nbsp; | &nbsp; <strong>Faction income:</strong> ');
                  print(setup.raanaLoyaltyIncomePercent(t.raanaLoyaltyKey));
                  text('%');
                }
              });
            });
            html('<div class="tex8px"><br></div>');
          }
          el('div', { class: 'row' }, () => {
            el('div', { class: 'resholderbig3 center' }, () => {
              el('strong', {}, () => {
                text('-  ');
                if (s.activefac === 7 || s.activefac === 1) {
                  text('FIGHTERS ');
                } else if (s.activefac === 9) {
                  text('MEN ');
                } else if (s.activefac === 14) {
                  text('GENTLEMEN ');
                } else if (s.activefac === 17) {
                  text('GARRISON ');
                } else {
                  text('SOLDIERS');
                }
                text(' -');
              });
              html('<br><div class="tex5px padd10side"><hr></div>');
              el('div', { class: 'tex19px padd5top' }, () => {
                if (s.activefac !== 17) {
                  text(' ');
                  el('strong', {}, () => {
                    print(setup.formatNumber(t.fac.men));
                  });
                  text(' ');
                }
                text(' ');
                if (s.activefac === 17) {
                  text(' ');
                  t.facshowmen = t.fac.men;
                  text(' ');
                  if (s.wopos === 20) {
                    text(' ');
                    t.facshowmen /= 10;
                    text(' ');
                    t.facshowmen = Math.round(t.facshowmen);
                    text(' ');
                  }
                  text(' ');
                  el('strong', {}, () => {
                    print(setup.formatNumber(t.facshowmen));
                  });
                  text(' ');
                }
              });
            });
            el('div', { class: 'resholderbig3 center' }, () => {
              html('<strong>- POWER VALUE -</strong><br><div class="tex5px padd10side"><hr></div>');
              el('div', { class: 'tex19px padd5top' }, () => {
                el('strong', {}, () => {
                  print(setup.formatNumber(t.fac.power));
                });
              });
            });
            el('div', { class: 'resholderbig3 center' }, () => {
              html('<strong>- TREASURY -</strong><br><div class="tex5px padd10side"><hr></div>');
              el('div', { class: 'tex19px padd5top' }, () => {
                el('strong', {}, () => {
                  text('$');
                  print(setup.formatNumber(t.fac.money));
                });
              });
            });
          });
          html('<br>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'resholderbig3 center' }, () => {
              html('<strong>- FOCUS -</strong><br><div class="tex5px padd10side"><hr></div>');
              el('div', { class: 'tex19px padd5top' }, () => {
                if (s.activefac !== 17) {
                  text(' ');
                  el('strong', {}, () => {
                    show(t.focus, '_focus');
                  });
                  text(' ');
                }
                text(' ');
                if (s.activefac === 17) {
                  html(' <strong>Military</strong> ');
                }
              });
            });
            el('div', { class: 'resholderbig3 center' }, () => {
              html('<strong>- LEADER -</strong><br><div class="tex5px padd10side"><hr></div>');
              if (s.activefac !== 17) {
                text(' ');
                if (t.fac.standing <= 99 || s.activefac === 12) {
                  el('div', { class: 'tex18px padd5top' }, () => {
                    el('strong', {}, () => {
                      show(t.fac.leader, '_fac.leader');
                    });
                  });
                } else {
                  el('div', { class: 'tex16px' }, () => {
                    if (s.activefac !== 13) {
                      html('<div class="tex7px"><br></div>');
                      el('strong', {}, () => {
                        text('Mr. ');
                        show(s.pcLastName, '$pcLastName');
                      });
                      text(' ');
                    } else {
                      html('<div class="tex18px padd5top"> <strong>You</strong> </div>');
                    }
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.activefac === 17) {
                el('div', { class: 'tex18px padd5top' }, () => {
                  el('strong', {}, () => {
                    text(' ');
                    if (s.wopos === 20) {
                      text('Col. Wateley');
                    }
                    text(' ');
                    if (s.wopos === 60) {
                      text('Major Darhassi');
                    }
                    text(' ');
                  });
                });
              }
            });
            el('div', { class: 'resholderbig3 center' }, () => {
              html('<strong>- MY STANDING -</strong><br><div class="tex5px padd10side"><hr></div>');
              el('div', { class: 'tex18px padd5top' }, () => {
                if (t.capr === true) {
                  text(' ');
                  hovertip('Max standing reached!', () => {
                    el('div', { class: 'red' }, () => {
                      el('strong', {}, () => {
                        show(t.fac.standing, '_fac.standing');
                      });
                    });
                  });
                  text(' ');
                } else {
                  text(' ');
                  el('strong', {}, () => {
                    show(t.fac.standing, '_fac.standing');
                  });
                  text(' ');
                }
                html('<br>');
                if (s.activefac !== 13) {
                  text(' ');
                  hovertip(
                    () => {
                      show(t.fac.standfill, '_fac.standfill');
                      text('/');
                      show(t.fac.power, '_fac.power');
                    },
                    () => {
                      el('div', { class: 'cometer' }, () => {
                        el('meter', { value: String(t.fac.standfill), min: '0', max: String(t.fac.power) });
                      });
                    },
                  );
                  text(' ');
                }
              });
            });
          });
          html('<br>');
          setup.raanaEnsureWar();
          setup.raanaWarEnforceDomainRestrictions();
          t.raanaDiplomacyKey = setup.raanaMasterTargetFromActive(s.activefac);
          if (s.activefac === 13) {
            el('center', {}, () => {
              if (setup.raanaModuleEnabledV16146('house_politics')) {
                action('HOUSE POLITICS', () => {
                  s.raanaFactionExit = s.return;
                  goto('RaanaPolitics');
                });
                text('    ');
              }
              text(' ');
              if (setup.raanaExpandedEnabledV1677('wars')) {
                action('DIPLOMACY', () => {
                  s.raanaFactionExit = s.return;
                  s.raanaDiplomacyActor = 'mc';
                  delete s.raanaDiplomacyResult;
                  goto('RaanaDiplomacy');
                });
              }
              text('  ');
              if (setup.raanaGarrisonRenovatedV1643() === true) {
                text('     ');
                action('GARRISON', () => {
                  s.raanaGarrisonReturn = 'Factions';
                  goto('RaanaGarrison');
                });
                text(' ');
              }
            });
            html('<div class="tex7px"><br></div>');
          } else if (
            setup.raanaWarUnlocked() === true &&
            t.raanaDiplomacyKey !== null &&
            setup.raanaMasterOwned(t.raanaDiplomacyKey) === true
          ) {
            el('center', {}, () => {
              if (setup.raanaExpandedEnabledV1677('wars')) {
                action('DIPLOMACY', () => {
                  s.raanaFactionExit = s.return;
                  s.raanaDiplomacyActor = t.raanaDiplomacyKey;
                  delete s.raanaDiplomacyResult;
                  goto('RaanaDiplomacy');
                });
              }
            });
            html('<div class="tex7px"><br></div>');
          }
          text('  ');
          setup.raanaEnsureMaster();
          text(' ');
          t.raanaMasterKey = setup.raanaMasterTargetFromActive(s.activefac);
          text(' ');
          if (t.raanaMasterKey !== null) {
            html('<div class="tex7px"><br></div>');
            el('center', {}, () => {
              if (setup.raanaMasterOwned(t.raanaMasterKey)) {
                html('<div class="green tex18px"><strong>UNDER YOUR CONTROL</strong></div>');
              } else {
                text(' ');
                if (setup.raanaModuleEnabledV16146('declare_master')) {
                  action('DECLARE MASTER', () => {
                    s.raanaFactionExit = s.return;
                    s.raanaMasterTarget = t.raanaMasterKey;
                    delete s.raanaMasterResult;
                    goto('RaanaDeclareMaster');
                  });
                }
                text(' ');
              }
            });
            html('<div class="tex7px"><br></div>');
          }
          text(' ');
          if (s.activefac !== 13 && s.activefac !== 12 && t.facover === undefined) {
            el('div', { class: 'tex18px center' }, () => {
              el('strong', {}, () => {
                text('- ');
                if (t.fac.standing <= 99) {
                  text('DONATE');
                } else {
                  text('ENHANCE');
                }
                text(' -');
              });
            });
            if (t.dona === 0) {
              html('<center><strong><em>(Disabled!)</em></strong></center>');
            } else {
              html('<br>');
            }
            el('div', { class: 'row ulvendor' }, () => {
              if (s.activefac === 15 && t.donamoney === 0) {
                t.dona = 0;
              }
              if (s.activefac !== 17 && s.activefac !== 12) {
                text(' ');
                if (s.cash >= 1000 && t.dona >= 1 && s.activefac !== 8) {
                  link('$1,000', 'Factions', () => {
                    t.fac.money += 1000;
                    s.standing = 1;
                    s.cash -= 1000;
                  });
                } else {
                  html('<p class="ulvendorown">$1,000</p>');
                }
                text(' ');
                if (s.cash >= 10000 && t.dona >= 1 && s.activefac !== 8) {
                  link('$10,000', 'Factions', () => {
                    t.fac.money += 10000;
                    s.standing = 2;
                    s.cash -= 10000;
                  });
                } else {
                  html('<p class="ulvendorown">$10,000</p>');
                }
                text(' ');
                if (s.cash >= 100000 && t.dona >= 1) {
                  link('$100,000', 'Factions', () => {
                    t.fac.money += 100000;
                    s.standing = 3;
                    s.cash -= 100000;
                  });
                } else {
                  html('<p class="ulvendorown">$100,000</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.activefac === 12) {
                text(' ');
                if (s.ownnecklace3 >= 10 && t.dona >= 1) {
                  link('x10 g. necklace', 'Factions', () => {
                    t.fac.money += 10000;
                    s.standing = 2;
                    s.ownnecklace3 -= 10;
                  });
                } else {
                  html('<p class="ulvendorown">x10 g. necklace</p>');
                }
                text(' ');
                if (s.cash >= 10000 && t.dona >= 1) {
                  link('$10,000', 'Factions', () => {
                    t.fac.money += 10000;
                    s.standing = 2;
                    s.cash -= 10000;
                  });
                } else {
                  html('<p class="ulvendorown">$10,000</p>');
                }
                text(' ');
                if (s.cash >= 100000 && t.dona >= 1) {
                  link('$100,000', 'Factions', () => {
                    t.fac.money += 100000;
                    s.standing = 3;
                    s.cash -= 100000;
                  });
                } else {
                  html('<p class="ulvendorown">$100,000</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.activefac === 17) {
                text(' ');
                if (s.ownpistol >= 100 && t.dona >= 1) {
                  link('x100 pistols', 'Factions', () => {
                    s.standing = 2;
                    s.ownpistol -= 100;
                  });
                } else {
                  html('<p class="ulvendorown">x100 pistols</p>');
                }
                text(' ');
                if (s.ownknife >= 250 && t.dona >= 1) {
                  link('x250 knives', 'Factions', () => {
                    s.standing = 2;
                    s.ownknife -= 250;
                  });
                } else {
                  html('<p class="ulvendorown">x250 knives</p>');
                }
                text(' ');
                if (s.a9mm >= 1000 && t.dona >= 1) {
                  link('x1,000 9mm', 'Factions', () => {
                    s.standing = 2;
                    s.a9mm -= 1000;
                  });
                } else {
                  html('<p class="ulvendorown">x1,000 9mm</p>');
                }
                text(' ');
              }
            });
            html('<div class="tex8px"><br></div>');
            el('div', { class: 'row ulvendor' }, () => {
              if (s.activefac !== 14 && s.activefac !== 17 && s.activefac !== 12 && s.activefac !== 18) {
                text(' ');
                if (s.activefac === 15 && t.donawep === 0) {
                  t.dona = 0;
                }
                text(' ');
                if (s.activefac === 15 && t.fac.standing >= 15) {
                  t.dona = 1;
                }
                text(' ');
                if (s.ownsword >= 20 && t.dona >= 1) {
                  link('x20 swords', 'Factions', () => {
                    t.fac.power += 1;
                    s.ownsword -= 20;
                    s.standing = 4;
                  });
                } else {
                  html('<p class="ulvendorown">x20 swords</p>');
                }
                text(' ');
                if (s.activefac !== 15 && s.activefac !== 7) {
                  text(' ');
                  if (s.ownrifle >= 10 && t.dona >= 1) {
                    link('x10 rifles', 'Factions', () => {
                      t.fac.power += 1;
                      s.ownrifle -= 10;
                      s.standing = 5;
                    });
                  } else {
                    html('<p class="ulvendorown">x10 rifles</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.ownautorifle >= 25 && t.dona >= 1) {
                    link('x25 auto rifles', 'Factions', () => {
                      t.fac.power += 1;
                      s.ownautorifle -= 25;
                      s.standing = 7;
                    });
                  } else {
                    html('<p class="ulvendorown">x25 auto rifles</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.activefac !== 1 && s.activefac !== 15 && s.activefac !== 17 && s.activefac !== 12) {
                  text(' ');
                  if (s.owncoil >= 10 && t.dona >= 1) {
                    link('x10 coilguns', 'Factions', () => {
                      t.fac.power += 2;
                      s.owncoil -= 10;
                      s.standing = 6;
                    });
                  } else {
                    html('<p class="ulvendorown">x10 coilguns</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.activefac !== 17) {
                    text(' ');
                    if (s.activefac === 15) {
                      t.dona = 1;
                    }
                    text(' ');
                    if (s.takensl >= 1 && t.dona >= 1) {
                      link('captured slaves', 'BusinessEngine', () => {
                        s.scaving = 57;
                        s.comesfromfaction = true;
                      });
                    } else {
                      html('<p class="ulvendorown">captured slaves</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.activefac === 12) {
                text(' ');
                if (s.ownartifact3 >= 1 && t.dona >= 1) {
                  link('x1 Artifact (Rare)', 'Factions', () => {
                    s.ownartifact3 -= 1;
                    s.standing = 8;
                  });
                } else {
                  html('<p class="ulvendorown">x1 Artifact (Rare)</p>');
                }
                text(' ');
                if (s.foodstuff >= 750 && t.dona >= 1) {
                  link('x750R', 'Factions', () => {
                    t.fac.power += 1;
                    s.foodstuff -= 750;
                    s.standing = 1;
                  });
                } else {
                  html('<p class="ulvendorown">x750R</p>');
                }
                text(' ');
                if (s.swag >= 250 && t.dona >= 1) {
                  link('x250 Merch', 'Factions', () => {
                    t.fac.power += 1;
                    s.swag -= 250;
                    s.standing = 4;
                  });
                } else {
                  html('<p class="ulvendorown">x250 Merch</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.activefac === 17) {
                text(' ');
                if (s.ownsword >= 100 && t.dona >= 1) {
                  link('x100 swords', 'Factions', () => {
                    t.fac.power += 1;
                    s.ownsword -= 100;
                    s.standing = 4;
                  });
                } else {
                  html('<p class="ulvendorown">x100 swords</p>');
                }
                text(' ');
                if (s.ownrifle >= 100 && t.dona >= 1) {
                  link('x100 rifles', 'Factions', () => {
                    t.fac.power += 1;
                    s.ownrifle -= 100;
                    s.standing = 5;
                  });
                } else {
                  html('<p class="ulvendorown">x100 rifles</p>');
                }
                text(' ');
                if (s.ownautorifle >= 50 && t.dona >= 1) {
                  link('x50 auto rifles', 'Factions', () => {
                    t.fac.power += 1;
                    s.ownautorifle -= 50;
                    s.standing = 7;
                  });
                } else {
                  html('<p class="ulvendorown">x50 auto rifles</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.activefac === 14 || s.activefac === 18) {
                text(' ');
                if (s.ownartifact3 >= 1 && t.dona >= 1) {
                  link('x1 Artifact (Rare)', 'Factions', () => {
                    s.ownartifact3 -= 1;
                    s.standing = 8;
                  });
                } else {
                  html('<p class="ulvendorown">x1 Artifact (Rare)</p>');
                }
                text(' ');
                if (s.ownart >= 1 && t.dona >= 1) {
                  link('x1 Art', 'Factions', () => {
                    t.fac.power += 1;
                    s.ownart -= 1;
                    s.standing = 2;
                  });
                } else {
                  html('<p class="ulvendorown">x1 Art</p>');
                }
                text(' ');
                if (s.swag >= 200 && t.dona >= 1) {
                  link('x200 Merch', 'Factions', () => {
                    t.fac.power += 1;
                    s.swag -= 200;
                    s.standing = 4;
                  });
                } else {
                  html('<p class="ulvendorown">x200 Merch</p>');
                }
                text(' ');
              }
            });
            if (s.activefac === 9 || t.ariarep === true || t.fortmenok === true) {
              html('<div class="tex8px"><br></div>');
              el('div', { class: 'row ulvendor' }, () => {
                if (s.faction.warlord1.men >= 76 && s.faction.warlord1.standing >= 100) {
                  link('+1 man (Sera)', 'Factions', () => {
                    s.faction.warlord1.men -= 1;
                    t.fac.men += 1;
                    s.standing = 5;
                  });
                } else {
                  html('<p class="ulvendorown">+1 man (Sera)</p>');
                }
                text(' ');
                if (s.faction.warlord1.men >= 85 && s.faction.warlord1.standing >= 100) {
                  link('+10 men (Sera)', 'Factions', () => {
                    s.faction.warlord1.men -= 10;
                    t.fac.men += 10;
                    s.standing = 7;
                  });
                } else {
                  html('<p class="ulvendorown">+10 men (Sera)</p>');
                }
                text(' ');
                if (s.faction.warlord1.men >= 100 && s.faction.warlord1.standing >= 100) {
                  link('+25 men (Sera)', 'Factions', () => {
                    s.faction.warlord1.men -= 25;
                    t.fac.men += 25;
                    s.standing = 3;
                  });
                } else {
                  html('<p class="ulvendorown">+25 men (Sera)</p>');
                }
              });
            }
            text('  ');
          } else if (s.activefac !== 13 || t.facover === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholderbig3 center' }, () => {
                html('<strong>- MY RANK -</strong><br><div class="tex5px padd10side"><hr></div>');
                el('div', { class: 'tex18px padd5top' }, () => {
                  el('strong', {}, () => {
                    text(' ');
                    show(t.rank, '_rank');
                    text(' ');
                  });
                });
              });
              el('div', { class: 'resholderbig3 center' }, () => {
                html('<strong>- INFLUENCE -</strong><br><div class="tex5px padd10side"><hr></div>');
                el('div', { class: 'tex19px padd5top' }, () => {
                  el('strong', {}, () => {
                    show(t.fac.influence, '_fac.influence');
                    text('%');
                  });
                });
              });
              el('div', { class: 'resholderbig3 center' }, () => {
                html('<strong>- DEPRAVITY -</strong><br><div class="tex5px padd10side"><hr></div>');
                el('div', { class: 'tex18px padd5top' }, () => {
                  el('strong', {}, () => {
                    show(t.fac.depravity, '_fac.depravity');
                    text('/100');
                  });
                });
              });
            });
            html('<br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholderbig3 center' }, () => {
                if (s.activefac === 12) {
                  html('  <strong>- IRON KNIGHTS -</strong><br><div class="tex5px padd10side"><hr></div>');
                  el('div', { class: 'tex18px padd5top' }, () => {
                    el('strong', {}, () => {
                      text(' ');
                      if (t.fac.ironmen === undefined) {
                        text('0');
                      } else {
                        show(t.fac.ironmen, '_fac.ironmen');
                      }
                      text(' ');
                    });
                  });
                } else if (s.activefac === 1) {
                  html('  <strong>- HUSCARLS -</strong><br><div class="tex5px padd10side"><hr></div>');
                  el('div', { class: 'tex18px padd5top' }, () => {
                    el('strong', {}, () => {
                      text(' ');
                      if (t.fac.huscarls === undefined) {
                        text('0');
                      } else {
                        show(t.fac.huscarls, '_fac.huscarls');
                      }
                      text(' ');
                    });
                  });
                }
              });
              html(
                '<div class="resholderbig3 center"> <strong>- RESERVED -</strong><br> <div class="tex5px padd10side">' +
                  '<hr></div> <div class="tex19px padd5top"> <strong>0</strong> </div> </div>' +
                  '<div class="resholderbig3 center"> <strong>- RESERVED -</strong><br> <div class="tex5px padd10side">' +
                  '<hr></div> <div class="tex18px padd5top"> <strong>0</strong> </div> </div>',
              );
            });
          }
          text(' ');
          if (s.activefac === 13) {
            t.offbutt = true;
            html('<br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholderbig3 center' }, () => {
                html('<strong>- CIVILIANS -</strong><br><div class="tex5px padd10side"><hr></div>');
                el('div', { class: 'tex19px padd5top' }, () => {
                  el('strong', {}, () => {
                    show(t.fac.civil, '_fac.civil');
                  });
                });
              });
              el('div', { class: 'resholderbig3 center' }, () => {
                html('<strong>- CAPTAIN -</strong><br><div class="tex5px padd10side"><hr></div>');
                el('div', { class: 'tex18px padd5top' }, () => {
                  el('strong', {}, () => {
                    text(' ');
                    if (s.captainname === undefined) {
                      text('None');
                    } else {
                      show(s.captainname, '$captainname');
                    }
                    text(' ');
                  });
                });
              });
              el('div', { class: 'resholderbig3 center' }, () => {
                html('<strong>- TRADE POWER -</strong><br><div class="tex5px padd10side"><hr></div>');
                el('div', { class: 'tex18px padd5top' }, () => {
                  el('strong', {}, () => {
                    show(t.fac.businf, '_fac.businf');
                  });
                });
              });
            });
          }
          el('div', { class: 'lowbottom ulsmall' }, () => {
            if (s.activefac === 13) {
              el('div', { class: 'row' }, () => {
                action('Offspring', () => {
                  goto('Factions');
                  s.offshow = true;
                  delete s.noclick;
                });
                text(' ');
                if (s.raanaFactionExit !== undefined) {
                  text(' ');
                  action(
                    'Return',
                    () => {
                      delete s.noclick;
                      delete s.raanaFactionExit;
                    },
                    s.raanaFactionExit,
                  );
                  text(' ');
                } else {
                  text(' ');
                  action(
                    'Return',
                    () => {
                      delete s.noclick;
                    },
                    s.return,
                  );
                  text(' ');
                }
                html('<p class="ulsmallused"> Vassals </p>');
              });
            } else {
              text(' ');
              if (s.wopos !== 25) {
                text(' ');
                action(
                  'Return',
                  () => {
                    delete s.noclick;
                  },
                  s.return,
                );
                text(' ');
              } else {
                text(' ');
                action('Return', () => {
                  goto('MScaving');
                  delete s.noclick;
                });
                text(' ');
              }
              text(' ');
            }
          });
        });
        el('div', { class: 'introleft2' }, () => {
          if (s.offshow !== true) {
            html('<br><br>');
          }
          text(' ');
          if (s.nsfw === 1 && (s.activefac === 6 || s.activefac === 2)) {
            text(' ');
            t.nsfwblock = true;
            text(' ');
          }
          text(' ');
          if (s.activefac !== 13 && t.nsfwblock === undefined) {
            el('div', { class: 'facpic' }, () => {
              image(s.imgpath + 'Exterior/fac' + s.activefac + '.jpg');
            });
          }
          text(' ');
          if (s.activefac === 13) {
            text(' ');
            if (s.offshow !== true) {
              html('<br><br>');
              image(s.imgpath + 'ch/herald.png');
              text(' ');
            } else {
              if (s.off === undefined) {
                text(' ');
                s.off = {
                  work0: 0,
                  work1: 0,
                  work2: 0,
                  work3: 0,
                  work4: 0,
                  work5: 0,
                  work6: 0,
                  work7: 0,
                  work8: 0,
                  work9: 0,
                  work10: 0,
                  work11: 0,
                };
                text(' ');
              }
              html('<div class="headsign">ACTIVE OFFSPRING</div>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>BETWEEN JOBS</strong><br>');
                  show(s.off.work0, '$off.work0');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>SLACKERS</strong><br>');
                  show(s.off.work1, '$off.work1');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>DILETTANTES</strong><br>');
                  show(s.off.work2, '$off.work2');
                });
              });
              html('<br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>WORKERS</strong><br>');
                  show(s.off.work3, '$off.work3');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>SURVIVALISTS</strong><br>');
                  show(s.off.work4, '$off.work4');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>PERFORMERS</strong><br>');
                  show(s.off.work5, '$off.work5');
                });
              });
              html('<br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>SELL-SWORDS</strong><br>');
                  show(s.off.work6, '$off.work6');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>PROFESSORS</strong><br>');
                  show(s.off.work7, '$off.work7');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>SCIENTISTS</strong><br>');
                  show(s.off.work8, '$off.work8');
                });
              });
              html('<br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>SLUTS</strong><br>');
                  show(s.off.work9, '$off.work9');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>RAPISTS</strong><br>');
                  show(s.off.work10, '$off.work10');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>SLAVE TRAINERS</strong><br>');
                  show(s.off.work11, '$off.work11');
                });
              });
              html('<br><br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>BALANCE</strong><br>');
                  el('em', {}, () => {
                    if (s.osbal >= 0) {
                      text('+');
                    }
                    show(s.osbal, '$osbal');
                    text(' dollars/day');
                  });
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>INFLUENCE</strong><br>');
                  el('em', {}, () => {
                    if (s.osinf >= 0) {
                      text('+');
                    }
                    show(s.osinf, '$osinf');
                    text(' Influence/day');
                  });
                });
              });
              delete s.offshow;
            }
            text(' ');
          }
        });
      });
    });
  });
}
