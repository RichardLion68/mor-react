// Migrated from Twine passage "ProstEngine" (tags: no-transition gray).
import { action, el, goto, html, link, replace, s, show, t, text, textbox, values } from '../../api';

export const meta = { name: 'ProstEngine', tags: ['no-transition', 'gray'] };

export default function p_ProstEngine() {
  text(' ');
  for (t.ch of values(s.npc)) {
    text(' ');
    if (t.ch.prostring >= 1 && t.ch.health >= 10 && t.ch.pussywear <= 99 && t.ch.dayoff !== 1) {
      text(' ');
      t.ready = true;
      text(' ');
    }
    text(' ');
  }
  s.prostgirls = 0;
  if (s.prosti === undefined) {
    s.prosti = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'Redhaven Girls'];
  }
  if (s.prosti === false) {
    s.prosti = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'Redhaven Girls'];
  }
  delete s.girl1;
  delete s.girl2;
  delete s.girl3;
  delete s.girl4;
  delete s.girl5;
  delete s.girl6;
  delete s.girl7;
  delete s.girl8;
  t.rape = 5;
  t.crack = 0;
  t.kid = 1;
  t.rob = 15;
  t.gcost = 0;
  t.rocost = 0;
  t.gangcost = 0;
  t.skycost = 0;
  t.skydisp = 100;
  t.promcost = 0;
  t.incboost = 0;
  if (s.prosti[1] === 0) {
    text(' ');
    t.rape += 25;
    text(' ');
    t.kid += 4;
    text(' ');
    t.crack += 2;
    text(' ');
    t.rob += 5;
    text(' ');
  }
  if (s.prosti[1] === 1) {
    text(' ');
    t.rape += 15;
    text(' ');
    t.kid += 2;
    text(' ');
    t.crack += 2;
    text(' ');
    t.rob -= 5;
    text(' ');
    t.gcost = 20;
    text(' ');
  }
  if (s.prosti[1] === 2) {
    text(' ');
    t.rape += 8;
    text(' ');
    t.kid += 1;
    text(' ');
    t.crack += 1;
    text(' ');
    t.gcost = 60;
    text(' ');
    t.rob -= 15;
    text(' ');
  }
  if (s.prosti[1] === 3) {
    text(' ');
    t.rape -= 4;
    text(' ');
    t.kid += 0;
    text(' ');
    t.crack -= 2;
    text(' ');
    t.gcost = 90;
    text(' ');
    t.rob -= 20;
    text(' ');
  }
  if (s.prosti[3] === 0) {
    text(' ');
    if (s.prosti[5] !== 1) {
      text(' ');
      t.rape += 10;
      text(' ');
      t.kid += 1;
      text(' ');
      t.rob += 2;
      text(' ');
    } else {
      text(' ');
      t.rape += 5;
      text(' ');
      t.kid += 1;
      text(' ');
    }
    text(' ');
  }
  if (s.prosti[3] === 1) {
    text(' ');
    if (s.prosti[5] !== 1) {
      text(' ');
      t.rape += 5;
      text(' ');
      t.kid += 1;
      text(' ');
    }
    text(' ');
    t.gangcost = 10;
    text(' ');
  }
  if (s.prosti[3] === 2) {
    text(' ');
    t.gangcost = 50;
    text(' ');
    t.rob -= 5;
    text(' ');
  }
  if (s.prosti[3] === 3) {
    text(' ');
    t.rape -= 3;
    text(' ');
    t.gangcost = 80;
    text(' ');
    t.kid -= 1;
    text(' ');
    t.rob -= 5;
    text(' ');
  }
  if (s.prosti[4] === 0) {
    text(' ');
    t.rape += 5;
    text(' ');
    t.kid += 1;
    text(' ');
    t.crack += 9;
    text(' ');
    t.rocost = 0;
    text(' ');
  }
  if (s.prosti[4] === 1) {
    text(' ');
    t.rape += 1;
    text(' ');
    t.crack += 2;
    text(' ');
    t.rocost = 20;
    text(' ');
    t.kid += 1;
    text(' ');
  }
  if (s.prosti[4] === 2) {
    text(' ');
    t.rape -= 5;
    text(' ');
    t.kid -= 1;
    text(' ');
    t.crack -= 1;
    text(' ');
    t.rocost = 150;
    text(' ');
    t.incboost += 10;
    text(' ');
    t.rob -= 5;
    text(' ');
  }
  if (s.prosti[4] === 3) {
    text(' ');
    t.rape -= 15;
    text(' ');
    t.crack -= 3;
    text(' ');
    t.rocost = 300;
    text(' ');
    t.incboost += 30;
    text(' ');
    t.kid -= 1;
    text(' ');
    t.rob -= 25;
    text(' ');
  }
  if (s.prosti[2] === 0) {
    text(' ');
    t.crack += 15;
    text(' ');
  }
  if (s.prosti[2] === 1) {
    text(' ');
    t.crack -= 50;
    text(' ');
    t.skycost = 100;
    text(' ');
    if (s.prosti[5] === 1) {
      t.skycost += 100;
    }
    text(' ');
  }
  if (s.mcpower >= 10) {
    text(' ');
    t.crack -= 10;
    text(' ');
    t.kid -= 10;
    text(' ');
    t.rape -= 10;
    text(' ');
  }
  if (s.credit >= 5000) {
    text(' ');
    t.crack -= 12;
    text(' ');
    t.kid -= 1;
    text(' ');
    t.rape -= 2;
    text(' ');
  }
  if (s.credit >= 10000) {
    text(' ');
    t.crack -= 100;
    text(' ');
    t.kid -= 10;
    text(' ');
    t.rape -= 10;
    text(' ');
  }
  if (s.prostgirls === 1) {
    text(' ');
    t.crack -= 15;
    text(' ');
  }
  if (s.faction.ikaanos.corruption >= 75) {
    t.crack -= 999;
  }
  if (s.prosti[5] === 0) {
    text(' ');
  }
  if (s.prosti[5] === 1) {
    text(' ');
    t.incboost += 20;
    text(' ');
    t.crack += 15;
    text(' ');
    t.skydisp += 100;
    text(' ');
    t.rob -= 15;
    text(' ');
  }
  if (s.prosti[5] === 2) {
    text(' ');
    t.incboost -= 10;
    text(' ');
    t.crack -= 5;
    text(' ');
    t.rape += 1;
    text(' ');
    t.kid += 1;
    text(' ');
  }
  if (s.prosti[5] === 3) {
    text(' ');
    t.incboost -= 20;
    text(' ');
    t.crack -= 25;
    text(' ');
    t.rape += 6;
    text(' ');
    t.kid += 2;
    text(' ');
    t.rob += 5;
    text(' ');
  }
  if (s.prosti[6] === 0) {
    text(' ');
  }
  if (s.prosti[6] === 1) {
    text(' ');
    t.promcost += 80;
    text(' ');
    t.rape += 2;
    text(' ');
    t.incboost += 20;
    text(' ');
    t.rob += 2;
    text(' ');
    t.crack += 7;
    text(' ');
  }
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      if (s.inputname === true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'slavesides' }, () => {
            html('<br><br><br>');
            el('center', {}, () => {
              html(
                '<strong>WHAT SHOULD YOUR REDLIGHT EMPIRE BE KNOWN AS?</strong><br><br><br><strong>NEW NAME</strong>' +
                  '<br><br>',
              );
              textbox('$prosti[10]', '');
              html('<br><br>');
              el('div', { class: 'ulvendor' }, () => {
                action('Continue', () => {
                  text(' \t');
                  s.prosti[10] = s.prosti[10].trim();
                  text(' ');
                  delete s.inputname;
                  text(' \t');
                  if (s.prosti[10] === '') {
                    text(' \t\t');
                    replace('#input-error', () => {
                      html('<center>Please enter at least one character.</center>');
                    });
                    text(' \t');
                  } else {
                    text(' \t\t');
                    goto('ProstEngine');
                    text(' \t');
                  }
                  text(' ');
                });
              });
              html('<span id="input-error"></span>');
            });
          });
          html('<div class="slavesides"> </div>');
        });
      }
      text(' ');
      if (s.inputname !== true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'slavesides' }, () => {
            el('div', { class: 'paddstory2' }, () => {
              el('div', { class: 'headsign' }, () => {
                link(
                  () => show(s.prosti[10], '$prosti[10]'),
                  'ProstEngine',
                  () => {
                    s.inputname = true;
                  },
                );
              });
            });
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                html('<div class="signvendor">Protection</div>');
                if (s.prosti[1] === 0) {
                  html('<p class="ulsmallselect">None</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('None', 'ProstEngine', () => {
                      s.prosti[1] = 0;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[1] === 1) {
                  html('<p class="ulsmallselect">Hoodlums ($20)</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Hoodlums ($20)', 'ProstEngine', () => {
                      s.prosti[1] = 1;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[1] === 2) {
                  html('<p class="ulsmallselect">Soldiers ($60)</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Soldiers ($60)', 'ProstEngine', () => {
                      s.prosti[1] = 2;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[1] === 3) {
                  html('<p class="ulsmallselect">Veterans ($90)</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Veterans ($90)', 'ProstEngine', () => {
                      s.prosti[1] = 3;
                    });
                  });
                }
                html('<br><div class="tex5px"><br></div><div class="signvendor">Gang fees</div>');
                if (s.prosti[3] === 0) {
                  html('<p class="ulsmallselect">None</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('None', 'ProstEngine', () => {
                      s.prosti[3] = 0;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[3] === 1) {
                  html('<p class="ulsmallselect">Crumbs ($10)</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Crumbs ($10)', 'ProstEngine', () => {
                      s.prosti[3] = 1;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[3] === 2) {
                  html('<p class="ulsmallselect">Medium ($50)</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Medium ($50)', 'ProstEngine', () => {
                      s.prosti[3] = 2;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[3] === 3) {
                  html('<p class="ulsmallselect">Generous ($80)</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Generous ($80)', 'ProstEngine', () => {
                      s.prosti[3] = 3;
                    });
                  });
                }
                html('<br><div class="tex5px"><br></div><div class="signvendor">Skyguard fees</div>');
                if (s.prosti[2] === 0) {
                  html('<p class="ulsmallselect">None</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('None', 'ProstEngine', () => {
                      s.prosti[2] = 0;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[5] !== 1) {
                  text(' ');
                  if (s.prosti[2] === 1) {
                    html('<p class="ulsmallselect">Yes ($100)</p>');
                  } else {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Yes ($100)', 'ProstEngine', () => {
                        s.prosti[2] = 1;
                      });
                    });
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.prosti[2] === 1) {
                    html('<p class="ulsmallselect">Yes ($200)</p>');
                  } else {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Yes ($200)', 'ProstEngine', () => {
                        s.prosti[2] = 1;
                      });
                    });
                  }
                  text(' ');
                }
              });
              el('div', { class: 'vendorleft' }, () => {
                html('<div class="signvendor">Rooms</div>');
                if (s.prosti[4] === 0) {
                  html('<p class="ulsmallselect">The streets</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('The streets', 'ProstEngine', () => {
                      s.prosti[4] = 0;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[4] === 1) {
                  html('<p class="ulsmallselect">Destitute ($20)</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Destitute ($20)', 'ProstEngine', () => {
                      s.prosti[4] = 1;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[4] === 2) {
                  html('<p class="ulsmallselect">Normal ($150)</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Normal ($150)', 'ProstEngine', () => {
                      s.prosti[4] = 2;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[4] === 3) {
                  html('<p class="ulsmallselect">Luxury ($300)</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Luxury ($300)', 'ProstEngine', () => {
                      s.prosti[4] = 3;
                    });
                  });
                }
                html('<br><div class="tex5px"><br></div><div class="signvendor">Area</div>');
                if (s.prosti[5] === 0) {
                  html('<p class="ulsmallselect">Redhaven</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Redhaven', 'ProstEngine', () => {
                      s.prosti[5] = 0;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[5] === 1) {
                  html('<p class="ulsmallselect">Finer districts</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Finer districts', 'ProstEngine', () => {
                      s.prosti[5] = 1;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[5] === 2) {
                  html('<p class="ulsmallselect">Westside</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Westside', 'ProstEngine', () => {
                      s.prosti[5] = 2;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[5] === 3) {
                  html('<p class="ulsmallselect">Slums</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Slums', 'ProstEngine', () => {
                      s.prosti[5] = 3;
                    });
                  });
                }
                html('<br><div class="tex5px"><br></div><div class="signvendor">Promotion</div>');
                if (s.prosti[6] === 0) {
                  html('<p class="ulsmallselect">None</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('None', 'ProstEngine', () => {
                      s.prosti[6] = 0;
                    });
                  });
                }
                html('<div class="tex5px"><br></div>');
                if (s.prosti[6] === 1) {
                  html('<p class="ulsmallselect">Yes ($80)</p>');
                } else {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Yes ($80)', 'ProstEngine', () => {
                      s.prosti[6] = 1;
                    });
                  });
                }
              });
            });
            el('div', { class: 'lowbottom ulsmall' }, () => {
              el('center', {}, () => {
                link('Return', 'Home1');
              });
            });
          });
          el('div', { class: 'slavesides' }, () => {
            html('<br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                el('div', { class: 'ecobox' }, () => {
                  html('<div class="signvendor">Costs</div>');
                  el('div', { class: 'padd30left tex15px left' }, () => {
                    el('div', { class: 'row' }, () => {
                      html(
                        '<div class="econame"> <strong>Guards:</strong><br> <strong>Rooms:</strong><br> <strong>' +
                          'Gang fees:</strong><br> <strong>Skyguard fees:</strong><br> <strong>Promotion fees:</strong><br>' +
                          ' </div>',
                      );
                      el('div', { class: 'econr' }, () => {
                        text(' $');
                        show(t.gcost, '_gcost');
                        html('<br> $');
                        show(t.rocost, '_rocost');
                        html('<br> $');
                        show(t.gangcost, '_gangcost');
                        html('<br> $');
                        show(t.skycost, '_skycost');
                        html('<br> $');
                        show(t.promcost, '_promcost');
                        html('<br>');
                      });
                    });
                  });
                });
                html('<br><br>');
                s.event = t.gcost;
                s.event += t.rocost;
                s.event += t.gangcost;
                s.event += t.skycost;
                s.event += t.promcost;
                el('div', { class: 'ecobox' }, () => {
                  html('<div class="signvendor">Stats</div>');
                  el('div', { class: 'padd30left tex15px left' }, () => {
                    if (t.rape <= 0) {
                      t.rape = 0;
                    }
                    if (t.crack <= 0) {
                      t.crack = 0;
                    }
                    if (t.kid <= 0) {
                      t.kid = 0;
                    }
                    if (t.rob <= 0) {
                      t.rob = 0;
                    }
                    el('div', { class: 'row' }, () => {
                      html(
                        '<div class="econame bold"> Rape risk:<br> Kidnap risk:<br> Robbery risk:<br> Crackdown risk:<br>' +
                          ' </div>',
                      );
                      el('div', { class: 'econr' }, () => {
                        show(t.rape, '_rape');
                        html('%<br>');
                        show(t.kid, '_kid');
                        html('%<br>');
                        show(t.rob, '_rob');
                        html('%<br>');
                        show(t.crack, '_crack');
                        text('% ');
                      });
                    });
                  });
                });
                html('<br>');
                el('div', { class: 'padd20right' }, () => {
                  if (s.cash >= s.event && s.daycount >= 180 && s.prosted === undefined && t.ready === true) {
                    el('div', { class: 'ulvendor' }, () => {
                      if (s.ver >= 10830) {
                        text(' ');
                        link('Begin!', 'ProstGo', () => {
                          s.round = 1;
                          s.cash -= s.event;
                          s.prosted = true;
                        });
                        text(' ');
                      } else {
                        text(' ');
                        link('Begin!', 'Scaving', () => {
                          s.scaving = 25;
                          s.round = 1;
                          s.cash -= s.event;
                          s.prosted = true;
                        });
                        text(' ');
                      }
                    });
                  } else {
                    text(' ');
                    if (t.ready !== true) {
                      html(' <strong>You have no available<br> prostitutes!</strong> ');
                    } else {
                      text(' ');
                      if (s.cash <= s.event) {
                        html(' <strong>Insufficient funds to start<br>session!</strong> ');
                      } else {
                        text(' ');
                        if (s.prosted !== undefined) {
                          html('<strong>You can only start one<br>pimp session per night!</strong>');
                        } else {
                          html('<strong>You can only start a pimp<br>session after 6 p.m!</strong>');
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text('  ');
                  }
                });
                el('div', { class: 'paddfuckbox' }, () => {
                  el('div', { class: 'padd30left' }, () => {
                    el('div', { class: 'ecoscroll future left padd30left' }, () => {
                      html('<br><br><strong>Total costs:</strong> $');
                      show(s.event, '$event');
                      html('<br><br><br><br><br><br>');
                      el('div', { class: 'tex16px' }, () => {
                        html('<strong>Income boost:</strong> ');
                        if (t.incboost >= 0) {
                          text('+');
                        }
                        show(t.incboost, '_incboost');
                        text('%');
                      });
                      html('<br><br><br>');
                    });
                  });
                });
              });
              el('div', { class: 'vendorleftscroll' }, () => {
                html('<div class="signvendor">Assigned girls</div><br>');
                if (s.ver >= 10830) {
                  text(' ');
                  for (t.name of values(s.npc)) {
                    text(' ');
                    if (t.name.prostring >= 1) {
                      text(' ');
                      if (t.name.pussywear <= 99 && t.name.health >= 10 && t.name.dayoff !== 1) {
                        text(' ');
                        el('strong', {}, () => {
                          show(t.name.girlname, '_name.girlname');
                        });
                        text(' (Fame: ');
                        show(t.name.prostscore, '_name.prostscore');
                        html(')<br>');
                      }
                      text(' ');
                      if (t.name.pussywear >= 100 && t.name.health >= 10) {
                        el('div', { class: 'red' }, () => {
                          el('strong', {}, () => {
                            show(t.name.girlname, '_name.girlname');
                          });
                          text(' (WEAR TOO HIGH!)');
                        });
                        html('<br>');
                      }
                      text(' ');
                      if (t.name.pussywear <= 99 && t.name.health <= 9) {
                        el('div', { class: 'red' }, () => {
                          el('strong', {}, () => {
                            show(t.name.girlname, '_name.girlname');
                          });
                          text(' (LOW HEALTH!)');
                        });
                        html('<br>');
                      }
                      text(' ');
                      if (t.name.pussywear <= 99 && t.name.health >= 10 && t.name.dayoff === 1) {
                        el('div', { class: 'red' }, () => {
                          el('strong', {}, () => {
                            show(t.name.girlname, '_name.girlname');
                          });
                          text(' (DAY OFF!)');
                        });
                        html('<br>');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.prostloc >= 1 && s.avatars >= 1) {
                    el('div', { class: 'tex17px uppernocut' }, () => {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(' ');
                        show(s.last, '$last');
                      });
                    });
                    el('div', { class: 'padd30left tex15px left' }, () => {
                      el('div', { class: 'row' }, () => {
                        html('<div class="econame bold"> Score:<br> Allowed actions:<br> </div>');
                        el('div', { class: 'econr' }, () => {
                          show(s.prostscore, '$prostscore');
                          html('<br>');
                          if (s.prostloc === 1) {
                            text('Blowjobs');
                          }
                          if (s.prostloc === 2) {
                            text('All');
                          }
                          if (s.prostloc === 3) {
                            text('Analjobs');
                          }
                          if (s.prostloc === 4) {
                            text('Escort');
                          }
                        });
                      });
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.avIn_prostloc >= 1 && s.avatars >= 2) {
                    el('div', { class: 'tex17px uppernocut' }, () => {
                      el('strong', {}, () => {
                        show(s.avIn_girlname, '$avIn_girlname');
                        text(' ');
                        show(s.avIn_last, '$avIn_last');
                      });
                    });
                    el('div', { class: 'padd30left tex15px left' }, () => {
                      el('div', { class: 'row' }, () => {
                        html('<div class="econame bold"> Score:<br> Allowed actions:<br> </div>');
                        el('div', { class: 'econr' }, () => {
                          show(s.avIn_prostscore, '$avIn_prostscore');
                          html('<br>');
                          if (s.avIn_prostloc === 1) {
                            text('Blowjobs');
                          }
                          if (s.avIn_prostloc === 2) {
                            text('All');
                          }
                          if (s.avIn_prostloc === 3) {
                            text('Analjobs');
                          }
                          if (s.avIn_prostloc === 4) {
                            text('Escort');
                          }
                        });
                      });
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.avAp_prostloc >= 1 && s.place1 === 2) {
                    el('div', { class: 'tex17px uppernocut' }, () => {
                      el('strong', {}, () => {
                        show(s.avAp_girlname, '$avAp_girlname');
                        text(' ');
                        show(s.avAp_last, '$avAp_last');
                      });
                    });
                    el('div', { class: 'padd30left tex15px left' }, () => {
                      el('div', { class: 'row' }, () => {
                        html('<div class="econame bold"> Score:<br> Allowed actions:<br> </div>');
                        el('div', { class: 'econr' }, () => {
                          show(s.avAp_prostscore, '$avAp_prostscore');
                          html('<br>');
                          if (s.avAp_prostloc === 1) {
                            text('Blowjobs');
                          }
                          if (s.avAp_prostloc === 2) {
                            text('All');
                          }
                          if (s.avAp_prostloc === 3) {
                            text('Analjobs');
                          }
                          if (s.avAp_prostloc === 4) {
                            text('Escort');
                          }
                        });
                      });
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.avAp2_prostloc >= 1 && s.place2 === 2) {
                    el('div', { class: 'tex17px uppernocut' }, () => {
                      el('strong', {}, () => {
                        show(s.avAp2_girlname, '$avAp2_girlname');
                        text(' ');
                        show(s.avAp2_last, '$avAp2_last');
                      });
                    });
                    el('div', { class: 'padd30left tex15px left' }, () => {
                      el('div', { class: 'row' }, () => {
                        html('<div class="econame bold"> Score:<br> Allowed actions:<br> </div>');
                        el('div', { class: 'econr' }, () => {
                          show(s.avAp2_prostscore, '$avAp2_prostscore');
                          html('<br>');
                          if (s.avAp2_prostloc === 1) {
                            text('Blowjobs');
                          }
                          if (s.avAp2_prostloc === 2) {
                            text('All');
                          }
                          if (s.avAp2_prostloc === 3) {
                            text('Analjobs');
                          }
                          if (s.avAp2_prostloc === 4) {
                            text('Escort');
                          }
                        });
                      });
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.avAp3_prostloc >= 1 && s.place3 === 2) {
                    el('div', { class: 'tex17px uppernocut' }, () => {
                      el('strong', {}, () => {
                        show(s.avAp3_girlname, '$avAp3_girlname');
                        text(' ');
                        show(s.avAp3_last, '$avAp3_last');
                      });
                    });
                    el('div', { class: 'padd30left tex15px left' }, () => {
                      el('div', { class: 'row' }, () => {
                        html('<div class="econame bold"> Score:<br> Allowed actions:<br> </div>');
                        el('div', { class: 'econr' }, () => {
                          show(s.avAp3_prostscore, '$avAp3_prostscore');
                          html('<br>');
                          if (s.avAp3_prostloc === 1) {
                            text('Blowjobs');
                          }
                          if (s.avAp3_prostloc === 2) {
                            text('All');
                          }
                          if (s.avAp3_prostloc === 3) {
                            text('Analjobs');
                          }
                          if (s.avAp3_prostloc === 4) {
                            text('Escort');
                          }
                        });
                      });
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.avAp4_prostloc >= 1 && s.place4 === 2) {
                    el('div', { class: 'tex17px uppernocut' }, () => {
                      el('strong', {}, () => {
                        show(s.avAp4_girlname, '$avAp4_girlname');
                        text(' ');
                        show(s.avAp4_last, '$avAp4_last');
                      });
                    });
                    el('div', { class: 'padd30left tex15px left' }, () => {
                      el('div', { class: 'row' }, () => {
                        html('<div class="econame bold"> Score:<br> Allowed actions:<br> </div>');
                        el('div', { class: 'econr' }, () => {
                          show(s.avAp4_prostscore, '$avAp4_prostscore');
                          html('<br>');
                          if (s.avAp4_prostloc === 1) {
                            text('Blowjobs');
                          }
                          if (s.avAp4_prostloc === 2) {
                            text('All');
                          }
                          if (s.avAp4_prostloc === 3) {
                            text('Analjobs');
                          }
                          if (s.avAp4_prostloc === 4) {
                            text('Escort');
                          }
                        });
                      });
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.avAp5_prostloc >= 1 && s.place5 === 2) {
                    el('div', { class: 'tex17px uppernocut' }, () => {
                      el('strong', {}, () => {
                        show(s.avAp5_girlname, '$avAp5_girlname');
                        text(' ');
                        show(s.avAp5_last, '$avAp5_last');
                      });
                    });
                    el('div', { class: 'padd30left tex15px left' }, () => {
                      el('div', { class: 'row' }, () => {
                        html('<div class="econame bold"> Score:<br> Allowed actions:<br> </div>');
                        el('div', { class: 'econr' }, () => {
                          show(s.avAp5_prostscore, '$avAp5_prostscore');
                          html('<br>');
                          if (s.avAp5_prostloc === 1) {
                            text('Blowjobs');
                          }
                          if (s.avAp5_prostloc === 2) {
                            text('All');
                          }
                          if (s.avAp5_prostloc === 3) {
                            text('Analjobs');
                          }
                          if (s.avAp5_prostloc === 4) {
                            text('Escort');
                          }
                        });
                      });
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (s.avAp6_prostloc >= 1 && s.place6 === 2) {
                    el('div', { class: 'tex17px uppernocut' }, () => {
                      el('strong', {}, () => {
                        show(s.avAp6_girlname, '$avAp6_girlname');
                        text(' ');
                        show(s.avAp6_last, '$avAp6_last');
                      });
                    });
                    el('div', { class: 'padd30left tex15px left' }, () => {
                      el('div', { class: 'row' }, () => {
                        html('<div class="econame bold"> Score:<br> Allowed actions:<br> </div>');
                        el('div', { class: 'econr' }, () => {
                          show(s.avAp6_prostscore, '$avAp6_prostscore');
                          html('<br>');
                          if (s.avAp6_prostloc === 1) {
                            text('Blowjobs');
                          }
                          if (s.avAp6_prostloc === 2) {
                            text('All');
                          }
                          if (s.avAp6_prostloc === 3) {
                            text('Analjobs');
                          }
                          if (s.avAp6_prostloc === 4) {
                            text('Escort');
                          }
                        });
                      });
                    });
                    html('<br>');
                  }
                  text('  ');
                }
              });
            });
            s.rape = t.rape;
            s.kid = t.kid;
            s.crack = t.crack;
            s.rob = t.rob;
            s.incboost = t.incboost;
          });
        });
      }
    });
  });
}
