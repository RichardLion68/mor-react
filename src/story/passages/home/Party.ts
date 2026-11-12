// Migrated from Twine passage "Party" (tags: no-transition gray nobr).
import { action, el, goto, hovertip, html, image, include, link, print, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'Party', tags: ['no-transition', 'gray', 'nobr'] };

export default function p_Party() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'introleft' }, () => {
          html('<div class="paddstory2"> <div class="headsign">ARRANGE EVENT</div> </div>');
          if (s.invite === undefined) {
            s.invite = 2;
            s.mds = 1;
          }
          delete s.mainactive;
          for (t.cp of values(s.npc)) {
            text(' ');
            if (t.cp.atparty >= 1 || t.cp.atparty === undefined) {
              text(' ');
              t.cp.atparty = 0;
              text(' ');
            }
            text(' ');
          }
          text('  ');
          include('NewBusy');
          text(' ');
          if (s.action11b !== true) {
            text(' ');
            include('LoadFollow');
            text(' ');
            s.action11b = true;
            text(' ');
          }
          text(' ');
          s.infgain = 0;
          text(' ');
          if (s.event === 1) {
            s.invite = 1;
            t.nope = true;
          }
          text(' ');
          s.guests = 0;
          text(' ');
          t.npcs = 0;
          text(' ');
          t.fcs = 0;
          text(' ');
          t.maids = 0;
          text('  ');
          for (t.fcc of values(s.npc)) {
            text('  ');
            if (t.fcc.busy === 0 && t.fcc.bondage <= 0 && t.fcc.health >= 5 && t.fcc.state === 1) {
              text('  ');
              if (t.fcc.mainatt >= 1 && s.mainatter !== undefined && s.invite >= 2 && s.fcs >= 1) {
                s.mainactive = true;
                t.fcs += 1;
                t.fcc.atparty = 3;
              }
              text('   ');
              if (
                t.fcc.mainatt >= 1 &&
                s.mainatter !== undefined &&
                s.invite === 1 &&
                t.fcc.dayblock !== 999 &&
                s.fcs >= 1
              ) {
                s.mainactive = true;
                t.fcs += 1;
                t.fcc.atparty = 3;
              }
              text('  ');
            }
            text(' ');
          }
          text('  ');
          for (t.house of values(s.npc)) {
            text('  ');
            if (
              t.house.bondage <= 0 &&
              t.house.health >= 5 &&
              t.house.state === 1 &&
              (t.house.busy === 0 || t.house.busy === 2)
            ) {
              text('  ');
              if (t.house.dayblock === 5 && s.invite >= 2 && s.mds === 1 && t.house.mainatt !== 1) {
                t.maids += 1;
                t.house.atparty = 2;
              }
              text('  ');
              if (t.house.dayblock === 5 && s.invite === 1 && t.house.dayblock !== 999 && s.mds === 1) {
                t.maids += 1;
                t.house.atparty = 2;
              }
              text('  ');
              if (t.house.title === 5 && s.invite >= 2 && s.mainactive !== true && s.fcs >= 1) {
                t.fcs += 1;
                t.house.atparty = 3;
                t.testi = s.mainactive;
              }
              text('  ');
              if (
                t.house.title === 5 &&
                s.invite === 1 &&
                t.house.dayblock !== 999 &&
                s.mainactive !== true &&
                s.fcs >= 1
              ) {
                t.fcs += 1;
                t.house.atparty = 3;
              }
              text('  ');
              if (s.invite === 1) {
                if (t.house.dayblock === 999) {
                  t.house.atparty = 1;
                }
                t.npcs += 1;
              }
              text('   ');
              if (s.invite === 2) {
                if (t.house.atparty === 0) {
                  t.house.atparty = 1;
                  t.npcs += 1;
                }
              }
              text('  ');
              if (s.invite === 3) {
                if (t.house.atparty === 0 && t.house.sex === 0) {
                  t.house.atparty = 1;
                  t.npcs += 1;
                }
              }
              text('  ');
              if (s.invite === 4) {
                if (t.house.atparty === 0 && t.house.sex === 1) {
                  t.house.atparty = 1;
                  t.npcs += 1;
                }
              }
              text('  ');
              if (s.invite === 5) {
                if (t.house.atparty === 0 && t.house.status >= 9) {
                  t.house.atparty = 1;
                  t.npcs += 1;
                }
              }
              text('  ');
              if (s.invite === 6) {
                if (t.house.atparty === 0 && t.house.status <= 3) {
                  t.house.atparty = 1;
                  t.npcs += 1;
                }
              }
              text('  ');
              if (s.invite === 7) {
                if (t.house.atparty === 0 && t.house.status >= 4 && t.house.status <= 6) {
                  t.house.atparty = 1;
                  t.npcs += 1;
                }
              }
              text(' ');
            }
            text(' ');
          }
          if (s.invite === 1) {
            text(' ');
            s.guests = s.followers;
            text(' ');
          }
          if (s.invite >= 2) {
            text(' ');
            s.guests = t.npcs;
            text(' ');
          }
          if (s.rooparty === 1) {
            s.guests += 1;
          }
          if (s.timparty === 1) {
            s.guests += 1;
          }
          if (s.state === 0) {
            text(' ');
            t.ay = s.npc.av27.atparty;
            text(' ');
          }
          html('<div class="tex12px"><br></div>');
          delete s.checkguest1;
          delete s.checkguest2;
          s.chance2 = 0;
          if (s.hadparty === undefined && s.daycount >= 160 && s.daycount <= 201) {
            el('div', { class: 'row' }, () => {
              html(
                '<div class="nopright"> <strong> <br>' +
                  ' A casual evening together with your best friends. Play games, enjoy ENSYS units, talk about politics and offer drinks and various refreshments. For followers only! <br>' +
                  ' <br> <br>' +
                  ' An evening focused around the dinner table and sharing good conversations. Can vary in sophistication stews with local beer to a $5,000 celebration.  <br>' +
                  ' <br> <br>' +
                  ' An all out party featuring music, drinks and smoke-filled rooms. Choice of drugs, pleasure slaves and a wide palette of risks will make this an unforgettable experience. </strong>' +
                  ' </div>',
              );
              el('div', { class: 'nopleft' }, () => {
                html('<br><div class="tex8px"><br></div><div class="signvendor">CHILL</div>');
                if (s.event !== 1) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('select', 'Party', () => {
                      s.event = 1;
                      s.action = 1;
                      s.action1 = false;
                      s.action2 = false;
                      s.action3 = false;
                      s.action4 = false;
                      s.action5 = false;
                      s.action6 = false;
                      s.action7 = false;
                      s.action8 = false;
                      s.pfocus = 0;
                      s.timparty = 0;
                      s.rooparty = 0;
                      s.tillparty = 0;
                    });
                  });
                } else {
                  html('<p class="ulvendoriown">select</p>');
                }
                html('<br><br><br><div class="tex6px"><br></div><div class="signvendor">DINNER</div>');
                if (s.event !== 2) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('select', 'Party', () => {
                      s.event = 2;
                      s.action = 1;
                      s.action1 = false;
                      s.action2 = false;
                      s.action3 = false;
                      s.action4 = false;
                      s.action5 = false;
                      s.action6 = false;
                      s.action7 = false;
                      s.action8 = false;
                      s.pfocus = 0;
                      s.timparty = 0;
                      s.rooparty = 0;
                      s.tillparty = 0;
                    });
                  });
                } else {
                  html('<p class="ulvendoriown">select</p>');
                }
                html('<br><br><br><div class="tex6px"><br></div><div class="signvendor">PARTY!</div>');
                if (s.event !== 3) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('select', 'Party', () => {
                      s.event = 3;
                      s.action = 1;
                      s.action1 = false;
                      s.action2 = false;
                      s.action3 = false;
                      s.action4 = false;
                      s.action5 = false;
                      s.action6 = false;
                      s.action7 = false;
                      s.action8 = false;
                      s.pfocus = 0;
                      s.timparty = 0;
                      s.rooparty = 0;
                      s.tillparty = 0;
                    });
                  });
                } else {
                  html('<p class="ulvendoriown">select</p>');
                }
              });
            });
          } else {
            html('<br><br>');
            el('div', { class: 'tex18px' }, () => {
              el('strong', {}, () => {
                el('em', {}, () => {
                  el('center', {}, () => {
                    if (s.hadparty !== undefined) {
                      text(' You can only arrange one event per day! ');
                    } else {
                      text(' You can only arrange an event between ');
                      if (s.clock === 2) {
                        text('4 p.m. and 8 p.m');
                      } else {
                        text('16:00 and 20:00');
                      }
                      text('! ');
                    }
                  });
                });
              });
            });
          }
          html('<br><br>');
          el('div', { class: 'lowbottom' }, () => {
            el('div', { class: 'ulsmall' }, () => {
              action('back', () => {
                text(' ');
                goto('Home');
                text(' ');
                include('PartyUnsetter');
                text(' ');
              });
            });
          });
        });
        el('div', { class: 'introright' }, () => {
          if (s.action === 0) {
            html('<br><div class="tex6px"><br></div>');
            el('div', { class: 'typepic nudge20right' }, () => {
              image(s.imgpath + 'Home/genparty.jpg');
            });
          }
          text(' ');
          if (s.action === 1) {
            html('<div class="tex12px"><br></div><br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'nopleft' }, () => {
                html('<div class="signvendor">invites</div>');
                el('div', { class: 'ulsmall' }, () => {
                  if (s.invite !== 1) {
                    if (s.followers >= 1) {
                      link('Followers', 'Party', () => {
                        s.invite = 1;
                      });
                    } else {
                      html('<p class="ulsmallused">followers</p>');
                    }
                  } else {
                    html('<p class="ulsmallselect">followers</p>');
                  }
                  html('<div class="tex3px"><br></div>');
                  if (t.nope === undefined) {
                    text(' ');
                    if (s.invite !== 2) {
                      if (t.npcs >= 0) {
                        link('All', 'Party', () => {
                          s.invite = 2;
                        });
                      } else {
                        html('<p class="ulsmallused">all</p>');
                      }
                    } else {
                      html('<p class="ulsmallselect">all</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.invite !== 3) {
                      if (t.npcs >= 0) {
                        link('All (girls)', 'Party', () => {
                          s.invite = 3;
                        });
                      } else {
                        html('<p class="ulsmallused">all (girls)</p>');
                      }
                    } else {
                      html('<p class="ulsmallselect">all (girls)</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.invite !== 4) {
                      if (t.npcs >= 0) {
                        link('All (guys)', 'Party', () => {
                          s.invite = 4;
                        });
                      } else {
                        html('<p class="ulsmallused">all (guys)</p>');
                      }
                    } else {
                      html('<p class="ulsmallselect">all (guys)</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.invite !== 5) {
                      if (t.npcs >= 0) {
                        link('All (family)', 'Party', () => {
                          s.invite = 5;
                        });
                      } else {
                        html('<p class="ulsmallused">all (family)</p>');
                      }
                    } else {
                      html('<p class="ulsmallselect">all (family)</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.invite !== 6) {
                      if (t.npcs >= 0) {
                        link('All (issids)', 'Party', () => {
                          s.invite = 6;
                        });
                      } else {
                        html('<p class="ulsmallused">all (issids)</p>');
                      }
                    } else {
                      html('<p class="ulsmallselect">all (issids)</p>');
                    }
                    html('<div class="tex3px"><br></div>');
                    if (s.invite !== 7) {
                      if (t.npcs >= 0) {
                        link('All (mercs+)', 'Party', () => {
                          s.invite = 7;
                        });
                      } else {
                        html('<p class="ulsmallused">all (mercs+)</p>');
                      }
                    } else {
                      html('<p class="ulsmallselect">all (mercs+)</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">unavailable</p>');
                  }
                });
                html('<br><div class="signvendor">contacts</div>');
                el('div', { class: 'ulsmall' }, () => {
                  if (s.state === 0) {
                    s.disp_roos = 21;
                    s.disp_walton = 40;
                  }
                  if (s.disp_roos >= 21 && s.event === 2) {
                    text(' ');
                    if (s.rooparty !== 1) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Abbot Roo', 'Party', () => {
                          s.rooparty = 1;
                          s.guests += 1;
                          s.outguests += 1;
                        });
                      });
                    } else {
                      html('<p class="ulsmallselect">Abbot Roo</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">Abbot Roo</p>');
                  }
                  html('<div class="tex3px"><br></div>');
                  if (s.disp_walton >= 40 && s.event === 2) {
                    text(' ');
                    if (s.timparty !== 1) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Tim walton', 'Party', () => {
                          s.timparty = 1;
                          s.guests += 1;
                          s.outguests += 1;
                        });
                      });
                    } else {
                      html('<p class="ulsmallselect">Tim Walton</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">Tim Walton</p>');
                  }
                  html('<div class="tex3px"><br></div>');
                  if (s.disp_till >= 40 && s.event === 2) {
                    text(' ');
                    if (s.tillparty !== 1) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Tim walton', 'Party', () => {
                          s.timparty = 1;
                          s.guests += 1;
                          s.outguests += 1;
                        });
                      });
                    } else {
                      html('<p class="ulsmallselect">Tim Walton</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">Mr. Tillingast</p>');
                  }
                });
              });
              el('div', { class: 'nopright' }, () => {
                html(
                  '<div class="signvendor">Servants</div><div class="tex5px"><br></div><strong><center>' +
                    '- FLOOR CRAWLERS -</center></strong><div class="tex5px"><br></div>',
                );
                el('div', { class: 'padd20left padd20right' }, () => {
                  if (s.fcs !== 1) {
                    el('div', { class: 'row ulexsmall' }, () => {
                      action('on', () => {
                        text(' ');
                        goto('Party');
                        text(' ');
                        s.fcs = 1;
                        text(' ');
                      });
                      text(' ');
                      if (s.mainatter === undefined) {
                        text(' ');
                        hovertip(
                          () => {
                            for (t.f of values(s.npc)) {
                              if (s.invite === 1 && t.f.title === 5 && t.f.dayblock === 999) {
                                t.foo = true;
                              } else {
                                t.foo = false;
                              }
                              if (
                                t.f.title === 5 &&
                                t.f.state === 1 &&
                                t.f.health >= 5 &&
                                t.f.busy === 0 &&
                                t.foo !== true
                              ) {
                                el('li', {}, () => {
                                  show(t.f.girlname, '_f.girlname');
                                  text(' ');
                                  show(t.f.last, '_f.last');
                                });
                              }
                            }
                          },
                          () => {
                            if (s.fcs === 1) {
                              el('div', { class: 'green' }, () => {
                                text('(');
                                show(t.fcs, '_fcs');
                                text(')');
                              });
                            } else {
                              el('div', { class: 'red' }, () => {
                                text('(');
                                show(t.fcs, '_fcs');
                                text(')');
                              });
                            }
                            text(' ');
                          },
                        );
                        text(' ');
                      }
                      html('<p class="ulexsmallselect">off</p>');
                    });
                  }
                  text(' ');
                  if (s.fcs === 1) {
                    el('div', { class: 'row ulexsmall' }, () => {
                      html('<p class="ulexsmallselect">on</p>');
                      if (s.mainatter === undefined) {
                        text(' ');
                        hovertip(
                          () => {
                            for (t.f of values(s.npc)) {
                              if (s.invite === 1 && t.f.title === 5 && t.f.dayblock === 999) {
                                t.foo = true;
                              } else {
                                t.foo = false;
                              }
                              if (
                                t.f.title === 5 &&
                                t.f.state === 1 &&
                                t.f.health >= 5 &&
                                t.f.busy === 0 &&
                                t.foo !== true
                              ) {
                                el('li', {}, () => {
                                  show(t.f.girlname, '_f.girlname');
                                  text(' ');
                                  show(t.f.last, '_f.last');
                                });
                              }
                            }
                          },
                          () => {
                            if (s.fcs === 1) {
                              el('div', { class: 'green' }, () => {
                                text('(');
                                show(t.fcs, '_fcs');
                                text(')');
                              });
                            } else {
                              el('div', { class: 'red' }, () => {
                                text('(');
                                show(t.fcs, '_fcs');
                                text(')');
                              });
                            }
                            text(' ');
                          },
                        );
                        text(' ');
                      }
                      text(' ');
                      action('off', () => {
                        text(' ');
                        goto('Party');
                        text(' ');
                        delete s.fcs;
                        text(' ');
                      });
                    });
                  }
                });
                html('<div class="tex12px"><br></div><div class="tex5px"><br></div>');
                el('center', {}, () => {
                  hovertip(
                    () => {
                      html(
                        '<center>' +
                          'Assigning a girl the main attraction title (houserules, page 2) disables all other floor crawlers for this session!</center>',
                      );
                    },
                    () => {
                      html(' <strong>- MAIN ATTRACTION -</strong> ');
                    },
                  );
                  html('<br>');
                  if (t.fcs >= 2 || s.mainatter >= 1) {
                    text(' ');
                    for (t.mainfc of values(s.npc)) {
                      text(' ');
                      if (t.mainfc.dayblock === 999 && s.invite === 1 && t.mainfc.mainatt === 1) {
                        text(' ');
                        hovertip(
                          () => {
                            html(
                              '<center>' +
                                'Follower status overrides main attraction assignments. Regular Floor crawlers have been activated.</center>',
                            );
                          },
                          () => {
                            el('div', { class: 'opac red' }, () => {
                              show(t.mainfc.girlname, '_mainfc.girlname');
                              text(' ');
                              show(t.mainfc.last, '_mainfc.last');
                            });
                          },
                        );
                        text(' ');
                      } else {
                        text(' ');
                        if (t.mainfc.mainatt === 1) {
                          show(t.mainfc.girlname, '_mainfc.girlname');
                          text(' ');
                          show(t.mainfc.last, '_mainfc.last');
                          t.asmain = true;
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    for (t.mainfc of values(s.npc)) {
                      text(' ');
                      if (t.mainfc.atparty === 3) {
                        show(t.mainfc.girlname, '_mainfc.girlname');
                        text(' ');
                        show(t.mainfc.last, '_mainfc.last');
                        t.asmain = true;
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.asmain !== true) {
                    text('None');
                  }
                });
                html(
                  '<div class="tex12px"><br></div><div class="tex5px"><br></div><strong><center>- MAIDS -</center>' +
                    '</strong><div class="tex5px"><br></div>',
                );
                el('div', { class: 'padd20left padd20right' }, () => {
                  if (s.mds !== 1) {
                    el('div', { class: 'row ulexsmall' }, () => {
                      action('on', () => {
                        text(' ');
                        goto('Party');
                        text(' ');
                        s.mds = 1;
                        text(' ');
                      });
                      text(' ');
                      hovertip(
                        () => {
                          for (t.f of values(s.npc)) {
                            if (s.invite === 1 && t.f.dayblock === 5 && t.f.dayblock === 999) {
                              t.foo = true;
                            } else {
                              t.foo = false;
                            }
                            if (
                              t.f.dayblock === 5 &&
                              t.f.state === 1 &&
                              t.f.health >= 5 &&
                              t.f.busy === 0 &&
                              t.foo !== true
                            ) {
                              el('li', {}, () => {
                                show(t.f.girlname, '_f.girlname');
                                text(' ');
                                show(t.f.last, '_f.last');
                              });
                            }
                          }
                        },
                        () => {
                          if (s.mds === 1) {
                            el('div', { class: 'green' }, () => {
                              text('(');
                              show(t.maids, '_maids');
                              text(')');
                            });
                          } else {
                            el('div', { class: 'red' }, () => {
                              text('(');
                              show(t.maids, '_maids');
                              text(')');
                            });
                          }
                          text(' ');
                        },
                      );
                      html('<p class="ulexsmallselect">off</p>');
                    });
                  }
                  text(' ');
                  if (s.mds === 1) {
                    el('div', { class: 'row ulexsmall' }, () => {
                      html('<p class="ulexsmallselect">on</p>');
                      hovertip(
                        () => {
                          for (t.f of values(s.npc)) {
                            if (s.invite === 1 && t.f.dayblock === 5 && t.f.dayblock === 999) {
                              t.foo = true;
                            } else {
                              t.foo = false;
                            }
                            if (
                              t.f.dayblock === 5 &&
                              t.f.state === 1 &&
                              t.f.health >= 5 &&
                              t.f.busy === 0 &&
                              t.foo !== true
                            ) {
                              el('li', {}, () => {
                                show(t.f.girlname, '_f.girlname');
                                text(' ');
                                show(t.f.last, '_f.last');
                              });
                            }
                          }
                        },
                        () => {
                          if (s.mds === 1) {
                            el('div', { class: 'green' }, () => {
                              text('(');
                              show(t.maids, '_maids');
                              text(')');
                            });
                          } else {
                            el('div', { class: 'red' }, () => {
                              text('(');
                              show(t.maids, '_maids');
                              text(')');
                            });
                          }
                          text(' ');
                        },
                      );
                      text(' ');
                      action('off', () => {
                        text(' ');
                        goto('Party');
                        text(' ');
                        delete s.mds;
                        text(' ');
                      });
                    });
                  }
                });
                html('<br><div class="tex9px"><br></div><div class="signvendor">Guest list</div>');
                el('strong', {}, () => {
                  el('div', { class: 'padd50left' }, () => {
                    if (s.invite === 1) {
                      text(' ');
                      if (s.cslot1 >= 1 && s.cs1_girlid >= 1) {
                        el('li', {}, () => {
                          show(s.cs1_name, '$cs1_name');
                        });
                      }
                      text(' ');
                      if (s.cslot2 >= 1 && s.cs2_girlid >= 1) {
                        el('li', {}, () => {
                          show(s.cs2_name, '$cs2_name');
                        });
                      }
                      text(' ');
                      if (s.cslot3 >= 1 && s.cs3_girlid >= 1) {
                        el('li', {}, () => {
                          show(s.cs3_name, '$cs3_name');
                        });
                      }
                      text(' ');
                      if (s.cslot4 >= 1 && s.cs4_girlid >= 1) {
                        el('li', {}, () => {
                          show(s.cs4_name, '$cs4_name');
                        });
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.invite >= 2) {
                      text(' ');
                      if (t.npcs <= 9) {
                        text(' ');
                        for (t.gu of values(s.npc)) {
                          text(' ');
                          if (
                            t.gu.busy === 0 &&
                            t.gu.bondage <= 0 &&
                            t.gu.health >= 5 &&
                            t.gu.state === 1 &&
                            t.gu.atparty === 1
                          ) {
                            el('li', {}, () => {
                              show(t.gu.girlname, '_gu.girlname');
                            });
                          }
                          text(' ');
                        }
                        text(' ');
                      } else {
                        text(' A total of ');
                        hovertip(
                          () => {
                            for (t.gu of values(s.npc)) {
                              text(' ');
                              if (
                                t.gu.busy === 0 &&
                                t.gu.bondage <= 0 &&
                                t.gu.health >= 5 &&
                                t.gu.state === 1 &&
                                t.gu.atparty === 1
                              ) {
                                el('li', {}, () => {
                                  show(t.gu.girlname, '_gu.girlname');
                                });
                              }
                              text(' ');
                            }
                          },
                          () => {
                            el('div', { class: 'red' }, () => {
                              show(t.npcs, '_npcs');
                            });
                          },
                        );
                        text(' guests. ');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.timparty === 1) {
                      html('<li>Mr. Walton</li>');
                    }
                    text(' ');
                    if (s.rooparty === 1) {
                      html('<li>Mr. Roo</li>');
                    }
                  });
                });
                html('<br><br>');
              });
            });
            if (s.event === 1) {
              t.req = 1;
            }
            if (s.event === 2) {
              t.req = 1;
            }
            if (s.event === 3) {
              t.req = 3;
            }
            el('div', { class: 'storybottom padd10left' }, () => {
              el('center', {}, () => {
                el('div', { class: 'bigtex' }, () => {
                  text('GUESTS: ');
                  show(s.guests, '$guests');
                  text('/');
                  show(t.req, '_req');
                });
              });
              el('div', { class: 'ulsmall' }, () => {
                link('Reset', 'Party', () => {
                  s.invite = 0;
                  s.timparty = 0;
                  s.rooparty = 0;
                });
              });
              if (s.guests >= t.req) {
                el('div', { class: 'ulsmall' }, () => {
                  link('continue', 'Party', () => {
                    s.action = 2;
                  });
                });
              } else {
                html('<p class="ulsmallused">continue</p>');
              }
            });
          }
          text(' ');
          if (s.action === 2) {
            html('<div class="tex12px"><br></div><br>');
            s.cashtot = 0;
            if (s.event === 1) {
              text(' ');
              if (s.action1 === true) {
                t.cost1 = 5;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action2 === true) {
                t.cost1 = 2;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action3 === true) {
                t.cost1 = 3;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action4 === true) {
                t.cost1 = 3;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action5 === true) {
                t.cost1 = 4;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
            }
            if (s.event === 2) {
              text('  ');
              if (s.action1 === true) {
                text(' ');
                t.cost1 = 25;
                text(' ');
                if (s.foodprice >= 15) {
                  t.cost1 *= 2;
                }
                text(' ');
                if (s.foodprice >= 35) {
                  t.cost1 *= 3;
                }
                text(' ');
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
                text(' ');
              }
              text('  ');
              if (s.action2 === true) {
                text(' ');
                t.cost1 = 18;
                text(' ');
                if (s.foodprice >= 15) {
                  t.cost1 *= 2;
                }
                text(' ');
                if (s.foodprice >= 35) {
                  t.cost1 *= 3;
                }
                text(' ');
                t.cost1 *= s.guests;
                text('  ');
                s.cashtot += t.cost1;
                text(' ');
              }
              text(' ');
              if (s.action3 === true) {
                t.cost1 = 3;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action4 === true) {
                t.cost1 = 15;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action5 === true && s.quest_catho8 >= 14 && s.wine >= 10) {
                t.winehome = true;
              }
              text(' ');
              if (s.action5 === true && t.winehome === undefined) {
                t.cost1 = 250;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action6 === true) {
                t.cost1 = 15;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action7 === true) {
                t.cost1 = 80;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
            }
            if (s.event === 3) {
              text(' ');
              if (s.action1 === true) {
                t.cost1 = 3;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action2 === true) {
                t.cost1 = 10;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action3 === true) {
                t.cost1 = 3;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action4 === true) {
                t.cost1 = 4;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action5 === true) {
                t.cost1 = 25;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
              if (s.action6 === true) {
                t.cost1 = 15;
                t.cost1 *= s.guests;
                text(' ');
                s.cashtot += t.cost1;
              }
              text(' ');
            }
            el('div', { class: 'row' }, () => {
              el('div', { class: 'nopleft' }, () => {
                html('<div class="signvendor">FOOD</div>');
                if (s.event === 1) {
                  text(' ');
                  if (s.action1 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Grilled meat', 'Party', () => {
                        s.action1 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Grilled meat</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action2 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Snacks', 'Party', () => {
                        s.action2 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Snacks</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action3 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Beer', 'Party', () => {
                        s.action3 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Beer</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action4 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Sodas', 'Party', () => {
                        s.action4 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Sodas</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event === 2) {
                  text(' ');
                  if (s.action1 !== true && s.action2 !== true) {
                    t.stop = true;
                  }
                  text(' ');
                  if (s.action1 !== true || s.action2 === true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Dinner (meat)', 'Party', () => {
                        s.action1 = true;
                        s.action2 = false;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Dinner (meat)</p>');
                  }
                  text(' ');
                  if (s.tailmeat >= 3) {
                    html('<div class="tex8px"><br></div>');
                    if (s.action12 !== true) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Add tail meat', 'Party', () => {
                          s.action12 = true;
                        });
                      });
                    } else {
                      html('<p class="ulsmallselect">add tail meat</p>');
                    }
                    text(' ');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action2 !== true || s.action1 === true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Dinner (fish)', 'Party', () => {
                        s.action2 = true;
                        s.action1 = false;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Dinner (fish)</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action3 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Beer', 'Party', () => {
                        s.action3 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Beer</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action4 !== true || s.action5 === true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Wine', 'Party', () => {
                        s.action4 = true;
                        s.action5 = false;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Wine</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action5 !== true || s.action4 === true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Expensive wine', 'Party', () => {
                        s.action5 = true;
                        s.action4 = false;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Expensive wine</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action6 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Dessert', 'Party', () => {
                        s.action6 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Dessert</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action7 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Decorations', 'Party', () => {
                        s.action7 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Decorations</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event === 3) {
                  text(' ');
                  if (s.action1 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Beer', 'Party', () => {
                        s.action1 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Beer</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action2 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Snacks', 'Party', () => {
                        s.action2 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Snacks</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action4 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Cigarettes', 'Party', () => {
                        s.action4 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Cigarettes</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action6 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Drugs', 'Party', () => {
                        s.action6 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Drugs</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.action5 !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Booze', 'Party', () => {
                        s.action5 = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Booze</p>');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'nopright' }, () => {
                html('<div class="signvendor">THEME</div>');
                if (s.event === 1) {
                  text(' ');
                  if (s.ownenter === true) {
                    text(' ');
                    if (s.pfocus !== 1) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Gaming', 'Party', () => {
                          s.pfocus = 1;
                        });
                      });
                    } else {
                      html('<p class="ulsmallselect">Gaming</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">Gaming</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.ownenter === true) {
                    text(' ');
                    if (s.pfocus !== 2) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('TV-night', 'Party', () => {
                          s.pfocus = 2;
                        });
                      });
                    } else {
                      html('<p class="ulsmallselect">TV-night</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">TV-night</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.invite === 1 && s.followers >= 3) {
                    t.okteam = true;
                  }
                  if (t.okteam !== true && s.rpgnight !== 5) {
                    t.rpgno = true;
                  }
                  if (t.okteam === true && s.rpgnight !== 5) {
                    text(' ');
                    if (s.pfocus !== 5) {
                      el('div', { class: 'ulsmall' }, () => {
                        link('Pen & Paper RPG', 'Party', () => {
                          s.pfocus = 5;
                        });
                      });
                    } else {
                      html('<p class="ulsmallselect">Pen &amp; Paper RPG</p>');
                    }
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">Pen &amp; Paper RPG</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event === 2) {
                  text(' ');
                  if (s.pfocus !== 1) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Sophisticated', 'Party', () => {
                        s.pfocus = 1;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Sophisticated</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.pfocus !== 2) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Casual', 'Party', () => {
                        s.pfocus = 2;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Casual</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                }
                text(' ');
                if (s.event === 3) {
                  text(' ');
                  if (s.pfocus !== 1) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Country', 'Party', () => {
                        s.pfocus = 1;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Country</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.pfocus !== 2) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Modern', 'Party', () => {
                        s.pfocus = 2;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">Modern</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.pfocus !== 3) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('the eighties', 'Party', () => {
                        s.pfocus = 3;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">the eighties</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.pfocus !== 4) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('rock', 'Party', () => {
                        s.pfocus = 4;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">rock</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                  if (s.pfocus !== 5) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('psyTrance', 'Party', () => {
                        s.pfocus = 5;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">psyTrance</p>');
                  }
                  html('<div class="tex8px"><br></div>');
                }
              });
            });
            el('div', { class: 'storybottom padd10left' }, () => {
              if (s.ownenter !== true && s.event === 1) {
                html(
                  '<center> <strong><em>You have to procure an ENSYS Module<br>' +
                    ' before starting gaming sessions and TV-nights!</em></strong> </center><br>',
                );
              }
              text(' ');
              if (t.rpgno === true && s.event === 1) {
                html(
                  '<center> <strong><em>You need at least three assigned followers<br>to start an RPG session!</em>' +
                    '</strong> </center><br><br>',
                );
              }
              el('center', {}, () => {
                el('div', { class: 'bigtex' }, () => {
                  text('COST: $');
                  print(setup.formatNumber(s.cashtot));
                });
              });
              el('div', { class: 'ulsmall' }, () => {
                link('Reset', 'Party', () => {
                  s.action1 = false;
                  s.action2 = false;
                  s.action3 = false;
                  s.action4 = false;
                  s.action5 = false;
                  s.action6 = false;
                  s.action7 = false;
                  s.action8 = false;
                  s.pfocus = 0;
                  s.action12 = false;
                });
              });
              if (s.cashtot >= 1 && s.cashtot <= s.cash && t.stop !== true && s.pfocus >= 1) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Start!', 'PEngine2', () => {
                    s.round = 1;
                    s.hadparty = true;
                  });
                });
              } else {
                html('<p class="ulsmallused">Start!</p>');
              }
            });
          }
        });
      });
    });
  });
}
