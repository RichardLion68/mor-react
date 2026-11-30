// Migrated from Twine passage "Golden" (tags: no-transition gray).
import { action, el, goto, html, image, include, link, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'Golden', tags: ['no-transition', 'gray'] };

export default function p_Golden() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 89;
          s.inside = true;
          s.noshow = true;
          t.nostuff = true;
          if (s.ver >= 10830 && s.gonnadragon === true) {
            text(' ');
            include('IniTop');
            text(' ');
            if (s.action1 === true && s.goldattcheck === undefined) {
              if (t.npc.traitatt >= 93) {
                t.npc.traitatt -= 1;
                s.goldattcheck = true;
              }
            }
            text(' ');
          }
          if (s.slave1state >= 1 && s.agedays === 0) {
            text(' ');
            t.okbirth = true;
            text(' ');
            t.birthid = s.girlid;
            text(' ');
            t.birthgirl = s.girlname;
            text(' ');
            t.birthgirls = s.girlnames;
            text(' ');
            t.age = s.age;
            text(' ');
            t.daysa = s.daysa;
            text(' ');
            t.days = s.daysa;
            text(' ');
            t.happiness = s.happiness;
            text(' ');
            t.scarefactor = s.scarefactor;
            text(' ');
            t.avbirth = true;
            text(' ');
            t.willpower = s.willpower;
            text(' ');
          }
          if (s.slave2state >= 1 && s.avIn_agedays === 0) {
            text(' ');
            t.okbirth = true;
            text(' ');
            if (t.avbirth === true) {
              text(' ');
              t.avIn_birthid = s.avIn_girlid;
              text(' ');
              t.avIn_birthgirl = s.avIn_girlname;
              text(' ');
              t.twobirth = true;
              text(' ');
            } else {
              text(' ');
              t.birthid = s.avIn_girlid;
              text(' ');
              t.birthgirl = s.avIn_girlname;
              text(' ');
              t.birthgirls = s.avIn_girlnames;
              text(' ');
              t.age = s.avIn_age;
              text(' ');
              t.daysa = s.avIn_daysa;
              text(' ');
              t.happiness = s.avIn_happiness;
              text(' ');
              t.scarefactor = s.avIn_scarefactor;
              text(' ');
              t.willpower = s.avIn_willpower;
              text(' ');
            }
            text(' ');
          }
          t.dine = true;
          if (
            s.av_wear === 'formal' ||
            s.av_wear === 'formal2' ||
            s.av_wear === 'eden' ||
            s.age <= 17 ||
            (s.girlid === 56 && s.av_wear === 'casual') ||
            s.credit >= 500000
          ) {
            t.ok1 = true;
          }
          if (s.slave1state >= 1) {
            text(' ');
            if (t.ok1 === true) {
              t.dine = true;
            } else {
              t.dine = false;
              t.noav1 = true;
            }
            text(' ');
          }
          if (s.avIn_wear === 'formal' || s.avIn_wear === 'formal2' || s.avIn_wear === 'eden') {
            t.ok2 = true;
          }
          if (s.slave2state >= 1) {
            text(' ');
            if (t.ok2 === true) {
              t.dine = true;
            } else {
              t.dine = false;
              t.noav2 = true;
            }
            text(' ');
          }
          if (s.slave1state <= 0 && s.slave2state <= 0) {
            t.nodate = true;
            t.dine = false;
          }
          html('<div class="headsign">THE GOLDEN DRAGON</div>');
          if (s.action === 0 && s.intalk !== true) {
            html(
              " You step into the opulent halls of The Golden Dragon, one of Crystal Hills' most renowned restaurants. Its thick wall-hangings, oriental carpets and clothed tables remind the visitor of an old 19th-century European establishment; a world so different from the rest of Ikaanos. The same goes for the neatly dressed waiters who run between tables with wine bottles and refreshments, diligently serving the upper-classes of Ikaanos. <br>" +
                '<br>',
            );
            if (s.ver >= 10830) {
              text(' ');
              if (s.sawdragon === undefined) {
                html(
                  '<br><br><center> <div class="blink_me"> <strong>New Events &amp; Activities Location added!</strong>' +
                    ' </div> </center>',
                );
                s.sawdragon = true;
              }
              text(' ');
            } else {
              html('<center><strong>TABLE COMPANIONS</strong></center><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft ulvendor' }, () => {
                  if (s.avatars >= 1 && s.busy <= 0 && s.bondage <= 0 && s.avatarunc !== true) {
                    text(' ');
                    if (s.slave1state !== 1) {
                      link(
                        () => show('' + s.girlname, '""+$girlname'),
                        'Golden',
                        () => {
                          s.slave1state = 1;
                        },
                      );
                    } else {
                      el('p', { class: 'ulvendoriown' }, () => {
                        show(s.girlname, '$girlname');
                      });
                    }
                    html('<br>');
                    el('center', {}, () => {
                      html('<strong>DRESS:</strong> ');
                      if (t.ok1 !== true) {
                        html('<div class="red">Unacceptable!</div>');
                      } else {
                        html('<div class="green">Adequate!</div>');
                      }
                    });
                  } else {
                    html('<p class="ulvendorown">UNAVAILABLE</p>');
                  }
                });
                el('div', { class: 'vendorleft ulvendor' }, () => {
                  if (s.avatars >= 2 && s.avIn_busy <= 0 && s.avIn_bondage <= 0 && s.avIn_avatarunc !== true) {
                    text(' ');
                    if (s.slave2state !== 1) {
                      link(
                        () => show('' + s.avIn_girlname, '""+$avIn_girlname'),
                        'Golden',
                        () => {
                          s.slave2state = 1;
                        },
                      );
                    } else {
                      el('p', { class: 'ulvendoriown' }, () => {
                        show(s.avIn_girlname, '$avIn_girlname');
                      });
                    }
                    html('<br>');
                    el('center', {}, () => {
                      html('<strong>DRESS:</strong> ');
                      if (t.ok2 !== true) {
                        html('<div class="red">Unacceptable!</div>');
                      } else {
                        html('<div class="green">Adequate!</div>');
                      }
                    });
                  } else {
                    html('<p class="ulvendorown">UNAVAILABLE</p>');
                  }
                });
              });
              html('<br><br>');
              if (s.slave1state >= 1 || s.slave2state >= 1) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Continue', 'Golden', () => {
                    s.action = 1;
                  });
                });
              } else {
                html('<p class="ulsmallused">Continue</p>');
              }
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.action === 1 && s.action1 !== true && s.intalk !== true && s.action14 !== true) {
            text(' ');
            s.action = 2;
            text(' ');
            t.ran = random(1, 5);
            text(' ');
            t.ran2 = random(1, 5);
            text(' ');
            if (t.dine === true) {
              text(' ');
              if (s.days <= 1931) {
                html(' <strong>Chief Host DuPont:</strong> ');
              } else {
                html(' <strong>Chief Host Fournier:</strong> ');
              }
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.credit >= 3000 || s.arenascore >= 40) {
                  text(' ');
                  if (t.ran === 1) {
                    text('Mr. ');
                    show(s.pcLastName, '$pcLastName');
                    text(', how nice to see you. ');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('How wonderful to see you, ');
                    if (s.aca_work >= 1) {
                      text('Professor');
                    } else {
                      text('Mr.');
                    }
                    text(' ');
                    show(s.pcLastName, '$pcLastName');
                    text('. Welcome. Please make yourself at home.');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    if (s.aca_work >= 1) {
                      text('Professor');
                    } else {
                      text('Mr.');
                    }
                    text(' ');
                    show(s.pcFirstName, '$pcFirstName');
                    text('. How kind of you to bless us with your presence. How may I help you?');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('Welcome ');
                    if (s.aca_work >= 1) {
                      text('Professor');
                    } else {
                      text('Mr.');
                    }
                    text(' ');
                    show(s.pcFirstName, '$pcFirstName');
                    text('. How can I be of service?');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text('Oh, dear ');
                    if (s.aca_work >= 1) {
                      text('Professor');
                    } else {
                      text('Mr.');
                    }
                    text(' ');
                    show(s.pcFirstName, '$pcFirstName');
                    text('. How wonderful to see you again. ');
                    if (s.arenascore >= 40) {
                      text(
                        "I see you survived that last fight at the arena in one piece. Wouldn't expect anything else.",
                      );
                    }
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran === 1) {
                    text('Yes, how may I help you, Sir?');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Welcome to The Golden Dragon. How can I help you?');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text('Welcome, Sir. How can I help you?');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('Ah, Sir. How may I help you?');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text('Welcome, Mr...? Ah, ');
                    show(s.pcLastName, '$pcLastName');
                    text('. How can I help you?');
                  }
                  text(' ');
                }
                text(' ');
                if (s.slave1state >= 1 || s.slave2state >= 1) {
                  text(' ');
                  if (t.ran === 1) {
                    text('A table for ');
                    if (s.slave1state >= 1 && s.slave2state >= 1) {
                      text('three');
                    } else {
                      text('two');
                    }
                    text('?');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('A table for you and your company?');
                    if (s.slave1state >= 1 && s.av_wear === 'eden') {
                      text(' By the way, what a lovely dress, madam ');
                      if (s.girlid === 11 && s.quest_aria >= 25) {
                        text('chancellor');
                      }
                      text(' (Smile). ');
                      t.infy = true;
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text('I guess you want a table for ');
                    if (s.slave1state >= 1 && s.slave2state >= 1) {
                      text('three');
                    } else {
                      text('two');
                    }
                    text('? ');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('A table for you and your fine company, I assume?');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text("I'll arrange a table for ");
                    if (s.slave1state >= 1 && s.slave2state >= 1) {
                      text('three');
                    } else {
                      text('two');
                    }
                    text(' right away.');
                  }
                  text(' ');
                }
                text(' ');
              });
              text('  ');
            }
            text(' ');
            if (t.infy === true) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(
                ' Eden Gown outshines everyone at The Golden Dragon tonight, which raises your <strong>' +
                  'Influence</strong> with five points!',
              );
              s.credit += 5;
              text(' ');
            }
            text(' ');
            if (t.dine !== true) {
              html(
                " <em>I'm sorry, Sir, but this place requires its guests to wear formal clothes.</em><br><br>" +
                  ' He points arrogantly at  ',
              );
              if (t.noav1 === true && t.noav2 !== true) {
                show(s.girlnames, '$girlnames');
                text(' ');
                if (s.av_wear !== 'lace' && s.av_wear !== 'string') {
                  text('scruffy-looking');
                } else {
                  text('vulgar');
                }
                html(
                  ' apparel.<br><br><strong>You need to dress your girl in either a <em>' +
                    'New Eden, Loin or Wrap dress</em> if you want to dine at The Golden Dragon.</strong> ',
                );
              }
              text(' ');
              if (t.noav1 === true && t.noav2 === true) {
                show(s.girlname, '$girlname');
                text(' and ');
                show(s.avIn_girlname, '$avIn_girlname');
                html(
                  '.<br><br><strong>You need to dress your girls in either a <em>New Eden, Loin or Wrap dress</em>' +
                    ' if you want to dine at The Golden Dragon.</strong>',
                );
              }
              text('  ');
              if (t.noav1 !== true && t.noav2 === true) {
                show(s.avIn_girlname, '$avIn_girlname');
                html(
                  '.<br><br><strong>You need to dress your girl in either a <em>New Eden, Loin or Wrap dress</em>' +
                    ' if you want to dine at The Golden Dragon.</strong>',
                );
              }
              text('  ');
            }
            text(' ');
          }
          text(' ');
          if (s.intalk === true) {
            text(' ');
            include('GoldenTexts');
            text(' ');
          }
          text(' ');
          if (s.action14 === true) {
            text(' ');
            include('GoldenTexts');
            text(' ');
            s.action14 = false;
            text(' ');
          }
          text(' ');
          if (s.action1 === true && s.golden === undefined) {
            t.remcash = s.cash;
            if (s.action1b === true) {
              t.remcash -= 10;
            }
            if (s.action2b === true) {
              t.remcash -= 150;
            }
            if (s.action3b === true) {
              t.remcash -= 50;
            }
            if (s.action5b === true) {
              t.remcash -= 250;
            }
            if (s.action6b === true) {
              t.remcash -= 70;
            }
            el('center', {}, () => {
              text(
                'A dinner at The Golden Dragon can take anywhere from one to four hours, depending on your order and chosen activities for ',
              );
              if (s.daycount >= 180 || s.daycount <= 50) {
                text('tonight');
              } else {
                text('today');
              }
              text('.');
            });
            html('<br><br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (t.remcash >= 10) {
                  text(' ');
                  if (s.action1b !== true) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Sodas ($10)', 'Golden', () => {
                        s.action1b = true;
                      });
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.action1b === true) {
                  html('<p class="ulvendoriown">Sodas ($10)</p>');
                }
                text(' ');
                if (t.remcash <= 9) {
                  html('<p class="ulvendorown">Sodas ($10)</p>');
                }
                html('<br>');
                if (t.remcash >= 150) {
                  text(' ');
                  if (s.action2b !== true) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Wine ($150)', 'Golden', () => {
                        s.action2b = true;
                      });
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.action2b === true) {
                  html('<p class="ulvendoriown">Wine ($150)</p>');
                }
                text(' ');
                if (t.remcash <= 149 && s.action2b !== true) {
                  html('<p class="ulvendorown">Wine ($150)</p>');
                }
                html('<br>');
                if (t.remcash >= 50) {
                  text(' ');
                  if (s.action3b !== true) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Starter ($50)', 'Golden', () => {
                        s.action3b = true;
                      });
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.action3b === true) {
                  html('<p class="ulvendoriown">Starter ($50)</p>');
                }
                text(' ');
                if (t.remcash <= 49) {
                  html('<p class="ulvendorown">Starter ($50)</p>');
                }
              });
              el('div', { class: 'vendorleft' }, () => {
                if (s.slave1state >= 1 || s.slave2state >= 1) {
                  text(' ');
                  if (s.action4b !== true) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Act rude', 'Golden', () => {
                        s.action4b = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Act rude</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulvendorown">Act rude</p>');
                }
                html('<br>');
                if (t.remcash >= 250) {
                  text(' ');
                  if (s.action5b !== true) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Main dish ($250)', 'Golden', () => {
                        s.action5b = true;
                      });
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.action5b === true) {
                  html('<p class="ulvendoriown">Main dish ($250)</p>');
                }
                text(' ');
                if (t.remcash <= 199 && s.action5b !== true) {
                  html('<p class="ulvendorown">Main dish ($250)</p>');
                }
                html('<br>');
                if (t.remcash >= 70) {
                  text(' ');
                  if (s.action6b !== true) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Dessert ($70)', 'Golden', () => {
                        s.action6b = true;
                      });
                    });
                  }
                  text(' ');
                }
                text(' ');
                if (s.action6b === true) {
                  html('<p class="ulvendoriown">Dessert ($70)</p>');
                }
                text(' ');
                if (t.remcash <= 199 && s.action6b !== true) {
                  html('<p class="ulvendorown">Dessert ($70)</p>');
                }
                html('<br><br>');
              });
            });
            if (s.action1b === true || s.action2b === true) {
              t.drinks = true;
            }
            el('div', { class: 'storybottom padd10left' }, () => {
              el('div', { class: 'ulsmall' }, () => {
                link('Reset', 'Golden', () => {
                  s.action1b = false;
                  s.action2b = false;
                  s.action3b = false;
                  s.action4b = false;
                  s.action5b = false;
                  s.action6b = false;
                });
              });
              if (s.action5b === true && t.drinks === true) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Start', 'Golden', () => {
                    s.golden = 1;
                  });
                });
              } else {
                html('<p class="ulsmallused">Start</p>');
              }
            });
          }
          text(' ');
          if (s.golden === 1) {
            text(' ');
            t.nogo = true;
            text(' ');
            if (s.action2b === true && s.drunk <= 1) {
              s.drunk += 2;
            }
            text(' ');
            include('GoldenTexts');
            text(' ');
          }
          text(' ');
          include('WeatherTimeEffect');
          text(' ');
          include('Checker');
        });
        el('div', { class: 'pic' }, () => {
          if (s.intalk !== true) {
            text(' ');
            image(s.imgpath + 'Interiors/dragon.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Interiors/dragontalk.jpg');
            text(' ');
          }
          text(' ');
          if (s.action1 === true && s.golden === 1) {
            el('div', { class: 'dinebox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'tellbox' }, () => {
                  if (s.slave1state >= 1) {
                    html('<div class="tex10px"><br></div>');
                    el('div', { class: 'signvendor' }, () => {
                      show(s.girlname, '$girlname');
                    });
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'troopboxb scale50' }, () => {
                        t.call = 1;
                        t.raanaLaraCallPicOwner = setup.raanaAppearancePortraitOwnerV16171(s.npc, s.girlid, s.girlname);
                        t.raanaLaraCallPicOwner = setup.raanaAppearancePortraitOwnerV16171(
                          s.npc,
                          s.avIn_girlid,
                          s.avIn_girlname,
                        );
                        include('CallPic');
                        delete t.raanaLaraCallPicOwner;
                        delete t.raanaLaraCallPicOwner;
                      });
                      el('div', { class: 'troopbox2 tex12px' }, () => {
                        html('<strong>HAPPINESS</strong><br>');
                        show(s.happiness, '$happiness');
                        html('<br><div class="tex8px"><br></div><strong>FULLNESS</strong><br>');
                        show(s.hunger, '$hunger');
                        html('/100 <br><br><div class="tex8px"><br></div>');
                        if (s.goldwine !== 1 && s.goldwine !== 2) {
                          html('<div class="green">SOBER</div>');
                        }
                        text(' ');
                        if (s.goldwine === 1) {
                          html(' <strong>TIPSY</strong> ');
                        }
                        text(' ');
                        if (s.goldwine >= 2) {
                          html('<div class="red">DRUNK</div>');
                        }
                      });
                    });
                  }
                });
                el('div', { class: 'tellbox' }, () => {
                  if (s.slave2state >= 1) {
                    html('<div class="tex10px"><br></div>');
                    el('div', { class: 'signvendor' }, () => {
                      show(s.avIn_girlname, '$avIn_girlname');
                    });
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'troopboxb scale50' }, () => {
                        t.call = 2;
                        include('CallPic');
                      });
                      el('div', { class: 'troopbox2 tex12px' }, () => {
                        html('<strong>HAPPINESS</strong><br>');
                        show(s.avIn_happiness, '$avIn_happiness');
                        html('<br><div class="tex8px"><br></div><strong>FULLNESS</strong><br>');
                        show(s.avIn_hunger, '$avIn_hunger');
                        html('/100 <br><br><div class="tex8px"><br></div>');
                        if (s.goldwine !== 1 && s.goldwine !== 2) {
                          html('<div class="green">SOBER</div>');
                        }
                        text(' ');
                        if (s.goldwine === 1) {
                          html(' <strong>TIPSY</strong> ');
                        }
                        text(' ');
                        if (s.goldwine >= 2) {
                          html('<div class="red">DRUNK</div>');
                        }
                      });
                    });
                  }
                });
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
            if (s.golden === undefined && s.intalk !== true) {
              text(' ');
              if (s.action1 !== true && t.dine === true && t.nodate !== true && s.action >= 1) {
                link('Dine!', 'Golden', () => {
                  s.action1 = true;
                });
              } else {
                html('<p class="usedpass">Dine</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.round === 1 && s.donebad !== true) {
              text(' ');
              link('Main course', 'Golden', () => {
                s.round = 2;
                s.event = 0;
                s.action7b = false;
                s.action8b = false;
              });
              text(' ');
            }
            text(' ');
            if (s.action4b === true && s.donebad === true) {
              link('Continue', 'Golden', () => {
                s.saybad = true;
              });
            }
            text(' ');
            if (s.round === 2 && s.action4b === true && s.donebad2 === true) {
              text(' ');
              link('Continue', 'Golden', () => {
                s.event6 = true;
                s.donebad2 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.round === 2 && s.donebad !== true && s.donebad2 !== true) {
              text(' ');
              if (s.action6b === true) {
                link('Bring in desserts', 'Golden', () => {
                  s.round = 3;
                  s.event = 0;
                  s.action7b = false;
                  s.action8b = false;
                });
                text(' ');
              } else {
                text(' ');
                action('End dinner', () => {
                  text(' ');
                  goto('Golden');
                  text(' ');
                  s.round = 0;
                  text(' ');
                  delete s.donebad;
                  text(' ');
                  delete s.donebad2;
                  text(' ');
                  delete s.saybad;
                  text(' ');
                  delete s.socbad;
                  text(' ');
                  delete s.socgood;
                  text(' ');
                  delete s.failedsoc;
                  text(' ');
                  delete s.sucsoc;
                  text(' ');
                  delete s.goldwine;
                  text(' ');
                  delete s.lovmark;
                  text(' ');
                  s.action1 = false;
                  text(' ');
                  s.golden = 2;
                  text(' ');
                  s.event = 0;
                  text(' ');
                  s.action14 = true;
                  text(' ');
                  s.action5b = false;
                  text(' ');
                  if (s.ver >= 10830) {
                    text(' ');
                    include('ResetAllValues');
                    text(' ');
                  }
                  text(' ');
                });
                text(' ');
              }
              text(' ');
              if (s.round === 2 && s.goldwine === 1) {
                text(' ');
                if (s.cash >= 150) {
                  link('More wine ($150)', 'Golden', () => {
                    s.event = 4;
                    s.cash -= 150;
                    s.goldwine += 1;
                    s.drunk += 2;
                  });
                } else {
                  html('<p class="usedpass">More wine ($150)</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.round === 3) {
              text(' ');
              action('End dinner', () => {
                text(' ');
                goto('Golden');
                text(' ');
                s.round = 0;
                text(' ');
                delete s.donebad;
                text(' ');
                delete s.donebad2;
                text(' ');
                delete s.saybad;
                text(' ');
                delete s.socbad;
                text(' ');
                delete s.socgood;
                text(' ');
                delete s.failedsoc;
                text(' ');
                delete s.sucsoc;
                text(' ');
                delete s.goldwine;
                text(' ');
                delete s.lovmark;
                text(' ');
                s.action1 = false;
                text(' ');
                s.golden = 2;
                text(' ');
                s.event = 0;
                text(' ');
                s.action14 = true;
                text(' ');
                s.action5b = false;
                text(' ');
                if (s.ver >= 10830) {
                  text(' ');
                  include('ResetAllValues');
                  text(' ');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.intalk === true) {
              text(' ');
              if (s.action11b !== true) {
                link('Need any help?', 'Golden', () => {
                  s.action11 = true;
                  s.action12 = false;
                  s.action12b = false;
                });
              } else {
                html('<p class="usedpass">Need any help?</p>');
              }
              text(' ');
              if (s.action12b !== true) {
                link('Need performers?', 'Golden', () => {
                  s.action12 = true;
                  s.action11 = false;
                  s.action11b = false;
                });
              } else {
                html('<p class="usedpass">Need performers?</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.gonnadragon !== true && s.intalk !== true && s.oldone4 === 5 && s.daycount >= 178) {
              text(' ');
              link("Professor Wolf's invitation", 'MScaving', () => {
                s.mscaving = 68;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.gonnadragon !== true && s.intalk !== true && s.oldone4 === 10 && s.daycount >= 178) {
              text(' ');
              link("Professor Wolf's table", 'MScaving', () => {
                s.mscaving = 71;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.gonnadragon !== true && s.intalk !== true && s.oldone4 === 12 && s.daycount >= 178) {
              text(' ');
              link("Professor Wolf's table", 'MScaving', () => {
                s.mscaving = 73;
                s.adpos = 0;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.round >= 1 && s.action4b !== true) {
              text(' ');
              if (s.round <= 1 && s.procbirth === undefined && t.okbirth === true && s.action4b !== true) {
                text(' ');
                link('Proclaim birthday', 'Golden', () => {
                  s.procbirth = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.action7b !== true && s.round <= 2) {
                link('Socialize', 'Golden', () => {
                  s.action7b = true;
                  s.event = 1;
                });
              } else {
                html('<p class="usedpass">Socialize</p>');
              }
              text(' ');
              if (s.round <= 1) {
                text(' ');
                if (s.action8b !== true && s.action7b === true) {
                  link('Tell a joke', 'Golden', () => {
                    s.action8b = true;
                    s.event = 2;
                  });
                } else {
                  html('<p class="usedpass">Tell a joke</p>');
                }
                text(' ');
              }
              text(' ');
              if (
                s.round === 2 &&
                s.goldwine >= 2 &&
                s.gonnadragon === true &&
                (t.npc.girlid <= 17 || t.npc.girlid === 51 || t.npc.girlid === 54 || t.npc.girlid === 56)
              ) {
                text(' ');
                if (s.action10b !== true) {
                  link('Personal question', 'Golden', () => {
                    s.event = 2;
                    s.action10b = true;
                  });
                } else {
                  html('<p class="usedpassfull">Personal question</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.action9b === true) {
                html('<p class="usedpassfull">Declare love</p>');
              } else {
                text(' ');
                if (s.action9b !== true && s.action7b === true && t.blocksex !== true && t.npc.mychild !== true) {
                  link('Declare love', 'Golden', () => {
                    s.action9b = true;
                    s.event = 3;
                  });
                } else {
                  html('<p class="usedpass">Declare love</p>');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.round <= 0) {
              text(' ');
              if (s.action1 !== true) {
                text(' ');
                if (s.intalk !== true) {
                  text(' ');
                  if (s.gonnadragon === true && s.ver >= 10830) {
                    text(' ');
                    link('Return home', 'EventEngine', () => {
                      s.action = 0;
                      s.break = true;
                      s.music = 1;
                    });
                    text(' ');
                    t.notalke = true;
                    text(' ');
                  }
                  text(' ');
                  if (t.notalke !== true) {
                    text(' ');
                    link('Talk to owner', 'Golden', () => {
                      s.intalk = true;
                    });
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  link('End conversation', 'Golden', () => {
                    s.intalk = false;
                    s.event5 = false;
                    s.action11 = false;
                    s.action12 = false;
                    s.action12b = false;
                    s.action11b = false;
                  });
                  text(' ');
                }
                text(' ');
              } else {
                html('<p class="usedpass">Talk to owner</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.gonnadragon === true && s.golden === undefined && t.notalke !== true) {
              text(' ');
              link('Return home', 'EventEngine', () => {
                s.action = 0;
                s.break = true;
                s.music = 1;
              });
              text(' ');
              t.notalke = true;
              text(' ');
            }
            text(' ');
            if (s.gonnadragon !== true && s.quest_smr === 26 && s.daycount >= 159) {
              text(' ');
              link("Arizona's table", 'M3Scaving', () => {
                s.m3scaving = 23;
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.gonnadragon !== true && s.quest_bro === 52 && s.daycount >= 167) {
              text(' ');
              link("Iryna's table", 'M4Scaving', () => {
                s.m4scaving = 29;
                s.adpos = 0;
              });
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
        if (s.procbirth === 1) {
          text(' ');
          s.procbirth = 2;
          text(' ');
        }
      });
    });
  });
}
