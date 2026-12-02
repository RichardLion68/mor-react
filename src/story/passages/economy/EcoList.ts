// Migrated from Twine passage "EcoList" (tags: gray no-transition).
import {
  action,
  el,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  popup,
  print,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';

export const meta = { name: 'EcoList', tags: ['gray', 'no-transition'] };

export default function p_EcoList() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      if (s.ver >= 10830) {
        delete s.arenaplace;
        s.avatars = 0;
      }
      if (s.foodstuff <= 0) {
        s.foodstuff = 0;
      }
      if (s.corfester >= 200) {
        s.corfester = 200;
      }
      if (s.purefester >= 200) {
        s.purefester = 200;
      }
      if (s.hardfester >= 200) {
        s.hardfester = 200;
      }
      if (s.workfester >= 200) {
        s.workfester = 200;
      }
      if (s.goodfester >= 200) {
        s.goodfester = 200;
      }
      if (s.badfester >= 200) {
        s.badfester = 200;
      }
      if (s.repairfester >= 500) {
        s.repairfester = 500;
      }
      if (s.freedomfester >= 200) {
        s.freedomfester = 200;
      }
      if (s.ver >= 10830) {
        text(' ');
        include('Economy2');
        text(' ');
      } else {
        text(' ');
      }
      el('div', { class: 'row' }, () => {
        el('div', { class: 'slavesides' }, () => {
          // two menu pages: 1 = the usual list, 2 = spy network (arrows flank the banner)
          const menuPage = s.ecomenu === 2 ? 2 : 1;
          const menuArrow = (dir: -1 | 1) => {
            const to = menuPage + dir;
            if (to < 1 || to > 2) return;
            el('div', { class: 'lighthover' }, () => {
              imageLink(s.imgpath + (dir < 0 ? 'Butt/carrowleft.png' : 'Butt/carrowright.png'), 'EcoList', () => {
                s.ecomenu = to;
              });
            });
          };
          // arrows sit either side of the banner (an empty slot keeps the banner centred on page 1 and 2)
          el('div', { style: 'display:flex;justify-content:center;align-items:center;gap:8px' }, () => {
            el('div', { style: 'width:44px;text-align:right' }, () => menuArrow(-1));
            html('<div class="paddstory2"> <div class="headsign">HOUSEHOLD OVERVIEW</div> </div>');
            el('div', { style: 'width:44px;text-align:left' }, () => menuArrow(1));
          });
          html('<br>');
          el('div', { class: 'row' }, () => {
            if (menuPage === 2) {
              el('div', { class: 'vendorleft' }, () => {
                el('div', { class: 'ulvendor' }, () => {
                  link('spy network', 'SpyNetwork');
                });
                html('<br>');
                // invisible rows keep this page as tall as page 1, so the household stats stay put
                for (let i = 0; i < 3; i++) {
                  el('div', { class: 'ulvendor', style: 'visibility:hidden' }, () => link('-', 'EcoList'));
                  html('<br>');
                }
                html('<br><br>');
              });
              return;
            }
            el('div', { class: 'vendorleft' }, () => {
              if (s.action !== 0) {
                el('div', { class: 'ulvendor' }, () => {
                  link('Economy', 'EcoList', () => {
                    s.action = 0;
                  });
                });
              } else {
                html('<p class="ulvendoriown">Economy</p>');
              }
              html('<br>');
              if (s.action !== 2) {
                el('div', { class: 'ulvendor' }, () => {
                  link('Influence', 'EcoList', () => {
                    s.action = 2;
                  });
                });
              } else {
                html('<p class="ulvendoriown">Influence</p>');
              }
              html('<br>');
              if (s.action !== 1) {
                el('div', { class: 'ulvendor' }, () => {
                  link('Food', 'EcoList', () => {
                    s.action = 1;
                  });
                });
              } else {
                html('<p class="ulvendoriown">Food</p>');
              }
              html('<br>');
              if (s.action !== 6) {
                el('div', { class: 'ulvendor' }, () => {
                  link('politics', 'EcoList', () => {
                    s.action = 6;
                  });
                });
              } else {
                html('<p class="ulvendoriown">politics</p>');
              }
              html('<br><br><br>');
            });
            el('div', { class: 'vendorleft' }, () => {
              if (s.action !== 5) {
                el('div', { class: 'ulvendor' }, () => {
                  link('Business', 'EcoList', () => {
                    s.action = 5;
                  });
                });
              } else {
                html('<p class="ulvendoriown">Business</p>');
              }
              html('<br>');
              el('div', { class: 'ulvendor' }, () => {
                link('faction overview', 'Factions', () => {
                  s.activefac = 13;
                });
              });
              html('<br>');
              el('div', { class: 'ulvendor' }, () => {
                link('Achievements', 'Ach');
              });
              html('<br>');
              if (s.action !== 7) {
                el('div', { class: 'ulvendor' }, () => {
                  link('power', 'EcoList', () => {
                    s.action = 7;
                  });
                });
              } else {
                html('<p class="ulvendoriown">power</p>');
              }
            });
          });
          if (s.housestatspage === undefined) {
            s.housestatspage = 1;
          }
          if (s.housestatspage === 1) {
            el('div', { class: 'housestats' }, () => {
              html('<div class="signvendor">HOUSEHOLD STATS</div><br><br>');
              el('div', { class: 'row center padd80left padd80right' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">CORRUPTION</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.corfester, '$corfester');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">PURITY</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.purefester, '$purefester');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">EFFICIENCY</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.workfester, '$workfester');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">DEPRAVITY</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.badfester, '$badfester');
                    });
                  });
                });
              });
              html('<br>');
              el('div', { class: 'row center padd80left padd80right' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">CONTENTMENT</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.goodfester, '$goodfester');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">EMANCIPATION</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.freedomfester, '$freedomfester');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">DEMORALIZATION</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.hardfester, '$hardfester');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">DISREPAIR</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.repairfester, '$repairfester');
                    });
                  });
                });
              });
            });
          }
          text(' ');
          if (s.housestatspage === 2) {
            el('div', { class: 'housestats' }, () => {
              t.pregnant = 0;
              t.occupants = 1;
              t.maleocc = 1;
              t.femaleocc = 0;
              for (t.preg of values(s.npc)) {
                text(' ');
                if (t.preg.pregnant >= 1 && t.preg.state >= 1) {
                  t.pregnant += 1;
                }
                text(' ');
                if (t.preg.state >= 1) {
                  t.occupants += 1;
                }
                text(' ');
                if (t.preg.state >= 1 && t.preg.sex === 1) {
                  t.maleocc += 1;
                }
                text(' ');
                if (t.preg.state >= 1 && t.preg.sex === 0) {
                  t.femaleocc += 1;
                }
                text(' ');
              }
              html('<div class="signvendor">HOUSEHOLD STATS</div><br><br>');
              el('div', { class: 'row center padd80left padd80right' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">OCCUPANTS</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(t.occupants, '_occupants');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">MALES</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(t.maleocc, '_maleocc');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">FEMALES</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(t.femaleocc, '_femaleocc');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">PREGNANCIES</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(t.pregnant, '_pregnant');
                    });
                  });
                });
              });
              html('<br>');
              el('div', { class: 'row center padd80left padd80right' }, () => {
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">WON BATTLES</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.mybattlesw, '$mybattlesw');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">LOST BATTLES</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.mybattlesl, '$mybattlesl');
                    });
                  });
                });
                if (s.partiesheld === undefined) {
                  s.partiesheld = 0;
                }
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    html('<div class="tex12px">PARTIES HELD</div><div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.partiesheld, '$partiesheld');
                    });
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'armsvalue2' }, () => {
                    el('div', { class: 'tex12px' }, () => {
                      if (s.graveyard.length === 0) {
                        text('DECEASED NPCS');
                      } else {
                        el('div', { class: 'red' }, () => {
                          action('DECEASED NPCS', () => {
                            text(' ');
                            s.tutorial = 361;
                            text('      ');
                            popup('QuestTexts');
                            text(' ');
                          });
                        });
                      }
                    });
                    html('<div class="tex4-5px"><br></div>');
                    el('div', { class: 'tex15px' }, () => {
                      show(s.fallen, '$fallen');
                    });
                  });
                });
              });
            });
          }
          el('div', { class: 'row scale70 padd20right' }, () => {
            el('div', { class: 'resholdersmall right' }, () => {
              html('<div class="tex5px"><br></div>');
              if (s.housestatspage >= 2) {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Butt/carrowleft.png', 'EcoList', () => {
                    s.housestatspage -= 1;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/carrowleft.png');
                });
              }
            });
            html('<div class="tex4px"><br></div>');
            el('div', { class: 'tex19px padd10left' }, () => {
              el('div', { class: 'lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + 'Butt/questionsmall.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 236;
                    text('      ');
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
            });
            el('div', { class: 'resholdersmall left' }, () => {
              html('<div class="tex5px"><br></div>');
              if (s.housestatspage <= 1) {
                el('div', { class: 'lighthover' }, () => {
                  imageLink(s.imgpath + 'Butt/carrowright.png', 'EcoList', () => {
                    s.housestatspage += 1;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/carrowright.png');
                });
              }
            });
          });
          el('div', { class: 'lowbottom ulsmall padd20left' }, () => {
            link('Return', 'Home');
          });
        });
        el('div', { class: 'slavesides' }, () => {
          if (s.action === 0) {
            text(' ');
            if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2) {
              el('div', { class: 'dockpoint lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 171;
                    text('      ');
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
            }
            html('<br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                el('div', { class: 'ecobox' }, () => {
                  html('<div class="signvendor">BUSINESS &amp; TRADE</div>');
                  if (t.totsweat === undefined) {
                    t.totsweat = 0;
                  }
                  el('div', { class: 'padd30left tex15px left' }, () => {
                    el('div', { class: 'row' }, () => {
                      html(
                        '<div class="econame"> <strong>Investments:</strong><br> <strong>Sweatshops:</strong><br> <strong>' +
                          'Retainers:</strong> </div>',
                      );
                      el('div', { class: 'econr' }, () => {
                        text(' +$');
                        print(setup.formatNumber(t.busshow));
                        html('<br> +$');
                        print(setup.formatNumber(t.totsweat));
                        html('<br> +$');
                        show(t.otherincshow, '_otherincshow');
                      });
                    });
                  });
                });
                el('div', { class: 'ecobox' }, () => {
                  html('<div class="signvendor">HOUSEHOLD</div>');
                  el('div', { class: 'padd30left tex15px left' }, () => {
                    el('div', { class: 'row' }, () => {
                      html(
                        '<div class="econame"> <strong>Garden:</strong><br> <strong>Gold walkers:</strong><br> <strong>' +
                          'Other revenues:</strong> </div>',
                      );
                      el('div', { class: 'econr' }, () => {
                        t.showe = t.gardenshow + 'R';
                        t.showe = t.yardfood + 'R';
                        text(' +');
                        if (s.gardenskill === undefined) {
                          hovertip('No assigned gardener (-25% yield)!', () => {
                            el('div', { class: 'red' }, () => {
                              show(t.showe, '_showe');
                            });
                          });
                        } else {
                          show(t.showe, '_showe');
                        }
                        html('<br> +$');
                        print(setup.formatNumber(t.whoreshow));
                        html('<br>');
                        if (t.pettyshow < 0) {
                          t.pettyshow2 = t.pettyshow;
                          t.pettyshow2 -= t.pettyshow;
                          t.pettyshow2 -= t.pettyshow;
                          t.p2 = true;
                        }
                        if (t.p2 === true) {
                          text(' -$');
                          show(t.pettyshow2, '_pettyshow2');
                          html('<br>');
                        } else {
                          text(' +$');
                          show(t.pettyshow, '_pettyshow');
                          html('<br>');
                        }
                      });
                    });
                  });
                });
                el('div', { class: 'ecobox' }, () => {
                  html('<div class="signvendor">ASSIGNMENTS</div>');
                  el('div', { class: 'padd30left tex15px left' }, () => {
                    el('div', { class: 'row' }, () => {
                      html(
                        '<div class="econame"> <strong>Vendors:</strong><br> <strong>Academy work:</strong><br> <strong>' +
                          "Doctor's Hall:</strong><br> </div>",
                      );
                      el('div', { class: 'econr' }, () => {
                        text(' +$');
                        show(t.laborshow, '_laborshow');
                        html('<br> +$');
                        show(t.acashow, '_acashow');
                        html('<br> +$');
                        show(t.docshow, '_docshow');
                      });
                    });
                  });
                  html('<br>');
                  el('div', { class: 'padd30left' }, () => {
                    el('div', { class: 'ecoscroll future left padd30left' }, () => {
                      if (t.wtotinc >= t.wtotcost) {
                        t.totfromw = t.wtotinc;
                        t.totfromw -= t.wtotcost;
                      }
                      if (t.wtotinc < t.wtotcost) {
                        t.totfromw = t.wtotcost;
                        t.totfromw -= t.wtotinc;
                      }
                      html('<br><br><strong>Food:</strong> ');
                      if (s.foodstuffadd >= 1) {
                        text('+');
                      }
                      show(s.foodstuffadd, '$foodstuffadd');
                      html(' Rations<br><strong>Incomes:</strong> +$');
                      print(setup.formatNumber(t.totin));
                      html('<br><strong>Loans:</strong> -$');
                      show(t.loanshow, '_loanshow');
                      text(' ');
                      if (s.loan >= 1) {
                        el('div', { class: 'tex10px uppernocut' }, () => {
                          text('(');
                          show(s.loan, '$loan');
                          text(' payouts left)');
                        });
                      }
                      html('<br><strong>Expenditures:</strong> -$');
                      print(setup.formatNumber(t.drainshow));
                      text(' ');
                      if (s.arenaplace === undefined || s.ver >= 10830) {
                        html('<br>');
                      }
                      text(' ');
                      if (s.hwife !== 1 || s.ver >= 10830) {
                        html('<br>');
                      }
                      html('<br><br>');
                      t.cashatot = s.cashtot;
                      if (t.cashatot < 0) {
                        t.cashatot *= -1;
                      }
                      el('div', { class: 'totaplace tex16px' }, () => {
                        html('<strong>TOTAL:</strong> ');
                        if (s.cashtot >= 0) {
                          text('+');
                        } else {
                          text('-');
                        }
                        text('$');
                        print(setup.formatNumber(t.cashatot));
                        text('/day ');
                        if (s.foodget >= 1) {
                          el('div', { class: 'tex12px' }, () => {
                            hovertip(
                              () => {
                                html('Extra food costs are not included<br> in expenditures!');
                              },
                              () => {
                                html('<strong><em>(Auto buy rations enabled)</em></strong>');
                              },
                            );
                          });
                        }
                      });
                    });
                  });
                });
              });
              el('div', { class: 'vendorleft' }, () => {
                el('div', { class: 'ecobox' }, () => {
                  html('<div class="signvendor">NPCs</div>');
                  el('div', { class: 'padd30left tex15px left' }, () => {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'econame' }, () => {
                        html(
                          '<strong>Food:</strong><br><strong>Food (captives):</strong><br><strong>Salaries:</strong><br>',
                        );
                        if (s.ver >= 10830) {
                          html('  <strong>The Arena:</strong><br><strong>The Monastery:</strong><br>');
                        }
                        html(' <strong>Other:</strong><br>');
                      });
                      el('div', { class: 'econr' }, () => {
                        if (s.ver >= 10830) {
                          text(' ');
                          t.isfood = t.slfoodshow + 'R';
                          text(' ');
                          t.cfood = t.captivesfood + 'R';
                          text(' ');
                          if (t.slfoodshow >= 0) {
                            text('-');
                          }
                          show(t.isfood, '_isfood');
                          html('<br> -');
                          show(t.cfood, '_cfood');
                          html('<br> -$');
                          print(setup.formatNumber(t.issidpay));
                          html('<br>  -$');
                          print(setup.formatNumber(t.npcarena));
                          html('<br> -$');
                          print(setup.formatNumber(t.monacash));
                          html('<br> -$');
                          print(setup.formatNumber(t.slothershow));
                          html('<br>');
                        } else {
                          text(' ');
                          t.isfood = t.issidfood + 'R';
                          text(' ');
                          if (t.issidfood === 0) {
                            text('-');
                          }
                          show(t.isfood, '_isfood');
                          html('<br> -$');
                          print(setup.formatNumber(t.issidpay));
                          html('<br>');
                          if (t.issidcasheff >= 0) {
                            text('+');
                          } else {
                            text('-');
                          }
                          text('$');
                          show(t.shownew, '_shownew');
                          html('<br>');
                        }
                      });
                    });
                  });
                });
                html('<br><br><br>');
                el('div', { class: 'ecobox' }, () => {
                  html('<div class="signvendor">HOUSEHOLD COSTS</div>');
                  el('div', { class: 'padd30left tex15px left' }, () => {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'econame' }, () => {
                        html('<strong>Property tax:</strong><br><strong>Maintenance:</strong><br>');
                        if (s.marspro >= 1) {
                          html('<strong>Protection fee:</strong>');
                        }
                        html(' <strong>Luxuries:</strong><br>');
                      });
                      el('div', { class: 'econr' }, () => {
                        text(' -$');
                        show(t.taxshow, '_taxshow');
                        html('<br> -$');
                        print(setup.formatNumber(t.mainshow));
                        html('<br>');
                        if (s.marspro >= 1) {
                          text('-$');
                          print(setup.formatNumber(s.marspro));
                          html('<br>');
                        }
                        text(' -$');
                        print(setup.formatNumber(t.luxshow));
                        html('<br>');
                      });
                    });
                  });
                });
                html('<br><br>');
                el('div', { class: 'ecobox' }, () => {
                  html(
                    '<div class="signvendor">SETTINGS</div><strong>MEET SALARY DEMANDS</strong><div class="tex2px"><br>' +
                      '</div>',
                  );
                  el('div', { class: 'row ulexsmall padd50left padd50right' }, () => {
                    if (s.setsalary !== true) {
                      link('On', 'EcoList', () => {
                        s.setsalary = true;
                      });
                    } else {
                      html('<p class="ulexsmallselect">On</p>');
                    }
                    if (s.setsalary === true) {
                      link('Off', 'EcoList', () => {
                        s.setsalary = false;
                      });
                    } else {
                      html('<p class="ulexsmallselect">Off</p>');
                    }
                  });
                  html('<div class="tex7px"><br></div><strong>HOME NEWS</strong><div class="tex2px"><br></div>');
                  el('div', { class: 'row ulexsmall padd50left padd50right' }, () => {
                    if (s.newsoff === true) {
                      link('On', 'EcoList', () => {
                        s.newsoff = false;
                      });
                    } else {
                      html('<p class="ulexsmallselect">On</p>');
                    }
                    if (s.newsoff !== true) {
                      link('Off', 'EcoList', () => {
                        s.newsoff = true;
                      });
                    } else {
                      html('<p class="ulexsmallselect">Off</p>');
                    }
                  });
                });
              });
            });
          }
          text(' ');
          if (s.action >= 1) {
            text(' ');
            include('HouseControl');
            text(' ');
          }
        });
      });
    });
  });
}
