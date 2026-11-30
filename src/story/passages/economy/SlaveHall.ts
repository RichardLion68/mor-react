// Migrated from Twine passage "SlaveHall" (tags: no-transition gray menu nobr).
import { action, el, goto, html, image, include, link, popup, print, s, setup, show, t, text, timed } from '../../api';

export const meta = { name: 'SlaveHall', tags: ['no-transition', 'gray', 'menu', 'nobr'] };

export default function p_SlaveHall() {
  if (s.wopos === 63 || s.wopos === 93) {
    text(' ');
    t.newranok = true;
    text(' ');
  }
  t.selling = true;
  include('GirlCheck');
  text(' ');
  if (s.action === 2) {
    t.ingallery = true;
    el('div', { id: 'borderwrapem' }, () => {
      el('div', { id: 'introwrapper' }, () => {
        html('<div class="headsign">The gallery</div>');
        if (s.pur !== 100) {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'galleryholder' }, () => {
              if (s.owncat === 0) {
                text(' ');
                image(s.imgpath + 'Av13/slavemarket.png');
                html('<br>');
                if (s.pur !== 1) {
                  html(' <strong>$10,000</strong>');
                  el('div', { class: 'ulsmall' }, () => {
                    action('Inspect', () => {
                      text(' ');
                      s.tutorial = 120;
                      text('      ');
                      popup('QuestTexts');
                      text(' ');
                    });
                    text(' ');
                    if (s.cash >= 10000 && t.okadd === true) {
                      link('Purchase', 'SlaveHall', () => {
                        s.pur = 1;
                      });
                    } else {
                      html('<p class="ulsmallused">Purchase</p>');
                    }
                  });
                } else {
                  html(' <strong>Confirm purchase?</strong>');
                  el('div', { class: 'ulsmall' }, () => {
                    link('Confirm', 'SlaveHall', () => {
                      s.pur = 100;
                      s.event = 1;
                    });
                    text(' ');
                    link('Cancel', 'SlaveHall');
                  });
                }
                text(' ');
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Av13/slavemarket.png');
                });
              }
            });
            el('div', { class: 'galleryholder' }, () => {
              if (s.ownaria === 0 && s.ariadays <= 0 && s.quest_aria === 1) {
                t.ariaok = true;
              }
              if (t.ariaok === true) {
                text(' ');
                image(s.imgpath + 'Av11/slavemarket.png');
                html('<br>');
                if (s.pur !== 2) {
                  html(' <strong>$35,000</strong>');
                  el('div', { class: 'ulsmall' }, () => {
                    action('Inspect', () => {
                      text(' ');
                      s.tutorial = 121;
                      text('      ');
                      popup('QuestTexts');
                      text(' ');
                    });
                    text(' ');
                    if (s.cash >= 35000 && t.okadd === true) {
                      link('Purchase', 'SlaveHall', () => {
                        s.pur = 2;
                      });
                    } else {
                      html('<p class="ulsmallused">Purchase</p>');
                    }
                  });
                } else {
                  html(' <strong>Confirm purchase?</strong>');
                  el('div', { class: 'ulsmall' }, () => {
                    link('Confirm', 'SlaveHall', () => {
                      s.pur = 100;
                      s.event = 2;
                    });
                    text(' ');
                    link('Cancel', 'SlaveHall');
                  });
                }
                text(' ');
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Av11/slavemarket.png');
                });
                if (s.ownaria === 0 && s.ariadays === undefined) {
                  html('<strong><br>$35,000<br>LICENSED SLAVERS<br> ONLY!</strong>');
                }
                text(' ');
                if (s.ownaria === 0 && s.ariadays >= 1) {
                  html('<strong><br>$35,000<br>CURRENTLY<br> UNAVAILABLE!</strong>');
                }
                text(' ');
              }
            });
            el('div', { class: 'galleryholder' }, () => {
              if (s.ownmai === 0) {
                text(' ');
                image(s.imgpath + 'Av12/slavemarket.png');
                html('<br>');
                if (s.pur !== 3) {
                  html(' <strong>$16,000</strong>');
                  el('div', { class: 'ulsmall' }, () => {
                    action('Inspect', () => {
                      text(' ');
                      s.tutorial = 122;
                      text('      ');
                      popup('QuestTexts');
                      text(' ');
                    });
                    text(' ');
                    if (s.cash >= 16000 && t.okadd === true) {
                      link('Purchase', 'SlaveHall', () => {
                        s.pur = 3;
                      });
                    } else {
                      html('<p class="ulsmallused">Purchase</p>');
                    }
                  });
                } else {
                  html(' <strong>Confirm purchase?</strong>');
                  el('div', { class: 'ulsmall' }, () => {
                    link('Confirm', 'SlaveHall', () => {
                      s.pur = 100;
                      s.event = 3;
                    });
                    text(' ');
                    link('Cancel', 'SlaveHall');
                  });
                }
                text(' ');
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Av12/slavemarket.png');
                });
              }
            });
            el('div', { class: 'galleryholder' }, () => {
              if (s.adoraspec !== true && s.ownadora === undefined) {
                text(' ');
                if (s.ownadora2 === undefined) {
                  text(' ');
                  image(s.imgpath + 'AvRan/Av212/slavemarket.png');
                  html('<br>');
                  if (s.pur !== 4) {
                    html(' <strong>$6,000</strong>');
                    el('div', { class: 'ulsmall' }, () => {
                      action('Inspect', () => {
                        text(' ');
                        s.tutorial = 123;
                        text('      ');
                        popup('QuestTexts');
                        text(' ');
                      });
                      text(' ');
                      if (s.cash >= 6000 && t.okadd === true) {
                        link('Purchase', 'SlaveHall', () => {
                          s.pur = 4;
                        });
                      } else {
                        html('<p class="ulsmallused">Purchase</p>');
                      }
                    });
                  } else {
                    html(' <strong>Confirm purchase?</strong>');
                    el('div', { class: 'ulsmall' }, () => {
                      link('Confirm', 'SlaveHall', () => {
                        s.pur = 100;
                        s.event = 4;
                      });
                      text(' ');
                      link('Cancel', 'SlaveHall');
                    });
                  }
                  text(' ');
                } else {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'AvRan/Av212/slavemarket.png');
                  });
                }
                text(' ');
              } else {
                el('div', { class: 'galleryholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'AvGen/slavemarket.png');
                  });
                  html(
                    '<br><strong>VACANT SLOT</strong><p class="ulsmallused">Inspect</p><p class="ulsmallused">' +
                      'Purchase</p>',
                  );
                });
              }
            });
            el('div', { class: 'galleryholder' }, () => {
              if (s.quest_bro === 22) {
                text(' ');
                image(s.imgpath + 'Av45/slavemarket.png');
                html('<br>');
                if (s.pur !== 5) {
                  html(' <strong>$17,000</strong>');
                  el('div', { class: 'ulsmall' }, () => {
                    action('Inspect', () => {
                      text(' ');
                      s.tutorial = 124;
                      text('      ');
                      popup('QuestTexts');
                      text(' ');
                    });
                    text(' ');
                    if (s.cash >= 17000 && t.okadd === true) {
                      link('Purchase', 'SlaveHall', () => {
                        s.pur = 5;
                      });
                    } else {
                      html('<p class="ulsmallused">Purchase</p>');
                    }
                  });
                } else {
                  html(' <strong>Confirm purchase?</strong>');
                  el('div', { class: 'ulsmall' }, () => {
                    link('Confirm', 'SlaveHall', () => {
                      s.pur = 100;
                      s.event = 5;
                    });
                    text(' ');
                    link('Cancel', 'SlaveHall');
                  });
                }
                text(' ');
              } else if (s.stormchild === undefined) {
                text(' ');
                image(s.imgpath + 'AvRan/Av201/slavemarket.png');
                html('<br>');
                if (s.pur !== 6) {
                  html(' <strong>$25,000</strong>');
                  el('div', { class: 'ulsmall' }, () => {
                    action('Inspect', () => {
                      text(' ');
                      s.tutorial = 125;
                      text('      ');
                      popup('QuestTexts');
                      text(' ');
                    });
                    text(' ');
                    if (s.cash >= 25000 && t.okadd === true) {
                      link('Purchase', 'SlaveHall', () => {
                        s.pur = 6;
                      });
                    } else {
                      html('<p class="ulsmallused">Purchase</p>');
                    }
                  });
                } else {
                  html(' <strong>Confirm purchase?</strong>');
                  el('div', { class: 'ulsmall' }, () => {
                    link('Confirm', 'SlaveHall', () => {
                      s.pur = 100;
                      s.event = 6;
                    });
                    text(' ');
                    link('Cancel', 'SlaveHall');
                  });
                }
                text(' ');
              } else {
                el('div', { class: 'galleryholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'AvGen/slavemarket.png');
                  });
                  html(
                    '<br><strong>VACANT SLOT</strong><p class="ulsmallused">Inspect</p><p class="ulsmallused">' +
                      'Purchase</p>',
                  );
                });
              }
            });
          });
          el('div', { class: 'lowbottom ulvendor' }, () => {
            link('Return', 'SlaveMarket', () => {
              s.action = 1;
            });
          });
        } else {
          html('<br>');
          if (s.event === 1) {
            t.call = 13;
            s.cash -= 10000;
          }
          if (s.event === 2) {
            t.call = 11;
            s.cash -= 35000;
          }
          if (s.event === 3) {
            t.call = 12;
            s.cash -= 16000;
          }
          if (s.event === 4) {
            s.cash -= 6000;
            s.ownadora2 = 1;
          }
          if (s.event === 5) {
            text(' ');
            t.blocke = true;
            text(' ');
            s.cash -= 17000;
            text(' ');
            include('Stacey');
            text(' ');
            s.npc.av45.state = 1;
            text(' ');
            t.npc = s.npc.av45;
            text(' ');
            s.addnpc = 45;
            text(' ');
            include('AddNpc');
            text(' ');
            s.quest_bro = 23;
            text(' ');
          }
          text('  ');
          if (s.event === 6) {
            text(' ');
            t.blockoutadd = true;
            text(' ');
            s.cash -= 25000;
            text(' ');
            t.outadd = 201;
            text(' ');
            include('IncludeSlave');
            text(' ');
            s.stormchild = true;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text('  ');
          if (t.blocke === undefined && t.blockoutadd === undefined) {
            text(' ');
            if (s.event !== 4) {
              text(' ');
              include('IncludeSlave');
              text(' ');
            } else {
              text(' ');
              t.outadd = 212;
              text(' ');
              include('IncludeSlave');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.blocke === true) {
            s.missiontake = true;
            el('center', {}, () => {
              el('strong', {}, () => {
                el('div', { class: 'tex19px' }, () => {
                  show(t.npc.girlname, '_npc.girlname');
                  text(' ');
                  show(t.npc.last, '_npc.last');
                });
                text(' Has been added to your household! ');
              });
            });
          }
          text(' ');
          s.event = 0;
          text(' ');
          delete s.pur;
          text(' ');
          s.noclick = true;
          text(' ');
          timed('2s', () => {
            text(' ');
            goto('SlaveHall');
            text(' ');
          });
          text(' ');
        }
        text(' ');
        include('NewSounds');
        delete s.pur;
      });
    });
  }
  text('  ');
  if (s.action === 3) {
    text(' ');
    el('div', { id: 'borderwrapwborder' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'story' }, () => {
            el('div', { class: 'headsign' }, () => {
              if (s.wopos === 93) {
                text('The auction hall');
              }
              if (s.wopos === 63) {
                text('The cages');
              }
              if (s.wopos === 3 || s.wopos === 92 || s.wopos === 60 || s.wopos === 105) {
                text('Captured slaves');
              }
              text(' ');
              if (s.addingchild === true) {
                text('THE NURSERY');
              }
              if (s.wopos === 21) {
                text('KYMANTO HALL');
              }
            });
            if (s.action1 !== true) {
              el('center', {}, () => {
                el('strong', {}, () => {
                  text(' ');
                  if (s.daycount >= 70 && s.daycount <= 200) {
                    text(' ');
                    if (s.augirls >= 2) {
                      text(' ');
                      if (s.wopos === 63) {
                        text('A CAGE AUCTION');
                      } else {
                        text('AN AUCTION');
                      }
                      text(' IS ABOUT TO BEGIN! ');
                    } else {
                      html(" TODAY'S AUCTIONS HAVE ENDED<br>WELCOME BACK TOMORROW! ");
                    }
                    text(' ');
                  } else {
                    html(' The daily auctions are usually held around noon. <br>Please check back later. ');
                  }
                  text(' ');
                });
              });
            }
            text(' ');
            if (s.event === 0 && s.action1 === true) {
              text(' ');
              include('RanSlEngine');
              text(' ');
            }
            text(' ');
            if (s.action1 === true) {
              text(' ');
              if (s.captivee === true) {
                text(' ');
                t.captivee = true;
                text(' ');
                include('RanTexts');
                el('div', { class: 'storybottom tex18px' }, () => {
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      html('PRICE<br>');
                      if (s.captiveprice <= s.cash) {
                        el('div', { class: 'green' }, () => {
                          text('$');
                          print(setup.formatNumber(s.captiveprice));
                        });
                      } else {
                        el('div', { class: 'red' }, () => {
                          text('$');
                          print(setup.formatNumber(s.captiveprice));
                        });
                      }
                      text(' ');
                    });
                  });
                });
              }
              text(' ');
              if (s.augirls >= 1) {
                text(' ');
                if (s.event === 0) {
                  text(' ');
                  if (t.respic === 1) {
                    el('div', { class: 'bellplace scale70 center' }, () => {
                      html('<strong>AVAILABLE</strong><br><strong>SCENES!</strong> ');
                      image(s.imgpath + 'Stuff/Materials/femslave.png');
                    });
                  }
                  text(' ');
                  if (s.wopos === 93) {
                    html(" <strong>Slave handler's words:</strong> ");
                  } else {
                    html(" <strong>Slave handler Igor's words:</strong> ");
                  }
                  html('<br>');
                  if (t.newranok === true) {
                    text(' ');
                    include('NewRanSetters');
                    text(' ');
                  }
                  text(' ');
                  t.sellback = 1;
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    include('RanSlaveDesc');
                    text(' ');
                  });
                  html('<br><br>');
                  t.sellback = 2;
                  el('center', {}, () => {
                    el('div', { class: 'storybottom' }, () => {
                      el('div', { class: 'reason' }, () => {
                        include('RanSlaveDesc');
                      });
                    });
                  });
                  if (t.newranok === true && t.ingallery !== true) {
                    text(' ');
                    include('NewRan');
                    text(' ');
                  }
                  text(' ');
                }
                text('  ');
                if (s.event === 1) {
                  html('<div class="tex18px"><center><strong>ROUND 1</strong></center></div>');
                  include('Bidders');
                  text(' ');
                }
                text(' ');
                if (s.event === 2) {
                  html('<div class="tex18px"><center><strong>ROUND 2</strong></center></div>');
                  include('Bidders');
                  text(' ');
                }
                text(' ');
                if (s.event === 3) {
                  html('<div class="tex18px"><center><strong>LAST ROUND!</strong></center></div>');
                  include('Bidders');
                  text(' ');
                }
                text('  ');
                if (s.event === 4) {
                  text(' ');
                  t.nogo = true;
                  text(' ');
                  t.over = true;
                  text('  ');
                  if (s.takeslot >= 1 || s.addingchild === true || s.capttype >= 1) {
                    text(' ');
                    include('RanSlEngine');
                    text(' ');
                  }
                  text(' ');
                  if (t.newranok === true && s.event <= 3) {
                    text(' ');
                    include('NewRan');
                    text(' ');
                  }
                  text(' ');
                  if (s.takeslot === undefined && s.addingchild !== true && s.captivee !== true) {
                    html('<center> <strong>END OF AUCTION!</strong> </center><br><br>');
                    if (s.sats !== undefined && s.raanaAuctionSupplyAppliedV1689 !== true) {
                      text(' ');
                      if (s.asex === 0) {
                        s.sats.fem = Math.max(0, s.sats.fem - 1);
                      }
                      text(' ');
                      if (s.asex === 1) {
                        s.sats.male = Math.max(0, s.sats.male - 1);
                      }
                      text(' ');
                      if (s.wopos === 63) {
                        s.sats.watery = Math.max(0, s.sats.watery - 1);
                      }
                      text(' ');
                      if (s.wopos === 93) {
                        s.sats.crystal = Math.max(0, s.sats.crystal - 1);
                      }
                      text(' ');
                      s.raanaAuctionSupplyAppliedV1689 = true;
                      text(' ');
                    }
                    if (s.myprice >= s.curprice) {
                      el('center', {}, () => {
                        html('<strong>CONGRATULATIONS!</strong><br>');
                        el('strong', {}, () => {
                          show(s.aname, '$aname');
                          text(' is yours for ');
                          print(setup.formatNumber(s.myprice));
                          text(' dollars!');
                        });
                      });
                      s.complete = true;
                    } else {
                      el('center', {}, () => {
                        include('RanMale');
                        text(' ');
                        el('strong', {}, () => {
                          text('Another buyer (');
                          show(t.name, '_name');
                          text(') has acquired ');
                          show(s.aname, '$aname');
                          html('. <br><em>Better luck next time!</em>');
                        });
                      });
                      delete s.techer;
                      t.nobuy = true;
                      s.event = 0;
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (
                  s.event >= 1 &&
                  s.event <= 4 &&
                  s.takeslot === undefined &&
                  s.addingchild !== true &&
                  s.captivee !== true
                ) {
                  el('div', { class: 'storybottom tex18px' }, () => {
                    t.calc600 = 600;
                    t.calc600 += s.curprice;
                    t.calc300 = 300;
                    t.calc300 += s.curprice;
                    el('div', { class: 'bellplace ulsmall tex14px' }, () => {
                      el('div', { class: 'tex14px center uppernocut' }, () => {
                        el('strong', {}, () => {
                          text('My last bid: $');
                          print(setup.formatNumber(s.myprice));
                        });
                      });
                      if (s.cash >= t.calc300 && s.myprice < s.curprice) {
                        link('Raise +$300!', 'SlaveHall', () => {
                          s.ibid = 1;
                        });
                      } else {
                        html('<p class="ulsmallused">Raise +$300!</p>');
                      }
                      text(' ');
                      if (s.cash >= t.calc600 && s.myprice < s.curprice) {
                        link('Raise +$600!', 'SlaveHall', () => {
                          s.ibid = 2;
                        });
                      } else {
                        html('<p class="ulsmallused">Raise +$600!</p>');
                      }
                    });
                    el('center', {}, () => {
                      if (s.myprice < s.curprice) {
                        html('<br><center><div class="red"><strong>LOSING!</strong></div></center>');
                      }
                      text(' ');
                      if (s.takeslot === undefined) {
                        text(' ');
                        el('strong', {}, () => {
                          html('CURRENT TOP BID<br>');
                          if (s.curprice <= s.myprice) {
                            el('div', { class: 'green' }, () => {
                              text('$');
                              print(setup.formatNumber(s.curprice));
                            });
                          } else {
                            el('div', { class: 'red' }, () => {
                              text('$');
                              print(setup.formatNumber(s.curprice));
                            });
                          }
                          text(' ');
                        });
                        text(' ');
                      }
                    });
                  });
                }
                text(' ');
                if (s.takeslot >= 1) {
                  text(' ');
                  t.inspectdesc = true;
                  text(' ');
                  include('TakenSl');
                  text('  ');
                  if (s.raanaMhBridgeActive === true) {
                    text(' ');
                    setup.raanaManhunterCommitBridge();
                    text(' ');
                  }
                  text(' ');
                  t.girlid = s.adisplay;
                  text(' ');
                  include('RanCheck');
                  text(' ');
                }
                text(' ');
                if (s.event === 4 && s.addingchild === true) {
                  text(' ');
                  show(t.name, '_name');
                  text(' is ready to enter your household! ');
                  setup.raanaNurseryClearV16143(s.addch);
                  text(' ');
                  delete s.addch;
                  text(' ');
                }
                text(' ');
                if (s.event === 5) {
                  text(' ');
                  t.over = true;
                  text(' ');
                  if (s.myprice >= 0) {
                    s.cash -= s.myprice;
                  }
                  text(' ');
                  t.call = s.adisplay;
                  text(' ');
                  if (s.ver >= 10830) {
                    text(' ');
                    include('GenSlave');
                    html('<br>');
                    el('center', {}, () => {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(' has been added to your household!');
                      });
                    });
                    t.xp = 3;
                    if (s.avalue >= 15) {
                      t.xp += 4;
                    }
                    if (s.avalue >= 25) {
                      t.xp += 4;
                    }
                    if (s.avalue >= 50) {
                      t.xp += 4;
                    }
                    if (s.avalue >= 100) {
                      t.xp += 4;
                    }
                    s.auxp += t.xp;
                    s.finau += 1;
                    if (s.girlid === 358) {
                      s.ownaar = true;
                    }
                  } else {
                    text(' ');
                    include('IncludeSlave');
                    text(' ');
                  }
                  text(' ');
                  s.action1 = false;
                  text(' ');
                  s.event = 0;
                  text(' ');
                  if (s.raanaMhBridgeActive === true) {
                    text(' ');
                    delete s.takeslot;
                    delete s.tookbody;
                    delete s.newrandie;
                    delete s.justadded;
                    text(' ');
                    s.scaving = 57;
                    s.pic = 87;
                    goto('BusinessEngine');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
          });
          el('div', { class: 'pic' }, () => {
            if (s.action1 !== true) {
              text(' ');
              if (s.wopos === 93 && s.nsfw === undefined) {
                text(' ');
                image(s.imgpath + 'AvRan/start.jpg');
                text(' ');
              } else {
                text(' ');
                if (s.addingchild !== true && s.nsfw === undefined) {
                  text(' ');
                  image(s.imgpath + 'AvRan/start_water.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'talktraitpic' }, () => {
                  el('div', { class: 'alignleft' }, () => {
                    if (s.action1 !== true) {
                      text(' ');
                    } else {
                      text(' ');
                      if (s.adisplay >= 100 && s.nsfw === undefined) {
                        text(' ');
                        if (s.state === 0) {
                          text(' ');
                          t.path = 'C:/Telsior/Pics/AvRan/Av' + s.adisplay + '/inter_naked.png';
                          text(' ');
                        } else {
                          text(' ');
                          t.path = 'Pics/AvRan/Av' + s.adisplay + '/inter_naked.png';
                          text(' ');
                        }
                        text('   ');
                        if (t.takebody === 6) {
                          text(' ');
                          t.checkage = s.aage;
                          text(' ');
                          if (s.state === 0) {
                            text(' ');
                            t.path = 'C:/Telsior/Pics/AvRan/Av' + s.adisplay + '/inter_casual.png';
                            text(' ');
                          } else {
                            text(' ');
                            t.path = 'Pics/AvRan/Av' + s.adisplay + '/inter_casual.png';
                            text(' ');
                          }
                          text(' ');
                          if (s.aage <= 17) {
                            text(' ');
                            if (s.state === 0) {
                              text(' ');
                              t.path = 'C:/Telsior/Pics/AvRan/Av' + s.adisplay + '/inter_casual_kid.png';
                              text(' ');
                            } else {
                              text(' ');
                              t.path = 'Pics/AvRan/Av' + s.adisplay + '/inter_casual_kid.png';
                              text(' ');
                            }
                            text(' ');
                          }
                          text(' ');
                          image(t.path);
                          text('  ');
                        } else {
                          text(' ');
                          if (
                            s.adisplay === 102 ||
                            s.adisplay === 136 ||
                            s.adisplay === 104 ||
                            s.adisplay === 132 ||
                            s.adisplay === 199 ||
                            s.adisplay === 138 ||
                            s.adisplay === 100 ||
                            s.adisplay === 201 ||
                            s.adisplay === 160 ||
                            s.adisplay === 150 ||
                            s.adisplay === 157 ||
                            s.adisplay === 213
                          ) {
                            text(' ');
                            if (s.state === 0) {
                              text(' ');
                              t.path = 'C:/Telsior/Pics/AvRan/Av' + s.adisplay + '/inter_undies.png';
                              text(' ');
                            } else {
                              text(' ');
                              t.path = 'Pics/AvRan/Av' + s.adisplay + '/inter_undies.png';
                              text(' ');
                            }
                            text(' ');
                          }
                          text(' ');
                          if (s.aage <= 17) {
                            text(' ');
                            if (s.state === 0) {
                              text(' ');
                              t.path = 'C:/Telsior/Pics/AvRan/Av' + s.adisplay + '/inter_casual_kid.png';
                              text(' ');
                            } else {
                              text(' ');
                              t.path = 'Pics/AvRan/Av' + s.adisplay + '/inter_casual_kid.png';
                              text(' ');
                            }
                            text(' ');
                          }
                          text('   ');
                          if (s.takeslot >= 1 && t.takenid === 371 && s.adisplay >= 100) {
                            text(' ');
                            t.path = 'Mods/HouseWars/AvA/inter_naked.png';
                            text(' ');
                          }
                          text(' ');
                          image(t.path);
                          text(' ');
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                  });
                });
                el('div', { class: 'picstats2' }, () => {
                  if (s.action1 === true) {
                    if (t.takebody >= 6 && s.takeslot >= 1 && t.takenid !== 17 && t.newage === undefined) {
                      s.aage = t.takenage;
                    }
                    el('center', {}, () => {
                      el('div', { class: 'tex19px uppernocut' }, () => {
                        el('strong', {}, () => {
                          show(s.aname, '$aname');
                          text(' ');
                          show(s.alast, '$alast');
                        });
                      });
                      html('<br><div class="tex5px"><br></div>');
                      el('div', { class: 'row' }, () => {
                        el('div', { class: 'resholder' }, () => {
                          html('<strong>AGE</strong><br>');
                          if (t.unknown === true) {
                            text('Unknown');
                          } else {
                            show(s.aage, '$aage');
                          }
                        });
                        el('div', { class: 'resholder' }, () => {
                          html('<strong>VALUE</strong><br>');
                          show(s.avalue, '$avalue');
                        });
                        if (s.aage >= 18 && s.adisplay <= 299) {
                          el('div', { class: 'resholder' }, () => {
                            html('<strong>VIRGIN</strong><br>');
                            if (s.ran_pussyxp <= 0 && s.adisplay <= 199) {
                              html('<div class="green">Yes</div>');
                            } else {
                              if (s.adisplay >= 200) {
                                text('Unknown');
                              } else {
                                text('No');
                              }
                            }
                          });
                        }
                        text(' ');
                        t.girlid = s.adisplay;
                        text(' ');
                        include('RanCheck');
                        el('div', { class: 'resholder' }, () => {
                          html('<strong>SCENES</strong><br>');
                          if (t.respic === 1 && s.adisplay <= 299) {
                            html('<div class="green">Yes</div>');
                          } else {
                            text('No');
                          }
                        });
                      });
                      html(
                        '<div class="tex18px uppernocut"><strong>MODIFIERS</strong></div><br><div class="tex5px"><br></div>',
                      );
                      if (t.unknown === true || t.unknownmod === true) {
                        html('<br><div class="tex16px"><em><strong>Unknown</strong></em></div>');
                      } else {
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'holderholder' }, () => {
                            html(
                              '<center> <div class=" uppernocut"><strong>- ATTRIBUTES -</strong></div><br> </center>' +
                                '<div class="tex10px padd10left padd10right"><hr></div>',
                            );
                            el('div', { class: 'padd20left' }, () => {
                              if (s.ran_beauty > 0) {
                                html('<strong>BEAUTY:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_beauty);
                                });
                                html('<br>');
                              } else if (s.ran_beauty < 0) {
                                html('<strong>BEAUTY:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_beauty);
                                });
                                html('<br>');
                              } else {
                                html('<strong>BEAUTY: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_charisma > 0) {
                                html('<strong>CHARISMA:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_charisma);
                                });
                                html('<br>');
                              } else if (s.ran_charisma < 0) {
                                html('<strong>CHARISMA:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_charisma);
                                });
                                html('<br>');
                              } else {
                                html('<strong>CHARISMA: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_dex > 0) {
                                html('<strong>DEXTERITY:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_dex);
                                });
                                html('<br>');
                              } else if (s.ran_dex < 0) {
                                html('<strong>DEXTERITY:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_dex);
                                });
                                html('<br>');
                              } else {
                                html('<strong>DEXTERITY: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_str > 0) {
                                html('<strong>STRENGTH:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_str);
                                });
                                html('<br>');
                              } else if (s.ran_str < 0) {
                                html('<strong>STRENGTH:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_str);
                                });
                                html('<br>');
                              } else {
                                html('<strong>STRENGTH: 0</strong><br>');
                              }
                              text('              ');
                              if (s.ran_maxstamina > 0) {
                                html('<strong>STAMINA:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_maxstamina);
                                });
                                html('<br>');
                              } else if (s.ran_maxstamina < 0) {
                                html('<strong>STAMINA:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_maxstamina);
                                });
                                html('<br>');
                              } else {
                                html('<strong>STAMINA: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_int > 0) {
                                html('<strong>INTELLIGENCE:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_int);
                                });
                                html('<br>');
                              } else if (s.ran_int < 0) {
                                html('<strong>INTELLIGENCE:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_int);
                                });
                                html('<br>');
                              } else {
                                html('<strong>INTELLIGENCE: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_discipline > 0) {
                                html('<strong>DISCIPLINE:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_discipline);
                                });
                                html('<br>');
                              } else if (s.ran_discipline < 0) {
                                html('<strong>DISCIPLINE:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_discipline);
                                });
                                html('<br>');
                              } else {
                                html('<strong>DISCIPLINE: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_willpower > 0) {
                                html('<strong>WILLPOWER:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_willpower);
                                });
                                html('<br>');
                              } else if (s.ran_willpower < 0) {
                                html('<strong>WILLPOWER:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_willpower);
                                });
                                html('<br>');
                              } else {
                                html('<strong>WILLPOWER: 0</strong><br>');
                              }
                              text('  ');
                              if (s.ran_likesadist > 0) {
                                html('<strong>CORRUPTION:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_likesadist);
                                });
                                html('<br>');
                              } else if (s.ran_likesadist < 0) {
                                html('<strong>CORRUPTION:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_likesadist);
                                });
                                html('<br>');
                              } else {
                                html('<strong>CORRUPTION: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_kind > 0) {
                                html('<strong>KINDNESS:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_kind);
                                });
                                html('<br>');
                              } else if (s.ran_kind < 0) {
                                html('<strong>KINDNESS:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_kind);
                                });
                                html('<br>');
                              } else {
                                html('<strong>KINDNESS: 0</strong><br>');
                              }
                              html(' <strong>BODY:</strong> ');
                              el('strong', {}, () => {
                                if (s.ran_body === 1) {
                                  text('Very petite');
                                } else if (s.ran_body === 2) {
                                  text('Petite');
                                } else if (s.ran_body === 3) {
                                  text('Normal');
                                } else if (s.ran_body === 4) {
                                  text('Curvy');
                                } else if (s.ran_body === 5) {
                                  text('Plump');
                                } else if (s.ran_body === 6) {
                                  text('Normal');
                                } else if (s.ran_body === 7) {
                                  text('Muscular');
                                } else if (s.ran_body === 8) {
                                  text('Herculean');
                                } else if (s.ran_body === 9) {
                                  text('Titan');
                                } else if (s.ran_body === 10) {
                                  text('Inhuman');
                                }
                              });
                            });
                          });
                          el('div', { class: 'holderholder2' }, () => {
                            html(
                              '<center> <div class=" uppernocut center"><strong>- SKILLS -</strong></div><br> </center>' +
                                '<div class="tex10px padd10left padd10right"><hr></div>',
                            );
                            el('div', { class: 'padd20left' }, () => {
                              if (s.ran_melee > 0) {
                                html('<strong>Melee:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_melee);
                                });
                                html('<br>');
                              } else if (s.ran_melee < 0) {
                                html('<strong>Melee:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_melee);
                                });
                                html('<br>');
                              } else {
                                html('<strong>Melee: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_ranged > 0) {
                                html('<strong>Ranged:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_ranged);
                                });
                                html('<br>');
                              } else if (s.ran_ranged < 0) {
                                html('<strong>Ranged:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_ranged);
                                });
                                html('<br>');
                              } else {
                                html('<strong>Ranged: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_survival > 0) {
                                html('<strong>Survival:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_survival);
                                });
                                html('<br>');
                              } else if (s.ran_survival < 0) {
                                html('<strong>Survival:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_survival);
                                });
                                html('<br>');
                              } else {
                                html('<strong>Survival: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_domestic > 0) {
                                html('<strong>Domestic:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_domestic);
                                });
                                html('<br>');
                              } else if (s.ran_domestic < 0) {
                                html('<strong>Domestic:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_domestic);
                                });
                                html('<br>');
                              } else {
                                html('<strong>Domestic: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_dancing > 0) {
                                html('<strong>Dancing:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_dancing);
                                });
                                html('<br>');
                              } else if (s.ran_dancing < 0) {
                                html('<strong>Dancing:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_dancing);
                                });
                                html('<br>');
                              } else {
                                html('<strong>Dancing: 0</strong><br>');
                              }
                              text('                   ');
                              if (s.ran_singing > 0) {
                                html('<strong>Singing:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_singing);
                                });
                                html('<br>');
                              } else if (s.ran_singing < 0) {
                                html('<strong>Singing:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_singing);
                                });
                                html('<br>');
                              } else {
                                html('<strong>Singing: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_per > 0) {
                                html('<strong>Performance:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_per);
                                });
                                html('<br>');
                              } else if (s.ran_per < 0) {
                                html('<strong>Performance:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_per);
                                });
                                html('<br>');
                              } else {
                                html('<strong>Performance: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_aca > 0) {
                                html('<strong>Academics:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_aca);
                                });
                                html('<br>');
                              } else if (s.ran_aca < 0) {
                                html('<strong>Academics:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_aca);
                                });
                                html('<br>');
                              } else {
                                html('<strong>Academics: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_med > 0) {
                                html('<strong>Medicine:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_med);
                                });
                                html('<br>');
                              } else if (s.ran_med < 0) {
                                html('<strong>Medicine:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_med);
                                });
                                html('<br>');
                              } else {
                                html('<strong>Medicine: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_tech > 0) {
                                html('<strong>Science:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_tech);
                                });
                                html('<br>');
                              } else if (s.ran_tech < 0) {
                                html('<strong>Science:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_tech);
                                });
                                html('<br>');
                              } else {
                                html('<strong>Science: 0</strong><br>');
                              }
                              text('     ');
                              if (s.ran_garden > 0) {
                                html('<strong>Gardening:</strong> ');
                                el('span', { class: 'green' }, () => {
                                  text('+');
                                  print(s.ran_garden);
                                });
                                html('<br>');
                              } else if (s.ran_garden < 0) {
                                html('<strong>Gardening:</strong> ');
                                el('span', { class: 'red' }, () => {
                                  print(s.ran_garden);
                                });
                                html('<br>');
                              } else {
                                html('<strong>Gardening: 0</strong><br>');
                              }
                            });
                          });
                        });
                      }
                    });
                    el('div', { class: 'traitholder' }, () => {
                      t.isinau = true;
                      html('<br>');
                    });
                  }
                });
              });
            }
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              include('GirlCheck');
              text(' ');
              include('OptionsMain');
              text(' ');
              if (
                s.daycount >= 70 &&
                s.daycount <= 200 &&
                s.action1 !== true &&
                s.augirls >= 2 &&
                t.okadd === true &&
                s.justadded !== true &&
                s.addingchild !== true &&
                s.captivee !== true
              ) {
                text(' ');
                link('Start!', 'SlaveHall', () => {
                  s.action1 = true;
                  s.event = 0;
                  s.augirls -= 1;
                  s.raanaAuctionSupplyAppliedV1689 = false;
                });
                text(' ');
              }
              text(' ');
              if (s.state === 0 && s.justadded !== true && s.babbbba === true) {
                text(' ');
                link('Start!', 'SlaveHall', () => {
                  s.action1 = true;
                  s.event = 0;
                });
                text(' ');
                link('Add to household', 'SlaveHall', () => {
                  s.event = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.event >= 0 && s.event <= 2 && s.action1 === true && t.over !== true && s.addingchild !== true) {
                text(' ');
                link('Continue', 'SlaveHall', () => {
                  s.event += 1;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 4 && s.action1 === true && t.nobuy !== true) {
                text(' ');
                if (t.inspectdesc === true) {
                  text(' ');
                  if (t.nosell !== true) {
                    text(' ');
                    action('sell slave', () => {
                      text(' ');
                      goto('BusinessEngine');
                      text(' ');
                      s.scaving = 57;
                      text(' ');
                      s.cash += s.cashg;
                      text(' ');
                      s.takensl -= 1;
                      text(' ');
                      delete s.newrandie;
                      text(' ');
                      s.removebutt = true;
                      text(' ');
                      if (s.asex === 1) {
                        s.sats.male += 1;
                      }
                      text(' ');
                      if (s.asex === 0) {
                        s.sats.fem += 1;
                      }
                      text(' ');
                      if (s.raanaMhBridgeActive === true) {
                        delete s.takeslot;
                        delete s.tookbody;
                      }
                      text(' ');
                    });
                    text('  ');
                  }
                  text(' ');
                  if (t.okadd === true && s.addingchild !== true && s.captivee !== true) {
                    link('Add to household', 'SlaveHall', () => {
                      s.event += 1;
                      s.takensl -= 1;
                      s.justadded = true;
                    });
                  }
                  text(' ');
                  if (setup.raanaModuleEnabledV16146('captive_dispatch')) {
                    text('  ');
                    if (s.takeslot >= 1) {
                      text(' ');
                      if (s.quest_sera >= 3) {
                        text(' ');
                        if (s.cash >= 100) {
                          link('Send to Fort Sera', 'RaanaCapturedSend', () => {
                            s.raanaCaptDest = 'sera';
                            s.raanaCaptReturn = s.return;
                          });
                        } else {
                          html('<p class="usedpass">Send to Fort Sera</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.mch.yardslot10.type === 16) {
                        text(' ');
                        if (s.mch.yardslot10.other5 >= 75) {
                          html('<p class="usedpass">Kahill Mine (full!)</p>');
                        } else if (s.cash >= 100) {
                          link('Send to Kahill Mine', 'RaanaCapturedSend', () => {
                            s.raanaCaptDest = 'kahill';
                            s.raanaCaptReturn = s.return;
                          });
                        } else {
                          html('<p class="usedpass">Send to Kahill Mine</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.mch.yardslot11.type === 16 && s.silfen5 === undefined) {
                        text(' ');
                        if (s.mch.yardslot11.other5 >= 75) {
                          html('<p class="usedpass">Silfren Mine (full!)</p>');
                        } else if (s.cash >= 100) {
                          link('Send to Silfren Mine', 'RaanaCapturedSend', () => {
                            s.raanaCaptDest = 'silfren';
                            s.raanaCaptReturn = s.return;
                          });
                        } else {
                          html('<p class="usedpass">Send to Silfren Mine</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.mch.yardslot20.type === 17 || s.mch.yardslot20.type === 15) {
                        text(' ');
                        if (s.mch.yardslot20.other5 >= 75) {
                          html('<p class="usedpass">Darkmere (full!)</p>');
                        } else if (s.cash >= 100) {
                          link('Send to Darkmere', 'RaanaCapturedSend', () => {
                            s.raanaCaptDest = 'darkmere';
                            s.raanaCaptReturn = s.return;
                          });
                        } else {
                          html('<p class="usedpass">Send to Darkmere</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.okadd === true && s.addingchild === true) {
                    text(' ');
                    link('Add to household', 'SlaveHall', () => {
                      s.event += 1;
                      s.justadded = true;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.okadd === true && s.addingchild !== true && s.captivee === true && s.cash >= s.captiveprice) {
                  link('Add to household', 'SlaveHall', () => {
                    s.event += 1;
                    s.justadded = true;
                    s.cash -= s.captiveprice;
                  });
                }
                text(' ');
                if (t.inspectdesc !== true && s.captivee !== true) {
                  text(' ');
                  link('Add to household', 'SlaveHall', () => {
                    s.event += 1;
                  });
                  text(' ');
                }
                text(' ');
              }
            });
            el('div', { class: 'alt2' }, () => {
              include('OptionsOther');
              text(' ');
              if (s.event === 4 && s.action1 === true && t.nobuy !== true) {
                text(' ');
                if (t.inspectdesc === true) {
                  text(' ');
                  action('Free slave', () => {
                    text(' ');
                    goto('BusinessEngine');
                    text(' ');
                    s.scaving = 57;
                    text(' ');
                    s.takensl -= 1;
                    text(' ');
                    delete s.newrandie;
                    text(' ');
                    s.blockslres = true;
                    text(' ');
                    if (s.adisplay === 353) {
                      s.faction.ikaanos.control -= 1;
                    }
                    text(' ');
                    if (s.raanaMhBridgeActive === true) {
                      delete s.takeslot;
                      delete s.tookbody;
                    }
                    text(' ');
                  });
                  text('  ');
                }
                text(' ');
              }
              text(' ');
              if (s.event === 3 && s.action1 === true && t.over !== true) {
                text(' ');
                link('End auction', 'SlaveHall', () => {
                  s.event += 1;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 0) {
                text(' ');
                if (s.addingchild !== true && s.captivee !== true) {
                  text(' ');
                  if (s.takeslot === undefined) {
                    text(' ');
                    link('Leave', 'SlaveMarket', () => {
                      s.action = 0;
                      s.action1 = false;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Return', 'BusinessEngine', () => {
                      s.scaving = 57;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.addingchild === true) {
                  text(' ');
                  link('Back', 'Nursery2');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.captivee === true) {
                text(' ');
                if (s.wopos === 21) {
                  text(' ');
                  link('Back', 'Kymanto');
                  text(' ');
                }
                text(' ');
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
            include('HomeGo');
          });
        });
      });
    });
    text(' ');
    delete s.justadded;
    text(' ');
  }
}
