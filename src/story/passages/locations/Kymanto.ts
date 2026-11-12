// Migrated from Twine passage "Kymanto" (tags: no-transition gray).
import { action, el, hovertip, html, image, include, link, popup, s, show, t, text } from '../../api';

export const meta = { name: 'Kymanto', tags: ['no-transition', 'gray'] };

export default function p_Kymanto() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          s.noshow = true;
          s.wopos = 21;
          if (s.intalk === false) {
            delete s.derpic;
          }
          include('WeatherTimeEffect');
          text(' ');
          delete s.captiveprice;
          text(' ');
          delete s.captivee;
          text(' ');
          include('GirlCheck');
          text(' ');
          if (s.action2 === true) {
            html('<div class="headsign">SLAVE QUARTERS</div>');
          } else {
            html(
              '<div class="headsign">KYMANTO HALL <br> <div class="tex16px center padd10top"><strong>' +
                'FACTION HQ (KYMANTO)</strong></div></div><div class="tex6px"><br></div>',
            );
          }
          text(' ');
          if (s.action1 === false) {
            html(
              ' You enter Kymanto Hall through a large glass-door and step right into a lobby adorned with eastern-world paraphernalia. <br>' +
                '<br>',
            );
            s.action1 = true;
          }
          text(' ');
          if (s.intalk === true || s.disp_kym === 1) {
            text(' ');
            include('KymText');
            text(' ');
          }
          text(' ');
          if (s.action10 === true) {
            text(
              " Kymanto is no exception from Ikaanos' other organizations. The syndicate is involved in a primordial fight for survival, using economic and military actions to improve its might and weaken the power of other rivals. Kymanto's arch enemy is ",
            );
            action('House Cyker', () => {
              s.history = 11;
              popup('History');
            });
            html(' - a feud dating back at least 75 years. <br><br>');
          }
          text(' ');
          if (s.action8 === true) {
            el('center', {}, () => {
              html('<h3>RANKS</h3> 1. ');
              if (s.disp_kym >= 100) {
                html('<strong>Chairman</strong>');
                t.rank = 'Chairman';
              } else {
                text('Chairman');
              }
              html('<br> 2. ');
              if (s.disp_kym >= 50 && s.disp_kym <= 99) {
                html('<strong>Council member</strong>');
                t.rank = 'Council member';
              } else {
                text('Council member');
              }
              html('<br> 3. ');
              if (s.disp_kym >= 30 && s.disp_kym <= 49) {
                html('<strong>First captain</strong>');
                t.rank = 'First captain';
              } else {
                text('First captain');
              }
              html('<br> 4. ');
              if (s.disp_kym >= 20 && s.disp_kym <= 29) {
                html('<strong>Guardsman</strong>');
                t.rank = 'Guardsman';
              } else {
                text('Guardsman');
              }
              html('<br> 5. ');
              if (s.disp_kym >= 16 && s.disp_kym <= 19) {
                html('<strong>Soldier</strong>');
                t.rank = 'Soldier';
              } else {
                text('Soldier');
              }
              html('<br> 6. ');
              if (s.disp_kym >= 8 && s.disp_kym <= 15) {
                html('<strong>Trustee</strong>');
                t.rank = 'Trustee';
              } else {
                text('Trustee');
              }
              html('<br> 7. ');
              if (s.disp_kym >= 2 && s.disp_kym <= 7) {
                html('<strong>Associate</strong>');
                t.rank = 'Associate';
              } else {
                text('Associate');
              }
              html('<br><br><br><strong>Current rank:</strong> ');
              show(t.rank, '_rank');
              html('<br><strong>Current slave tier:</strong> ');
              if (s.disp_kym <= 14) {
                text('First');
              } else {
                text('Second');
              }
              html('<br><strong>Influence bonus:</strong> +0/day<br>');
            });
          }
          text(' ');
          if (s.action9 === true) {
            text(' Mr. Derwin is not available right now! ');
          }
          text(' ');
          if (s.addingslave === true) {
            text(' ');
            if (s.event1) {
              t.call = 1;
            }
            text(' ');
            if (s.event2) {
              t.call = 2;
            }
            text(' ');
            if (s.event3) {
              t.call = 3;
            }
            text(' ');
            if (s.event4) {
              t.call = 8;
            }
            text(' ');
            if (s.event5) {
              t.call = 9;
            }
            text(' ');
            if (s.event6) {
              t.call = 10;
            }
            text(' ');
            include('IncludeSlave');
            text(' ');
          }
          text(' ');
          if (s.action2 === true && s.addingslave !== true) {
            text(
              " There's a free-standing apartment on the backside of the towering building that houses the syndicate's private slaves. Here, living under austere conditions in small rooms with four beds, you find a meager troop of women, all hoping for a better life at the household of a potential new master within the organization. ",
            );
            if (t.okadd !== true) {
              html('<center><strong>You already own the maximum number of household NPCs!</strong></center>');
            }
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                html('<br><b>FIRST TIER</b><br><div class="tex10px"><br></div>');
                if (s.ownlov === 0) {
                  text(' ');
                  if (s.event1 === false) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Lovisa Helm', 'Kymanto', () => {
                        s.event1 = true;
                        s.event2 = false;
                        s.event3 = false;
                        s.event4 = false;
                        s.event5 = false;
                        s.event6 = false;
                        s.action3 = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Lovisa Helm</p>');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownlov >= 1 || s.ownlov === undefined) {
                  html('<p class="ulvendorown">Lovisa Helm</p><br>');
                }
                text(' ');
                if (s.ownreb === 0) {
                  text(' ');
                  if (s.event2 === false) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Rebecca Higgs', 'Kymanto', () => {
                        s.event2 = true;
                        s.event1 = false;
                        s.event3 = false;
                        s.event4 = false;
                        s.event5 = false;
                        s.event6 = false;
                        s.action3 = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Rebecca Higgs</p>');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownreb >= 1 || s.ownreb === undefined) {
                  html('<p class="ulvendorown">Rebecca Higgs</p><br>');
                }
                text(' ');
                if (s.ownamel === 0) {
                  text(' ');
                  if (s.event3 === false) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Amelia Stark', 'Kymanto', () => {
                        s.event3 = true;
                        s.event2 = false;
                        s.event1 = false;
                        s.event4 = false;
                        s.event5 = false;
                        s.event6 = false;
                        s.action3 = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Amelia Stark</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.ownamel >= 1 || s.ownamel === undefined) {
                  html('<p class="ulvendorown">Amelia Stark</p>');
                }
              });
              el('div', { class: 'vendorright' }, () => {
                html('<br><center><b>SECOND TIER</b></center><div class="tex10px"><br></div>');
                if (s.ownrach === 0) {
                  text(' ');
                  if (s.event4 === false) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Rachel Stapleton', 'Kymanto', () => {
                        s.event3 = false;
                        s.event2 = false;
                        s.event1 = false;
                        s.event4 = true;
                        s.event5 = false;
                        s.event6 = false;
                        s.action3 = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Rachel Stapleton</p>');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownrach >= 1 || s.ownrach === undefined) {
                  html('<p class="ulvendorown">Rachel Stapleton</p><br>');
                }
                text(' ');
                if (s.ownsofia === 0) {
                  text(' ');
                  if (s.event5 === false) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Sofia Ortega', 'Kymanto', () => {
                        s.event3 = false;
                        s.event2 = false;
                        s.event1 = false;
                        s.event4 = false;
                        s.event5 = true;
                        s.event6 = false;
                        s.action3 = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Sofia Ortega</p>');
                  }
                  html('<br>');
                }
                text(' ');
                if (s.ownsofia >= 1 || s.ownsofia === undefined) {
                  html('<p class="ulvendorown">Sofia Ortega</p><br>');
                }
                text(' ');
                if (s.ownaveril === 0) {
                  text(' ');
                  if (s.event6 === false) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Averil Lewis', 'Kymanto', () => {
                        s.event3 = false;
                        s.event2 = false;
                        s.event1 = false;
                        s.event4 = false;
                        s.event5 = false;
                        s.event6 = true;
                        s.action3 = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Averil Lewis</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.ownaveril >= 1 || s.ownaveril === undefined) {
                  html('<p class="ulvendorown">Averil Lewis</p>');
                }
              });
            });
          }
          text(' ');
          if (s.action11 === true) {
            html(
              ' Kymanto Hall has an old chemical laboratory in the basement, left partly abandoned after a series of failed attempts at creating mind-altering substances used in slave controlling experiments.  <br>' +
                '<br>' +
                " It's fully equipped, however, and still used for producing gunpowder, bombs and recreational drugs. <br>" +
                '<br><strong>Your standing is high enough to grant you access to this facility!</strong><br><br><br>',
            );
            include('Journal');
            text(' ');
            s.quest_cat = 6;
            text(' ');
            s.action11 = false;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action2 === false) {
            text(' ');
            if (s.intalk === true) {
              text(' ');
              if (s.derpic !== true) {
                text(' ');
                image(s.imgpath + 'Interiors/mrderwin.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/mrderwin2.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/kymanto.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action2 === true && s.action3 === false && s.intalk === false) {
            text(' ');
            if (s.nsfw === undefined) {
              text(' ');
              image(s.imgpath + 'Interiors/slaveroom.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action3 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'talktraitpic' }, () => {
                if (s.event1 === true) {
                  text(' ');
                  if (s.nakedinspect !== true) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av1/inter_undies.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av1/inter_undies.png">');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av1/inspect2.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av1/inspect2.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event2 === true) {
                  text(' ');
                  if (s.nakedinspect !== true) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av2/inter_undies.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av2/inter_undies.png">');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av2/inspect2.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av2/inspect2.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event3 === true) {
                  text(' ');
                  if (s.nakedinspect !== true) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av3/inter_undies.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av3/inter_undies.png">');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av3/inspect2.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av3/inspect2.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event4 === true) {
                  text(' ');
                  if (s.nakedinspect !== true) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av8/inter_undies.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av8/inter_undies.png">');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av8/inspect2.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av8/inspect2.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event5 === true) {
                  text(' ');
                  if (s.nakedinspect !== true) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av9/inter_undies.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av9/inter_undies.png">');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av9/inspect2.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av9/inspect2.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.event6 === true) {
                  text(' ');
                  if (s.nakedinspect !== true) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av10/inter_undies.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av10/inter_undies.png">');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Av10/inspect2.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Av10/inspect2.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'picstats' }, () => {
                el('div', { class: 'signvendor' }, () => {
                  if (s.event1 === true) {
                    text('LOVISA');
                    t.cost = 2500;
                  }
                  text(' ');
                  if (s.event2 === true) {
                    text('REBECCA');
                    t.cost = 1200;
                  }
                  text(' ');
                  if (s.event3 === true) {
                    text('AMELIA');
                    t.cost = 2500;
                  }
                  text(' ');
                  if (s.event4 === true) {
                    text('RACHEL');
                    t.cost = 4500;
                  }
                  text(' ');
                  if (s.event5 === true) {
                    text('SOFIA');
                    t.cost = 2500;
                  }
                  text(' ');
                  if (s.event6 === true) {
                    text('AVERIL');
                    t.cost = 3500;
                  }
                });
                if (s.event4 === true || s.event5 === true || s.event6 === true) {
                  text(' ');
                  if (s.disp_kym <= 14) {
                    t.notier = true;
                  }
                  text(' ');
                }
                html('<br>');
                if (s.action6 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    action('Background', () => {
                      s.action = 1;
                      popup('SlaveInfo2');
                    });
                  });
                } else {
                  html('<p class="ulvendorown">Background</p>');
                }
                el('div', { class: 'ulvendor' }, () => {
                  if (s.nakedinspect !== true) {
                    text(' ');
                    link('Inspect body', 'Kymanto', () => {
                      s.nakedinspect = true;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Get dressed', 'Kymanto');
                    text(' ');
                  }
                });
                html('<br><br>');
                el('div', { class: 'padd50left left' }, () => {
                  if (s.event1 === true) {
                    html(
                      '<ul> <li><strong>Age:</strong> 18.</li> <li><strong>WILLPOWER:</strong> Normal.</li> <li><strong>' +
                        'Status:</strong> Slave (common). </li> <li><strong>Cost:</strong> $2,500.</li> </ul>',
                    );
                  }
                  text(' ');
                  if (s.event2 === true) {
                    el('ul', {}, () => {
                      html('<li><strong>Age:</strong> 19.</li><li><strong>WILLPOWER:</strong> High.</li>');
                      el('li', {}, () => {
                        html('<strong>Status:</strong> ');
                        hovertip(
                          'Sentenced to a life-time of slavery due to a very serious crime. At the complete mercy of her new Master.',
                          () => {
                            html('<div class="red">Convict.</div>');
                          },
                        );
                      });
                      html('<li><strong>Cost:</strong> $1,200.</li>');
                    });
                  }
                  text(' ');
                  if (s.event3 === true) {
                    html(
                      '<ul> <li><strong>Age:</strong> 32.</li> <li><strong>WILLPOWER:</strong> Low.</li> <li><strong>' +
                        'Status:</strong> Slave (common). </li> <li><strong>Cost:</strong> $2,500.</li> </ul>',
                    );
                  }
                  text(' ');
                  if (s.event4 === true) {
                    html(
                      '<ul> <li><strong>Age:</strong> 20.</li> <li><strong>WILLPOWER:</strong> Normal.</li> <li><strong>' +
                        'Status:</strong> Slave (common). </li> <li><strong>Cost:</strong> $4,500.</li> </ul>',
                    );
                  }
                  text(' ');
                  if (s.event5 === true) {
                    el('ul', {}, () => {
                      html('<li><strong>Age:</strong> 26.</li><li><strong>WILLPOWER:</strong> High.</li>');
                      el('li', {}, () => {
                        html('<strong>Status:</strong> ');
                        hovertip(
                          'Sentenced to a life-time of slavery due to a very serious crime. At the complete mercy of her new Master.',
                          () => {
                            html('<div class="red">Convict.</div>');
                          },
                        );
                      });
                      html('<li><strong>Cost:</strong> $2,500.</li>');
                    });
                  }
                  text(' ');
                  if (s.event6 === true) {
                    html(
                      '<ul> <li><strong>Age:</strong> 18.</li> <li><strong>WILLPOWER:</strong> Normal.</li> <li><strong>' +
                        'Status:</strong> Slave (common). </li> <li><strong>Cost:</strong> $3,500.</li> </ul>',
                    );
                  }
                });
                html('<br>');
                if (t.notier !== true) {
                  html('<br>');
                }
                text(' ');
                if (s.cash >= t.cost && s.action6 === false && t.okadd === true && t.notier !== true) {
                  el('div', { class: 'ulvendor downbuttonpicstat' }, () => {
                    link('Purchase slave', 'Kymanto', () => {
                      s.action6 = true;
                      s.cash -= t.cost;
                      s.removebutt = true;
                      s.addingslave = true;
                    });
                  });
                }
                text(' ');
                if (s.cash < t.cost && s.action6 === false && t.okadd === true && t.notier !== true) {
                  html('<p class="ulvendorown downbuttonpicstat">insufficient funds!</p>');
                }
                text(' ');
                if (t.okadd !== true && t.notier !== true) {
                  html('<p class="ulvendorown downbuttonpicstat">Purchase Slave</p>');
                }
                text(' ');
                if (t.notier === true) {
                  html(
                    '<center><strong><em>Raise your disposition with <br>Kymanto Hall to purchase this slave!</em>' +
                      '</strong></center>',
                  );
                }
                text(' ');
                if (s.action6 === true) {
                  html('<center><strong><em>Slave added to household!</em></strong><br><br></center>');
                  s.action3 = false;
                  s.action6 = false;
                  s.action15 = false;
                }
              });
            });
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.disp_kym === 1) {
              text(' ');
              include('TalkEngines');
              text(' ');
            }
            text(' ');
            if (
              s.disp_kym >= 2 &&
              s.disp_kym <= 6 &&
              s.action8 === false &&
              s.action10 === false &&
              s.action2 === false
            ) {
              html('<p class="usedpass">Talk to Derwin</p>');
            }
            text(' ');
            if (s.disp_kym === 7) {
              text(' ');
              link('Talk to Derwin', 'QuestRoom', () => {
                s.intalk = true;
                s.questgo = 1;
                s.derpic = true;
              });
              text(' ');
            }
            text(' ');
            if (
              s.disp_kym === 8 &&
              s.action10 === false &&
              s.action8 === false &&
              s.action2 === false &&
              s.wait_kym !== true
            ) {
              text(' ');
              link('Talk to Derwin', 'QuestRoom', () => {
                s.intalk = true;
                s.action9 = true;
                s.questgo = 3;
                s.derpic = true;
              });
              text(' ');
            }
            text(' ');
            if (s.disp_kym === 13 && s.action10 === false && s.action8 === false && s.action2 === false) {
              text(' ');
              link('Talk to Derwin', 'QuestRoom', () => {
                s.questgo = 10;
                s.derpic = true;
              });
              text(' ');
            }
            text(' ');
            if (s.disp_kym === 15 || s.disp_kym === 16) {
              text(' ');
              if (s.action10 === false && s.action8 === false && s.action2 === false) {
                text(' ');
                link('Talk to Derwin', 'QuestRoom', () => {
                  s.questgo = 10;
                  s.derpic = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (
              s.action8 !== true &&
              s.action10 !== true &&
              s.disp_kym >= 2 &&
              s.quest_ellen === 2 &&
              t.ellenhere === true
            ) {
              text(' ');
              link('Regarding forgers', 'M3Scaving', () => {
                s.m3scaving = 10;
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.action8 === true || s.action10 === true) {
              text(' ');
              link('Faction overview', 'Factions', () => {
                s.activefac = 2;
              });
              text(' ');
              if (s.action8 === false) {
                link('View my standing', 'Kymanto', () => {
                  s.action8 = true;
                  s.action10 = false;
                });
              } else {
                html('<p class="usedpass">View my standing</p>');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action2 === true || s.action10 === true || s.action9 === true || s.action8 === true) {
              link('Return', 'Kymanto', () => {
                s.action2 = false;
                s.action3 = false;
                s.action8 = false;
                s.action9 = false;
                s.action10 = false;
                s.event1 = false;
                s.event2 = false;
                s.event3 = false;
                s.intalk = false;
                s.event4 = false;
                s.event5 = false;
                s.event6 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.action10 === false && s.action2 === false && s.action9 === false && s.action8 === false) {
              text(' ');
              if (
                s.action2 === false &&
                s.action10 === false &&
                s.action9 === false &&
                s.intalk === false &&
                s.noslaves !== true
              ) {
                text(' ');
                link('Available slaves', 'Kymanto', () => {
                  s.action2 = true;
                });
                text(' ');
                link('Available transfers', 'Captives');
                text(' ');
              } else {
                html('<p class="usedpass">Available slaves</p><p class="usedpass">Available transfers</p>');
              }
              text(' ');
              if (s.action2 === false && s.action10 === false && s.action9 === false && s.intalk === false) {
                link('Status and titles', 'Kymanto', () => {
                  s.action10 = true;
                });
              } else {
                html('<p class="usedpass">View status</p>');
              }
              text(' ');
              if (s.disp_kym === 2) {
                link('Pick up satchel', 'Kymanto', () => {
                  s.disp_kym = 3;
                  s.intalk = true;
                  s.mq = 4;
                });
              }
              text(' ');
              if (s.quest_cat === 5 && s.disp_kym >= 8) {
                text(' ');
                link('Access laboratory', 'Kymanto', () => {
                  s.action11 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.quest_aria >= 2 && t.ariahere === true && s.quest_aria <= 9) {
                text(' ');
                link('Review Aria', 'MScaving', () => {
                  s.mscaving = 42;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
            }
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
  delete s.addingslave;
  delete s.nakedinspect;
}
