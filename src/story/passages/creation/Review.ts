// Migrated from Twine passage "Review" (tags: gray no-transition).
import { el, html, link, s, show, text } from '../../api';

export const meta = { name: 'Review', tags: ['gray', 'no-transition'] };

export default function p_Review() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      if (s.background === 101) {
        text(' ');
        s.masterstrength = 50;
        text(' ');
        s.masterstamina = 75;
        text(' ');
        s.masterdex = 60;
        text(' ');
        s.masterwill = 75;
        text(' ');
        s.masterint = 80;
        text(' ');
        s.ranged = 65;
        text(' ');
        s.melee = 50;
        text(' ');
        s.manipulate = 130;
        text(' ');
        s.mastercharm = 130;
        text(' ');
        s.aca = 45;
        text(' ');
        s.tech = 35;
        text(' ');
        s.medicine = 25;
        text(' ');
        s.gambling = 60;
        text(' ');
        s.fuckskill = 90;
        text(' ');
        s.kisskill = 90;
        text(' ');
        s.bondskill = 65;
        text(' ');
        s.whipskill = 45;
        text(' ');
        s.masterage = 25;
        text(' ');
        s.credit = 2000;
        text(' ');
        s.cash = 20000;
        text(' ');
      }
      if (s.background === 102) {
        text(' ');
        s.masterstrength = 65;
        text(' ');
        s.masterstamina = 80;
        text(' ');
        s.masterdex = 65;
        text(' ');
        s.masterwill = 95;
        text(' ');
        s.masterint = 130;
        text(' ');
        s.ranged = 65;
        text(' ');
        s.melee = 65;
        text(' ');
        s.manipulate = 80;
        text(' ');
        s.mastercharm = 70;
        text(' ');
        s.aca = 130;
        text(' ');
        s.tech = 120;
        text(' ');
        s.medicine = 50;
        text(' ');
        s.gambling = 40;
        text(' ');
        s.fuckskill = 60;
        text(' ');
        s.kisskill = 40;
        text(' ');
        s.bondskill = 45;
        text(' ');
        s.whipskill = 35;
        text(' ');
        s.masterage = 38;
        text(' ');
        s.credit = 9500;
        text(' ');
        s.cash = 55000;
        text(' ');
        s.aca_disp = 550;
        text(' ');
        s.aca_work = 1;
        text(' ');
      }
      if (s.background === 103) {
        text(' ');
        s.plimp[0] = 1;
        text(' ');
        s.masterstrength = 95;
        text(' ');
        s.masterstamina = 95;
        text(' ');
        s.masterdex = 95;
        text(' ');
        s.masterwill = 100;
        text(' ');
        s.masterint = 95;
        text(' ');
        s.ranged = 90;
        text(' ');
        s.melee = 90;
        text(' ');
        s.manipulate = 95;
        text(' ');
        s.mastercharm = 75;
        text(' ');
        s.gambling = 40;
        text(' ');
        s.aca = 75;
        text(' ');
        s.tech = 75;
        text(' ');
        s.medicine = 65;
        text(' ');
        s.fuckskill = 85;
        text(' ');
        s.kisskill = 40;
        text(' ');
        s.bondskill = 45;
        text(' ');
        s.whipskill = 35;
        text(' ');
        s.masterage = 32;
        text(' ');
        s.credit = 2300;
        text(' ');
        s.cash = 25000;
        text(' ');
      }
      if (s.background === 104) {
        text(' ');
        s.plimp[0] = 2;
        text(' ');
        s.masterstrength = 100;
        text(' ');
        s.masterstamina = 95;
        text(' ');
        s.masterdex = 95;
        text(' ');
        s.masterwill = 70;
        text(' ');
        s.masterint = 65;
        text(' ');
        s.ranged = 110;
        text(' ');
        s.melee = 105;
        text(' ');
        s.manipulate = 75;
        text(' ');
        s.mastercharm = 55;
        text(' ');
        s.aca = 25;
        text(' ');
        s.tech = 35;
        text(' ');
        s.medicine = 45;
        text(' ');
        s.gambling = 40;
        text(' ');
        s.survival = 75;
        text(' ');
        s.fuckskill = 85;
        text(' ');
        s.kisskill = 40;
        text(' ');
        s.bondskill = 45;
        text(' ');
        s.whipskill = 35;
        text(' ');
        s.masterage = 32;
        text(' ');
        s.credit = 4200;
        text(' ');
        s.cash = 30000;
        text(' ');
      }
      if (s.background === 105) {
        text(' ');
        s.masterstrength = 65;
        text(' ');
        s.masterstamina = 65;
        text(' ');
        s.masterdex = 50;
        text(' ');
        s.masterwill = 90;
        text(' ');
        s.masterint = 90;
        text(' ');
        s.ranged = 75;
        text(' ');
        s.melee = 50;
        text(' ');
        s.manipulate = 110;
        text(' ');
        s.mastercharm = 75;
        text(' ');
        s.gambling = 50;
        text(' ');
        s.aca = 25;
        text(' ');
        s.tech = 35;
        text(' ');
        s.medicine = 45;
        text(' ');
        s.survival = 75;
        text(' ');
        s.fuckskill = 75;
        text(' ');
        s.kisskill = 40;
        text(' ');
        s.bondskill = 45;
        text(' ');
        s.whipskill = 40;
        text(' ');
        s.gambling = 85;
        text(' ');
        s.masterage = 40;
        text(' ');
        s.credit = 20000;
        text(' ');
        s.cash = 1100000;
        text(' ');
      }
      if (s.background === 106) {
        text(' ');
        s.credit = 100;
        text(' ');
        s.cash -= 700;
        text(' ');
        if (s.cash <= 100) {
          s.cash = 300;
        }
        text(' ');
        s.masterage = 30;
        text(' ');
        s.survival = 45;
        text(' ');
        s.diff = 3;
        text(' ');
      }
      html('<div class="headsign">CHARACTER REVIEW</div>');
      if (s.action555 !== true) {
        text(' ');
        if (s.diff === 3) {
          text(' ');
          s.cash += 300;
          text(' ');
        } else {
          text(' ');
          s.cash += 1000;
          text(' ');
          if (s.diff === 1) {
            s.cash += 5000;
          }
          text(' ');
        }
        text(' ');
        s.action555 = true;
        text(' ');
      }
      if (s.action !== 99) {
        html('<div class="toptext"> </div>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'introbox' }, () => {
            el('div', { class: 'skillzspec2' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'skillz' }, () => {
                  el('div', { class: 'skillzspec' }, () => {
                    el('div', { class: 'headsign' }, () => {
                      show(s.pcFirstName, '$pcFirstName');
                      text(' ');
                      show(s.pcLastName, '$pcLastName');
                      html('<br><div class="tex10px"><br></div>');
                      el('div', { class: 'tex15px' }, () => {
                        text('(Age: ');
                        show(s.masterage, '$masterage');
                        text(')');
                      });
                    });
                    html('<div class="tex8px"><br></div>');
                    el('div', { class: 'row padd30right padd30left' }, () => {
                      el('div', { class: 'pboxes' }, () => {
                        html('<div class="tex15px">- Influence -</div><div class="tex5px"><br></div>');
                        el('div', { class: 'tex15px' }, () => {
                          show(s.credit, '$credit');
                        });
                      });
                      el('div', { class: 'pboxes' }, () => {
                        html('<div class="tex15px">- Body -</div><div class="tex5px"><br></div>');
                        el('div', { class: 'tex15px' }, () => {
                          if (s.event1b === true) {
                            text('NORMAL');
                          }
                          if (s.event2b === true) {
                            text('LEAN');
                          }
                          if (s.event3b === true) {
                            text('STOCKY');
                          }
                        });
                      });
                    });
                    html('<div class="tex6px"><br></div>');
                    el('div', { class: 'row padd30right padd30left' }, () => {
                      el('div', { class: 'pboxes' }, () => {
                        html('<div class="tex15px">- Penis Size -</div><div class="tex5px"><br></div>');
                        el('div', { class: 'tex15px' }, () => {
                          if (s.cock === 1) {
                            text('NORMAL');
                          }
                          if (s.cock === 2) {
                            text('LARGE');
                          }
                          if (s.cock === 3) {
                            text('MASSIVE');
                          }
                        });
                      });
                      el('div', { class: 'pboxes' }, () => {
                        html('<div class="tex15px">- Load -</div><div class="tex5px"><br></div>');
                        el('div', { class: 'tex15px' }, () => {
                          if (s.load === 1) {
                            text('NORMAL');
                          }
                          if (s.load === 2) {
                            text('EXTREME');
                          }
                          if (s.load === 3) {
                            text('ABNORMAL');
                          }
                        });
                      });
                    });
                    html('<br><div class="headsign">ATTRIBUTES</div>');
                    el('div', { class: 'row' }, () => {
                      html(
                        '<div class="skillname2"> STRENGTH:<br> STAMINA:<br> DEXTERITY:<br> INTELLIGENCE:<br> WILLPOWER:<br>' +
                          ' </div>',
                      );
                      el('div', { class: 'skillwide' }, () => {
                        show(s.masterstrength, '$masterstrength');
                        html('<br>');
                        show(s.masterstamina, '$masterstamina');
                        html('<br>');
                        show(s.masterdex, '$masterdex');
                        html('<br>');
                        show(s.masterint, '$masterint');
                        html('<br>');
                        show(s.masterwill, '$masterwill');
                      });
                    });
                  });
                });
                el('div', { class: 'skillz' }, () => {
                  el('div', { class: 'skillzspec' }, () => {
                    html('<div class="headsign">SKILLS</div>');
                    el('div', { class: 'row' }, () => {
                      html(
                        '<div class="skillname2"> Academics:<br> Medicine:<br> Science:<br> Melee combat:<br>' +
                          ' Ranged combat:<br> Stealth:<br> Survival:<br> Gambling:<br> Performance:<br> Blacksmithing:<br>' +
                          ' Artisan:<br> Manipulate:<br> Charm:<br> Copulation:<br> Bondage:<br> Flagellation:<br>' +
                          ' Cunnilingus:<br> Kissing:<br> </div>',
                      );
                      el('div', { class: 'skillwide' }, () => {
                        show(s.aca, '$aca');
                        html('<br>');
                        show(s.medicine, '$medicine');
                        html('<br>');
                        show(s.tech, '$tech');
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
                        show(s.blacksmith, '$blacksmith');
                        html('<br>');
                        show(s.artisan, '$artisan');
                        html('<br>');
                        show(s.manipulate, '$manipulate');
                        html('<br>');
                        show(s.mastercharm, '$mastercharm');
                        html('<br>');
                        show(s.fuckskill, '$fuckskill');
                        html('<br>');
                        show(s.bondskill, '$bondskill');
                        html('<br>');
                        show(s.whipskill, '$whipskill');
                        html('<br>');
                        show(s.lickskill, '$lickskill');
                        html('<br>');
                        show(s.kisskill, '$kisskill');
                        html('<br>');
                      });
                    });
                  });
                });
              });
            });
          });
        });
        html('<br>');
        el('div', { class: 'lowbottom4 ulsmall' }, () => {
          el('div', { class: 'row' }, () => {
            link('Start Over', 'Review', () => {
              s.action = 99;
            });
            text(' ');
            link('Accept', 'Creation4');
          });
        });
      } else {
        html('<br><br><br><center> <h3> RESET CHARACTER CREATION AND START OVER? </h3> </center>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'lowertext' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'buttext' }, () => {
                el('div', { class: 'ulvendor' }, () => {
                  link('YES', 'Start');
                });
              });
              el('div', { class: 'buttext' }, () => {
                el('div', { class: 'ulvendor' }, () => {
                  link('NO', 'Review', () => {
                    s.action = 0;
                  });
                });
              });
            });
          });
        });
      }
    });
  });
  delete s.comesfromen;
}
