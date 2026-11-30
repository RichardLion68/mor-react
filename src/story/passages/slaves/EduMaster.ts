// Migrated from Twine passage "EduMaster" (tags: gray no-transition).
import { el, html, image, imageLink, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'EduMaster', tags: ['gray', 'no-transition'] };

export default function p_EduMaster() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.checkbusy = true;
          include('BusyEngine');
          delete s.checkbusy;
          s.inside = true;
          s.interacting = true;
          if (s.tired === true && s.stampoints <= 49) {
            t.tired = true;
          }
          if (s.testfire === true && s.testsound === true) {
            text(' ');
            s.firerange = true;
            text(' ');
            delete s.testfire;
            delete s.testsound;
            text(' ');
          }
          html('<div class="headsign">TRAINING &amp; EDUCATION</div>');
          if (s.action1 === false) {
            html(
              " Apart from gaining experience after completing adventures and combat, you're able to train specific Skills and ATTRIBUTES at your home. <br>" +
                '<br><b>Basic training</b>' +
                ' involves skills and attributes that only require repetitive practice to increase. <br><br><b>' +
                'Advanced training</b>' +
                ' involves skills and attributes that require more versatile materials - like books, chemicals, or other expensive equipment. ',
            );
            s.action1 = true;
            text(' ');
          }
          text(' ');
          if (s.trained >= 2) {
            html(
              '<br><br><center><h3>You cannot improve yourself any more today!<br> Try again tomorrow.</h3>' +
                '</center>',
            );
          }
          text(' ');
          if (t.tired === true && s.action2 === true && s.trained <= 1 && s.event === 0) {
            html(
              "<center><br><br><strong>You're too tired to engage in physical exercises right now!</strong>" +
                '</center>',
            );
          }
          text(' ');
          if (s.action2 === true || s.action3 === true) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (s.trained <= 1) {
                  text(' ');
                  if (s.event1 === true) {
                    t.tempev = s.event;
                    s.event = 0;
                  }
                  text(' ');
                  if (s.action2 === true) {
                    text(' ');
                    if (s.event !== 1 && t.tired !== true && s.trained <= 1) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Strength', 'EduMaster', () => {
                          s.event = 1;
                          s.event1 = false;
                          s.event2 = false;
                          s.event1b = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.event5 = false;
                          s.event5b = false;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 1) {
                      html('<p class="ulvendorown">Strength</p>');
                    }
                    html('<br>');
                    if (s.event !== 2 && s.trained <= 1 && t.tired !== true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Stamina', 'EduMaster', () => {
                          s.event = 2;
                          s.event1 = false;
                          s.event1b = false;
                          s.event2 = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.event5 = false;
                          s.event5b = false;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 2) {
                      html('<p class="ulvendorown">Stamina</p>');
                    }
                    html('<br>');
                    if (s.event !== 3 && s.trained <= 1 && t.tired !== true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Dexterity', 'EduMaster', () => {
                          s.event = 3;
                          s.event1 = false;
                          s.event1b = false;
                          s.event2 = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.event5 = false;
                          s.event5b = false;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 3) {
                      html('<p class="ulvendorown">Dexterity</p>');
                    }
                    html('<br>');
                    if (s.event !== 4 && s.trained <= 1 && t.tired !== true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Melee combat', 'EduMaster', () => {
                          s.event = 4;
                          s.event1 = false;
                          s.event1b = false;
                          s.event2 = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.event5 = false;
                          s.event5b = false;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 4) {
                      html('<p class="ulvendorown">Melee combat</p>');
                    }
                    html('<br>');
                    if (s.event !== 5 && s.trained <= 1 && t.tired !== true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Ranged combat', 'EduMaster', () => {
                          s.event = 5;
                          s.event1 = false;
                          s.event1b = false;
                          s.event2 = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.testfire = true;
                          s.event5 = false;
                          s.event5b = false;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 5) {
                      html('<p class="ulvendorown">Ranged combat</p>');
                    }
                    text('  ');
                  }
                  text(' ');
                  if (s.action3 === true) {
                    text(' ');
                    if (s.event !== 7 && s.trained <= 1) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Academics', 'EduMaster', () => {
                          s.event = 7;
                          s.event1 = false;
                          s.event1b = false;
                          s.event2 = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.action = 0;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 7) {
                      html('<p class="ulvendorown">Academics</p>');
                    }
                    html('<br>');
                    if (s.event !== 8 && s.trained <= 1) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Medicine', 'EduMaster', () => {
                          s.event = 8;
                          s.event1 = false;
                          s.event1b = false;
                          s.event2 = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.action = 0;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 8) {
                      html('<p class="ulvendorown">Medicine</p>');
                    }
                    html('<br>');
                    if (s.event !== 9 && s.trained <= 1) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Science', 'EduMaster', () => {
                          s.event = 9;
                          s.event1 = false;
                          s.event1b = false;
                          s.event2 = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.action = 0;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 9) {
                      html('<p class="ulvendorown">Science</p>');
                    }
                    html('<br>');
                    if (s.event !== 10 && s.trained <= 1) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Persuade', 'EduMaster', () => {
                          s.event = 10;
                          s.event1 = false;
                          s.event1b = false;
                          s.event2 = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.action = 0;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 10) {
                      html('<p class="ulvendorown">Persuade</p>');
                    }
                    html('<br>');
                    if (s.event !== 11 && s.trained <= 1) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('BDSM', 'EduMaster', () => {
                          s.event = 11;
                          s.event1 = false;
                          s.event1b = false;
                          s.event2 = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.action = 0;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 11) {
                      html('<p class="ulvendorown">BDSM</p>');
                    }
                    text('  ');
                  }
                  text('  ');
                }
              });
              el('div', { class: 'vendorright' }, () => {
                if (s.action3 === true) {
                  text(' ');
                  if (s.trained <= 1) {
                    text(' ');
                    if (s.event !== 12 && s.trained <= 1) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Crafting', 'EduMaster', () => {
                          s.event = 12;
                          s.event1 = false;
                          s.event1b = false;
                          s.event2 = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.action = 0;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 12) {
                      html('<p class="ulvendorown">Crafting</p>');
                    }
                    html('<br>');
                    if (s.event !== 13 && s.trained <= 1 && s.ownkessian >= 2) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Occult', 'EduMaster', () => {
                          s.event = 13;
                          s.event1 = false;
                          s.event1b = false;
                          s.event2 = false;
                          s.event2b = false;
                          s.event3 = false;
                          s.event3b = false;
                          s.action = 0;
                        });
                      });
                    }
                    text(' ');
                    if (s.event === 13) {
                      html('<p class="ulvendorown">Occult</p>');
                    }
                    text(' ');
                    if (s.raanaLaraBooksV1698 !== undefined) {
                      html('<br>');
                      el('div', { class: 'ulvendor' }, () => {
                        link('Rare books', 'RaanaLaraBooksV1698');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                }
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.trained <= 1) {
            text(' ');
            if (s.event1 === true) {
              s.event = t.tempev;
            }
            text(' ');
          }
          if (s.event === 0) {
            text(' ');
            image(s.imgpath + 'Player/1.jpg');
            text(' ');
          }
          text(' ');
          if (s.action2 === true && s.event >= 1) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'talktraitpic' }, () => {
                html('<div class="tex19px"><br></div>');
                if (s.event <= 3) {
                  html('<div class="signvendor">WORKOUT</div>');
                }
                text(' ');
                if (s.event >= 4) {
                  html('<div class="signvendor">COMBAT PRACTICE</div>');
                }
                el('div', { class: 'tex14px padd10side' }, () => {
                  include('EduMasterText');
                });
              });
              el('div', { class: 'picstats' }, () => {
                if (s.busy === 0 || s.dayblock === 999 || s.daycount <= 89 || s.dayblock === 5 || s.dayblock === 12) {
                  t.okw = true;
                }
                if (
                  s.w_busy === 0 ||
                  s.w_dayblock === 999 ||
                  s.w_daycount <= 89 ||
                  s.w_dayblock === 5 ||
                  s.w_dayblock === 12
                ) {
                  t.okwi = true;
                }
                if (
                  s.dayblock >= 1 &&
                  s.dayblock !== 999 &&
                  s.daycount >= 90 &&
                  s.daycount <= 160 &&
                  s.dayblock !== 5 &&
                  s.dayblock !== 12
                ) {
                  t.okw = false;
                }
                if (
                  s.w_dayblock >= 1 &&
                  s.w_dayblock !== 999 &&
                  s.w_daycount >= 90 &&
                  s.w_daycount <= 160 &&
                  s.w_dayblock !== 5 &&
                  s.w_dayblock !== 12
                ) {
                  t.okwi = false;
                }
                html('<div class="signvendor"><strong>OPTIONS</strong></div><br>');
                if (s.action12 === false) {
                  text(' ');
                  if (s.event1 === false && s.action2 === true && s.event !== 0) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Start!', 'EduMaster', () => {
                        s.event1 = true;
                        s.trained += 1;
                        s.testsound = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Start!</p>');
                  }
                  text(' ');
                  if (
                    s.event2 === false &&
                    s.action2 === true &&
                    s.avatars >= 1 &&
                    s.avatarunc === false &&
                    s.event !== 0 &&
                    s.bondage <= 0 &&
                    s.tempstamina >= 12 &&
                    t.okw === true &&
                    s.avatars >= 1
                  ) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('include slave', 'EduMaster', () => {
                        s.event2 = true;
                        s.action2 = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">include slave</p>');
                  }
                  text(' ');
                  if (
                    s.event5 === false &&
                    s.action2 === true &&
                    s.hwife >= 1 &&
                    s.w_avatarunc === false &&
                    s.event !== 0 &&
                    s.w_bondage <= 0 &&
                    s.w_tempstamina >= 12 &&
                    t.okwi === true
                  ) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('include wife', 'EduMaster', () => {
                        s.event5 = true;
                        s.action2 = true;
                        s.incwi = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">include wife</p>');
                  }
                  text(' ');
                  if (s.event3 === false && s.event !== 5 && s.event !== 0) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Push it!', 'EduMaster', () => {
                        s.event3 = true;
                        s.action2 = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Push it!</p>');
                  }
                  text(' ');
                  if (s.cash >= 80 && s.trainer !== true && s.event !== 0) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Hire trainer', 'EduMaster', () => {
                        s.trainer = true;
                        s.cash -= 80;
                        s.action2 = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Hire trainer</p>');
                  }
                  text(' ');
                  if (s.cumbuild >= 17) {
                    html(
                      '<div class="padd10side center"> <br><br><em>' +
                        'Your sexual craving negatively affects your training!</em> </div>',
                    );
                  }
                  text(' ');
                  if (s.event3 !== true && s.event1 !== true) {
                    text(' ');
                    el('strong', {}, () => {
                      el('div', { class: 'padd10side center' }, () => {
                        if (s.event === 1 && s.masterstrength >= 90) {
                          html('<br><br>Your already excellent STRENGTH (');
                          show(s.masterstrength, '$masterstrength');
                          html(')<br> adds a penalty to all increase chances!');
                        }
                        text(' ');
                        if (s.event === 2 && s.masterstamina >= 90) {
                          html('<br><br>Your already excellent STAMINA (');
                          show(s.masterstamina, '$masterstamina');
                          html(')<br> adds a penalty to all increase chances!');
                        }
                        text(' ');
                        if (s.event === 3 && s.masterdex >= 90) {
                          html('<br><br>Your already excellent DEXTERITY (');
                          show(s.masterdex, '$masterdex');
                          html(')<br> adds a penalty to all increase chances!');
                        }
                        text(' ');
                        if (s.event === 4 && s.melee >= 90) {
                          html('<br><br>Your already excellent Melee skill (');
                          show(s.melee, '$melee');
                          html(')<br> adds a penalty to all increase chances!');
                        }
                        text(' ');
                        if (s.event === 5 && s.ranged >= 90) {
                          html('<br><br>Your already excellent Ranged skill (');
                          show(s.ranged, '$ranged');
                          html(')<br> adds a penalty to all increase chances!');
                        }
                      });
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.action12 === true) {
                  html('<p class="ulvendorown">Start!</p>');
                }
                text(' ');
                s.action12 = false;
                text(' ');
                if (s.event3 === true && s.event1 === true) {
                  if (s.masterstamina >= 50) {
                    s.descroll3 += 1;
                  }
                  if (s.masterint >= 60) {
                    s.descroll3 += 1;
                  }
                  html('<br>');
                  el('div', { class: 'padd10side center' }, () => {
                    el('em', {}, () => {
                      el('strong', {}, () => {
                        text(' ');
                        if (s.descroll3 <= 2) {
                          html('<div class="green">No injuries sustained!</div>');
                        }
                        text(' ');
                        if (s.descroll3 >= 3) {
                          el('div', { class: 'red' }, () => {
                            html('Injuries sustained!<br>(-');
                            if (s.event !== 3) {
                              text('10');
                            } else {
                              text('15');
                            }
                            text(' Health points!)');
                          });
                          if (s.event !== 3) {
                            s.masterhealth -= 10;
                          } else {
                            s.masterhealth -= 15;
                          }
                        }
                        text(' ');
                      });
                      text(' ');
                    });
                  });
                }
              });
            });
          }
          text(' ');
          if (s.action3 === true && s.event !== 0) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'talktraitpic padd10' }, () => {
                el('div', { class: 'padd10side' }, () => {
                  include('EduMasterText');
                });
                html('<br><br>');
                if (s.action >= 1) {
                  text(' ');
                  include('Progress');
                  text(' ');
                }
              });
              el('div', { class: 'picstats' }, () => {
                html(
                  '<div class="smalltex"><br></div><div class="signvendor"><strong>OPTIONS</strong></div>' +
                    '<div class="tex8px"><br></div>',
                );
                if (
                  s.event1 === false &&
                  s.trained <= 1 &&
                  s.action15 === false &&
                  s.action8b === false &&
                  s.action9b === false
                ) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Read book', 'EduMaster', () => {
                      s.event1 = true;
                      s.trained += 1;
                      s.noclick = true;
                      s.booktrain = true;
                    });
                  });
                } else {
                  html('<p class="ulvendorown">Read book</p>');
                }
                text(' ');
                if (s.faction.ikaanos.prosp >= 20) {
                  text(' ');
                  if (
                    s.event2 === false &&
                    s.action >= 1 &&
                    s.trained <= 1 &&
                    s.action7b === false &&
                    s.cash >= 1 &&
                    s.action8b === false &&
                    s.action9b === false
                  ) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Make coffee (-$1)', 'EduMaster', () => {
                        s.event2 = true;
                        s.noclick = true;
                        s.stampoints += 1;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Make coffee (-$1)</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.faction.ikaanos.prosp <= 19) {
                  text(' ');
                  if (
                    s.event2 === false &&
                    s.action >= 1 &&
                    s.trained <= 1 &&
                    s.action7b === false &&
                    s.cash >= 5 &&
                    s.action8b === false &&
                    s.action9b === false
                  ) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Make coffee (-$5)', 'EduMaster', () => {
                        s.event2 = true;
                        s.noclick = true;
                        s.cash -= 4;
                        s.stampoints += 1;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">Make coffee (-$5)</p>');
                  }
                  text(' ');
                }
                html('<br>');
                s.action15 = false;
                s.action8b = false;
                s.action9b = false;
              });
            });
            el('div', { class: 'bigbookbox' }, () => {
              html('<br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'bookbox' }, () => {
                  if (s.event === 7 && s.acabook1 <= 99) {
                    text(' ');
                    if (s.action1b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/acabook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/acabook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action1b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/acabook1.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/acabook1.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 7 && s.acabook1 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 8 && s.chembook1 <= 99) {
                    text(' ');
                    if (s.action1b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/chembook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/chembook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action1b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/chembook1.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/chembook1.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 8 && s.chembook1 >= 100) {
                    text('  ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 9 && s.techbook1 <= 99) {
                    text(' ');
                    if (s.action1b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/techbook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/techbook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action1b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/techbook1.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/techbook1.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 9 && s.techbook1 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 10 && s.manibook1 <= 99) {
                    text(' ');
                    if (s.action1b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/manibook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/manibook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action1b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/manibook1.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/manibook1.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 10 && s.manibook1 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 11 && s.bondbook1 <= 99) {
                    text(' ');
                    if (s.action1b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/bondbook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/bondbook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action1b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/bondbook1.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/bondbook1.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 11 && s.bondbook1 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.event === 12 && s.craftbook1 <= 99) {
                    text(' ');
                    if (s.action1b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/craftbook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/craftbook1.png', 'EduMaster', () => {
                            s.action = 1;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action1b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/craftbook1.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/craftbook1.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 12 && s.craftbook1 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.event === 13 && s.ownkessian <= 99) {
                    text(' ');
                    if (s.action1b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        imageLink(s.imgpath + 'Player/kessian.png', 'EduMaster', () => {
                          s.action = 1;
                        });
                      });
                    }
                    text(' ');
                    if (s.action1b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Player/kessian.png');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 13 && s.ownkessian >= 100) {
                    text(' ');
                    image(s.imgpath + 'Player/comp.png');
                    text(' ');
                  }
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      el('em', {}, () => {
                        text(' ');
                        if (s.action1b === true) {
                          text(' ');
                          if (s.event === 7) {
                            text(' The forming of Raana ');
                          }
                          text(' ');
                          if (s.event === 8) {
                            text(' Basic medicine ');
                          }
                          text(' ');
                          if (s.event === 9) {
                            text(' Basic Science');
                          }
                          text(' ');
                          if (s.event === 10) {
                            text(' Rule your enemy ');
                          }
                          text(' ');
                          if (s.event === 11) {
                            text(' The Art of Paine ');
                          }
                          text(' ');
                          if (s.event === 12) {
                            text(' Ingot Secrets ');
                          }
                          text(' ');
                          if (s.event === 13) {
                            text(' Kessian Manuscripts ');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (s.action1b === false) {
                          el('div', { class: 'opac' }, () => {
                            if (s.event === 7) {
                              text(' The forming of Raana ');
                            }
                            text(' ');
                            if (s.event === 8) {
                              text(' Basic medicine ');
                            }
                            text(' ');
                            if (s.event === 9) {
                              text(' Basic Science ');
                            }
                            text(' ');
                            if (s.event === 10) {
                              text(' Rule your enemy ');
                            }
                            text(' ');
                            if (s.event === 11) {
                              text(' The Art of Paine ');
                            }
                            text(' ');
                            if (s.event === 12) {
                              text(' Ingot Secrets ');
                            }
                            text(' ');
                            if (s.event === 13) {
                              text(' Kessian Manuscripts ');
                            }
                          });
                        }
                        text(' ');
                      });
                    });
                  });
                });
                el('div', { class: 'bookbox' }, () => {
                  if (s.event === 7 && s.acabook2 <= 99) {
                    text(' ');
                    if (s.action2b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/acabook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/acabook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action2b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/acabook2.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/acabook2.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 7 && s.acabook2 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 8 && s.chembook2 <= 99) {
                    text(' ');
                    if (s.action2b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/chembook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/chembook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action2b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/chembook2.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/chembook2.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 8 && s.chembook2 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 9 && s.techbook2 <= 99) {
                    text(' ');
                    if (s.action2b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/techbook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/techbook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action2b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/techbook2.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/techbook2.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 9 && s.techbook2 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 10 && s.manibook2 <= 99) {
                    text(' ');
                    if (s.action2b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/manibook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/manibook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action2b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/manibook2.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/manibook2.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 10 && s.manibook2 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 11 && s.bondbook2 <= 99) {
                    text(' ');
                    if (s.action2b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/bondbook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/bondbook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action2b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/bondbook2.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/bondbook2.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 11 && s.bondbook2 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.event === 12 && s.craftbook2 <= 99) {
                    text(' ');
                    if (s.action2b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/craftbook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/craftbook2.png', 'EduMaster', () => {
                            s.action = 2;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action2b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/craftbook2.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/craftbook2.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 12 && s.craftbook2 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.event === 13 && s.occult2 <= 99) {
                    text(' ');
                    if (s.action2b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        imageLink(s.imgpath + 'Player/occult2.png', 'EduMaster', () => {
                          s.action = 2;
                        });
                      });
                    }
                    text(' ');
                    if (s.action2b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Player/occult2.png');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 13 && s.occult2 >= 100) {
                    text(' ');
                    image(s.imgpath + 'Player/compoc.png');
                    text(' ');
                  }
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      el('em', {}, () => {
                        text(' ');
                        if (s.action2b === true) {
                          text(' ');
                          if (s.event === 7) {
                            text(' Earth 1950-2150 ');
                          }
                          text(' ');
                          if (s.event === 8) {
                            text(" Doctor's manual ");
                          }
                          text(' ');
                          if (s.event === 9) {
                            text(' CPU architecture ');
                          }
                          text(' ');
                          if (s.event === 10) {
                            text(' OBEY ');
                          }
                          text(' ');
                          if (s.event === 11) {
                            text(' Demonic pleasure ');
                          }
                          text(' ');
                          if (s.event === 12) {
                            text(" Artisan's guide ");
                          }
                          text(' ');
                          if (s.event === 13) {
                            text(' Rite of Passage ');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (s.action2b === false) {
                          el('div', { class: 'opac' }, () => {
                            if (s.event === 7) {
                              text(' Earth 1900-2150 ');
                            }
                            text(' ');
                            if (s.event === 8) {
                              text(" Doctor's manual ");
                            }
                            text(' ');
                            if (s.event === 9) {
                              text(' CPU architecture ');
                            }
                            text(' ');
                            if (s.event === 10) {
                              text(' OBEY ');
                            }
                            text(' ');
                            if (s.event === 11) {
                              text(' Demonic pleasure ');
                            }
                            text(' ');
                            if (s.event === 12) {
                              text(" Artisan's guide ");
                            }
                            text(' ');
                            if (s.event === 13) {
                              text(' Rite of Passage ');
                            }
                          });
                        }
                        text(' ');
                      });
                    });
                  });
                });
                el('div', { class: 'bookbox' }, () => {
                  if (s.event === 7 && s.acabook3 <= 99) {
                    text(' ');
                    if (s.action3b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/acabook3.png', 'EduMaster', () => {
                            s.action = 3;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/acabook3.png', 'EduMaster', () => {
                            s.action = 3;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action3b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/acabook3.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/acabook3.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 7 && s.acabook3 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 8 && s.chembook3 <= 99) {
                    text(' ');
                    if (s.action3b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/chembook3.png', 'EduMaster', () => {
                            s.action = 3;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/chembook3.png', 'EduMaster', () => {
                            s.action = 3;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action3b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/chembook3.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/chembook3.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 8 && s.chembook3 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 9 && s.techbook3 <= 99) {
                    text(' ');
                    if (s.action3b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/techbook3.png', 'EduMaster', () => {
                            s.action = 3;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/techbook3.png', 'EduMaster', () => {
                            s.action = 3;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action3b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/techbook3.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/techbook3.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 9 && s.techbook3 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 10 && s.manibook3 <= 99) {
                    text(' ');
                    if (s.action3b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/manibook3.png', 'EduMaster', () => {
                            s.action = 3;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/manibook3.png', 'EduMaster', () => {
                            s.action = 3;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action3b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/manibook3.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/manibook3.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 10 && s.manibook3 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 11 && s.bondbook3 <= 99) {
                    text(' ');
                    if (s.action3b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/bondbook3.png', 'EduMaster', () => {
                            s.action = 3;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/bondbook3.png', 'EduMaster', () => {
                            s.action = 3;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action3b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/bondbook3.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/bondbook3.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 11 && s.bondbook3 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.event === 13 && s.occult3 <= 99) {
                    text(' ');
                    if (s.action3b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        imageLink(s.imgpath + 'Player/occult3.png', 'EduMaster', () => {
                          s.action = 3;
                        });
                      });
                    }
                    text(' ');
                    if (s.action3b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Player/occult3.png');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 13 && s.occult3 >= 100) {
                    text(' ');
                    image(s.imgpath + 'Player/compoc.png');
                    text(' ');
                  }
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      el('em', {}, () => {
                        text(' ');
                        if (s.action3b === true) {
                          text(' ');
                          if (s.event === 7) {
                            text(' History of YRB-43 ');
                          }
                          text(' ');
                          if (s.event === 8) {
                            text(' Natural remedies ');
                          }
                          text(' ');
                          if (s.event === 9) {
                            text(' On the Fringe ');
                          }
                          text(' ');
                          if (s.event === 10) {
                            text(' Invite yourself ');
                          }
                          text(' ');
                          if (s.event === 11) {
                            text(' The Art of Paine II ');
                          }
                          text(' ');
                          if (s.event === 13) {
                            text(' Mind Melt ');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (s.action3b === false) {
                          el('div', { class: 'opac' }, () => {
                            if (s.event === 7) {
                              text(' History of YRB-43 ');
                            }
                            text(' ');
                            if (s.event === 8) {
                              text(' Natural remedies ');
                            }
                            text(' ');
                            if (s.event === 9) {
                              text(' On the Fringe ');
                            }
                            text(' ');
                            if (s.event === 10) {
                              text(' Invite yourself ');
                            }
                            text(' ');
                            if (s.event === 11) {
                              text(' The Art of Paine II ');
                            }
                            text(' ');
                            if (s.event === 13) {
                              text(' Mind Melt ');
                            }
                          });
                        }
                        text(' ');
                      });
                    });
                  });
                });
              });
              el('div', { class: 'row' }, () => {
                el('div', { class: 'bookbox' }, () => {
                  if (s.event === 7 && s.acabook4 <= 99) {
                    text(' ');
                    if (s.action4b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/acabook4.png', 'EduMaster', () => {
                            s.action = 4;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/acabook4.png', 'EduMaster', () => {
                            s.action = 4;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action4b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/acabook4.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/acabook4.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 7 && s.acabook4 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 8 && s.chembook4 <= 99) {
                    text(' ');
                    if (s.action4b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/chembook4.png', 'EduMaster', () => {
                            s.action = 4;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/chembook4.png', 'EduMaster', () => {
                            s.action = 4;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action4b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/chembook4.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/chembook4.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 8 && s.chembook4 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 9 && s.techbook4 <= 99) {
                    text(' ');
                    if (s.action4b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/techbook4.png', 'EduMaster', () => {
                            s.action = 4;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/techbook4.png', 'EduMaster', () => {
                            s.action = 4;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action4b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/techbook4.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/techbook4.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 9 && s.techbook4 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 10 && s.manibook4 <= 99) {
                    text(' ');
                    if (s.action4b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/manibook4.png', 'EduMaster', () => {
                            s.action = 4;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/manibook4.png', 'EduMaster', () => {
                            s.action = 4;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action4b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/manibook4.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/manibook4.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 10 && s.manibook4 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 11 && s.bondbook4 <= 99) {
                    text(' ');
                    if (s.action4b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/bondbook4.png', 'EduMaster', () => {
                            s.action = 4;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/bondbook4.png', 'EduMaster', () => {
                            s.action = 4;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action4b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/bondbook4.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/bondbook4.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 11 && s.bondbook4 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.event === 13 && s.occult4 <= 99) {
                    text(' ');
                    if (s.action4b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        imageLink(s.imgpath + 'Player/occult4.png', 'EduMaster', () => {
                          s.action = 4;
                        });
                      });
                    }
                    text(' ');
                    if (s.action4b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Player/occult4.png');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 13 && s.occult4 >= 100) {
                    text(' ');
                    image(s.imgpath + 'Player/compoc.png');
                    text(' ');
                  }
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      el('em', {}, () => {
                        text(' ');
                        if (s.action4b === true) {
                          text(' ');
                          if (s.event === 7) {
                            text(' The Great Turmoil ');
                          }
                          text(' ');
                          if (s.event === 8) {
                            text(' High Medicine ');
                          }
                          text(' ');
                          if (s.event === 9) {
                            text(' Quantum Gates ');
                          }
                          text(' ');
                          if (s.event === 10) {
                            text(" Dama's Handbook ");
                          }
                          text(' ');
                          if (s.event === 11) {
                            text(' The Art of Paine III ');
                          }
                          text(' ');
                          if (s.event === 13) {
                            text(" Cydikar's Touch ");
                          }
                          text(' ');
                        }
                        text(' ');
                        if (s.action4b === false) {
                          el('div', { class: 'opac' }, () => {
                            if (s.event === 7) {
                              text(' The Great Turmoil ');
                            }
                            text(' ');
                            if (s.event === 8) {
                              text(' High Medicine ');
                            }
                            text(' ');
                            if (s.event === 9) {
                              text(' Quantum Gates ');
                            }
                            text(' ');
                            if (s.event === 10) {
                              text(" Dama's Handbook ");
                            }
                            text(' ');
                            if (s.event === 11) {
                              text(' The Art of Paine III ');
                            }
                            text(' ');
                            if (s.event === 13) {
                              text(" Cydikar's Touch ");
                            }
                          });
                        }
                        text(' ');
                      });
                    });
                  });
                });
                el('div', { class: 'bookbox' }, () => {
                  if (s.event === 7 && s.acabook5 <= 99) {
                    text(' ');
                    if (s.action5b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/acabook5.png', 'EduMaster', () => {
                            s.action = 5;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/acabook5.png', 'EduMaster', () => {
                            s.action = 5;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action5b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/acabook5.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/acabook5.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 7 && s.acabook5 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 8 && s.chembook5 <= 99) {
                    text(' ');
                    if (s.action5b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/chembook5.png', 'EduMaster', () => {
                            s.action = 5;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/chembook5.png', 'EduMaster', () => {
                            s.action = 5;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action5b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/chembook5.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/chembook5.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 8 && s.chembook5 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 9 && s.techbook5 <= 99) {
                    text(' ');
                    if (s.action5b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/techbook5.png', 'EduMaster', () => {
                            s.action = 5;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/techbook5.png', 'EduMaster', () => {
                            s.action = 5;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action5b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/techbook5.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/techbook5.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 9 && s.techbook5 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 10 && s.manibook5 <= 99) {
                    text(' ');
                    if (s.action5b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/manibook5.png', 'EduMaster', () => {
                            s.action = 5;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/manibook5.png', 'EduMaster', () => {
                            s.action = 5;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action5b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/manibook5.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/manibook5.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 10 && s.manibook5 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 11 && s.bondbook5 <= 99) {
                    text(' ');
                    if (s.action5b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        if (s.state === 0) {
                          imageLink('Pics/Player/bondbook5.png', 'EduMaster', () => {
                            s.action = 5;
                          });
                        }
                        text(' ');
                        if (s.state === 1) {
                          imageLink('Pics/Player/bondbook5.png', 'EduMaster', () => {
                            s.action = 5;
                          });
                        }
                      });
                    }
                    text(' ');
                    if (s.action5b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        if (s.state === 0) {
                          html('<img src="Pics/Player/bondbook5.png">');
                        }
                        text(' ');
                        if (s.state === 1) {
                          html('<img src="Pics/Player/bondbook5.png">');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 11 && s.bondbook5 >= 100) {
                    text(' ');
                    if (s.state === 0) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                    if (s.state === 1) {
                      html('<img src="Pics/Player/comp.png">');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.event === 13 && s.occult5 <= 99) {
                    text(' ');
                    if (s.action5b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        imageLink(s.imgpath + 'Player/occult5.png', 'EduMaster', () => {
                          s.action = 5;
                        });
                      });
                    }
                    text(' ');
                    if (s.action5b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Player/occult5.png');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 13 && s.occult5 >= 100) {
                    text(' ');
                    image(s.imgpath + 'Player/compoc.png');
                    text(' ');
                  }
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      el('em', {}, () => {
                        text(' ');
                        if (s.action5b === true) {
                          text(' ');
                          if (s.event === 7) {
                            text(' The Departure ');
                          }
                          text(' ');
                          if (s.event === 8) {
                            text(" Henna's Medicine ");
                          }
                          text(' ');
                          if (s.event === 9) {
                            text(' The Beyond ');
                          }
                          text(' ');
                          if (s.event === 10) {
                            text(' Sundering Minds ');
                          }
                          text(' ');
                          if (s.event === 11) {
                            text(' The Mare ');
                          }
                          text(' ');
                          if (s.event === 13) {
                            text(' Voice of Adem ');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (s.action5b === false) {
                          el('div', { class: 'opac' }, () => {
                            if (s.event === 7) {
                              text(' The Departure ');
                            }
                            text(' ');
                            if (s.event === 8) {
                              text(" Henna's Medicine ");
                            }
                            text(' ');
                            if (s.event === 9) {
                              text(' The Beyond ');
                            }
                            text(' ');
                            if (s.event === 10) {
                              text(' Sundering Minds ');
                            }
                            text(' ');
                            if (s.event === 11) {
                              text(' The Mare ');
                            }
                            text(' ');
                            if (s.event === 13) {
                              text(' Voice of Adem ');
                            }
                          });
                        }
                        text(' ');
                      });
                    });
                  });
                });
                el('div', { class: 'bookbox' }, () => {
                  if (s.occult6 === undefined) {
                    s.occult6 = 1;
                  }
                  if (s.event === 13 && s.occult6 <= 99 && s.oldone4 >= 22 && s.oldone4 <= 23) {
                    text(' ');
                    t.book6 = true;
                    text(' ');
                    if (s.action6b === true && s.trained <= 1) {
                      el('div', { class: 'zoomsmall' }, () => {
                        imageLink(s.imgpath + 'Player/occult6.png', 'EduMaster', () => {
                          s.action = 6;
                        });
                      });
                    }
                    text(' ');
                    if (s.action6b === false || s.trained >= 2) {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Player/occult6.png');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event === 13 && s.occult6 >= 100) {
                    text(' ');
                    t.book6 = true;
                    text(' ');
                    image(s.imgpath + 'Player/compoc.png');
                    text(' ');
                  }
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      el('em', {}, () => {
                        text(' ');
                        if (s.action6b === true) {
                          text(' ');
                          if (s.event === 13 && t.book6 === true) {
                            text(' Affinity ');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (s.action6b === false) {
                          el('div', { class: 'opac' }, () => {
                            if (s.event === 13 && t.book6 === true) {
                              text(' Affinity ');
                            }
                          });
                        }
                        text(' ');
                      });
                    });
                  });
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
            if (s.ver >= 10830) {
              text(' ');
              include('LoadFollow');
              text(' ');
              if (s.action2 === false && s.trained <= 1) {
                link('Basic training', 'NewTrain', () => {
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                  s.adpos4 = 0;
                  s.descroll5 = random(1, 10);
                });
              } else {
                html('<p class="usedpass">Basic training</p>');
              }
              text(' ');
            } else {
              text(' ');
              if (s.action2 === false && s.trained <= 1) {
                link('Basic training', 'EduMaster', () => {
                  s.action2 = true;
                  s.action3 = false;
                  s.event = 0;
                });
              } else {
                html('<p class="usedpass">Basic training</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.action3 === false && s.trained <= 1) {
              link('Advanced training', 'EduMaster', () => {
                s.action3 = true;
                s.action2 = false;
                s.event = 0;
              });
            } else {
              html('<p class="usedpass">Advanced training</p>');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            link('Return', 'Home');
          });
          html('<div class="alt3"> </div>');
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
