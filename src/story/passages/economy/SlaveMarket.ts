// Migrated from Twine passage "SlaveMarket" (tags: no-transition gray nobr).
import { el, hovertip, html, image, include, link, print, s, setup, show, t, text } from '../../api';

export const meta = { name: 'SlaveMarket', tags: ['no-transition', 'gray', 'nobr'] };

export default function p_SlaveMarket() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.selling = true;
          s.inside = true;
          if (s.faction.ikaanos.lib >= 90) {
            text(' ');
            t.closed2 = true;
            text(' ');
            t.closed = true;
            text(' ');
          }
          if (s.gonnasellwat === true || s.gonnasellcrystal === true) {
            text(' ');
            t.verok = true;
            text(' ');
            include('NewLoad');
            text(' ');
          }
          text(' ');
          include('GirlCheck');
          el('div', { class: 'headsign' }, () => {
            if (s.action !== 4) {
              if (s.wopos === 93) {
                text('THE SLAVE HOUSE');
              } else {
                text('SLAVE MARKET');
              }
            } else {
              text('auction (');
              show(s.girlname, '$girlname');
              text(')');
            }
          });
          if (s.action === 0) {
            text(' ');
            delete s.newrandie;
            text(' ');
            if (s.faction.ikaanos.lib <= 89) {
              text(' ');
              if (s.wopos === 93) {
                text(' You enter the ');
                if (s.faction.ikaanos.corruption <= 29) {
                  text('notorious');
                } else {
                  text('renowned');
                }
                html(
                  " Crystal Height's slave market. Once a distinguished pre-severance opera house, this towering building now acts as a transit hall for human goods. <br>" +
                    '<br>' +
                    ' A slave master can either try his luck at the auction hall or buy slaves at set prices in the gallery. ',
                );
              } else {
                html(
                  ' You enter the teeming slave market of Watery Eyes. Here, at least half a dozen men and women are either sold or change their ownership each day.  <br>' +
                    '<br>' +
                    ' A slave master, or a man who\'s just looking for cheap "household goods", can try his luck at <em>' +
                    'The cages</em>, where urchins, raider daughters and other displaced human goods are up for sale. ',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.faction.ikaanos.lib >= 90) {
              t.closed2 = true;
              t.closed = true;
              html('<br><br>');
              el('center', {}, () => {
                html(
                  '<div class="red"> LOCATION CLOSED! </div><br><br>' +
                    " Slavery has been abolished due to Ikaanos' high standards of Liberty (90+)! ",
                );
                if (s.quest_bro === 22) {
                  html(
                    '<br><br>' +
                      ' The Slave Gallery is temporarily open, however, to oust one of the last groups sentenced under the old asset violation laws. ',
                  );
                  delete t.closed2;
                  text(' ');
                }
              });
            }
            text(' ');
            s.action = 1;
            text(' ');
            if (s.sawcrystal === undefined && s.wopos === 93) {
              html(
                '<br><br><div class="blink_me"> <center><strong>' +
                  'Crystal Market added to "Tasks &amp; Locations" (NPC Menu)!</strong> <br><br> <div class="tex16px">' +
                  " <strong> You're now able to sell certain NPCs at this location by navigating to  <br>" +
                  ' NPC Menu &gt; Actions &gt; Tasks &amp; Locations &gt; Crystal market! </strong> </div> </center>' +
                  ' </div>',
              );
              s.sawcrystal = true;
            }
            text(' ');
            if (s.sawwatery === undefined && s.wopos === 63) {
              html(
                '<br><br><div class="blink_me"> <center> <br><br> <div class="tex16px"> <strong>' +
                  " You're able to sell certain NPCs at this location by navigating to  <br>" +
                  ' NPC Menu &gt; Actions &gt; Tasks &amp; Locations &gt; Watery Eyes! </strong> </div> </center>' +
                  ' </div>',
              );
              s.sawwatery = true;
            }
            text(' ');
            if (t.okadd !== true) {
              html(
                '<br><br><center> <strong>NOTE!</strong><br> <strong><em>' +
                  'You already own the maximum number of NPCs!</em></strong>  </center>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.action === 4) {
            text(' ');
            if (s.event === 0) {
              text(" You're contemplating on putting your ");
              show(t.callit, '_callit');
              text(', ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
              });
              html(
                ", up for sale at today's auction.  <br><br>" +
                  ' You are obliged to go through with the transaction even if you are not satisfied with the final price. ',
              );
              if (t.npc.daysa <= 6) {
                html('<br><br><strong>FAST SALE EFFECT:</strong> ');
                if (t.npc.daysa <= 0) {
                  text('You aquired ');
                  show(t.npc.girlname, '_npc.girlname');
                  text(' just a few hours ago.');
                } else {
                  show(t.npc.girlname, '_npc.girlname');
                  text(' has only spent ');
                  show(t.npc.daysa, '_npc.daysa');
                  text(' day');
                  if (t.npc.daysa >= 2) {
                    text('s');
                  }
                  text(' in your household.');
                }
                text(
                  ' Selling newly purchased NPCs too quickly raises suspicion that something is wrong. Wait at least six days to avoid "Estimated sell price" penalties. ',
                );
              }
              text(' ');
              if (t.npc.sex === 0) {
                s.satslaves = s.sats.fem;
              }
              text(' ');
              if (t.npc.sex === 1) {
                s.satslaves = s.sats.male;
              }
              text(' ');
              if (s.wopos === 63) {
                s.satslaves += s.sats.watery;
              }
              text(' ');
              if (s.wopos === 93) {
                s.satslaves += s.sats.crystal;
              }
              text(' ');
              s.satslaves /= 2;
              text(' ');
              include('SellSystem');
              html('<br><br>');
              el('center', {}, () => {
                el('div', { class: 'bigtex' }, () => {
                  if (t.npc.buyprice >= 1) {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'vendorleft bigtex' }, () => {
                        html('<strong>ESTIMATED SELL PRICE</strong><br> $');
                        print(setup.formatNumber(t.money));
                      });
                      el('div', { class: 'vendorleft bigtex' }, () => {
                        el('strong', {}, () => {
                          text('BOUGHT FOR (');
                          show(t.npc.daysa, '_npc.daysa');
                          text(' DAYS AGO)');
                        });
                        html('<br> $');
                        print(setup.formatNumber(t.npc.buyprice));
                        html('<br>');
                        t.pric = t.npc.buyprice;
                        t.pric2 = t.money;
                        t.pric2 -= t.pric;
                        if (t.pric2 < 0) {
                          text(' \t');
                          t.pric3 = Math.abs(t.pric2);
                          text(' ');
                        }
                        el('div', { class: 'tex14px' }, () => {
                          html('<strong>Estimated profit:</strong> ');
                          if (t.pric2 < 0) {
                            el('div', { class: 'red' }, () => {
                              text('-$');
                              print(setup.formatNumber(t.pric3));
                            });
                          } else {
                            el('div', { class: 'green' }, () => {
                              text('+$');
                              print(setup.formatNumber(t.pric2));
                            });
                          }
                        });
                      });
                    });
                  } else {
                    html(' <strong>ESTIMATED SELL PRICE</strong><br> $');
                    print(setup.formatNumber(t.money));
                    text(' ');
                  }
                });
                html('<br>');
                hovertip('Supply/Demand price modifier', () => {
                  el('strong', {}, () => {
                    html('MARKET SATURATION<br>');
                    if (s.satslaves <= 19) {
                      html('<div class="green">Very low (+20%)!</div>');
                    } else if (s.satslaves <= 34) {
                      html('<div class="green">Low (+10%)!</div>');
                    } else if (s.satslaves <= 79) {
                      text('Normal (+0%).');
                    } else if (s.satslaves <= 119) {
                      html('<div class="red">High (-25%)!</div>');
                    } else {
                      html('<div class="red">Saturated (-50%)!</div>');
                    }
                  });
                });
                html('<br>');
              });
              if (t.npc.status >= 9) {
                t.creddel2 = s.credit;
                t.creddel2 *= 0.1;
                t.creddel2 = Math.round(t.creddel2);
                if (t.npc.status === 10 && t.npc.marrieddays >= 30) {
                  text(' ');
                }
                html('<br><strong>NOTE!</strong> Selling your ');
                show(t.callit, '_callit');
                text(' as a slave will cost you ');
                print(setup.formatNumber(t.creddel2));
                text(' Influence points as long as Ikaanos City Corruption is below 90.  ');
                if (t.npc.status === 10) {
                  text(' ');
                  if (t.npc.marrieddays >= 30) {
                    html(' <strong>Coniunx Serva</strong> wife price modifier is <div class="green">active!</div>');
                  } else {
                    html(
                      ' <strong>Coniunx Serva</strong> wife price modifier is currently <div class="red">not active.</div>' +
                        ' You must have been married for at least 30 days to unlock it. ',
                    );
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              s.event = 1;
              text(' ');
            }
            text(' ');
            if (s.round >= 1 && s.round <= 6) {
              text(' ');
              include('AuSell');
              text(' ');
            }
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.state === 0) {
            text(' ');
            if (s.girlid === 1) {
              t.img = 'C:/Telsior/Pics/Av1/';
            }
            text(' ');
            if (s.girlid === 2) {
              t.img = 'C:/Telsior/Pics/Av2/';
            }
            text(' ');
            if (s.girlid === 3) {
              t.img = 'C:/Telsior/Pics/Av3/';
            }
            text(' ');
            if (s.girlid === 4) {
              t.img = 'C:/Telsior/Pics/Av4/';
            }
            text(' ');
            if (s.girlid === 5) {
              t.img = 'C:/Telsior/Pics/Av5/';
            }
            text(' ');
            if (s.girlid === 6) {
              t.img = 'C:/Telsior/Pics/Av6/';
            }
            text(' ');
            if (s.girlid === 7) {
              t.img = 'C:/Telsior/Pics/Av7/';
            }
            text(' ');
            if (s.girlid === 8) {
              t.img = 'C:/Telsior/Pics/Av8/';
            }
            text(' ');
            if (s.girlid === 9) {
              t.img = 'C:/Telsior/Pics/Av9/';
            }
            text(' ');
            if (s.girlid === 10) {
              t.img = 'C:/Telsior/Pics/Av10/';
            }
            text(' ');
            if (s.girlid === 11) {
              t.img = 'C:/Telsior/Pics/Av11/';
            }
            text(' ');
            if (s.girlid === 12) {
              t.img = 'C:/Telsior/Pics/Av12/';
            }
            text(' ');
            if (s.girlid === 13) {
              t.img = 'C:/Telsior/Pics/Av13/';
            }
            text(' ');
            if (s.girlid === 14) {
              t.img = 'C:/Telsior/Pics/Av14/';
            }
            text(' ');
            if (s.girlid === 15) {
              t.img = 'C:/Telsior/Pics/Av15/';
            }
            text(' ');
            if (s.girlid === 16) {
              t.img = 'C:/Telsior/Pics/Av16/';
            }
            text(' ');
            if (s.girlid === 17) {
              t.img = 'C:/Telsior/Pics/Av17/';
            }
            text(' ');
            if (s.girlid === 18) {
              t.img = 'C:/Telsior/Pics/Av18/';
            }
            text(' ');
            if (s.girlid === 19) {
              t.img = 'C:/Telsior/Pics/Av19/';
            }
            text(' ');
            if (s.girlid === 20) {
              t.img = 'C:/Telsior/Pics/Av20/';
            }
            text(' ');
          } else {
            text(' ');
            if (s.girlid === 1) {
              t.img = 'Pics/Av1/';
            }
            text(' ');
            if (s.girlid === 2) {
              t.img = 'Pics/Av2/';
            }
            text(' ');
            if (s.girlid === 3) {
              t.img = 'Pics/Av3/';
            }
            text(' ');
            if (s.girlid === 4) {
              t.img = 'Pics/Av4/';
            }
            text(' ');
            if (s.girlid === 5) {
              t.img = 'Pics/Av5/';
            }
            text(' ');
            if (s.girlid === 6) {
              t.img = 'Pics/Av6/';
            }
            text(' ');
            if (s.girlid === 7) {
              t.img = 'Pics/Av7/';
            }
            text(' ');
            if (s.girlid === 8) {
              t.img = 'Pics/Av8/';
            }
            text(' ');
            if (s.girlid === 9) {
              t.img = 'Pics/Av9/';
            }
            text(' ');
            if (s.girlid === 10) {
              t.img = 'Pics/Av10/';
            }
            text(' ');
            if (s.girlid === 11) {
              t.img = 'Pics/Av11/';
            }
            text(' ');
            if (s.girlid === 12) {
              t.img = 'Pics/Av12/';
            }
            text(' ');
            if (s.girlid === 13) {
              t.img = 'Pics/Av13/';
            }
            text(' ');
            if (s.girlid === 14) {
              t.img = 'Pics/Av14/';
            }
            text(' ');
            if (s.girlid === 15) {
              t.img = 'Pics/Av15/';
            }
            text(' ');
            if (s.girlid === 16) {
              t.img = 'Pics/Av16/';
            }
            text(' ');
            if (s.girlid === 17) {
              t.img = 'Pics/Av17/';
            }
            text(' ');
            if (s.girlid === 18) {
              t.img = 'Pics/Av18/';
            }
            text(' ');
            if (s.girlid === 19) {
              t.img = 'Pics/Av19/';
            }
            text(' ');
            if (s.girlid === 20) {
              t.img = 'Pics/Av20/';
            }
            text(' ');
          }
          if (s.action !== 4) {
            text(' ');
            if (s.wopos === 93 && s.nsfw === undefined) {
              text(' ');
              if (t.closed !== true) {
                text(' ');
                image(s.imgpath + 'Interiors/slavemarket.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/slavemarket_closed.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.nsfw === undefined) {
                text(' ');
                image(s.imgpath + 'Interiors/slavemarket_water.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Interiors/slavemarket.jpg');
            text(' ');
            if (s.round === 6 && s.ver < 10830) {
              include('SlaveDel');
              include('CAuto');
            }
            text(' ');
            if (s.round === 6 && s.ver >= 10830) {
              t.clearslot = t.npc.actnpc;
              text(' ');
              t.clearslot += 1;
              delete s.activeslot;
              text(' ');
              include('ClearSlot');
              include('CAuto');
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
            if (s.action !== 4) {
              text(' ');
              if (s.wopos === 93) {
                text(' ');
                if (s.action !== 2 && t.closed2 !== true) {
                  link('The gallery', 'SlaveHall', () => {
                    s.action = 2;
                  });
                } else {
                  html('<p class="usedpass">The gallery</p>');
                }
                text(' ');
              }
              text(' ');
              if (t.okadd === true && t.closed !== true) {
                text(' ');
                if (s.wopos === 93) {
                  text(' ');
                  link('The Auction hall', 'SlaveHall', () => {
                    s.action = 3;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('The cages', 'SlaveHall', () => {
                    s.action = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.round === 0) {
                link('Start!', 'SlaveMarket', () => {
                  s.round += 1;
                });
              }
              text(' ');
              if (s.round >= 1 && s.round <= 4) {
                link('Continue', 'SlaveMarket', () => {
                  s.round += 1;
                });
              }
              text(' ');
              if (s.round === 5) {
                link('End auction', 'SlaveMarket', () => {
                  s.round = 6;
                });
              }
              text(' ');
              if (s.round === 6) {
                if (t.verok === true) {
                  html('<p class="usedpass">End auction</p>');
                }
                if (t.verok !== true) {
                  link('Leave', 'SlaveMarket', () => {
                    s.round = 0;
                    s.action = 0;
                    s.event = 0;
                  });
                }
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action !== 4) {
              text(' ');
              if (s.gonnasellwat === true || s.gonnasellcrystal === true) {
                text(' ');
                link('Sell slaves', 'SlaveMarket', () => {
                  s.action = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.ver < 10830) {
              text(' ');
              if (s.action !== 4 && s.avatars >= 1) {
                link('Sell slaves', 'SlaveMarket', () => {
                  s.action = 4;
                });
              } else {
                html('<p class="usedpass">Sell slaves</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 4 && s.round <= 0 && t.verok !== true) {
              link('Back', 'SlaveMarket', () => {
                s.action = 0;
              });
            }
            text(' ');
            if (s.action === 4 && s.round <= 0 && t.verok === true) {
              link('Return', 'SMenu2', () => {
                s.action = 0;
                s.wopos = 1;
              });
            }
            text(' ');
            if (s.action === 4 && s.round >= 6 && t.verok === true) {
              link('Return', 'SMenu2', () => {
                s.action = 0;
                s.wopos = 1;
              });
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('SlaveInfo');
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
          if (s.round <= 0) {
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
