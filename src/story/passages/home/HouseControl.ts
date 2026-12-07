// Migrated from Twine passage "HouseControl".
// This passage displays the House Control menu for managing household food, luxuries, and settings.
// Key functionality:
// - s.action === 1: Food management including Auto Buy Rations
// - s.action === 2: Household statistics and costs
// - s.action === 5: City investments overview
// - s.action === 6: Palace rating
// - s.action === 7: Power/influence management
import {
  action,
  el,
  hovertip,
  html,
  image,
  include,
  link,
  popup,
  print,
  radiobutton,
  s,
  setup,
  show,
  t,
  text,
} from '../../api';

export const meta = { name: 'HouseControl', tags: [] };

export default function p_HouseControl() {
  text(' ');
  if (s.action === 1) {
    html('<div class="headsign">Food</div>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft' }, () => {
        el('div', { class: 'signvendor' }, () => {
          // Auto Buy Rations Action
          // Toggles the auto-buy rations feature on/off
          // When clicked, shows Yes/No prompt to enable/disable auto-purchasing rations
          // s.foodget = 0: Auto buy disabled (default)
          // s.foodget = 1: Auto buy enabled
          // s.foodgw: Food warning flag (set when enabling, deleted after note is shown)
          action('auto buy rations', () => {
            text(' ');
            s.tutorial = 291;
            text('      ');
            popup('QuestTexts');
            text(' ');
          });
        });
        el('div', { class: 'ulsmall' }, () => {
          if (s.foodget !== 0) {
            // Show "No" link if auto-buy is currently enabled
            link('No', 'EcoList', () => {
              s.foodget = 0; // Disable auto-buy
              s.lastfood = 0; // Reset last food cost tracking
            });
          } else {
            html('<p class="ulsmallselect">No</p>'); // Show disabled state
          }
          html('<div class="tex7px"><br></div>');
          if (s.foodget !== 1) {
            // Show "Yes" link if auto-buy is currently disabled
            link('Yes', 'EcoList', () => {
              s.foodget = 1; // Enable auto-buy rations
              s.foodgw = true; // Set food warning flag
            });
          } else {
            html('<p class="ulsmallselect">Yes</p>'); // Show enabled state
          }
        });
        if (s.foodgw === true) {
          el('div', { class: 'tex12px' }, () => {
            html(
              '<div class="red">NOTE!</div><br><strong>Food consumption price is not<br>' +
                ' added to expenditures!</strong><br><br>',
            );
            delete s.foodgw;
          });
        } else if (s.lastfood >= 1) {
          el('div', { class: 'tex12px' }, () => {
            html("<br><strong>YESTERDAY'S FOOD COSTS</strong><br>");
            hovertip(
              () => {
                el('center', {}, () => {
                  if (s.foodlimit[0] <= 0) {
                    html(
                      'Redhaven market food supplies depleted!<br><br>' +
                        'You are currently sourcing food from external suppliers (price: x2). ',
                    );
                  } else {
                    html('You are currently buying <br>food from Redhaven market.');
                  }
                });
              },
              () => {
                el('div', { class: 'red' }, () => {
                  text('-$');
                  print(setup.formatNumber(s.lastfood));
                });
              },
            );
            html('<br><br>');
          });
        } else {
          html('<div class="tex12px"> <br><br> <br><br> </div>');
        }
        el('div', { class: 'signvendor' }, () => {
          action('luxuries', () => {
            text(' ');
            s.tutorial = 290;
            text('      ');
            popup('QuestTexts');
            text(' ');
          });
        });
        el('div', { class: 'padd80left' }, () => {
          el('div', { class: 'left' }, () => {
            if (s.lux !== 0) {
              el('label', {}, () => {
                radiobutton('$lux', 0);
                text(' Basic ($0)');
              });
              html('<br>');
            }
            text(' ');
            if (s.lux === 0) {
              el('label', {}, () => {
                radiobutton('$lux', 0, true);
                text(' Basic ($0)');
              });
              html('<br>');
            }
            text(' ');
            if (s.lux !== 1) {
              el('label', {}, () => {
                radiobutton('$lux', 1);
                text(' Good (-$');
                print(setup.formatNumber(t.luxds1));
                text('/day)');
              });
              html('<br>');
            }
            text(' ');
            if (s.lux === 1) {
              el('label', {}, () => {
                radiobutton('$lux', 1, true);
                text('  Good (-$');
                print(setup.formatNumber(t.luxds1));
                text('/day)');
              });
              html('<br>');
            }
            text(' ');
            if (s.lux !== 2) {
              el('label', {}, () => {
                radiobutton('$lux', 2);
                text(' Extravagant (-$');
                print(setup.formatNumber(t.luxds2));
                text('/day)');
              });
              html('<br>');
            }
            text(' ');
            if (s.lux === 2) {
              el('label', {}, () => {
                radiobutton('$lux', 2, true);
                text(' Extravagant (-$');
                print(setup.formatNumber(t.luxds2));
                text('/day)');
              });
              html('<br>');
            }
            text(' ');
            if (s.lux !== 3) {
              el('label', {}, () => {
                radiobutton('$lux', 3);
                text(' Imperial (-$');
                print(setup.formatNumber(t.luxds3));
                text('/day)');
              });
              html('<br>');
            }
            text(' ');
            if (s.lux === 3) {
              el('label', {}, () => {
                radiobutton('$lux', 3, true);
                text(' Imperial (-$');
                print(setup.formatNumber(t.luxds3));
                text('/day)');
              });
              html('<br>');
            }
            html('<br>');
          });
        });
        if (s.foodm <= 1) {
          t.mcf = s.foodm;
        }
        if (s.foodm === 2) {
          t.mcf = 3;
        }
        if (s.foodm === 3) {
          t.mcf = 6;
        }
        if (s.mctraitmountain >= 51 && s.foodm >= 1) {
          t.mcf += 3;
        }
        t.mcfood = t.mcf + 'R';
        el('div', { class: 'ecoscroll future left padd30left' }, () => {
          html('<br><br>');
          t.incg = t.gardenshow + 'R';
          t.incg = t.yardfood + 'R';
          html('<strong>Stored rations:</strong> ');
          print(setup.formatNumber(s.foodstuff));
          html('<br><strong>Market buy price:</strong> $');
          show(s.foodprice, '$foodprice');
          html('/R<br><strong>Income (garden):</strong> +');
          show(t.incg, '_incg');
          html('<br><strong>Food (you):</strong> -');
          show(t.mcfood, '_mcfood');
          html('<br><strong>Food (NPCs):</strong> ');
          t.isfood = t.slfoodshow + 'R';
          text(' ');
          if (t.slfoodshow >= 0) {
            text('-');
          }
          show(t.isfood, '_isfood');
          html('<br><strong>Food (Captives):</strong> ');
          t.isfood2 = t.captivesfood + 'R';
          text(' -');
          show(t.isfood2, '_isfood2');
          html('<br>');
          t.finc1 = s.foodstuffadd + 'R';
          if (t.zapin >= 1) {
            t.yardfood += t.zapin;
          }
          t.finc2 = t.yardfood + 'R';
          el('div', { class: 'totaplace tex16px' }, () => {
            html('<strong>change:</strong> ');
            if (s.foodget <= 0) {
              if (s.foodstuffadd >= 1) {
                text('+');
              }
              show(t.finc1, '_finc1');
              text('/day');
            } else {
              if (t.yardfood >= 1) {
                text('+');
              }
              show(t.finc2, '_finc2');
              html('/day<br><div class="tex12px"><strong><em>(Auto buy rations enabled)</em></strong></div>');
              // Displayed when s.foodget >= 1, indicating auto-buy rations is active
            }
          });
          html('<br><br><br><br>');
        });
      });
      el('div', { class: 'vendorleft' }, () => {
        html('<div class="signvendor">Master\'s food</div>');
        t.f1 = 1;
        t.f2 = 3;
        t.f3 = 6;
        if (s.mctraitmountain >= 51) {
          t.f1 += 3;
          t.f2 += 3;
          t.f3 += 3;
        }
        t.f1s = t.f1 + 'R';
        t.f2s = t.f2 + 'R';
        t.f3s = t.f3 + 'R';
        el('div', { class: 'ulsmall' }, () => {
          if (s.foodm !== 0) {
            link('Manual (0R)', 'EcoList', () => {
              s.foodm = 0;
            });
          } else {
            html('<p class="ulsmallselect">Manual (0R)</p>');
          }
          html('<div class="tex7px"><br></div>');
          if (s.foodm !== 1) {
            link(
              () => show('Poor (' + t.f1s + ')', '"Poor ("+ _f1s+")"'),
              'EcoList',
              () => {
                s.foodm = 1;
              },
            );
          } else {
            el('p', { class: 'ulsmallselect' }, () => {
              text('Poor (');
              show(t.f1s, '_f1s');
              text(')');
            });
          }
          html('<div class="tex7px"><br></div>');
          if (s.foodm !== 2) {
            link(
              () => show('Normal (' + t.f2s + ')', '"Normal ("+ _f2s+")"'),
              'EcoList',
              () => {
                s.foodm = 2;
              },
            );
          } else {
            el('p', { class: 'ulsmallselect' }, () => {
              text('Normal (');
              show(t.f2s, '_f2s');
              text(')');
            });
          }
          html('<div class="tex7px"><br></div>');
          if (s.foodm !== 3) {
            link(
              () => show('Hearty (' + t.f3s + ')', '"Hearty ("+ _f3s+")"'),
              'EcoList',
              () => {
                s.foodm = 3;
              },
            );
          } else {
            el('p', { class: 'ulsmallselect' }, () => {
              text('Hearty (');
              show(t.f3s, '_f3s');
              text(')');
            });
          }
        });
        // Auto buy for supplies (lib/autobuy.ts, run at day end): s.ropeget / s.stimget / s.ointmentget = 1 when on
        html('<br><div class="signvendor">auto buy supplies</div>');
        el('div', { class: 'ulsmall' }, () => {
          const toggle = (label: string, key: 'ropeget' | 'stimget' | 'ointmentget') => {
            html(`<div class="tex12px"><strong>${label}</strong></div>`);
            if (s[key] === 1) html('<p class="ulsmallselect">On</p>');
            else
              link('On', 'EcoList', () => {
                s[key] = 1;
              });
            html('<div class="tex7px"><br></div>');
            if (s[key] !== 1) html('<p class="ulsmallselect">Off</p>');
            else
              link('Off', 'EcoList', () => {
                s[key] = 0;
              });
            html('<div class="tex7px"><br></div>');
          };
          toggle('Ropes (to 50)', 'ropeget');
          toggle('Tendstims (to 20)', 'stimget');
          toggle('Ointment (to 100)', 'ointmentget');
        });
      });
    });
  }
  text('  ');
  if (s.action === 2) {
    html('<br>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft' }, () => {
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">From household</div>');
          el('div', { class: 'padd30left tex15px left' }, () => {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="econame"> <strong>Rooms &amp; Modules:</strong><br> <strong>Luxury spending:</strong>' +
                  '<br> <strong>Maids &amp; Footmen:</strong> </div>',
              );
              el('div', { class: 'econr' }, () => {
                if (t.houseshow >= 0) {
                  text('+');
                }
                show(t.houseshow, '_houseshow');
                html('<br> +');
                show(t.luxshow2, '_luxshow2');
                html('<br> +');
                show(t.maidshow, '_maidshow');
              });
            });
          });
        });
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">From MC</div>');
          el('div', { class: 'padd30left tex15px left' }, () => {
            el('div', { class: 'row' }, () => {
              html('<div class="econame bold"> Academy:<br> Titles:<br> Investments:<br> </div>');
              el('div', { class: 'econr' }, () => {
                text(' +');
                show(t.acainfshow, '_acainfshow');
                html('<br> +');
                show(t.titleinfshow, '_titleinfshow');
                html('<br>');
                if (t.businfshow >= 0) {
                  text('+');
                }
                show(t.businfshow, '_businfshow');
                html('<br>');
              });
            });
          });
        });
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">From NPCs</div>');
          el('div', { class: 'padd30left tex15px left' }, () => {
            el('div', { class: 'row' }, () => {
              html('<div class="econame bold"> Activities:<br> Assignments:<br> Academy: </div>');
              el('div', { class: 'econr' }, () => {
                text(' +');
                show(t.actshow, '_actshow');
                html('<br>');
                if (t.laborinfshow >= 0) {
                  text('+');
                }
                show(t.laborinfshow, '_laborinfshow');
                html('<br> +');
                show(t.slacainfshow, '_slacainfshow');
              });
            });
          });
        });
        el('div', { class: 'paddfuckbox' }, () => {
          el('div', { class: 'padd30left' }, () => {
            el('div', { class: 'ecoscroll future left padd30left' }, () => {
              html('<br><br><strong>Current influence:</strong> ');
              print(setup.formatNumber(s.credit));
              html('<br><br>');
              el('div', { class: 'totaplace tex16px' }, () => {
                html('<strong>TOTAL:</strong> ');
                if (s.credtot >= 0) {
                  text('+');
                }
                print(setup.formatNumber(s.credtot));
                html('/day<br>');
              });
              html('<br><br><br>');
            });
          });
        });
      });
      el('div', { class: 'vendorleft' }, () => {
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">Other</div>');
          el('div', { class: 'padd30left tex15px left' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'econame bold' }, () => {
                html(' Mercenaries:<br> Crimes:<br> Sloppiness:<br> Poor service:<br>');
                if (s.ownaria === 1) {
                  html('Aria Bianchi:<br>');
                }
                html(
                  ' From religion:<br> From Corruption:<br> From Purity:<br> From servants:<br> From Disrepair:<br>' +
                    ' From factions:<br> Prosperity mod:<br> Religion (wives):<br>',
                );
                if (s.ver >= 10830) {
                  html('From Herald:<br>');
                }
                text(' ');
                if (s.ver >= 10830) {
                  html('Offspring:<br>');
                }
                text(' ');
                if (s.ver >= 10830) {
                  html('Yard stables:<br>');
                }
              });
              el('div', { class: 'econr' }, () => {
                text(' +');
                show(t.mercinfshow, '_mercinfshow');
                html('<br>');
                if (t.crimeinfshow >= 0) {
                  text('-');
                }
                show(t.crimeinfshow, '_crimeinfshow');
                html('<br>');
                if (t.sloppinf === 0) {
                  text('-');
                }
                show(t.sloppinf, '_sloppinf');
                html('<br> -');
                hovertip(
                  () => {
                    html('<strong>Required maids or footmen:</strong> ');
                    show(t.maids, '_maids');
                    text('/');
                    show(t.maidreq, '_maidreq');
                  },
                  () => {
                    show(t.maidpen, '_maidpen');
                  },
                );
                html('<br>');
                if (s.ownaria === 1) {
                  text('+');
                  show(t.ariainf, '_ariainf');
                  html('<br>');
                }
                text(' ');
                if (t.relinf >= 0) {
                  text('+');
                }
                show(t.relinf, '_relinf');
                html('<br>');
                if (t.corshow >= 0) {
                  text('+');
                }
                show(t.corshow, '_corshow');
                html('<br> +');
                show(t.pureshow, '_pureshow');
                html('<br> +');
                show(t.totinfl, '_totinfl');
                html('<br> -');
                show(t.disrepshow, '_disrepshow');
                html('<br>');
                if (t.facinf >= 0) {
                  text('+');
                } else {
                }
                show(t.facinf, '_facinf');
                html('<br>');
                if (s.faction.ikaanos.prosp >= 90) {
                  text('-');
                } else {
                  text('+');
                }
                show(t.prospinf, '_prospinf');
                html('<br>');
                if (t.wifepen >= 1) {
                  text('-');
                } else {
                  text('+');
                }
                show(t.wifepen, '_wifepen');
                html('<br>');
                if (s.ver >= 10830) {
                  if (t.heraldinf >= 0) {
                    text('+');
                  }
                  show(t.heraldinf, '_heraldinf');
                  html('<br>');
                }
                text(' ');
                if (s.ver >= 10830) {
                  if (t.offinf >= 0) {
                    text('+');
                  }
                  show(t.offinf, '_offinf');
                  html('<br>');
                }
                text(' ');
                if (s.ver >= 10830) {
                  text('+');
                  show(t.ownstableinf, '_ownstableinf');
                  html('<br>');
                }
              });
            });
          });
        });
      });
    });
  }
  text(' ');
  if (s.action === 5) {
    html('<br>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft' }, () => {
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">City investments</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'econame' }, () => {
                html(
                  "<strong>Felton gang:</strong><br><strong>Fälth's mercenaries:</strong><br><strong>" +
                    "Gero's store:</strong><br><strong>Walton's store:</strong><br><strong>Roo's store:</strong><br>" +
                    "<strong>Belial Guns:</strong><br><strong>Aimee's store:</strong><br><strong>Orphanage:</strong><br>" +
                    '<strong>Carozza Hall:</strong><br><strong>Toshi gardens:</strong><br>',
                );
                if (s.kira_standing >= 2) {
                  html("<strong>Kira's store:</strong>");
                } else {
                  html('<strong>Wrool Cat Wranglers:</strong>');
                }
                html('<br>');
              });
              el('div', { class: 'econr tex14px' }, () => {
                text(' +$');
                show(t.feltbus, '_feltbus');
                html('<br> +$');
                show(t.falthbus, '_falthbus');
                html('<br> +$');
                show(t.gerobus, '_gerobus');
                html('<br>');
                if (t.pirate === true && t.waltbus >= 1) {
                  hovertip('Red River Pirate distruption!', () => {
                    el('div', { class: 'red' }, () => {
                      text('+$');
                      show(t.waltbus, '_waltbus');
                    });
                  });
                } else {
                  text('+$');
                  print(setup.formatNumber(t.waltbus));
                }
                html('<br>');
                if (t.pirate === true && t.roobus >= 1) {
                  hovertip('Red River Pirate distruption!', () => {
                    el('div', { class: 'red' }, () => {
                      text('+$');
                      show(t.roobus, '_roobus');
                    });
                  });
                } else {
                  text('+$');
                  show(t.roobus, '_roobus');
                }
                html('<br> +$');
                show(t.belbus, '_belbus');
                html('<br> +$');
                show(t.aimbus, '_aimbus');
                html('<br> +$');
                show(t.orphbus, '_orphbus');
                html('<br> +$');
                print(setup.formatNumber(t.carozzabus));
                html('<br> +$');
                show(t.toshibus, '_toshibus');
                html('<br> +$');
                if (s.kira_standing >= 2) {
                  show(t.kirabus, '_kirabus');
                } else {
                  show(t.wroolbus, '_wroolbus');
                }
                html('<br>');
              });
            });
          });
        });
        html('<br><br><br><br><br><br><br><br>');
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">off-city ventures</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              html('<div class="econame bold tex14px"> German caravans:<br> Straalsund caravans:<br> </div>');
              el('div', { class: 'econr' }, () => {
                text(' +$');
                show(t.carbus, '_carbus');
                html('<br> +$');
                show(t.stralbus, '_stralbus');
                html('<br>');
              });
            });
          });
        });
        el('div', { class: 'paddfuckbox' }, () => {
          el('div', { class: 'padd30left' }, () => {
            el('div', { class: 'ecoscroll future left padd30left' }, () => {
              html('<br><br>');
              t.bussforeshow = t.busshow;
              t.bussforeshow += t.dockshow;
              t.bussforeshow -= t.acceff;
              t.bussforeshow -= Number(t.raanaHeirIncomeV16143) || 0;
              if (t.worldpen >= 1 && s.faction.ikaanos.prosp <= 14) {
                t.bussforeshow += t.worldpen;
              }
              if (t.badadmin === true && t.mcadmin >= 1) {
                t.bussforeshow += t.mcadmin;
              }
              if (t.goodadmin === true && t.mcadmin >= 1) {
                t.bussforeshow -= t.mcadmin;
              }
              if (t.controlbus >= 1 && s.faction.ikaanos.control <= 24) {
                t.bussforeshow += t.controlbus;
              }
              if (t.controlbus >= 1 && s.faction.ikaanos.control >= 90) {
                t.bussforeshow -= t.controlbus;
              }
              html('<strong>Business income:</strong> +$');
              print(setup.formatNumber(t.bussforeshow));
              html('<br><strong>Accountant:</strong> ');
              if (t.acceff >= 0) {
                text('+');
              }
              text('$');
              print(setup.formatNumber(t.acceff));
              text(' ');
              if (setup.raanaHeirGetV16143()) {
                html('<br><strong>Heir:</strong> ');
                if (t.raanaHeirIncomeV16143 >= 0) {
                  text('+');
                }
                text('$');
                print(setup.formatNumber(t.raanaHeirIncomeV16143));
              }
              html('<br>');
              if (s.back_bus >= 3) {
                html('<strong>Entrepreneur:</strong> +$');
                print(setup.formatNumber(t.backbus2));
                html('<br>');
              }
              text(' ');
              if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2) {
                html('<strong>Dockpunks:</strong>');
                el('div', { class: 'red' }, () => {
                  text('-$');
                  show(t.dockshow, '_dockshow');
                });
                html('<br>');
              }
              text(' ');
              if (t.badadmin === true || t.goodadmin === true) {
                text(' ');
                if (t.mcadmin >= 1) {
                  html('<strong>Administration (MC):</strong> ');
                  if (t.badadmin === true) {
                    el('div', { class: 'red' }, () => {
                      text('-$');
                      print(setup.formatNumber(t.mcadmin));
                    });
                  } else {
                    el('div', { class: 'green' }, () => {
                      text('+$');
                      print(setup.formatNumber(t.mcadmin));
                    });
                  }
                  html('<br>');
                }
                text(' ');
              }
              text(' ');
              if (t.worldpen >= 1 && s.faction.ikaanos.prosp <= 14) {
                t.wpen = s.promod;
                t.wpen *= 100;
                t.wpen = Math.round(t.wpen);
                html(' <strong>Prosperity mod:</strong> ');
                hovertip(
                  () => {
                    text('-');
                    show(t.wpen, '_wpen');
                    text('%');
                  },
                  () => {
                    el('div', { class: 'red' }, () => {
                      text('-$');
                      print(setup.formatNumber(t.worldpen));
                    });
                  },
                );
                html('<br>');
              }
              text(' ');
              if (t.controlbus >= 1) {
                html(' <strong>Control mod:</strong> ');
                hovertip(
                  () => {
                    if (s.faction.ikaanos.control >= 90) {
                      text('+25%');
                    } else if (s.faction.ikaanos.control <= 0) {
                      text('-50%');
                    } else if (s.faction.ikaanos.control <= 4) {
                      text('-32%');
                    } else {
                      text('-10%');
                    }
                  },
                  () => {
                    if (s.faction.ikaanos.control <= 24) {
                      el('div', { class: 'red' }, () => {
                        text('-$');
                        print(setup.formatNumber(t.controlbus));
                      });
                    } else {
                      el('div', { class: 'green' }, () => {
                        text('+$');
                        print(setup.formatNumber(t.controlbus));
                      });
                    }
                  },
                );
                text(' ');
              }
              el('div', { class: 'totaplace tex16px' }, () => {
                html('<strong>Total:</strong> +$');
                print(setup.formatNumber(t.busshow));
                html('/day<br>');
              });
            });
          });
        });
      });
      el('div', { class: 'vendorleft' }, () => {
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">Other</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'econame bold' }, () => {
                html(
                  " Extortion:<br> Retainers:<br> Licenses:<br> Caitlin's clinic:<br> News office:<br>" +
                    ' Valgard Operations:<br> Al-dāhiya network:<br> From ',
                );
                if (s.faction.ikaanos.control <= 19) {
                  hovertip(
                    () => {
                      html(
                        '<center>City Control too low (&lt;20)! <br>' +
                          'All Republic Business ventures are currently inactive.</center>',
                      );
                    },
                    () => {
                      html('<div class="red">Rep. Standing:</div>');
                    },
                  );
                } else {
                  text('Rep. Standing:');
                }
                html('<br>  Taverns:<br> Marston toll:<br>');
              });
              el('div', { class: 'econr tex14px' }, () => {
                text(' +$');
                show(t.exbus, '_exbus');
                html('<br> +$');
                show(t.retabus, '_retabus');
                html('<br> +$');
                show(t.catbus, '_catbus');
                html('<br> +$');
                show(t.caitlinbus, '_caitlinbus');
                html('<br>');
                if (s.nicpower >= -200) {
                  text('+$');
                  print(setup.formatNumber(t.newsincome));
                } else {
                  text('+$0');
                }
                html('<br>');
                if (s.quest_aes10 !== 99) {
                  text('+$');
                  show(t.valgardinc, '_valgardinc');
                } else {
                  html('<div class="red">Erased</div>');
                }
                html('<br> +$');
                show(t.islambus, '_islambus');
                html('<br> +$');
                print(setup.formatNumber(t.standbus));
                html('<br>');
                if (t.tavcash >= 0) {
                  text('+$');
                  print(setup.formatNumber(t.tavcash));
                } else {
                  text(' ');
                  t.tavcash2 = t.tavcash;
                  text(' ');
                  t.tavcash2 -= t.tavcash2;
                  text(' ');
                  t.tavcash2 -= t.tavcash;
                  text(' -$');
                  show(t.tavcash2, '_tavcash2');
                  text('/day ');
                }
                html('<br> +$');
                show(t.seratoll, '_seratoll');
                html('<br>');
              });
            });
          });
        });
        html('<br><br><br><br><br><br>');
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">farms</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              html('<div class="econame bold"> Burakumin village:<br> Zapin fields:<br> Darkmere farm:<br> </div>');
              el('div', { class: 'econr tex14px' }, () => {
                t.showe2 = t.burafood + 'R';
                text(' +');
                show(t.showe2, '_showe2');
                html('<br>');
                t.showez = t.zapin + 'R';
                if (s.quest_ave >= 3) {
                  text(' ');
                  if (s.mch.yardslot9.level2 >= 1) {
                    text('+');
                    show(t.showez, '_showez');
                  } else {
                    hovertip('No active transport!', () => {
                      html('<div class="red">+0R</div>');
                    });
                  }
                } else {
                  text('+0R');
                }
                html('<br>');
                t.showed = t.dfarm + 'R';
                if (s.mch.yardslot20.type === 15) {
                  text(' ');
                  if (s.mch.yardslot20.level2 >= 1) {
                    text('+');
                    show(t.showed, '_showed');
                  } else {
                    hovertip('No active transport!', () => {
                      html('<div class="red">+0R</div>');
                    });
                  }
                } else {
                  text('+0R');
                }
                html('<br>');
              });
            });
          });
        });
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">factions</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'econame bold tex14px' }, () => {
                if (setup.raanaModuleEnabledV16146('faction_income')) {
                  if (s.faction.viking.state >= 1) {
                    html('Aesir Tribe:<br>');
                  } else {
                    html('<div class="opac">Aesir Tribe:<br></div>');
                  }
                }
                text(' ');
                if (setup.raanaModuleEnabledV16146('faction_income')) {
                  if (s.faction.cyker.state >= 1) {
                    html('House Cyker:<br>');
                  } else {
                    html('<div class="opac">House Cyker:<br></div>');
                  }
                }
                text(' ');
                if (setup.raanaModuleEnabledV16146('faction_income')) {
                  if (s.faction.ikaanos.state >= 1) {
                    html('The Republic:<br>');
                  } else {
                    html('<div class="opac">The Republic:<br></div>');
                  }
                }
                text(' ');
                if (s.faction.christian.state >= 1) {
                  html('Catholic church:<br>');
                } else {
                  html('<div class="opac">Catholic church:<br></div>');
                }
                text(' ');
                if (s.faction.muslim.state >= 1) {
                  html('The Caliphate:<br>');
                } else {
                  html('<div class="opac">The Caliphate:<br></div>');
                }
                text(' ');
                if (s.faction.kymanto.state >= 1) {
                  html('Kymanto Syndicate:<br>');
                } else {
                  html('<div class="opac">Kymanto Syndicate:<br></div>');
                }
                text(' ');
                if (s.faction.preacher.state >= 1) {
                  html("Preacher's Hall:<br>");
                } else {
                  html('<div class="opac">Preacher\'s Hall:<br></div>');
                }
                text(' ');
                if (s.faction.his.state >= 1) {
                  html('The Academy:<br>');
                } else {
                  html('<div class="opac">The Academy:<br></div>');
                }
                text(' ');
                if (s.faction.warlord1.state >= 1) {
                  html('Fort Sera:<br>');
                } else {
                  html('<div class="opac">Fort Sera:<br></div>');
                }
                text(' ');
                if (s.faction.bandit.state >= 1) {
                  html('The Underworld:<br>');
                } else {
                  html('<div class="opac">The Underworld:<br></div>');
                }
                if (s.faction.christian.standing >= 15 && (s.facen.e8 >= 1 || s.facen.e7 >= 1)) {
                  t.virginloss = true;
                }
              });
              el('div', { class: 'econr' }, () => {
                if (setup.raanaModuleEnabledV16146('faction_income')) {
                  if (s.faction.viking.state >= 1) {
                    text('+$');
                    print(setup.formatNumber(t.raanaAesirFac));
                  } else {
                    html('<div class="red">Fallen</div>');
                  }
                  html('<br>');
                }
                text(' ');
                if (setup.raanaModuleEnabledV16146('faction_income')) {
                  if (s.faction.cyker.state >= 1) {
                    text('+$');
                    print(setup.formatNumber(t.raanaCykerFac));
                  } else {
                    html('<div class="red">Fallen</div>');
                  }
                  html('<br>');
                }
                text(' ');
                if (setup.raanaModuleEnabledV16146('faction_income')) {
                  if (s.faction.ikaanos.state >= 1) {
                    text('+$');
                    print(setup.formatNumber(t.raanaRepublicFac));
                  } else {
                    html('<div class="red">Fallen</div>');
                  }
                  html('<br>');
                }
                text(' ');
                if (t.virginloss === true) {
                  hovertip('Church under siege!', () => {
                    html('<div class="red">+$0</div>');
                  });
                } else if (s.faction.christian.state >= 1) {
                  text('+$');
                  print(setup.formatNumber(t.cathfac));
                } else {
                  html('<div class="red">Fallen</div>');
                }
                html('<br>');
                if (s.faction.muslim.state >= 1) {
                  text('+$');
                  print(setup.formatNumber(t.islamfac));
                } else {
                  html('<div class="red">Fallen</div>');
                }
                html('<br>');
                if (s.faction.kymanto.state >= 1) {
                  text('+$');
                  print(setup.formatNumber(t.kymfac));
                } else {
                  html('<div class="red">Fallen</div>');
                }
                html('<br> +$');
                print(setup.formatNumber(t.prefac));
                html('<br> +$');
                print(setup.formatNumber(t.hisfac));
                html('<br> +$');
                print(setup.formatNumber(t.war1fac));
                html('<br>');
                if (s.faction.bandit.state >= 1) {
                  text('+$');
                  print(setup.formatNumber(t.banditfac));
                } else {
                  html('<div class="red">Fallen</div>');
                }
                html('<br>');
              });
            });
          });
        });
      });
    });
  }
  text(' ');
  if (s.action === 6) {
    html('<div class="headsign">palace rating</div>');
    el('div', { class: 'shownum3 lighthover' }, () => {
      action(
        () => {
          image(s.imgpath + 'Butt/info.png');
        },
        () => {
          text(' ');
          s.tutorial = 339;
          text('      ');
          popup('QuestTexts');
          text(' ');
        },
      );
    });
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft padd15left' }, () => {
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">from npcs</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              html('<div class="econame bold tex14px"> Status:<br> Prestige &amp; Fame:<br> </div>');
              el('div', { class: 'econr' }, () => {
                text(' +');
                show(t.statpal, '_statpal');
                html('<br> +');
                show(t.prestpal, '_prestpal');
                html('<br>');
              });
            });
          });
        });
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">accomplishments</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              html('<div class="econame bold tex14px"> Republic titles:<br> Republic Standing:<br> Quests:<br> </div>');
              el('div', { class: 'econr' }, () => {
                text(' +');
                show(t.marpal, '_marpal');
                html('<br> +');
                show(t.republicpal, '_republicpal');
                html('<br> +');
                show(t.questpal, '_questpal');
                html('<br>');
              });
            });
          });
        });
        el('div', { class: 'paddfuckbox' }, () => {
          el('div', { class: 'padd30left' }, () => {
            el('div', { class: 'ecoscroll future left padd30left' }, () => {
              html('<br><br><strong>Current Pal. Rating:</strong> ');
              print(setup.formatNumber(s.palcred));
              el('div', { class: 'totaplace tex16px' }, () => {
                html('<strong>Total:</strong> +');
                print(setup.formatNumber(s.palcredtot));
                html('/day<br>');
              });
            });
          });
        });
      });
      el('div', { class: 'vendorleft padd15left' }, () => {
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">from you</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              html('<div class="econame bold tex14px"> Power Value:<br> Influence:<br> </div>');
              el('div', { class: 'econr' }, () => {
                text(' +');
                show(t.powerpal, '_powerpal');
                html('<br> +');
                show(t.infpal, '_infpal');
                html('<br>');
              });
            });
          });
        });
      });
    });
  }
  text(' ');
  if (s.action === 7) {
    text(' ');
    include('MCPower');
    html('<div class="headsign">power</div>');
    el('div', { class: 'shownum3 lighthover' }, () => {
      action(
        () => {
          image(s.imgpath + 'Butt/info.png');
        },
        () => {
          text(' ');
          s.tutorial = 358;
          text('      ');
          popup('QuestTexts');
          text(' ');
        },
      );
    });
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft padd15left' }, () => {
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">from npcs</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="econame bold tex14px"> Might &amp; Status:<br> Prestige &amp; Fame:<br>' +
                  ' Adler family:<br> </div>',
              );
              el('div', { class: 'econr' }, () => {
                text(' +');
                show(t.fromnpc, '_fromnpc');
                html('<br> +');
                show(t.fromnpcwarfame, '_fromnpcwarfame');
                html('<br> +');
                show(t.fromadlers, '_fromadlers');
                html('<br>');
              });
            });
          });
        });
        html('<br><br>');
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">from factions</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="econame bold tex14px"> Aesir Tribe:<br> Catholic Church:<br> Fort Sera:<br> Other:<br>' +
                  ' </div>',
              );
              el('div', { class: 'econr' }, () => {
                text(' +');
                show(t.fromviking, '_fromviking');
                html('<br> +');
                show(t.fromcath, '_fromcath');
                html('<br> +');
                print(setup.formatNumber(t.fromsera));
                html('<br> +');
                print(setup.formatNumber(t.facpower));
                html('<br>');
              });
            });
          });
        });
        el('div', { class: 'paddfuckbox' }, () => {
          el('div', { class: 'padd30left' }, () => {
            el('div', { class: 'ecoscroll future left padd30left' }, () => {
              html('<br><br><strong>Domestic Power value:</strong> ');
              print(setup.formatNumber(t.mcpower2));
              html('. <br>');
              el('div', { class: 'tex12px' }, () => {
                if (t.highsenator === true) {
                  html(' <strong>High Senator modifier:</strong> x1.5.<br>');
                }
                text(' ');
                if (t.vice === true) {
                  html(' <strong>Vice-Chancellor modifier:</strong> x1.25.<br>');
                }
              });
              html('<br><strong>Faction power value:</strong> ');
              print(setup.formatNumber(t.fromfac));
              html('<br>');
              el('div', { class: 'totaplace' }, () => {
                el('div', { class: 'padd60right' }, () => {
                  el('center', {}, () => {
                    html('<strong>Total Power Value</strong><br>');
                    print(setup.formatNumber(s.mcpower));
                  });
                });
              });
            });
          });
        });
      });
      el('div', { class: 'vendorleft padd15left' }, () => {
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">from you</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="econame bold tex14px"> Titles &amp; Traits:<br> Trade &amp; industry:<br>' +
                  ' Equipment &amp; House:<br> Influence:<br> Cash:<br> </div>',
              );
              el('div', { class: 'econr' }, () => {
                text(' +');
                show(t.fromtitles, '_fromtitles');
                html('<br> +');
                show(t.fromtrade, '_fromtrade');
                html('<br> +');
                show(t.fromeq, '_fromeq');
                html('<br> +');
                show(t.fromcredit, '_fromcredit');
                html('<br> +');
                show(t.fromcash, '_fromcash');
                html('<br>');
              });
            });
          });
        });
        html('<br><br>');
        el('div', { class: 'ecobox' }, () => {
          html('<div class="signvendor">accomplishments</div>');
          el('div', { class: 'padd30left tex14px left' }, () => {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="econame bold tex14px"> Republic titles:<br> Regiments built:<br> Quests:<br>' +
                  ' USS Seneca tours:<br> </div>',
              );
              el('div', { class: 'econr' }, () => {
                text(' +');
                show(t.fromtitles, '_fromtitles');
                html('<br> +');
                show(t.fromreg, '_fromreg');
                html('<br> +');
                show(t.fromquest, '_fromquest');
                html('<br>');
                hovertip(
                  () => {
                    text('Total tours: ');
                    if (s.mcms === undefined) {
                      text('0');
                    } else {
                      text('.');
                    }
                    text('.');
                  },
                  () => {
                    text('+');
                    show(t.fromms, '_fromms');
                  },
                );
                html('<br>');
              });
            });
          });
        });
      });
    });
  }
}
