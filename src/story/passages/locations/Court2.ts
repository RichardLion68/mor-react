// Migrated from Twine passage "Court2" (tags: gray nobr no-transition).
import {
  action,
  el,
  hovertip,
  html,
  image,
  include,
  link,
  linkReplace,
  popup,
  print,
  random,
  s,
  setup,
  show,
  t,
  text,
} from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'Court2', tags: ['gray', 'nobr', 'no-transition'] };

export default function p_Court2() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          text('  ');
          if (t.ariahere === true && s.quest_aria >= 30 && s.quest_aria <= 98) {
            text(' ');
            t.ariach = true;
            text(' ');
          }
          text(' ');
          if (s.courtday === undefined) {
            s.courtday = 0;
          }
          text(' ');
          if (s.courtlevel === undefined) {
            s.courtlevel = 1;
          }
          text(' ');
          if (s.courtxp === undefined) {
            s.courtxp = 0;
          }
          text(' ');
          if (s.senatedis === undefined) {
            s.senatedis = 0;
          }
          text(' ');
          if (s.hamtrade === undefined) {
            s.hamtrade = 0;
          }
          text('  ');
          if (s.senatedis > 50) {
            s.senatedis = 50;
          }
          text(' ');
          t.cost = 0;
          text(' ');
          t.inflcost = 0;
          text(' ');
          t.boost = 0;
          text(' ');
          t.bribe = 0;
          text(' ');
          t.pow = 0;
          text(' ');
          t.credy = 0;
          text(' ');
          t.palcredy = 0;
          text(' ');
          t.dis = 1;
          text(' ');
          t.rankeff = 3;
          text(' ');
          include('MCClothes');
          if (s.manipulate >= 100) {
            t.dis += 1;
          }
          if (s.mctraitevil >= 100) {
            t.dis += 1;
          }
          if (t.mastercharm >= 100) {
            t.dis += 1;
          }
          t.base = s.manipulate;
          t.base += s.masterint;
          t.base += t.mastercharm;
          t.base /= 3;
          t.base = Math.round(t.base);
          if (t.base >= 130) {
            t.base = 130;
          }
          if (s.diff <= 1) {
            text(' ');
            t.base -= 50;
            text(' ');
            t.diffbase = 50;
            text(' ');
          } else if (s.diff <= 2) {
            text(' ');
            t.base -= 65;
            text(' ');
            t.diffbase = 65;
            text(' ');
          } else {
            text(' ');
            t.base -= 75;
            text(' ');
            t.diffbase = 75;
            text(' ');
          }
          if (s.mcpower <= 29) {
            t.base -= 25;
            t.pow -= 25;
          }
          if (s.mcpower <= 49) {
            t.base -= 10;
            t.pow -= 10;
          }
          if (s.mcpower <= 99) {
            t.base -= 5;
            t.pow += 5;
          }
          if (s.mcpower >= 150) {
            t.base += 2;
            t.pow += 2;
          }
          if (s.mcpower >= 200) {
            t.base += 3;
            t.pow += 3;
          }
          if (s.mcpower >= 500) {
            t.base += 3;
            t.pow += 3;
          }
          if (s.mcpower >= 1000) {
            t.base += 5;
            t.pow += 5;
          }
          if (s.mcpower >= 2000) {
            t.base += 4;
            t.pow += 4;
          }
          if (s.mcpower >= 5000) {
            t.base += 4;
            t.pow += 4;
          }
          if (s.mcpower >= 10000) {
            t.base += 4;
            t.pow += 4;
          }
          if (s.mcpower >= 15000) {
            t.base += 8;
            t.pow += 8;
          }
          if (s.mctraitsavior >= 75) {
            t.base += 20;
          }
          if (s.plimp[3] === 2 && s.faction.ikaanos.control >= 10) {
            t.base -= 30;
          }
          if (s.plimp[3] === 2 && s.faction.ikaanos.control <= 4 && s.faction.ikaanos.prosp <= 4) {
            t.base += 20;
          }
          if (s.quest_aria >= 25 && s.quest_aria <= 98 && t.ariahere === true) {
            t.base += 10;
          }
          if (s.credit >= 25000) {
            t.base += 2;
            t.credy += 2;
          }
          if (s.credit >= 100000) {
            t.base += 5;
            t.credy += 5;
          }
          if (s.credit >= 250000) {
            t.base += 5;
            t.credy += 5;
          }
          if (s.credit >= 1000000) {
            t.base += 5;
            t.credy += 5;
          }
          if (s.palcred >= 1500) {
            t.base += 4;
            t.palcredy += 4;
          }
          if (s.palcred >= 5000) {
            t.base += 6;
            t.palcredy += 6;
          }
          if (s.palcred >= 7500) {
            t.base += 6;
            t.palcredy += 6;
          }
          if (s.palcred >= 10000) {
            t.base += 10;
            t.palcredy += 10;
          }
          if (s.quest_aria >= 25 && s.quest_aria <= 98) {
            t.base += 10;
          }
          if (s.quest_aria >= 25 && s.quest_aria <= 98 && s.npc.av11.status === 10 && s.npc.av11.masterlove >= 75) {
            t.base += 10;
          }
          if (s.quest_aria >= 99) {
            t.base += 5;
          }
          if (s.adpos3 === 1) {
            t.bribe += 75000;
            t.boost += 15;
          }
          if (s.senatedis >= 1) {
          }
          if (s.courtxp <= 79) {
            text(' ');
            s.courtlevel = 1;
            text(' ');
          } else if (s.courtxp <= 119) {
            text(' ');
            s.courtlevel = 2;
            text(' ');
          } else if (s.courtxp <= 174) {
            text(' ');
            s.courtlevel = 3;
            text(' ');
          } else if (s.courtxp <= 299) {
            text(' ');
            s.courtlevel = 4;
            text(' ');
          } else {
            text(' ');
            s.courtlevel = 5;
            text(' ');
          }
          t.rankgive = 0;
          if (s.courtlevel === 1) {
            t.rank = 'Orator';
            if (s.courtxp <= 19) {
              t.base -= 30;
              t.rankgive -= 30;
            } else {
              t.base -= 20;
              t.rankgive -= 20;
            }
            text(' ');
          } else if (s.courtlevel === 2) {
            t.rank = 'Lawmaker';
            t.base -= 15;
            t.rankgive -= 15;
            text(' ');
          } else if (s.courtlevel === 3) {
            t.rank = 'Legislator';
            t.rankeff += 1;
            t.base += 5;
            t.rankgive += 5;
            text(' ');
          } else if (s.courtlevel === 4) {
            t.rank = 'Senator';
            t.base += 20;
            t.rankgive += 20;
            t.rankeff += 2;
            text(' ');
          } else if (s.courtlevel === 5) {
            t.rank = 'High Senator';
            t.base += 40;
            t.rankgive += 40;
            t.rankeff += 3;
            text(' ');
          } else if (s.courtlevel === 6) {
            t.rank = 'Hierophant';
            text('  ');
            t.base += 15;
            t.rankgive += 15;
            text(' ');
          }
          if (s.courtlevel === 5) {
            text(' ');
            t.highsenator = s.pcFirstName + ' ' + s.pcLastName;
            text(' ');
          } else if (s.faction.ikaanos.state === 2) {
            text(' ');
            if (s.days <= 3991) {
              text(' ');
              t.highsenator = 'Ruby Witter';
              text(' ');
            } else if (s.days <= 10949) {
              text(' ');
              t.highsenator = 'Charles Danforth';
              text(' ');
            } else {
              text(' ');
              t.highsenator = 'Michael Esterhazy';
              text(' ');
            }
            text(' ');
          } else if (s.faction.ikaanos.state === 1) {
            text(' ');
            if (s.days <= 1591) {
              text(' ');
              t.highsenator = 'Hawaii Adler';
              text(' ');
            } else if (s.days <= 12040) {
              text(' ');
              t.highsenator = 'Madran Cyker';
              text(' ');
            } else {
              text(' ');
              t.highsenator = 'Ferenc Dambe';
              text(' ');
            }
            text(' ');
          }
          if (s.masterfilth <= 49 && s.masterfilth >= 25) {
            t.base -= 5;
            t.dirty = 1;
            t.dirtbase = -5;
          }
          if (s.masterfilth <= 24 && s.masterfilth >= 5) {
            t.base -= 10;
            t.dirty = 2;
            t.dirtbase = -10;
          }
          if (s.masterfilth <= 4) {
            t.base -= 15;
            t.dirty = 3;
            t.dirtbase = -15;
          }
          if (s.drunk >= 4) {
            text(' ');
            t.base -= 10;
            text(' ');
            t.drunkbase = 4;
            text(' ');
            if (s.faction.ikaanos.corruption <= 69) {
              t.base -= 15;
            }
            text(' ');
          }
          if (s.drunk >= 8) {
            text(' ');
            t.base -= 15;
            text(' ');
            t.drunkbase = 8;
            text(' ');
            if (s.faction.ikaanos.corruption <= 49) {
              t.base -= 25;
            }
            text(' ');
            if (s.faction.ikaanos.corruption <= 69) {
              t.base -= 25;
            }
            text(' ');
          }
          if (s.quest_smr >= 63) {
            t.base += 25;
          }
          if (s.adpos2 === 1) {
            text(' ');
            t.cost += 1000;
            text(' ');
            t.inflcost += 7500;
            text(' ');
            t.base -= 5;
            text(' ');
            if (s.faction.ikaanos.control >= 60) {
              t.base -= 25;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 90) {
              t.base -= 25;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 19) {
              t.cost *= 2;
              t.inflcost *= 2;
              t.base -= 25;
            }
            text(' ');
            if (s.mcsenatefocus === 2) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
            }
            text(' ');
            if (s.mcsenatefocus === 4) {
              t.cost *= 0.8;
              t.inflcost *= 0.8;
            }
            text(' ');
          }
          if (s.adpos2 === 2) {
            text(' ');
            t.cost += 700;
            text(' ');
            t.inflcost += 3500;
            text(' ');
            t.base += 2;
            text(' ');
            if (s.faction.ikaanos.power <= 9999) {
              t.base -= 25;
            }
            text(' ');
            if (s.mcsenatefocus === 2) {
              t.cost *= 0.8;
              t.inflcost *= 0.8;
            }
            text(' ');
            if (s.mcsenatefocus === 4) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
            }
            text(' ');
          }
          if (s.adpos2 === 3) {
            text(' ');
            t.cost += 1000;
            text(' ');
            t.inflcost += 7500;
            text(' ');
            t.base -= 20;
            text(' ');
            if (s.faction.ikaanos.prosp <= 14) {
              t.cost *= 2;
              t.inflcost *= 2;
              t.base -= 25;
            }
            text(' ');
            if (s.mcsenatefocus === 1) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
            }
            text(' ');
            if (s.mcsenatefocus === 2) {
              t.cost *= 0.8;
              t.inflcost *= 0.8;
            }
            text(' ');
          }
          if (s.adpos2 === 4) {
            text(' ');
            t.cost += 1000;
            text(' ');
            t.inflcost += 7500;
            text(' ');
            t.base -= 5;
            text(' ');
            if (s.faction.ikaanos.prosp <= 24) {
              t.cost -= 200;
              t.inflcost -= 1000;
              t.base += 25;
            }
            text(' ');
            if (s.mcsenatefocus === 1) {
              t.cost *= 0.8;
              t.inflcost *= 0.8;
            }
            text(' ');
            if (s.mcsenatefocus === 2) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
            }
            text(' ');
          }
          if (s.adpos2 === 5) {
            text(' ');
            t.cost += 500;
            text(' ');
            t.inflcost += 3500;
            text(' ');
            t.base += 25;
            text(' ');
            if (s.faction.ikaanos.corruption <= 24) {
              t.base -= 25;
            }
            text(' ');
            if (s.faction.ikaanos.lib <= 24) {
              t.cost *= 2;
              t.inflcost *= 2;
              t.base -= 25;
            }
            text(' ');
            if (s.mcsenatefocus === 3) {
              t.cost *= 0.8;
              t.inflcost *= 0.8;
            }
            text(' ');
          }
          if (s.adpos2 === 6) {
            text(' ');
            t.cost += 3000;
            text(' ');
            t.inflcost += 12000;
            text(' ');
            t.base -= 25;
            text(' ');
            if (s.faction.ikaanos.corruption >= 60) {
              t.base -= 25;
            }
            text(' ');
            if (s.faction.ikaanos.lib >= 75) {
              t.cost *= 2;
              t.inflcost *= 2;
              t.base -= 25;
            }
            text(' ');
            if (s.mcsenatefocus === 3) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
            }
            text(' ');
          }
          if (s.adpos2 === 7) {
            text(' ');
            t.cost += 2000;
            text(' ');
            t.inflcost += 7000;
            text(' ');
            t.base -= 25;
            text(' ');
            if (s.faction.ikaanos.corruption >= 60) {
              t.base -= 25;
            }
            text(' ');
            if (s.faction.ikaanos.corruption >= 75) {
              t.cost *= 2;
              t.inflcost *= 2;
              t.base -= 25;
            }
            text(' ');
            if (s.mcsenatefocus === 3) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
            }
            text(' ');
          }
          if (s.adpos2 === 8) {
            text(' ');
            t.cost += 500;
            text(' ');
            t.inflcost += 4000;
            text(' ');
            t.base += 15;
            text(' ');
            if (s.faction.ikaanos.lib >= 60) {
              t.base -= 25;
            }
            text(' ');
            if (s.faction.ikaanos.corruption <= 24) {
              t.cost *= 2;
              t.inflcost *= 2;
              t.base -= 25;
            }
            text(' ');
            if (s.mcsenatefocus === 3) {
              t.cost *= 0.8;
              t.inflcost *= 0.8;
            }
            text(' ');
          }
          if (s.adpos2 === 9) {
            text(' ');
            t.cost += 500;
            text(' ');
            t.inflcost += 2000;
            text(' ');
            t.base += 10;
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.cost *= 0.5;
              t.inflcost *= 0.5;
              t.base += 15;
            }
            text(' ');
            if (s.faction.bandit.men >= 16000) {
              t.cost *= 0.8;
              t.inflcost *= 0.8;
              t.base += 15;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 80) {
              t.cost *= 2;
              t.inflcost *= 2;
              t.base -= 25;
            }
            text(' ');
            if (s.quest_dengi === 4) {
              t.cost *= 0.5;
              t.inflcost *= 0.5;
              t.base += 25;
            }
            text(' ');
            if (s.mcsenatefocus === 2) {
              t.cost *= 0.8;
              t.inflcost *= 0.8;
            }
            text(' ');
            if (s.mcsenatefocus === 1) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
            }
            text(' ');
            if (s.mcsenatefocus === 4) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
            }
            text(' ');
          }
          if (s.adpos2 === 10) {
            text(' ');
            t.cost += 1500;
            text(' ');
            t.inflcost += 10000;
            text(' ');
            t.base -= 10;
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.cost *= 2.5;
              t.inflcost *= 2.5;
              t.base -= 25;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 80) {
              t.cost *= 0.5;
              t.inflcost *= 0.5;
              t.base += 5;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 40 && s.faction.ikaanos.men <= 7999) {
              t.base -= 25;
            }
            text(' ');
            if (s.faction.ikaanos.control >= 20 && s.faction.ikaanos.men <= 5999) {
              t.base -= 25;
            }
            text(' ');
            if (s.quest_dengi === 4) {
              t.inflcost *= 3.5;
              t.base -= 70;
            }
            text(' ');
            if (s.mcsenatefocus === 1) {
              t.cost *= 0.8;
              t.inflcost *= 0.8;
            }
            text(' ');
            if (s.mcsenatefocus === 2) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
            }
            text(' ');
          }
          if (s.adpos2 === 11) {
            text(' ');
            t.cost += 500;
            text(' ');
            t.inflcost += 5000;
            text(' ');
            t.base -= 10;
            text(' ');
            if (s.faction.ikaanos.prosp <= 24) {
              t.cost *= 0.5;
              t.inflcost *= 0.5;
              t.base += 15;
            }
            text(' ');
            if (s.faction.ikaanos.prosp >= 80) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
              t.base -= 5;
            }
            text(' ');
            if (s.mcsenatefocus === 1) {
              t.cost *= 0.8;
              t.inflcost *= 0.8;
            }
            text(' ');
          }
          if (s.adpos2 === 12) {
            text(' ');
            t.cost += 1500;
            text(' ');
            t.inflcost += 50000;
            text(' ');
            t.base -= 10;
            text(' ');
            if (s.faction.ikaanos.control >= 60) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
              t.base -= 15;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.cost *= 0.5;
              t.inflcost *= 0.9;
              t.base += 15;
            }
            text(' ');
            if (s.faction.ikaanos.control <= 9) {
              t.cost *= 0.5;
              t.inflcost *= 0.8;
              t.base += 15;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 24) {
              t.cost *= 0.5;
              t.inflcost *= 0.7;
              t.base += 5;
            }
            text(' ');
            if (s.faction.ikaanos.prosp <= 9) {
              t.cost *= 0.5;
              t.inflcost *= 0.7;
              t.base += 5;
            }
            text(' ');
          }
          if (s.adpos2 === 13) {
            text(' ');
            t.cost += 500;
            text(' ');
            t.inflcost += 10000;
            text(' ');
            t.base -= 15;
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.cost *= 0.5;
              t.inflcost *= 0.5;
              t.base += 15;
            }
            text(' ');
            if (s.faction.ikaanos.lib <= 24) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
              t.base += 5;
            }
            text(' ');
            if (s.faction.ikaanos.lib >= 50) {
              t.cost *= 0.5;
              t.inflcost *= 0.5;
              t.base += 5;
            }
            text(' ');
          }
          if (s.adpos2 === 14) {
            text(' ');
            t.cost += 800;
            text(' ');
            t.inflcost += 25000;
            text(' ');
            t.base -= 25;
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.cost *= 0.5;
              t.inflcost *= 0.5;
              t.base += 15;
            }
            text(' ');
            if (s.faction.ikaanos.lib >= 50) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
              t.base -= 5;
            }
            text(' ');
            if (s.faction.moon.power >= 10000) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
              t.base -= 5;
            }
            text(' ');
          }
          if (s.adpos2 === 15) {
            text(' ');
            t.cost += 200;
            text(' ');
            t.inflcost += 25000;
            text(' ');
            t.base += 15;
            text(' ');
            if (s.faction.ikaanos.control <= 24) {
              t.cost *= 0.5;
              t.inflcost *= 0.5;
              t.base += 15;
            }
            text(' ');
            if (s.faction.ikaanos.lib >= 50) {
              t.cost *= 0.5;
              t.inflcost *= 0.5;
              t.base += 25;
            }
            text(' ');
            if (s.faction.cyker.power >= 10000) {
              t.cost *= 1.5;
              t.inflcost *= 1.5;
              t.base -= 5;
            }
            text(' ');
          }
          if (s.adpos === 1) {
            t.inflcost += 10000;
            t.boost += 15;
          }
          t.cost *= 0.5;
          t.cost = Math.round(t.cost);
          t.inflcost = Math.round(t.inflcost);
          t.base = Math.round(t.base);
          t.questprop = 'unavailable';
          if (s.quest_ellen === 2 && s.courtxp >= 10) {
            text(' ');
            t.questprop = 'forgers (-)';
            text(' ');
            t.stoppeth = true;
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            text('THE SENATE');
            if (s.mcsenatefocus >= 1) {
              html('<br><div class="tex5px"><br></div>');
              el('div', { class: 'tex15px' }, () => {
                if (s.mcsenatefocus === 1) {
                  text('focus: wealth');
                } else if (s.mcsenatefocus === 2) {
                  text('focus: control');
                } else if (s.mcsenatefocus === 3) {
                  text('focus: decadence');
                } else if (s.mcsenatefocus === 4) {
                  text('focus: feudal');
                } else {
                }
              });
            }
          });
          if (s.action === 1) {
            html(
              " With enough Influence and Palace Rating, you're able to directly affect the court and senate of Ikaanos.  <br>" +
                '<br>',
            );
            if (s.credit <= 39999 || s.palcred <= 1000) {
              el('center', {}, () => {
                html(
                  '<div class="red"><strong>INSUFFICIENT POWER ATTRIBUTES!</strong></div><br>' +
                    '  You need at least <strong>40,000 Influence points</strong> and a <strong>' +
                    'Palace Rating of 1,000+</strong><br>to actively attend a Senate Meeting!',
                );
                t.blocked = true;
              });
            } else {
              html('<center> <strong>You meet the prerequisites to attend a Senate Meeting.</strong> </center>');
            }
            html('<br><br>');
          }
          text(' ');
          if (s.action === 2) {
            html('<div class="tex6px"><br></div>');
            el('div', { class: 'row ulsmall' }, () => {
              if (s.adpos2 !== 1) {
                link('Anti Control', 'Court2', () => {
                  s.adpos2 = 1;
                });
              } else {
                html('<p class="ulsmallselect">anti control</p>');
              }
              text(' ');
              if (s.adpos2 !== 3) {
                link('Anti Prosperity', 'Court2', () => {
                  s.adpos2 = 3;
                });
              } else {
                html('<p class="ulsmallselect">anti prosperity</p>');
              }
              text(' ');
              if (s.adpos2 !== 5) {
                link('Anti Liberty', 'Court2', () => {
                  s.adpos2 = 5;
                });
              } else {
                html('<p class="ulsmallselect">anti liberty</p>');
              }
              text(' ');
              if (s.adpos2 !== 7) {
                link('Anti Corr.', 'Court2', () => {
                  s.adpos2 = 7;
                });
              } else {
                html('<p class="ulsmallselect">anti corr.</p>');
              }
            });
            html('<div class="tex5px"><br></div>');
            el('div', { class: 'row ulsmall' }, () => {
              if (s.adpos2 !== 2) {
                link('Pro Control', 'Court2', () => {
                  s.adpos2 = 2;
                });
              } else {
                html('<p class="ulsmallselect">pro control</p>');
              }
              text(' ');
              if (s.adpos2 !== 4) {
                link('Pro Prosperity', 'Court2', () => {
                  s.adpos2 = 4;
                });
              } else {
                html('<p class="ulsmallselect">pro prosperity</p>');
              }
              text(' ');
              if (s.adpos2 !== 6) {
                link('Pro Liberty', 'Court2', () => {
                  s.adpos2 = 6;
                });
              } else {
                html('<p class="ulsmallselect">pro liberty</p>');
              }
              text(' ');
              if (s.adpos2 !== 8) {
                link('Pro Corr.', 'Court2', () => {
                  s.adpos2 = 8;
                });
              } else {
                html('<p class="ulsmallselect">pro corr.</p>');
              }
            });
            html('<div class="tex5px"><br></div>');
            el('div', { class: 'row ulsmall' }, () => {
              if (s.adpos2 !== 9) {
                link('Military (+)', 'Court2', () => {
                  s.adpos2 = 9;
                });
              } else {
                html('<p class="ulsmallselect">military (+)</p>');
              }
              text(' ');
              if (s.adpos2 !== 10) {
                link('Military (-)', 'Court2', () => {
                  s.adpos2 = 10;
                });
              } else {
                html('<p class="ulsmallselect">military (-)</p>');
              }
              text(' ');
              if (s.adpos2 !== 11) {
                link('Market (+)', 'Court2', () => {
                  s.adpos2 = 11;
                });
              } else {
                html('<p class="ulsmallselect">market (+)</p>');
              }
              text(' ');
              if (s.adpos2 !== 12) {
                link('dissidence', 'Court2', () => {
                  s.adpos2 = 12;
                });
              } else {
                html('<p class="ulsmallselect">dissidence</p>');
              }
            });
            html('<div class="tex5px"><br></div>');
            el('div', { class: 'row ulsmall' }, () => {
              if (s.adpos2 !== 13) {
                link('Pro CTM', 'Court2', () => {
                  s.adpos2 = 13;
                });
              } else {
                html('<p class="ulsmallselect">pro ctm</p>');
              }
              text(' ');
              if (s.adpos2 !== 14) {
                link('anti ctm', 'Court2', () => {
                  s.adpos2 = 14;
                });
              } else {
                html('<p class="ulsmallselect">anti ctm</p>');
              }
              text(' ');
              if (s.adpos2 !== 15 && t.questprop !== 'unavailable') {
                link(
                  () => show('' + t.questprop, '""+_questprop'),
                  'Court2',
                  () => {
                    s.adpos2 = 15;
                  },
                );
              } else {
                el('p', { class: 'ulsmallselect' }, () => {
                  show(t.questprop, '_questprop');
                });
              }
              text(' ');
              if (s.adpos2 !== 16 && t.gagga === true) {
                link('dissidence', 'Court2', () => {
                  s.adpos2 = 16;
                });
              } else {
                html('<p class="ulsmallselect">unavailable</p>');
              }
            });
            html('<div class="tex6px"><br></div>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft ulsmall' }, () => {
                html('<strong>- BOOSTERS -</strong><br><div class="tex5px"><br></div>');
                if (s.adpos !== 1 && s.credit >= 30000) {
                  link('influence (-10k)', 'Court2', () => {
                    s.adpos = 1;
                  });
                } else {
                  html('<p class="ulsmallselect">influence (-10k)</p>');
                }
                html('<div class="tex3px"><br></div>');
                if (s.adpos3 !== 1 && s.cash >= 75000) {
                  link('bribe (-$75k)', 'Court2', () => {
                    s.adpos3 = 1;
                  });
                } else if (s.adpos3 === 1) {
                  html('<p class="ulsmallselect">bribe (-$75k)</p>');
                } else if (s.cash <= 74999) {
                  html('<p class="ulsmallused">bribe (-$75k)</p>');
                }
                html('<div class="tex10px"><br></div>');
                link('reset', 'Court2', () => {
                  s.adpos3 = 0;
                  s.adpos = 0;
                  s.adpos4 = 0;
                });
                html('<div class="tex3px"><br></div>');
                if (t.cost > s.palcred) {
                  html('<div class="tex10px"><br></div><strong><em>Insufficient Palace Rating!</em></strong> ');
                } else if (t.inflcost > s.credit) {
                  html('<div class="tex10px"><br></div><strong><em>Insufficient Influence!</em></strong> ');
                } else {
                  text(' ');
                  if (s.adpos2 >= 1 && s.palcred >= t.cost) {
                    link('BEGIN!', 'Court2', () => {
                      s.action = 3;
                    });
                  } else {
                    html('<p class="ulsmallused">BEGIN!</p>');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'vendorleft center' }, () => {
                el('div', { class: 'row left' }, () => {
                  html(
                    '<div class="nameholder1 padd20right"> <strong>PALACE RATING:</strong> <br> <strong>' +
                      'INFLUENCE:</strong><br> <strong>CASH:</strong><br> </div>',
                  );
                  el('div', { class: 'valueholder padd40left' }, () => {
                    if (t.cost >= 1) {
                      text('-');
                    }
                    print(setup.formatNumber(t.cost));
                    html('.<br>');
                    if (t.inflcost >= 1) {
                      text('-');
                    }
                    print(setup.formatNumber(t.inflcost));
                    html('.<br>');
                    if (t.bribe >= 1) {
                      el('div', { class: 'red' }, () => {
                        text('-$');
                        print(setup.formatNumber(t.bribe));
                        text('.');
                      });
                    } else {
                      text('$0.');
                    }
                  });
                });
                el('div', { class: 'left padd40left' }, () => {
                  html('<div class="tex12px"><br></div>');
                  el('li', {}, () => {
                    html('<strong>Current rank:</strong> ');
                    show(t.rank, '_rank');
                    if (t.rankgive < 0) {
                      el('div', { class: 'red' }, () => {
                        text(' (');
                        show(t.rankgive, '_rankgive');
                        text(').');
                      });
                    } else if (t.rankgive >= 1) {
                      el('div', { class: 'green' }, () => {
                        text('(+');
                        show(t.rankgive, '_rankgive');
                        text(').');
                      });
                    } else {
                      text('.');
                    }
                  });
                  el('li', {}, () => {
                    el('strong', {}, () => {
                      action('Base chance:', () => {
                        s.tutorial = 346;
                        popup('QuestTexts');
                      });
                    });
                    text(' ');
                    show(t.base, '_base');
                    if (s.senatedis >= 1) {
                      text(' ');
                      hovertip('Dissidence', () => {
                        el('div', { class: 'green' }, () => {
                          text(' (+');
                          show(s.senatedis, '$senatedis');
                          text(')');
                        });
                      });
                    }
                    text('.');
                  });
                  el('li', {}, () => {
                    html('<strong>From boosters:</strong> ');
                    if (t.boost >= 1) {
                      el('div', { class: 'green' }, () => {
                        text('+');
                        show(t.boost, '_boost');
                        text('.');
                      });
                    } else {
                      show(t.boost, '_boost');
                      text('.');
                    }
                  });
                  if (s.quest_aria >= 25 && s.quest_aria <= 98) {
                    html('<li><strong>New World Order:</strong> <div class="green">+10.</div></li>');
                  }
                  text(' ');
                  if (s.quest_aria >= 99) {
                    html('<li><strong>Bane of The Swallow:</strong> <div class="green">+5.</div></li>');
                  }
                });
              });
            });
          }
          text(' ');
          t.ran = random(1, 5);
          text('   ');
          if (s.action === 3 || s.action === 4) {
            text(' ');
            include('DiceRolls');
            text(' ');
            t.event = true;
            text(' ');
            s.chance = t.base;
            text(' ');
            s.chance += t.boost;
            text(' ');
            s.chance += t.rankgive;
            text(' ');
            s.chance += s.senatedis;
            text(' ');
            s.chance -= s.skillroll;
            text('  ');
            if (s.action11 === true) {
              s.chance += 15;
            }
            text(' ');
            if (s.action11b === true) {
              s.chance -= 15;
            }
            text(' ');
          }
          text('   ');
          if (s.action === 3) {
            text(' ');
            t.nogo = true;
            text(' ');
            addhours(2);
            text(' ');
            s.daycount += 20;
            text(' ');
            s.stampoints -= 10;
            text(' Before ratifying proposed edicts and other government contracts, The Ikaanian Senate holds an ');
            linkReplace(
              ' Audi Homines',
              () => {
                html(' Audi Homines <strong>("Hear The Men" - a tradition that dates back to the dark ages)</strong>');
              },
              true,
            );
            text(' session where landowners and other persons meeting the qualifications of ');
            linkReplace(
              ' oratoris captionem',
              () => {
                html(
                  '  oratoris captionem <strong>' +
                    '(SR-2b (2398) - A citizen of Ikaanos becomes a licensed Orator with access to the lower floors of The Senate if he owns enough land, factories or has a government-issued "declaration of great achievements")</strong>',
                );
              },
              true,
            );
            text(' can sway support in the  ');
            linkReplace(
              ' Court of The Legislators',
              () => {
                html(
                  '  Court of The Legislators <strong>' +
                    '(Also called "The First Chamber". Appointed Legislators pass suggestions and bills from the audi homines session to The Senate)</strong>',
                );
              },
              true,
            );
            html('. <br><br>');
            if (s.adpos2 === 1) {
              html(
                ' <strong>Your proposal</strong>' +
                  " involves a city-wide reformation of military and police assets, including the abolishment of border control and a wider focus on Ikaanos' Great Houses and local militias to handle <em>" +
                  'local</em> problems. ',
              );
            }
            text(' ');
            if (s.adpos2 === 2) {
              html(
                ' <strong>Your proposal</strong>' +
                  " involves an overhaul of military strategies that aims to strengthen border control, rebuild derelict fortifications and increase the SGPD's sphere of influence over colonial properties.  ",
              );
              if (s.courtlevel >= 5) {
                t.ran = random(1, 5);
                html('<br><br><strong>You:</strong> ');
                el('em', {}, () => {
                  text(' ');
                  if (t.ran === 1) {
                    text("It's pretty obvious what we need to do. We have to turn Ikaanos into a fortress.");
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Mr. Ranci, listen to me. Why do you oppose the will of The High Senator? I am The Senate!');
                    t.ranc = true;
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text(
                      'I know we have different opinions but you should adhere to the will of The High Senator. Especially when it comes to such grave matters. ',
                    );
                    t.ranc = true;
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text(
                      "I'll throw my six votes on the ONE thing I believe in. I got The Chancellor's Ears and The Chancellor's blessing. You want to oppose us? Listen to me. I am The Senate and I'll do everything to push this matter into ratification.",
                    );
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text(
                      "Reforming the army and empowering the government's control over fortresses IS the way. Trust me, I have first-hand experience of what the opposite means. Honorable Legislators of Ikaanos, I am The Republic's de facto Chancellor - turning this proposition down will not be to your advantage.",
                    );
                  }
                  text(' ');
                });
                text(' ');
                if (t.ranc === true) {
                  html(
                    '<br><br><strong>Senator Ranci:</strong> <em>' +
                      "(Sigh) Here we go again. You know my stance in this matter. Give power to The Great Houses. Allow them to form their own armies. And I'm talking about REAL armies with heavy weaponry - not just coilguns and duraplate armor.</em>" +
                      ' ',
                  );
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos2 === 3) {
              html(' <strong>Your proposal</strong> includes increased taxes, the cancellation of ');
              linkReplace(
                ' puer cibaria',
                () => {
                  html(
                    ' puer cibaria <strong>' +
                      '(a program started in 2460 that distributes food to widowed families and orphanages)</strong>',
                  );
                },
                true,
              );
              text(' and an overhaul of the gold reserve. ');
            }
            text(' ');
            if (s.adpos2 === 4) {
              html(
                ' <strong>Your proposal</strong>' +
                  ' involves a drastic increase to various programs that aim to distribute food to the poor and help the ICR licensed farmers to break new land in the northern outskirts.  ',
              );
              if (t.ariach === true) {
                t.ran = random(1, 2);
                html('<br><br><strong>Aria:</strong> ');
                el('em', {}, () => {
                  text(' ');
                  if (t.ran === 1) {
                    text('Legislators. ');
                    show(s.mctitle, '$mctitle');
                    text(
                      " has my blessing in this matter. I hope I don't have to declare a state of emergency to get his bill passed.",
                    );
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Senator Ranci. ');
                    if (s.npc.av11.status === 10) {
                      text(
                        "My husband is right in this matter and he has my blessing. I hope we can get this bill passed in a 'democratic' way.",
                      );
                    } else {
                      text('Lord ');
                      show(s.pcLastName, '$pcLastName');
                      text(' has my blessing in this matter.');
                    }
                    text(
                      " I hope we can get this bill passed in a 'democratic' way. Isn't that best for The Republic?",
                    );
                  }
                  text(' ');
                });
                html('<br><br><strong>Senator Ranci:</strong> ');
                el('em', {}, () => {
                  text(' ');
                  if (t.ran === 1) {
                    text(
                      "Please, Chancellor, let's solve this in a democratic way. It would be best for the integrity of our republic.",
                    );
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text(
                      'I understand, Chancellor. Of course. (mumbles to a nearby senator) The nepotism is so thick I can almost feel it!',
                    );
                  }
                  text(' ');
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos2 === 5) {
              html(
                ' <strong>Your proposal</strong>' +
                  ' involves distributing more funds to ICR licensed slavers, decrease the democratic institutions of local magistrates and strengthen the powers of the oratoris captionem. <br>' +
                  '<br><strong>You:</strong> ',
              );
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text(
                    "Let the weak be led! That is the only way we can break ourselves out of the misery that has tormented Ikaanos for the last three centuries. The masses is an asset, not a trading partner. We live in an age that requires hard measures. All Ikaanians realize that. They just can't accept it. ",
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    "Slaver institutions are not our enemy. They are the vanguard of humanity's fight against a planet that wants to eat us alive. Those brave leaders must be given more power. We won't survive another century unless we take up arms against the real enemy.",
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    "I think everyone realize that there's only one way out of this hell we've been living in for the past centuries. A strong group of people must take control of the unorganized masses of our great city and lead them to victory. Our enemies are many and strong. There's no other way.",
                  );
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    "The Houses of Kymanto, Bellemme, Charon... And the counts of Dovaria; they've all realized what must be done. A strong hand, leading the unorganized masses. We must provide more power to those hands if we want to survive another century on this planet. I know you understand what I'm saying.",
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    "An enlightened emperor, controlling his people with a strong hand, using only a few trusted generals with complete control over the masses. That is the only way we can actually fight the enemy that is Raana. You all know it's the truth.",
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.adpos2 === 6) {
              html(
                ' <strong>Your proposal</strong>' +
                  ' involves a broad range of edicts and contracts containing anti-slavery, pro-people and pro-democratic measures striving for a more Pre-Severance, Earth-like society. <br>' +
                  '<br><strong>You:</strong> ',
              );
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text(
                    "We were once The Great Race of Humanity. Now we're nothing but squabbling animals grabbing for anything that fulfills our basic needs; at the cost of our inherited greatness. I refuse to just stand here watching our society deteriorating into a primitive society that defiles our legacy. Hear me! Please!",
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    "You all realize where we come from. People! We must stand true to our legacy - true to the greatness that once ruled the universe. We were starship builders. We explored the unknown. Earth was united. Why can't we use that same greatness here on Raana? We have it in us. Stop defiling our legacy!",
                  );
                }
                text(' ');
                if (t.ran >= 3) {
                  text(
                    "It is only with Liberty that humanity can thrive. Each and every one of us has a latent gift, a spark of divinity, that can be awoken and used for the greatness that is our race. Slavery, feudalism, might above right? That's not the way. And you know it. ",
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.adpos2 === 7) {
              html(
                ' <strong>Your proposal</strong>' +
                  " involves a crackdown on a wide variety of unwholesome institutions and customs, ranging from the glorification of sexual slavery to the decadence of Ikaanos' yearly traditional festivals. ",
              );
            }
            text(' ');
            if (s.adpos2 === 8) {
              html(
                ' <strong>Your proposal</strong>' +
                  " seek to enhance many of the traditions grown from Ikaanos' dark age, while also strengthening the acceptance of sexual liberty, slavery and many other customs that are considered depraved by some of the republic's religious institutions. <br>" +
                  '<br><strong>You:</strong> ',
              );
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text(
                    "Houses like Teresto, Bellemme and Kymanto need more free hands to supply our great city with a solid enough foundation to stand on. We won't survive without their help.",
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    'Houses like the Great Kymanto Syndicate need more power. They are the catalysts of our city, believe it or not. Their daily supply to the republic mines, to off-city ranches and to our pleasure houses is vital for the survival of Ikaanos.',
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text('Why not? It is what the people want. A happly populace is the key to harnessing this planet.');
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    'We adapted back then and we survived. Now dawns a new era for humanity, with customs and traditions that have formed from natural evolution. Why fight that which holds us alive?',
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    'What we harnessed back then, beneath darkened skies, cannot be ignored. We live in a new age where the customs of Ikaanos has transformed into something that is both good and natural - not to speak of how important those customs are to our survival.',
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.adpos2 === 9) {
              html(
                ' <strong>Your proposal</strong>' +
                  ' is pretty straightforward - use government funds to expand the military with more soldiers, better equipment and increased ammunition stocks. You also want to rebuild derelict fortifications and increase patrols in the slum areas of Ikaanos. ',
              );
            }
            text(' ');
            if (s.adpos2 === 10) {
              html(
                ' <strong>Your proposal</strong>' +
                  ' aims to downgrade a bloated military and use those funds for more dire needs such as farming, science and educational institutions.  ',
              );
            }
            text(' ');
            if (s.adpos2 === 11) {
              html(
                ' <strong>Your proposal</strong>' +
                  ' involves a rather complex act of measures that aim to increase the trading power of Ikaanos vs. its neighbors, especially The Prometheus States and the township of Kingsport.  <br>' +
                  '<br>' +
                  ' It includes tariffs, stock-piling resources and greater custom controls at Red River ports. <br>' +
                  '<br><strong>You:</strong> ',
              );
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text(
                    'Listen, this proposition will benefit Ikaanian tradesmen - we need to prioritize them above The Prometheus Merchants Guild.',
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    'Honorable legislators. The Prometheus Merchants Guild is way too powerful. Their goal is to empty our resources and establish advanced assembly plants. The IC Free Trade Organization needs new laws that benefit the republic economy. Tariffs will cut their ankles and restore our market dominance!',
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text('The PMG punishes us with tariffs, why not respond with the same type of "weapon"?');
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    'The Prometheus Guild fights us with tariffs and complicated laws, nuking prices and bloating our trade reserve. We need to respond!',
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    'Imposing tariffs on The Prometheus Merchant Guild and their ships will positively affect our own production. That way, IC products will be more valuable - which means more money for the republic treasury.',
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.adpos2 === 12) {
              html(
                " You don't have any real proposals for today. Your time at the court is instead spent on sowing dissidence among the legislators, hoping that a divided First Chamber might improve your chances of pushing future proposals into law.  <br>" +
                  '<br> You <strong>also</strong> spend time rallying support for future propositions. ',
              );
            }
            text(' ');
            if (s.adpos2 === 13) {
              html(
                ' <strong>Your proposal</strong>' +
                  " involves handing over power to Ikaanos' state religion, The Church of The Two Moons, providing them with more influence, autonomy and strengthening the might of The Hierophant's Court; CTM's internal justice department. <br>" +
                  '<br><strong>You:</strong> ',
              );
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text(
                    'The Church is our only beacon of hope in this Moon-forsaken world. Let it guide us through the apocalyptic wastelands that were once the cradle of human civilization in this part of our galaxy. We can once more become great, under the shadows of Govinda and Dravin.',
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    'The mystic forces of Govinda and Dravin affect us in ways we cannot comprehend. Only under the guidance of The Sacred Church can be reach greatness again.',
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    'The Great Moons of Govinda and Dravin should be our guiding lights, beneath the darkened skies of Raana. They have kept us in balance for centuries and by worshipping them, we humans can become great once more.',
                  );
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    'The Church is not only an interpreter of The Great Moons, they are also a benevolent organization that seeks to guide humanity, through comfort, good deeds and by holding us from away from corruption.',
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    "We humans have corrupted Raana beyond imagination. That is why we're having such difficulties harnessing the planet's resources. Only The Holy Church can guide us out of this vileness and teach us the ways of REALLY controlling the planet that is now our home.",
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.adpos2 === 14) {
              html(
                ' <strong>Your proposal</strong>' +
                  " involves the dissolution of Church assets and the removal of CTM's government powers. <br><br>" +
                  '<strong>You:</strong> ',
              );
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text(
                    "The Church will remain as a body within The Republic but The Republic should be the only entity that sways true power over Ikaanos. We don't live in a medieval age, Senators. We are enlightened beings that are able to keep faith and state matters separate.",
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    "Senators. I think we all realize that a Post-Severance cult can't control Ikaanos. A cult that worships dead celestial bodies. We have a festering entity within our government that has to be dismantled.",
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    "Senators. We have to dismantle the cultist influence that is currently festering inside our republic. It's the main entity that keeps us from evolving. Humans worshipped celestial bodies 10,000 years ago; but WE are enlightened beings that can't be controlled by a cult with neolithic beliefs.",
                  );
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    "I am one of many enlightened people that just can't grasp the idea of having a neolithic cult controlling our state in the way it does today.",
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    "Why do we let a Moon-worshipping cult control important republic affairs? It's completely irrational. ",
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.adpos2 === 15) {
              html(
                ' <strong>Your proposal</strong>' +
                  ' involves a crackdown on a group of forgers working out of the Procoms area, stating that their unlawful actions are a threat to the free society of Ikaanos.  <br>' +
                  '<br>' +
                  ' You\'ve also included a list of names that were discharged from their services at SGPD and the Skyguard militia - "completely" unrelated to the takedown mentioned in the main proposition.  ',
              );
            }
            html('<br><br>');
            if (s.chance >= 1) {
              text(' ');
              include('Success');
              s.missiontake = true;
              s.action11 = true;
              html('<br><br>');
              if (s.adpos2 === 12) {
                text(' Your schemes have their desired effects, causing an air of ');
                el('strong', {}, () => {
                  text('Dissidence (+');
                  show(t.dis, '_dis');
                  text(')');
                });
                text(" that'll boost real proposal attempts at The Senate. ");
                s.senatedis += t.dis;
                text(' ');
              } else {
                html(
                  " You spend two successful hours scheming, rallying support and talking to a wide variety of legislators. You'll receive a <strong>" +
                    '+15 chance bonus</strong> for the final approval round. ',
                );
              }
              text(' ');
              if (t.dirty >= 1) {
                html('<br><br> You managed to push your case despite suffering a penalty due to your bad hygiene. ');
              }
              text(' ');
              if (t.drunkbase !== undefined) {
                html('<br><br> The attendants');
                if (t.dirty >= 1) {
                  text(' also');
                }
                text(" don't seem too disturbed by your drunken slurs. ");
              }
              text(' ');
            } else {
              text(' ');
              include('Fail');
              html('<br><br>');
              if (s.adpos2 === 12) {
                text(' Your schemes fail to have any noticeable effect. ');
              } else {
                html(
                  ' Your proposition is not widely appreciated and fails to reach the ears of several top legislators. <br>' +
                    '<br> The inability to properly push your cause will add a <strong>-15 penalty</strong>' +
                    ' to the concluding adjournment, significantly decreasing your chances of getting ratified. ',
                );
              }
              text(' ');
              if (t.dirty >= 1) {
                html(
                  '<br><br>' +
                    ' Your bad hygiene adds an additional disadvantage to being taken seriously by the other participants. ',
                );
              }
              text(' ');
              if (t.drunkbase !== undefined) {
                html('<br><br> Your slurred, drunken speech further undermines your credibility. ');
              }
              text(' ');
              s.action11b = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 4) {
            text('  ');
            s.palcred -= t.cost;
            text(' ');
            s.credit -= t.inflcost;
            text(' ');
            s.cash -= t.bribe;
            text(' ');
            addhours(1);
            text(' ');
            s.daycount += 10;
            text(' ');
            s.stampoints -= 10;
            text(" After a quick adjournment, The Court of The Legislators brings today's topics in front of ");
            linkReplace(
              ' The Senate',
              () => {
                html(
                  ' The Senate <strong>' +
                    '(Ruled by 24 appointed senators, consisting of Spheremasters, prominent landowners or leaders of Great Houses, either appointed by The Chancellor or through climbing the ranks at The Court of The Legislators. Each Senator has one vote.)</strong>',
                );
              },
              true,
            );
            text(', formally led by ');
            linkReplace(
              ' The High Senator',
              () => {
                text(' The High Senator ');
                el('strong', {}, () => {
                  text('(currently The Honorable ');
                  show(t.highsenator, '_highsenator');
                  text(
                    ", considered as one of Ikaanos' most powerful men, swaying a total of six votes in the final ratification round.)",
                  );
                });
              },
              true,
            );
            html(' of Ikaanos. <br><br>');
            if (s.chance >= 1) {
              text(' ');
              s.hammerhit = true;
              text(' ');
              include('Success');
              if (s.chance <= 19) {
                text(' ');
                t.vote1 = 16;
                t.vote2 = 14;
                text(' ');
                t.xp = 1;
                text(' ');
              } else if (s.chance <= 29) {
                text(' ');
                t.vote1 = 17;
                t.vote2 = 13;
                text(' ');
                t.xp = 2;
                text(' ');
              } else if (s.chance <= 49) {
                text(' ');
                t.vote1 = 19;
                t.vote2 = 11;
                text(' ');
                t.xp = 3;
                text(' ');
              } else if (s.chance <= 69) {
                text(' ');
                t.vote1 = 21;
                t.vote2 = 9;
                text(' ');
                t.xp = 4;
                text(' ');
              } else if (s.chance <= 79) {
                text(' ');
                t.vote1 = 23;
                t.vote2 = 7;
                text(' ');
                t.xp = 5;
                text(' ');
              } else if (s.chance <= 89) {
                text(' ');
                t.vote1 = 24;
                t.vote2 = 6;
                text(' ');
                t.xp = 6;
                text(' ');
              } else if (s.chance <= 119) {
                text(' ');
                t.vote1 = 26;
                t.vote2 = 4;
                text(' ');
                t.xp = 7;
                text(' ');
              } else if (s.chance <= 199) {
                text(' ');
                t.vote1 = 29;
                t.vote2 = 1;
                text(' ');
                t.xp = 8;
                text(' ');
              } else {
                text(' ');
                t.vote1 = 30;
                t.vote2 = 0;
                text(' ');
                t.xp = 12;
                text(' ');
              }
              html('<br><br>');
              if (s.adpos2 === 12) {
                text(' ');
                s.boo = true;
                html(
                  " Your dissidence reaches all the way to The Senate, who fails to get anything ratified in today's session.  <br>" +
                    "<br> You've also gained enough support to recieve a <strong>noticeable boost</strong>" +
                    ' for your next proposition. ',
                );
                t.ran = random(1, 7);
                html('<br><br>');
                el('strong', {}, () => {
                  text('High Senator ');
                  show(t.highsenator, '_highsenator');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (s.courtlevel >= 5) {
                    text(' ');
                    if (t.ran === 1) {
                      text(
                        "(Smile) I am The Senate! Everyone attending should know that. Alright, people of the Republic, I call this meeting adjourned. Let's hope we can reach something that'll benefit our republic at The Court's next session.",
                      );
                    }
                    text(' ');
                    if (t.ran === 2) {
                      text('(Evil laughter) I call this meeting finished. See you again in three days.');
                    }
                    text(' ');
                    if (t.ran === 3) {
                      text(
                        'Great Legislators and Senators of Ikaanos! Thank you for your attendance (evil smile). This meeting is adjourned!',
                      );
                    }
                    text(' ');
                    if (t.ran === 4) {
                      text('(Evil smile) I call this meeting adjourned!');
                    }
                    text(' ');
                    if (t.ran === 5) {
                      text(
                        '(Wry smile) Thank you for your attendance, orators, lawmakers, legislators and honorable senators. I call this meeting adjourned. See you again in three days.',
                      );
                    }
                    text(' ');
                    if (t.ran === 6) {
                      text(
                        'Order! Order! (Smile) Seems we reached nothing of importance today. Thank you, great people of Ikaanos. See you again in three days.',
                      );
                    }
                    text(' ');
                    if (t.ran === 7) {
                      text(
                        'ORDER! This meeting is now adjourned. Thank you, people of The Republic, for your attendance.',
                      );
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.ran === 1) {
                      text(
                        'Order! What is this?? Stop squabbling. You know better than this, senators! I call this meeting adjourned. Thank you for your attendance.',
                      );
                    }
                    text(' ');
                    if (t.ran === 2) {
                      text('ORDER! ORDER! I call this meeting adjourned. Thank you for your attendance!');
                    }
                    text(' ');
                    if (t.ran === 3) {
                      text(
                        'ORDER! I command you, people of The Republic. Keep your emotions in check. I call this meeting adjourned. Thank you for your... attendance.',
                      );
                    }
                    text(' ');
                    if (t.ran === 4) {
                      text(
                        'Please, great people of The Republic, I demand order. I hereby call this meeting adjourned. See you in three days.',
                      );
                    }
                    text(' ');
                    if (t.ran >= 5) {
                      text('Sadly, we reached nothing of importance today. I hereby call this meeting adjourned.');
                    }
                    text(' ');
                  }
                  text(' ');
                });
                text(' ');
                if (s.weatherroll <= 3 && s.courtlevel >= 5 && s.faction.ikaanos.control <= 19) {
                  html(
                    '<br><br><strong>Senator Ranci:</strong> <em>' +
                      '(Mumbling to other senators) This is what happens when we appoint a warlord as High Senator. Our Republic will fall with him.</em>' +
                      ' ',
                  );
                }
                html('<br><br>');
                t.dxp = t.xp;
                t.dxp += 2;
                s.senatedis += t.dxp;
                el('li', {}, () => {
                  html('<strong>Dissidence:</strong>');
                  el('div', { class: 'green' }, () => {
                    text('+');
                    show(t.dxp, '_dxp');
                    text('.');
                  });
                });
              } else {
                text(' ');
                s.applaud = true;
                html(
                  ' <strong>Your proposition</strong>' +
                    " is one of the main topics of today. After a long session of debating and secondary hearings, it's eventually ratified by The Senate!  <br>" +
                    '<br>',
                );
                el('li', {}, () => {
                  html('<strong>For:</strong> ');
                  show(t.vote1, '_vote1');
                  text('.');
                });
                el('li', {}, () => {
                  html('<strong>Against:</strong> ');
                  show(t.vote2, '_vote2');
                  text('.');
                });
              }
              text(' ');
              if (s.courtxp <= 299) {
                el('li', {}, () => {
                  html('<strong>Senate ranking points gained:</strong>');
                  el('div', { class: 'green' }, () => {
                    text('+');
                    show(t.xp, '_xp');
                    text('.');
                  });
                });
              }
              html('<br>');
              if (s.courtxp + t.xp >= 175 && s.mclowsenate === undefined && s.courtxp <= 174) {
                text(' ');
                s.mclowsenate = true;
                text(' ');
              }
              if (s.courtxp + t.xp >= 300 && s.mcsenate === undefined && s.courtxp <= 299) {
                text(' ');
                s.mcsenate = true;
                text(' ');
              }
              if (t.xp >= 1) {
                text(' ');
                s.courtxp += t.xp;
                text(' ');
              }
              if (s.adpos2 !== 12) {
                html(' <strong>EFFECTS</strong><br>');
              }
              text('  ');
              if (s.adpos2 === 1) {
                el('li', {}, () => {
                  html('<strong>Control (Ikaanos):</strong>');
                  el('div', { class: 'red' }, () => {
                    text('-');
                    show(t.rankeff, '_rankeff');
                    text('.');
                  });
                });
                html('<li><strong>Money (Ikaanos):</strong> <div class="green">+$250,000.</div></li>');
                if (s.faction.kymanto.power <= 800) {
                  el('li', {}, () => {
                    html('<strong>Power (Kymanto Syndicate):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 20));
                      text('.');
                    });
                  });
                  s.faction.kymanto.power += t.rankeff * 20;
                }
                text(' ');
                if (s.faction.cyker.power <= 1200) {
                  el('li', {}, () => {
                    html('<strong>Power (House Cyker):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 10));
                      text('.');
                    });
                  });
                  s.faction.cyker.power += t.rankeff * 10;
                }
                text(' ');
                if (s.faction.ter.power <= 800) {
                  el('li', {}, () => {
                    html('<strong>Power (House Teresto):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 14));
                      text('.');
                    });
                  });
                  s.faction.ter.power += t.rankeff * 14;
                }
                text(' ');
                if (s.faction.viking.power <= 1200) {
                  el('li', {}, () => {
                    html('<strong>Power (Aesir Tribe):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 20));
                      text('.');
                    });
                  });
                  s.faction.viking.power += t.rankeff * 20;
                }
                text(' ');
                if (s.faction.bandit.power <= 4900) {
                  el('li', {}, () => {
                    html('<strong>Power (Bandits):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 20));
                      text('.');
                    });
                  });
                  s.faction.bandit.power += t.rankeff * 25;
                }
                text(' ');
                s.faction.ikaanos.money += 250000;
                text(' ');
                s.faction.ikaanos.control -= t.rankeff;
                text(' ');
              }
              text('  ');
              if (s.adpos2 === 2) {
                el('li', {}, () => {
                  html('<strong>Control (Ikaanos):</strong>');
                  el('div', { class: 'green' }, () => {
                    text('+');
                    show(t.rankeff, '_rankeff');
                    text('.');
                  });
                });
                html('<li><strong>Money (Ikaanos):</strong> <div class="red">-$250,000.</div></li>');
                s.faction.ikaanos.money -= 250000;
                s.faction.ikaanos.control += t.rankeff;
              }
              text('  ');
              if (s.adpos2 === 3) {
                el('li', {}, () => {
                  html('<strong>Prosperity (Ikaanos):</strong>');
                  el('div', { class: 'red' }, () => {
                    text('-');
                    show(t.rankeff, '_rankeff');
                    text('.');
                  });
                });
                html(
                  '<li><strong>Money (Ikaanos):</strong> <div class="green">+$350,000.</div></li><li><strong>' +
                    'Gold price:</strong> <div class="green">+5.</div></li>',
                );
                s.goldprice += 5;
                s.faction.ikaanos.prosp -= t.rankeff;
                s.faction.ikaanos.money += 350000;
              }
              text('  ');
              if (s.adpos2 === 4) {
                el('li', {}, () => {
                  html('<strong>Prosperity (Ikaanos):</strong>');
                  el('div', { class: 'green' }, () => {
                    text('+');
                    show(t.rankeff, '_rankeff');
                    text('.');
                  });
                });
                html('<li><strong>Money (Ikaanos):</strong> <div class="red">-$800,000.</div></li>');
                if (s.faction.ikaanos.control >= 90) {
                  html('<li><strong>Control (Ikaanos):</strong> <div class="red">-1.</div></li>');
                  s.faction.ikaanos.control -= 1;
                }
                text(' ');
                s.faction.ikaanos.prosp += t.rankeff;
                text(' ');
                s.faction.ikaanos.money -= 800000;
                text(' ');
              }
              text('  ');
              if (s.adpos2 === 5) {
                el('li', {}, () => {
                  html('<strong>Liberty (Ikaanos):</strong>');
                  el('div', { class: 'red' }, () => {
                    text('-');
                    show(t.rankeff, '_rankeff');
                    text('.');
                  });
                });
                if (s.faction.ikaanos.corruption <= 24) {
                  html('<li><strong>Corruption (Ikaanos):</strong> <div class="green">+1.</div></li>');
                  s.faction.ikaanos.corruption += 1;
                }
                text(' ');
                s.faction.ikaanos.lib -= t.rankeff;
                text(' ');
              }
              text('  ');
              if (s.adpos2 === 6) {
                el('li', {}, () => {
                  html('<strong>Liberty (Ikaanos):</strong>');
                  el('div', { class: 'green' }, () => {
                    text('+');
                    show(t.rankeff, '_rankeff');
                    text('.');
                  });
                });
                if (s.faction.ikaanos.corruption >= 50) {
                  html('<li><strong>Corruption (Ikaanos):</strong> <div class="red">-1.</div></li>');
                  s.faction.ikaanos.corruption -= 1;
                }
                text(' ');
                if (s.faction.moon.power <= 3900) {
                  el('li', {}, () => {
                    html('<strong>Power (CTM):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 20));
                      text('.');
                    });
                  });
                  s.faction.moon.power += t.rankeff * 20;
                }
                text(' ');
                s.faction.ikaanos.lib += t.rankeff;
                text(' ');
              }
              text('  ');
              if (s.adpos2 === 7) {
                el('li', {}, () => {
                  html('<strong>Corruption (Ikaanos):</strong>');
                  el('div', { class: 'red' }, () => {
                    text('-');
                    show(t.rankeff, '_rankeff');
                    text('.');
                  });
                });
                if (s.faction.ikaanos.lib <= 24) {
                  html('<li><strong>Liberty (Ikaanos):</strong> <div class="green">+1.</div></li>');
                  s.faction.ikaanos.lib += 1;
                }
                text(' ');
                if (s.mcsenateask === 5 && s.mcsenateask2 === true) {
                  html(
                    ' <strong>(SPECIAL TASK COMPLETED)</strong><li><strong>Unique artifacts:</strong> <div class="green">' +
                      '+15.</div></li>',
                  );
                  delete s.mcsenateask;
                  delete s.mcsenateask2;
                  delete s.mcsenateask3;
                  s.ownartifact3 += 15;
                }
                text(' ');
                s.faction.ikaanos.corruption -= t.rankeff;
                text(' ');
              }
              text('  ');
              if (s.adpos2 === 8) {
                el('li', {}, () => {
                  html('<strong>Corruption (Ikaanos):</strong>');
                  el('div', { class: 'green' }, () => {
                    text('+');
                    show(t.rankeff, '_rankeff');
                    text('.');
                  });
                });
                if (s.faction.ikaanos.lib >= 50) {
                  html('<li><strong>Liberty (Ikaanos):</strong> <div class="red">-1.</div></li>');
                  s.faction.ikaanos.lib -= 1;
                }
                text(' ');
                if (s.faction.kymanto.power <= 1000) {
                  el('li', {}, () => {
                    html('<strong>Power (Kymanto Syndicate):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 50));
                      text('.');
                    });
                  });
                  s.faction.kymanto.power += t.rankeff * 50;
                }
                text(' ');
                if (s.faction.ter.power <= 1000) {
                  el('li', {}, () => {
                    html('<strong>Power (House Teresto):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 18));
                      text('.');
                    });
                  });
                  s.faction.ter.power += t.rankeff * 18;
                }
                text(' ');
                if (s.weatherroll <= 3 && s.faction.viking.power <= 800) {
                  el('li', {}, () => {
                    html('<strong>Power (Aesir Tribe):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 10));
                      text('.');
                    });
                  });
                  s.faction.viking.power += t.rankeff * 10;
                }
                text(' ');
                if (s.mcsenateask === 6 && s.mcsenateask2 === true) {
                  html(
                    ' <strong>(SPECIAL TASK COMPLETED)</strong><li><strong>Tendstims:</strong> <div class="green">' +
                      '+50.</div></li><li><strong>Ointments:</strong> <div class="green">+200.</div></li>',
                  );
                  delete s.mcsenateask;
                  delete s.mcsenateask2;
                  delete s.mcsenateask3;
                  s.ownstimb += 50;
                  s.ownointment += 200;
                }
                text(' ');
                s.faction.ikaanos.corruption += t.rankeff;
                text(' ');
              }
              text('  ');
              if (s.adpos2 === 9) {
                el('li', {}, () => {
                  html('<strong>Men (Ikaanos):</strong>');
                  el('div', { class: 'green' }, () => {
                    text('+');
                    print(setup.formatNumber(t.rankeff * 200));
                    text('.');
                  });
                });
                el('li', {}, () => {
                  html('<strong>Power (Ikaanos):</strong>');
                  el('div', { class: 'green' }, () => {
                    text('+');
                    print(setup.formatNumber(t.rankeff * 90));
                    text('.');
                  });
                });
                el('li', {}, () => {
                  html('<strong>Money (Ikaanos):</strong>');
                  el('div', { class: 'red' }, () => {
                    text('-$');
                    print(setup.formatNumber(t.rankeff * 250000));
                    text('.');
                  });
                });
                if (s.faction.ikaanos.control <= 24) {
                  html('<li><strong>Control (Ikaanos):</strong> <div class="green">+1.</div></li>');
                  s.faction.ikaanos.control += 1;
                }
                text(' ');
                s.faction.ikaanos.power += t.rankeff * 90;
                text(' ');
                s.faction.ikaanos.men += t.rankeff * 200;
                text(' ');
                s.faction.ikaanos.money -= t.rankeff * 250000;
                text(' ');
              }
              text('  ');
              if (s.adpos2 === 10) {
                text(' ');
                if (s.faction.ikaanos.men >= 2500) {
                  el('li', {}, () => {
                    html('<strong>Men (Ikaanos):</strong>');
                    el('div', { class: 'red' }, () => {
                      text('-');
                      print(setup.formatNumber(t.rankeff * 200));
                      text('.');
                    });
                  });
                  s.faction.ikaanos.men -= t.rankeff * 200;
                }
                el('li', {}, () => {
                  html('<strong>Power (Ikaanos):</strong>');
                  el('div', { class: 'red' }, () => {
                    text('-');
                    print(setup.formatNumber(t.rankeff * 90));
                    text('.');
                  });
                });
                el('li', {}, () => {
                  html('<strong>Money (Ikaanos):</strong>');
                  el('div', { class: 'green' }, () => {
                    text('+$');
                    print(setup.formatNumber(t.rankeff * 280000));
                    text('.');
                  });
                });
                if (s.faction.ikaanos.control >= 50) {
                  html('<li><strong>Control (Ikaanos):</strong> <div class="red">-1.</div></li>');
                  s.faction.ikaanos.control -= 1;
                }
                text(' ');
                if (s.mcsenateask === 2 && s.mcsenateask2 === true) {
                  html(
                    ' <strong>(SPECIAL TASK COMPLETED)</strong><li><strong>Cash:</strong> <div class="green">' +
                      '+40,000.</div></li>',
                  );
                  delete s.mcsenateask;
                  delete s.mcsenateask2;
                  delete s.mcsenateask3;
                  s.cash += 40000;
                }
                text(' ');
                s.faction.ikaanos.power -= t.rankeff * 90;
                text(' ');
                s.faction.ikaanos.money += t.rankeff * 280000;
                text(' ');
              }
              text('  ');
              if (s.adpos2 === 11) {
                el('li', {}, () => {
                  html('<strong>Money (Ikaanos):</strong>');
                  el('div', { class: 'green' }, () => {
                    text('+$');
                    print(setup.formatNumber(t.rankeff * 380000));
                    text('.');
                  });
                });
                if (s.faction.ikaanos.prosp <= 24) {
                  html('<li><strong>Prosperity (Ikaanos):</strong> <div class="green">+1.</div></li>');
                  s.faction.ikaanos.prosp += 1;
                }
                text(' ');
                if (s.faction.ikaanos.prosp >= 40 && s.weatherroll >= 5) {
                  html('<li><strong>Prosperity (Ikaanos):</strong> <div class="red">-1.</div></li>');
                  s.faction.ikaanos.prosp -= 1;
                }
                text(' ');
                if (s.faction.bel.power <= 9999) {
                  html('<li><strong>Power (Bellemme):</strong> <div class="green">+100.</div></li>');
                  s.faction.bel.power += 100;
                }
                text(' ');
                if (s.faction.bel.standing <= 24) {
                  html('<li><strong>Standing (Bellemme):</strong> <div class="green">+1.</div></li>');
                  s.faction.bel.standing += 1;
                }
                text(' ');
                if (s.hamtrade <= 95) {
                  html('<li><strong>Prometheus Trade modifier:</strong> <div class="green">+5.</div></li>');
                  s.hamtrade += 5;
                }
                text(' ');
                if (s.mcsenateask === 3 && s.mcsenateask2 === true) {
                  html(
                    ' <strong>(SPECIAL TASK COMPLETED)</strong><li><strong>Cash:</strong> <div class="green">' +
                      '+$20,000.</div></li>',
                  );
                  delete s.mcsenateask;
                  delete s.mcsenateask2;
                  delete s.mcsenateask3;
                  s.cash += 20000;
                }
                text(' ');
                s.faction.ikaanos.money += t.rankeff * 380000;
                text(' ');
              }
              text('  ');
              if (s.adpos2 === 13) {
                html('<li><strong>Control (Ikaanos):</strong> <div class="red">-2.</div></li>');
                if (s.faction.ikaanos.corruption >= 50) {
                  html('<li><strong>Corruption (Ikaanos):</strong> <div class="red">-1.</div></li>');
                  s.faction.ikaanos.corruption -= 1;
                }
                text(' ');
                if (s.faction.moon.power <= 9000) {
                  el('li', {}, () => {
                    html('<strong>Power (CTM):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 1000));
                      text('.');
                    });
                  });
                  s.faction.moon.power += t.rankeff * 1000;
                }
                text(' ');
                if (s.faction.moon.standing <= 45) {
                  el('li', {}, () => {
                    html('<strong>Standing (CTM):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff));
                      text('.');
                    });
                  });
                  s.faction.moon.standing += t.rankeff;
                }
                text(' ');
                if (s.faction.christian.power >= 150) {
                  el('li', {}, () => {
                    html('<strong>Power (Catholic Church):</strong>');
                    el('div', { class: 'red' }, () => {
                      text('-');
                      print(setup.formatNumber(t.rankeff * 2));
                      text('.');
                    });
                  });
                  s.faction.christian.power -= t.rankeff * 2;
                }
                text(' ');
                if (s.faction.muslim.power >= 100) {
                  el('li', {}, () => {
                    html('<strong>Power (Islam):</strong>');
                    el('div', { class: 'red' }, () => {
                      text('-');
                      print(setup.formatNumber(t.rankeff * 2));
                      text('.');
                    });
                  });
                  s.faction.muslim.power -= t.rankeff * 2;
                }
                text(' ');
                if (s.faction.elder.power >= 1000) {
                  el('li', {}, () => {
                    html('<strong>Power (Cult of The Elder):</strong>');
                    el('div', { class: 'red' }, () => {
                      text('-');
                      print(setup.formatNumber(t.rankeff * 20));
                      text('.');
                    });
                  });
                  s.faction.elder.power -= t.rankeff * 20;
                }
                text(' ');
                if (s.mcsenateask === 1 && s.mcsenateask2 === true) {
                  html(
                    ' <strong>(SPECIAL TASK COMPLETED)</strong><li><strong>Gold:</strong> <div class="green">+250.</div>' +
                      '</li><li><strong>Standing (CTM):</strong> <div class="green">+2.</div></li>',
                  );
                  delete s.mcsenateask;
                  delete s.mcsenateask2;
                  delete s.mcsenateask3;
                  s.gold += 250;
                  s.faction.moon.standing += 2;
                }
                text(' ');
                s.faction.ikaanos.control -= 2;
                text(' ');
              }
              text('  ');
              if (s.adpos2 === 14) {
                text(' ');
                if (s.faction.moon.power >= 2500) {
                  el('li', {}, () => {
                    html('<strong>Power (CTM):</strong>');
                    el('div', { class: 'red' }, () => {
                      text('-');
                      print(setup.formatNumber(t.rankeff * 300));
                      text('.');
                    });
                  });
                  s.faction.moon.power -= t.rankeff * 300;
                }
                el('li', {}, () => {
                  html('<strong>Standing (CTM):</strong>');
                  el('div', { class: 'red' }, () => {
                    text('-');
                    print(setup.formatNumber(t.rankeff));
                    text('.');
                  });
                });
                if (s.faction.christian.power <= 999) {
                  el('li', {}, () => {
                    html('<strong>Power (Catholic Church):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 3));
                      text('.');
                    });
                  });
                  s.faction.christian.power += t.rankeff * 3;
                }
                text(' ');
                if (s.faction.muslim.power <= 1999) {
                  el('li', {}, () => {
                    html('<strong>Power (Islam):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 4));
                      text('.');
                    });
                  });
                  s.faction.muslim.power += t.rankeff * 4;
                }
                text(' ');
                if (s.faction.viking.power <= 900) {
                  el('li', {}, () => {
                    html('<strong>Power (Aesir):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 3));
                      text('.');
                    });
                  });
                  s.faction.viking.power += t.rankeff * 3;
                }
                text(' ');
                if (s.faction.elder.power <= 9999) {
                  el('li', {}, () => {
                    html('<strong>Power (Cult of The Elder):</strong>');
                    el('div', { class: 'green' }, () => {
                      text('+');
                      print(setup.formatNumber(t.rankeff * 20));
                      text('.');
                    });
                  });
                  s.faction.elder.power += t.rankeff * 20;
                }
                text(' ');
                if (s.mcsenateask === 4 && s.mcsenateask2 === true) {
                  html(
                    ' <strong>(SPECIAL TASK COMPLETED)</strong><li><strong>Embryl Stones:</strong> <div class="green">' +
                      '+3.</div></li><li><strong>Standing (Cult of The Elder):</strong> <div class="green">+2.</div></li>',
                  );
                  delete s.mcsenateask;
                  delete s.mcsenateask2;
                  delete s.mcsenateask3;
                  s.embryl += 3;
                  s.faction.elder.standing += 2;
                }
                text(' ');
                s.faction.moon.standing -= t.rankeff;
                text(' ');
                if (s.faction.moon.standing < 1) {
                  s.faction.moon.standing = 0;
                }
                text(' ');
              }
              text('  ');
              if (s.adpos2 === 15) {
                html('<li><strong>Liberty (Ikaanos):</strong> <div class="green">+1.</div></li>');
                if (s.faction.cyker.power >= 500) {
                  el('li', {}, () => {
                    html('<strong>Power (House Cyker):</strong>');
                    el('div', { class: 'red' }, () => {
                      text('-');
                      print(setup.formatNumber(t.rankeff * 20));
                      text('.');
                    });
                  });
                  s.faction.cyker.power -= t.rankeff * 20;
                }
                html('<br><strong>(SPECIAL TASK COMPLETED)</strong><br><li><strong>Journal updated!</strong></li>');
                s.quest_ellen = 9;
              }
              text('  ');
              t.neproll = random(1, 5);
              text(' ');
              if (s.npc.av11.willpower <= 14) {
                t.neproll -= 1;
              }
              text(' ');
              if (s.npc.av11.likesadist >= 80) {
                t.neproll -= 1;
              }
              text(' ');
              if (t.ariach === true && t.neproll <= 1) {
                html(
                  '<li><strong>Control (Ikaanos):</strong> <div class="red">-1.</div> <em><strong>' +
                    '(Nepotism effect!)</strong></em></li>',
                );
                s.faction.ikaanos.control -= 1;
              }
              text('  ');
            } else {
              text(' ');
              include('Fail');
              html('<br><br>');
              if (s.adpos2 === 12) {
                text(
                  " You fail to take your dissidence up to The Senate, who's able to conclude today's meeting in an orderly fashion. ",
                );
              } else {
                html(
                  ' <strong>Your proposal</strong>' +
                    ' is either voted down or fail to reach the final ratification round.  ',
                );
              }
              html('<br><br>');
              t.ran = random(1, 8);
              el('strong', {}, () => {
                text('High Senator ');
                show(t.highsenator, '_highsenator');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text(
                    "That concludes today's session. Senators - thank you for your time. Next meeting is in three days.",
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    "And that concludes today's session. Thank you Legislators and Senators for bringing in today's propositions.",
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    "Order! (Long pause) We'll resume again in three days. Thank you, people of The Republic for your attendance.",
                  );
                }
                text(' ');
                if (t.ran === 4) {
                  include('RanMale');
                  text(' Legislator ');
                  show(t.name, '_name');
                  text(' ');
                  show(t.surname, '_surname');
                  text("'s proposition has been ratified. Thank you, Mr. ");
                  show(t.surname, '_surname');
                  text(". Alright, that's it for today, people of The Republic. Our next meeting is in three days. ");
                }
                text(' ');
                if (t.ran === 5) {
                  t.mm = s.days;
                  text('I hereby close Senate Meeting ICR ');
                  show(t.mm, '_mm');
                  text('. Thank you for your attendance, people of The Republic.');
                }
                text(' ');
                if (t.ran === 6) {
                  text(
                    "I hereby conclude today's meeting. Senator Ranci's proposition has been approved and will be ratified immediately. People of The Republic - our next session is in three days. Thank you for your attendance.  ",
                  );
                  t.ranci = true;
                }
                text(' ');
                if (t.ran === 7) {
                  text("Senator Wisco's proposition has been approved. ");
                  t.wisco = true;
                  text(' Thank you for your attendance, people of The Republic.');
                }
                text(' ');
                if (t.ran === 8) {
                  text(
                    'Order! Order! I hereby close this meeting. Next session is in three days. We ratified nothing of importance today, people of The Republic, but there will be more chances to present propositions to The Senate when we meet again.',
                  );
                }
                text(' ');
              });
              html('<br>');
              if (t.ran === 4) {
                html('<br>');
                if (s.weatherroll <= 2) {
                  html('<li><strong>Control (Ikaanos):</strong> <div class="green">+1.</div></li>');
                  s.faction.ikaanos.control += 1;
                } else if (s.weatherroll <= 4) {
                  html(
                    '<li><strong>Control (Ikaanos):</strong> <div class="red">-1.</div></li><li><strong>' +
                      'Money (Ikaanos):</strong> <div class="green">+500,000.</div></li>',
                  );
                  s.faction.ikaanos.money += 500000;
                  s.faction.ikaanos.control -= 1;
                } else if (s.weatherroll <= 6) {
                  html(
                    '<li><strong>Control (Ikaanos):</strong> <div class="green">+1.</div></li><li><strong>' +
                      'Liberty (Ikaanos):</strong> <div class="red">-1.</div></li><li><strong>Power (CTM):</strong>' +
                      ' <div class="green">+25.</div></li>',
                  );
                  s.faction.ikaanos.control += 1;
                  s.faction.ikaanos.lib -= 1;
                  s.faction.moon.power += 25;
                } else {
                  html(
                    '<li><strong>Corruption (Ikaanos):</strong> <div class="green">+2.</div></li><li><strong>' +
                      'Prosperity (Ikaanos):</strong> <div class="red">-1.</div></li>',
                  );
                  s.faction.ikaanos.corruption += 2;
                  s.faction.ikaanos.prosp -= 1;
                }
                text(' ');
              }
              text('  ');
              if (t.ranci === true) {
                html('<br>');
                if (s.weatherroll <= 2) {
                  html('<li><strong>Control (Ikaanos):</strong> <div class="green">+1.</div></li>');
                  s.faction.ikaanos.control += 1;
                } else if (s.weatherroll <= 4) {
                  html(
                    '<li><strong>Prosperity (Ikaanos):</strong> <div class="red">-1.</div></li><li><strong>' +
                      'Control (Ikaanos):</strong> <div class="green">+1.</div></li>',
                  );
                  s.faction.ikaanos.control += 1;
                  s.faction.ikaanos.prosp -= 1;
                } else if (s.weatherroll <= 6) {
                  html(
                    '<li><strong>Control (Ikaanos):</strong> <div class="green">+1.</div></li><li><strong>' +
                      'Power (Kymanto):</strong> <div class="red">-5.</div></li><li><strong>Power (CTM):</strong>' +
                      ' <div class="red">-25.</div></li><li><strong>Power (Cyker):</strong> <div class="red">-20.</div>' +
                      '</li>',
                  );
                  s.faction.ikaanos.control += 1;
                  s.faction.moon.power -= 25;
                  s.faction.cyker.power -= 20;
                  s.faction.kymanto.power -= 5;
                } else {
                  html(
                    '<li><strong>Control (Ikaanos):</strong> <div class="green">+1.</div></li><li><strong>' +
                      'Prosperity (Ikaanos):</strong> <div class="red">-1.</div></li><li><strong>Power (Kymanto):</strong>' +
                      ' <div class="red">-15.</div></li><li><strong>Power (CTM):</strong> <div class="red">-35.</div></li>',
                  );
                  s.faction.ikaanos.control += 1;
                  s.faction.moon.power -= 35;
                  s.faction.kymanto.power -= 15;
                  s.faction.ikaanos.prosp -= 1;
                }
                text(' ');
              }
              text('  ');
              if (t.wisco === true) {
                html('<br>');
                if (s.weatherroll <= 2) {
                  html('<li><strong>Liberty (Ikaanos):</strong> <div class="green">+1.</div></li>');
                  s.faction.ikaanos.lib += 1;
                } else if (s.weatherroll <= 4) {
                  html(
                    '<li><strong>Corruption (Ikaanos):</strong> <div class="red">-1.</div></li><li><strong>' +
                      'Liberty (Ikaanos):</strong> <div class="green">+1.</div></li>',
                  );
                  s.faction.ikaanos.lib += 1;
                  s.faction.ikaanos.corruption -= 1;
                } else if (s.weatherroll <= 6) {
                  html(
                    '<li><strong>Liberty (Ikaanos):</strong> <div class="green">+1.</div></li><li><strong>' +
                      'Money (Ikaanos):</strong> <div class="red">-500,000.</div></li><li><strong>Power (Kymanto):</strong>' +
                      ' <div class="red">-50.</div></li>',
                  );
                  s.faction.ikaanos.lib += 1;
                  s.faction.ikaanos.money -= 500000;
                  s.faction.kymanto.power -= 50;
                } else {
                  html(
                    '<li><strong>Control (Ikaanos):</strong> <div class="green">+1.</div></li><li><strong>' +
                      'Corruption (Ikaanos):</strong> <div class="red">-1.</div></li><li><strong>Power (Kymanto):</strong>' +
                      ' <div class="red">-15.</div></li>',
                  );
                  s.faction.ikaanos.control += 1;
                  s.faction.ikaanos.corruption += 1;
                  s.faction.kymanto.power -= 15;
                }
                text(' ');
              }
              text('  ');
              t.xpfail = random(1, 6);
              text(' ');
              if (t.xpfail >= 5 && s.courtxp <= 298) {
                html('<br><li><strong>Senate ranking points gained:</strong> <div class="green">+1.</div></li>');
                s.courtxp += 1;
              }
              text(' ');
            }
            text('  ');
            if (s.senatedis >= 3 && s.adpos2 !== 12) {
              text(' ');
              s.senatedis -= s.senatedis * 0.3;
              text(' ');
            }
            text(' ');
            s.senatedis = Math.round(s.senatedis);
            text(' ');
            if (s.senatedis < 0) {
              s.senatedis = 0;
            }
            text('  ');
            s.courtday = 3;
            text(' ');
            s.action = 99;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action <= 2) {
            text(' ');
            image(s.imgpath + 'Interiors/court.jpg');
            text(' ');
          } else if (s.action === 3) {
            text(' ');
            if (s.quest_aria >= 25 && t.ariach === true && s.quest_aria <= 98) {
              text(' ');
              image(s.imgpath + 'Interiors/court2b.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/court2.jpg');
              text(' ');
            }
            text(' ');
          } else if (s.action === 99) {
            text(' ');
            if (s.courtlevel <= 3) {
              text(' ');
              image(s.imgpath + 'Interiors/court3.jpg');
              text(' ');
            } else if (s.courtlevel <= 4) {
              text(' ');
              image(s.imgpath + 'Interiors/court3b.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/court3c.jpg');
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
            if (s.action === 1 && s.credit >= 40000 && s.palcred >= 1000) {
              text(' ');
              link('Attend meeting', 'Court2', () => {
                s.action = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 3) {
              text(' ');
              link('continue', 'Court2', () => {
                s.action = 4;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.mclowsenate === true) {
              text(' ');
              link('Back', 'M3Scaving', () => {
                s.m3scaving = 7;
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.mcsenate === true) {
              text(' ');
              link('Back', 'M3Scaving', () => {
                s.m3scaving = 5;
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.action !== 3 && s.mcsenate !== true && s.mclowsenate !== true) {
              text(' ');
              link('Back', 'Court', () => {
                s.action = 0;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (s.courtxp > 300) {
              s.courtxp = 300;
            }
            el('div', { class: 'interactbox tex16px' }, () => {
              html('<strong>PALACE RATING</strong><br>');
              print(setup.formatNumber(s.palcred));
              html('/10,000 <br><div class="tex5px"><br></div><strong>INFLUENCE</strong><br>');
              print(setup.formatNumber(s.credit));
              html('<br><div class="tex5px"><br></div>');
              hovertip(
                () => {
                  html(
                    '<center><strong>- RANKS -</strong></center><br><li><strong>0-79:</strong> Orator.</li><li><strong>' +
                      '80-119:</strong> Lawmaker.</li><li><strong>120-174:</strong> Legislator.</li><li><strong>' +
                      '175-299:</strong> Senator.</li><li><strong>300+:</strong> High Senator.</li>',
                  );
                },
                () => {
                  html('<strong>SENATE RANKING</strong>');
                },
              );
              html('<br>');
              print(setup.formatNumber(s.courtxp));
              text('/300 ');
            });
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
      });
    });
  });
}
