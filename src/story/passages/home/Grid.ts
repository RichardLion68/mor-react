// Migrated from Twine passage "Grid" (tags: no-transition gray).
import { el, html, include, link, s, show, t, text, timed } from '../../api';
import { addmins, date } from '../../widgets';

export const meta = { name: 'Grid', tags: ['no-transition', 'gray'] };

export default function p_Grid() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.owngridkey === undefined) {
            s.owngridkey = 0;
          }
          t.gbuff = s.owngridkey * 4;
          if (s.techmod === 1) {
            if (s.action1 !== true) {
              t.cpu = '6.52 GHz (x2)';
              t.mod = -10;
            } else {
              t.cpu = '7.99 GHz (x2)';
              t.mod = -7;
            }
            t.ram = '4 GB XMA5';
          }
          if (s.techmod === 2) {
            if (s.action1 !== true) {
              t.cpu = '8.83 GHz (x10)';
              t.mod = 0;
            } else {
              t.cpu = '10.79 GHz (x10)';
              t.mod = 5;
            }
            t.ram = '12 GB XMA5';
          }
          if (s.techmod === 3) {
            if (s.action1 !== true) {
              t.cpu = '25.83 GHz (x16)';
              t.mod = 10;
            } else {
              t.cpu = '77.01 GHz (x16)';
              t.mod = 25;
            }
            t.ram = '64 GB XMA6';
          }
          if (s.techmod === 4) {
            if (s.action1 !== true) {
              t.cpu = '667.1 GHz';
              t.mod = 25;
            } else {
              t.cpu = '1.002 THz';
              t.mod = 35;
            }
            t.ram = '128 GB XMA6+';
          }
          html('<div class="headsign">THE GRID</div><br>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft future left tex18px padd20left' }, () => {
              html('<strong>CLOCK SPEED:</strong> ');
              show(t.cpu, '_cpu');
              html('<br><strong>MEMORY:</strong> ');
              show(t.ram, '_ram');
              html('<br>');
              if (s.ownswg >= 2) {
                html('<strong>SWG CPU:</strong><div class="green">Installed</div> (+25)');
                t.mod += 25;
                html('<br>');
              }
              html(' <strong>HACK MOD:</strong> ');
              if (t.mod >= 0) {
                text('+');
              }
              show(t.mod, '_mod');
              html('<br><strong>E-COST:</strong> $');
              if (s.action1 !== true) {
                text('5');
              } else {
                text('10');
              }
              html('/attempt<br><strong>GRID KEYS:</strong> ');
              show(s.owngridkey, '$owngridkey');
              text(' ');
              if (s.owngridkey >= 1) {
                text('(+');
                show(t.gbuff, '_gbuff');
                text(')');
              }
            });
            el('div', { class: 'vendorleft ulvendor' }, () => {
              if (s.action1 !== true) {
                link('Boost CPU', 'Grid', () => {
                  s.action1 = true;
                  s.goodhack = true;
                });
              } else {
                link('Clear CMOS', 'Grid', () => {
                  s.action1 = false;
                });
              }
              text(' ');
              if (s.ownswg === 1) {
                link('Install SWG CPU', 'Grid', () => {
                  s.ownswg = 2;
                  s.goodhack = true;
                  s.hackac = 3;
                });
              }
            });
          });
        });
        el('div', { class: 'pic' }, () => {
          el('div', { class: 'padd10top' }, () => {
            el('div', { class: 'terminaltest2 computer' }, () => {
              t.tech = true;
              if (s.hackac === undefined) {
                html(
                  '<center> Welcome to the Ikaanian Mainframe (II)!<br><br>' +
                    " Our server is still offline. We're working on a solution and hope to have the grid up and running again as soon as possible. <br>" +
                    '<br> </center> Labicur Teresto, gridmaster <br><br>',
                );
                date();
                text(' ');
              }
              text(' ');
              if (s.hackac === 1) {
                text(' ');
                include('DiceRolls');
                text(' ');
                s.chance = s.tech;
                text(' ');
                s.chance -= s.skillroll;
                text(' ');
                s.chance += t.gbuff;
                text(' ');
                s.chance -= 60;
                text(' ');
                s.chance += t.mod;
                text(' ');
                if (s.action1 === true) {
                  s.cash -= 10;
                } else {
                  s.cash -= 5;
                }
                text(' ');
                if (s.mctraittech >= 75) {
                  s.chance += 15;
                }
                text(' ');
                addmins(6);
                text(' ');
                s.daycount += 1;
                text(' ');
                if (s.chance >= 1) {
                  s.goodhack = true;
                  s.oldone4 = 12;
                  text(' ');
                } else {
                  s.failhack = true;
                }
                html(' Loading D-key... <br><br>');
                timed('1s', () => {
                  text(' XMHP Attack initiated... ');
                });
                html('<br><br>');
                timed('2s', () => {
                  text(' ');
                  if (s.chance >= 1) {
                    text(' ');
                    include('Success');
                    html('<br><br> Coordinates unlocked! <br><br> Journal updated! ');
                  } else {
                    text(' ');
                    include('Fail');
                    html('<br><br>');
                  }
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (s.hackac === 2) {
                text(' ');
                if (s.readonly !== true) {
                  text(' ');
                  include('DiceRolls');
                  text(' ');
                  s.chance = s.tech;
                  text(' ');
                  s.chance -= s.skillroll;
                  text(' ');
                  s.chance += t.gbuff;
                  text(' ');
                  s.chance -= 40;
                  text(' ');
                  s.chance += t.mod;
                  text(' ');
                  if (s.action1 === true) {
                    s.cash -= 10;
                  } else {
                    s.cash -= 5;
                  }
                  text(' ');
                  if (s.mctraittech >= 75) {
                    s.chance += 15;
                  }
                  text(' ');
                  addmins(6);
                  s.daycount += 1;
                  if (s.chance >= 1) {
                    s.goodhack = true;
                    s.oldone4 = 16;
                    text(' ');
                  } else {
                    s.failhack = true;
                  }
                  el('div', { class: 'tex12px' }, () => {
                    html(' Loading D-key... <br><br>');
                    timed('1s', () => {
                      text(' XMHP Attack initiated... ');
                    });
                    html('<br><br>');
                    timed('2s', () => {
                      text(' ');
                      if (s.chance >= 1) {
                        text(' ');
                        include('Success');
                        html(
                          '<br><br> DATA DECRYPTED.  RXT Transmission protocol version mismatch...<br>' +
                            ' Corrupted segments found (11,667/12,250)...<br>',
                        );
                        timed('4s', () => {
                          html(' -------------<br> ISA DEVAK RS-522<br>');
                        });
                        text(' ');
                        timed('6s', () => {
                          html(
                            ' Launch date: 07-07 2369, Biloxi S.P. (Probe 2/4)<br>' +
                              ' Arrival date (US% Sen%%!x probe confir%6: 08-11 248%<br><br>' +
                              ' &amp;%4 to all citize&amp;!s of the %&amp;kon Expanse (YRB-43 Raana&amp;. The plagu% o&amp;%# has spread %6#¤ beyond our contro%. An unknown shutdo%&amp; has %#% hamper#¤% &amp;%# ¤f ¤"/"?ophic proportions. Mortality ¤at% is above 9#%. Origin &amp;%¤ YRB-43 or YRB-3¤ &amp;%##"!/= ??%¤#".. Transformation begins a%¤# expos#¤%. Hemo&amp;%¤4¤%. <br>' +
                              '<br>' +
                              ' Do not travel into Celas&amp;%# star#¤% after the second o%¤#"!. Sending data segments of dise%&amp;¤ and calculations for the Celassi &amp;%¤!". &amp;&amp;5r¤# of %¤er ¤%&amp;!""t.  <br>' +
                              '<strong>Journal updated!</strong> ',
                          );
                        });
                        text(' ');
                      } else {
                        text(' ');
                        include('Fail');
                        html('<br><br>');
                      }
                      text(' ');
                    });
                  });
                } else {
                  html(
                    '  RXT Transmission protocol version mismatch...<br> Corrupted segments found (11,667/12,250)...<br>',
                  );
                  timed('2s', () => {
                    html(' -------------<br> ISA DEVAK RS-522<br>');
                  });
                  text(' ');
                  timed('3s', () => {
                    html(
                      ' Launch date: 07-07 2369, Biloxi S.P. (Probe 2/4)<br>' +
                        ' Arrival date (US% Sen%%!x probe confir%6: 08-11 248%<br><br>' +
                        ' &amp;%4 to all citize&amp;!s of the %&amp;kon Expanse (YRB-43 Raana&amp;. The plagu% o&amp;%# has spread %6#¤ beyond our contro%. An unknown shutdo%&amp; has %#% hamper#¤% &amp;%# ¤f ¤"/"?ophic proportions. Mortality ¤at% is above 9#%. Origin &amp;%¤ YRB-43 or YRB-3¤ &amp;%##"!/= ??%¤#".. Transformation begins a%¤# expos#¤%. Hemo&amp;%¤4¤%. <br>' +
                        '<br>' +
                        ' Do not travel into Celas&amp;%# star#¤% after the second o%¤#"!. Sending data segments of dise%&amp;¤ and calculations for the Celassi &amp;%¤!". &amp;&amp;5r¤# of %¤er ¤%&amp;!""t.  <br>',
                    );
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.hackac === 3) {
                text(' LOADING COMMUNICATION RELAY... ');
                timed('2s', () => {
                  html('<br><br> Accessing Celassi node. ');
                });
                text(' ');
                timed('3s', () => {
                  html('<br>connected. ');
                });
                text(' ');
                timed('4s', () => {
                  html('<br><br> Accessing Astarox node. ');
                });
                text(' ');
                timed('5s', () => {
                  html('<br>connected. ');
                });
                text(' ');
                timed('6s', () => {
                  html('<br><br> Accessing Remiken node. ');
                });
                text(' ');
                timed('7s', () => {
                  html('<br>connected. ');
                });
                text(' ');
                timed('8s', () => {
                  html('<br><br> No data available. ');
                });
                text(' ');
              }
              text(' ');
              if (s.hackac === 4) {
                text(' ');
                include('DiceRolls');
                text(' ');
                s.chance = s.tech;
                text(' ');
                s.chance -= s.skillroll;
                text(' ');
                s.chance += t.gbuff;
                text(' ');
                s.chance -= 100;
                text(' ');
                s.chance += t.mod;
                text(' ');
                if (s.action1 === true) {
                  s.cash -= 10;
                } else {
                  s.cash -= 5;
                }
                text(' ');
                if (s.mctraittech >= 75) {
                  s.chance += 15;
                }
                text(' ');
                addmins(6);
                text(' ');
                s.daycount += 1;
                text(' ');
                if (s.chance >= 1) {
                  s.goodhack = true;
                  s.quest_smr = 33;
                  text(' ');
                } else {
                  s.failhack = true;
                }
                text(' Loading disc [PUSSYEATER2]... ');
                timed('1s', () => {
                  html('<br>Initiating keypass protocol...');
                });
                html('<br><br>');
                timed('2s', () => {
                  text(' ');
                  if (s.chance >= 1) {
                    text(' ');
                    include('Success');
                    html(
                      '<br><br> Data decrypted [453B3¤31!%g&amp;66]. <br>Printing documents. <br><br><br><br><br><br><br>',
                    );
                    include('Journal');
                    text(' ');
                  } else {
                    text(' ');
                    include('Fail');
                    text(' Keypass protocol failed. Please try again. ');
                  }
                  text(' ');
                });
                text(' ');
              }
              delete s.readonly;
              delete s.hackac;
            });
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.oldone4 === 11 && s.techmod >= 2) {
              link('hack coordinates (Pembroke letter)', 'Grid', () => {
                s.hackac = 1;
              });
            }
            text(' ');
            if (s.oldone4 === 15 && s.techmod >= 2) {
              link('hack alien data (Eryn Hill crash site)', 'Grid', () => {
                s.hackac = 2;
              });
            }
            text(' ');
            if (s.oldone4 >= 16 && s.techmod >= 2) {
              link('Study message (Eryn Hill)', 'Grid', () => {
                s.hackac = 2;
                s.readonly = true;
              });
            }
            text(' ');
            if (s.quest_smr === 32 && s.techmod >= 2) {
              link('hack weber device', 'Grid', () => {
                s.hackac = 4;
                s.readonly = true;
              });
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            link('Leave', 'Home');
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
      });
    });
  });
}
