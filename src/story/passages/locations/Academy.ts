// Migrated from Twine passage "Academy" (tags: gray no-transition).
import { el, goto, html, image, include, link, s, show, t, text } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'Academy', tags: ['gray', 'no-transition'] };

export default function p_Academy() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.pic = 0;
          include('GirlCheck');
          text(' ');
          if (
            s.oldone4 !== 12 &&
            s.oldone4 !== 13 &&
            s.oldone4 !== 14 &&
            s.oldone4 !== 19 &&
            s.oldone4 !== 17 &&
            s.oldone4 !== 18 &&
            s.oldone4 !== 22 &&
            s.oldone4 !== 99
          ) {
            text(' ');
            t.wolfhere = true;
            text(' ');
          } else {
            text(' ');
            t.wolfaway = true;
            text(' ');
          }
          text(' ');
          if (s.comesfromhouse === true) {
            text(' ');
            include('CAuto');
            text(' ');
            delete s.comesfromhouse;
            text(' ');
          }
          text(' ');
          s.wopos = 35;
          text(' ');
          s.inside = true;
          text(' ');
          if (s.fasttravel === 4) {
            text(' ');
            if (s.mch.yardslot1.type === 5 && s.mch.yardslot1.level2 >= 2) {
              t.travel = 1;
            }
            text(' ');
            if (s.mch.yardslot2.type === 5 && s.mch.yardslot2.level2 >= 2) {
              t.travel = 1;
            }
            text(' ');
            if (t.travel === 1) {
              text(' ');
              addmins(6);
              text(' ');
              s.daycount += 1;
              text(' ');
            } else {
              text(' ');
              addmins(18);
              text(' ');
              s.daycount += 3;
              text(' ');
            }
            text(' ');
            delete s.fasttravel;
            text(' ');
          }
          if (s.aca_disp === undefined) {
            s.aca_disp = 0;
          }
          if (s.aca_disp >= 20 && s.mcpower >= 10 && s.quest_seve === undefined && s.action === 0) {
            text(' ');
            s.adpos = 0;
            text(' ');
            s.m2scaving = 4;
            text(' ');
            goto('M2Scaving');
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            if (s.action3 !== true) {
              text(' THE ACADEMY ');
            } else {
              text(' ');
              show(s.GIRLNAMES, '$GIRLNAMES');
              text(' APPLICATIONS ');
            }
          });
          if (s.action === 0 && s.action8 !== true) {
            html(
              " You're standing inside the great academy of Whitehaven.  <br><br>" +
                ' After walking past the famous marble-blue <em>Stargate of Ikaanos</em>' +
                ", an unplanned mix of dwindling corridors, dark haalwood panelings and sagging stairways form a labyrinth that's hard to navigate even for a freshman student. <br>" +
                '<br>' +
                " In the central room, guarded by eight heavy oil paintings of the founding professors, you're able to register for courses, look for work or apply your NPCs as students or teachers. ",
            );
            if (s.daycount >= 190 || s.daycount <= 60) {
              html(
                '<br><br><strong><em>Whitehaven Academy is currently closed! Check back after 6 AM tomorrow.</em>' +
                  '</strong> ',
              );
              t.closed = true;
              text(' ');
            } else {
              text(' ');
              s.crowd = true;
              text(' ');
              if (s.noacaslave === 1) {
                html('<br><br><center> <strong> Whitehaven Academy shortcut added to NPC MENU! </strong> </center>');
                delete s.noacaslave;
              }
              text(' ');
            }
            text(' ');
            if (s.noaca === 1) {
              html(
                '<center> <br> <div class="blink_me"><strong>New fast travel location added!</strong><br> <strong>' +
                  'WHITEHAVEN ACADEMY</strong> </div> </center>',
              );
              delete s.noaca;
            }
            text(' ');
            s.action = 1;
            text(' ');
            t.noshow = true;
            text(' ');
          }
          text(' ');
          if (
            s.action === 1 &&
            t.noshow !== true &&
            s.action3 !== true &&
            s.action2 !== true &&
            s.action4 !== true &&
            s.action5 !== true &&
            s.action6 !== true &&
            s.action7 !== true &&
            s.action8 !== true &&
            s.action9 !== true
          ) {
            text(" You're standing inside Whitehaven Academy. ");
            if (s.daycount >= 190 || s.daycount <= 60) {
              html(
                '<br><br><strong><em>The Academy is currently closed! Check back after 6 a.m tomorrow!</em></strong> ',
              );
              t.closed = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (
            s.action === 2 &&
            s.action2 !== true &&
            s.action4 !== true &&
            s.action5 !== true &&
            s.action6 !== true &&
            s.action7 !== true &&
            s.action8 !== true &&
            s.action9 !== true
          ) {
            html(
              ' Whitehaven Academy only enrolls younger students to programs that last over several terms. There are however many shorter courses available for all ages. <br>' +
                '<br><center><em><strong>You can only attend courses between 8am and 12pm!</strong></em></center><br>',
            );
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (s.aca_hem <= 8) {
                  text(' ');
                  if (s.daycount >= 80 && s.daycount <= 120) {
                    el('div', { class: 'ulvendor' }, () => {
                      link("master hemme's know-it-all", 'Academy', () => {
                        s.action4 = true;
                        s.aca_hem += 1;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">master hemme\'s know-it-all</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.aca_hem >= 9) {
                  html('<p class="ulvendoriown">master hemme\'s know-it-all</p>');
                }
                html('<br>');
                if (s.aca_wolf <= 7) {
                  text(' ');
                  if (s.daycount >= 80 && s.daycount <= 120) {
                    text(' ');
                    if (t.wolfaway === true) {
                      html('<p class="ulvendorown">Prof. Wolf is currently indisposed!</p>');
                    } else {
                      el('div', { class: 'ulvendor' }, () => {
                        link("Professor Wolf's complete masters", 'Academy', () => {
                          s.action5 = true;
                          s.aca_wolf += 1;
                        });
                      });
                    }
                    text(' ');
                  } else {
                    html('<p class="ulvendorown">Professor Wolf\'s complete masters</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.aca_wolf >= 8) {
                  html('<p class="ulvendoriown">Professor Wolf\'s complete masters</p>');
                }
                html('<br>');
                if (s.aca_hem2 <= 4 || s.aca_hem2 === undefined) {
                  text(' ');
                  if (s.daycount >= 80 && s.daycount <= 120) {
                    el('div', { class: 'ulvendor' }, () => {
                      link("master hemme's old world", 'GenCou', () => {
                        s.coursenr = 1;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">master hemme\'s old world</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.aca_hem2 >= 5) {
                  html('<p class="ulvendoriown">master hemme\'s old world</p>');
                }
              });
              el('div', { class: 'vendorleft' }, () => {
                if (s.aca_daria <= 6) {
                  text(' ');
                  if (s.daycount >= 80 && s.daycount <= 120) {
                    el('div', { class: 'ulvendor' }, () => {
                      link("DARIA'S SCIENCE AND MATHEMATICS", 'Academy', () => {
                        s.action6 = true;
                        s.aca_daria += 1;
                      });
                    });
                  } else {
                    html('<p class="ulvendorown">DARIA\'S SCIENCE AND MATHEMATICS</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.aca_daria >= 7) {
                  html('<p class="ulvendoriown">DARIA\'S SCIENCE AND MATHEMATICS</p>');
                }
                html('<br>');
                if (s.aca_wolf2 <= 6) {
                  text(' ');
                  if (s.daycount >= 80 && s.daycount <= 120) {
                    text(' ');
                    if (t.wolfaway === true) {
                      html('<p class="ulvendorown">Prof. Wolf is currently indisposed!</p>');
                    } else {
                      el('div', { class: 'ulvendor' }, () => {
                        link("PROFESSOR WOLF'S PLANETARY STUDIES", 'Academy', () => {
                          s.action9 = true;
                          s.aca_wolf2 += 1;
                        });
                      });
                    }
                    text(' ');
                  } else {
                    html('<p class="ulvendorown">PROFESSOR WOLF\'S PLANETARY STUDIES</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.aca_wolf2 >= 7) {
                  html('<p class="ulvendoriown">PROFESSOR WOLF\'S PLANETARY STUDIES</p>');
                }
              });
            });
          }
          text(' ');
          if (s.action === 3 && s.action8 === false) {
            html(
              ' You need to have an <strong>Academics or Science skill that is 75 or higher</strong>' +
                " if you want to apply for a teacher's permit at the academy. You're able to teach in all subjects if your skill is high enough, but you need to choose a primary faculty.<br>" +
                '<br>' +
                " You'll be paid per held lecture and the money you receive will be based on your skill, Influence and how long you've been employed as a professor.  <br>" +
                '<br><div class="tex10px"><br></div><center>Please choose your preferred subject below.</center>' +
                '<div class="tex10px"><br></div>',
            );
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (s.aca >= 75) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Academics', 'Academy', () => {
                      s.action = 4;
                      s.action1 = true;
                    });
                  });
                } else {
                  html('<p class="ulvendorown"> Academics </p>');
                }
                html('<br>');
                if (s.tech >= 75) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Science', 'Academy', () => {
                      s.action = 5;
                      s.action1 = true;
                    });
                  });
                } else {
                  html('<p class="ulvendorown"> Science </p>');
                }
              });
              el('div', { class: 'vendorright' }, () => {
                if (s.chem >= 7000) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Chemistry', 'Academy', () => {
                      s.action = 6;
                      s.action1 = true;
                    });
                  });
                } else {
                  html('<p class="ulvendorown"> Medicine (WIP) </p>');
                }
              });
            });
          }
          text(' ');
          if (s.action1 === true && s.action >= 4 && s.action <= 6) {
            el('div', { class: 'storybottom' }, () => {
              el('div', { class: 'row' }, () => {
                html(
                  '<div class="vendorleft"> <center> <div class="introchofilled lefttex"> <div class="tex6px"><br>' +
                    '</div> <center><strong>WORK DETAILS</strong> </center> <div class="vsmalltex"><hr color="black">' +
                    '</div> <div class="tex6px"><br></div> <strong>Income: </strong> $100/day (minimum)<br> <strong>' +
                    'Risks:</strong> <div class="green">None</div><br> </div> </center> </div>',
                );
                el('div', { class: 'vendorright' }, () => {
                  el('em', {}, () => {
                    el('strong', {}, () => {
                      text(' ');
                      if (s.action === 4) {
                        text(
                          "You're about to assign yourself as a professor in Academics! This is considered a life-long commitment that you'll not be able to resign from with your honor intact. ",
                        );
                      }
                      text(' ');
                      if (s.action === 5) {
                        text(
                          "You're about to assign yourself as a professor in Science! This is considered a life-long commitment that you'll not be able to resign from with your honor intact.",
                        );
                      }
                      text(' ');
                    });
                  });
                });
              });
            });
          }
          text(' ');
          if (s.action === 7) {
            html(
              " Based on your wide skills in the subject of Academics, you're assigned as a <strong>" +
                'professor at Whitehaven Academy</strong> after a brief interview.  <br><br><strong>' +
                'Congratulations!</strong><br><br> A course at the academy must be held between 7am and 12pm. ',
            );
            s.aca_work = 1;
            text(' ');
            s.applaud = true;
            text(' ');
            addmins(18);
            text(' ');
            s.daycount += 3;
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 8) {
            html(
              " Based on your broad knowledge in science and computers, you're assigned as a <strong>" +
                'professor at Whitehaven Academy</strong>' +
                '. But not before going through a lengthy interview that proves you got the right materials for teaching such subjects.  <br>' +
                '<br><strong>Congratulations!</strong><br><br>' +
                ' A course at the academy must be held between 7am and 12pm. ',
            );
            s.aca_work = 2;
            text(' ');
            s.applaud = true;
            text(' ');
            addhours(2);
            text(' ');
            s.daycount += 20;
            text(' ');
            s.stampoints -= 2;
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 9) {
            html(
              " Based on your highly sought-after skills in Chemistry, you're assigned as a <strong>" +
                'professor at Whitehaven Academy</strong> after a brief interview.  <br><br><strong>' +
                'Congratulations!</strong><br><br> A course at the academy must be held between 7am and 12pm. ',
            );
            s.aca_work = 2;
            text(' ');
            s.applaud = true;
            text(' ');
            addmins(18);
            text(' ');
            s.daycount += 3;
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action2 === true) {
            text(' ');
            include('AcaTexts');
            text(' ');
          }
          text(' ');
          if (s.action3 === true) {
            text(' ');
            if (s.event1 !== true && s.event2 !== true) {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  html('<div class="signvendor">STUDENT</div><div class="tex12px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    if (s.program === 0 && s.teacher === 0 && s.age <= 25 && s.dayblock === 0) {
                      text(' ');
                      link('SCIENCE AND HARDWARE', 'Academy', () => {
                        s.action10 = true;
                        s.event1 = true;
                      });
                      html('<div class="tex10px"><br></div>');
                      link('HISTORY AND Anthropology', 'Academy', () => {
                        s.action11 = true;
                        s.event1 = true;
                      });
                      html('<div class="tex10px"><br></div>');
                      link('ADMINISTRATION AND DOMESTIC ART', 'Academy', () => {
                        s.action12 = true;
                        s.event1 = true;
                      });
                      html('<div class="tex10px"><br></div>');
                      link('GYMNASTICS AND PERFORMANCE', 'Academy', () => {
                        s.action13 = true;
                        s.event1 = true;
                      });
                      text(' ');
                    }
                    text(' ');
                    if (s.dayblock >= 1 && s.age <= 25 && s.teacher === 0 && s.program === 0) {
                      text(' ');
                      el('em', {}, () => {
                        el('strong', {}, () => {
                          text('Free ');
                          show(s.girlname, '$girlname');
                          text(' from all other assignments before applying her as a student to the Academy.');
                        });
                      });
                      text(' ');
                    }
                    text(' ');
                    if (s.age >= 26 && s.teacher === 0 && s.program === 0) {
                      text(' ');
                      el('em', {}, () => {
                        el('strong', {}, () => {
                          show(s.girlname, '$girlname');
                          text(' is too old to study at the Academy!');
                        });
                      });
                      text(' ');
                    }
                  });
                });
                el('div', { class: 'vendorleft' }, () => {
                  html('<div class="signvendor">TEACHER</div><div class="tex12px"><br></div>');
                  el('div', { class: 'ulvendor' }, () => {
                    if (s.age >= 21) {
                      t.okage = true;
                    }
                    if (s.credit >= 6000) {
                      t.okage = true;
                    }
                    if (s.program === 0 && s.teacher === 0 && t.okage === true && s.dayblock === 0) {
                      text(' ');
                      if (s.av_aca >= 40) {
                        link('ACADEMICS (LECTURER)', 'Academy', () => {
                          s.action10b = true;
                          s.event2 = true;
                        });
                      } else {
                        html('<p class="ulvendorown">Academics (lecturer)</p>');
                      }
                      html('<div class="tex10px"><br></div>');
                      if (s.av_tech >= 40) {
                        link('SCIENCE PROGRAM (LECTURER)', 'Academy', () => {
                          s.action11b = true;
                          s.event2 = true;
                        });
                      } else {
                        html('<p class="ulvendorown">Science program (lecturer)</p>');
                      }
                      html('<div class="tex10px"><br></div>');
                      if (s.av_aca >= 70) {
                        link('ACADEMICS (PROFESSOR)', 'Academy', () => {
                          s.action12b = true;
                          s.event2 = true;
                        });
                      } else {
                        html('<p class="ulvendorown">Academics (professor)</p>');
                      }
                      html('<div class="tex10px"><br></div>');
                      if (s.av_tech >= 70) {
                        link('SCIENCE PROGRAM (PROFESSOR)', 'Academy', () => {
                          s.action13b = true;
                          s.event2 = true;
                        });
                      } else {
                        html('<p class="ulvendorown">Science program (professor)</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.dayblock >= 1 && t.okage === true && s.teacher === 0 && s.program === 0) {
                      text(' ');
                      el('em', {}, () => {
                        el('strong', {}, () => {
                          text('Free ');
                          show(s.girlname, '$girlname');
                          text(' from all other assignments before applying her to the Academy.');
                        });
                      });
                      text(' ');
                    }
                    text(' ');
                    if (t.okage !== true && s.teacher === 0 && s.program === 0) {
                      text(' ');
                      el('em', {}, () => {
                        el('strong', {}, () => {
                          show(s.girlname, '$girlname');
                          html(' is too young to <br>work at the Academy!');
                        });
                      });
                      text(' ');
                    }
                  });
                });
              });
            } else {
              text(' ');
              include('AcaTexts');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (
            s.action4 === true ||
            s.action5 === true ||
            s.action6 === true ||
            s.action7 === true ||
            s.action8 === true ||
            s.action9 === true
          ) {
            text(' ');
            t.goco = true;
            text(' ');
            if (s.action5 === true || s.action9 === true) {
              t.gowolf = true;
            }
            text(' ');
            include('AcaTexts');
            text(' ');
            if (t.unsetnogo === true) {
              text(' ');
              delete t.goco;
              text(' ');
            }
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action <= 10 && t.gowolf !== true && s.event !== 1) {
            text(' ');
            if (s.pic === 0) {
              text(' ');
              image(s.imgpath + 'Interiors/academy1.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 1) {
              text(' ');
              image(s.imgpath + 'Interiors/teach_hemme.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 2) {
              text(' ');
              image(s.imgpath + 'Interiors/teach_wolf.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 8) {
              text(' ');
              image(s.imgpath + 'Interiors/teach_nicole.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.gowolf === true || s.event === 1) {
            text(' ');
            image(s.imgpath + 'Interiors/wolfclass.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action2 !== true && s.action8 !== true) {
              text(' ');
              if (s.action !== 2 && s.action <= 3 && s.action3 !== true && t.closed !== true) {
                text(' ');
                link('courses', 'Academy', () => {
                  s.action = 2;
                  s.action3 = false;
                });
                text(' ');
                if (s.aca_work >= 1) {
                  link('End assignment', 'Scaving', () => {
                    s.scaving = 53;
                  });
                }
                text(' ');
                if (s.quest_cat === 21 && t.cathere === true) {
                  link('Announce cure', 'Scaving', () => {
                    s.scaving = 34;
                    s.adpos = 0;
                  });
                }
                text(' ');
              } else {
                text(' ');
                if (s.quest_cat === 21 && s.girlid === 13) {
                  link('Announce cure', 'Scaving', () => {
                    s.scaving = 34;
                    s.adpos = 0;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.quest_seve === 1 && t.okadd === true) {
                if (s.cash >= 6530) {
                  link('Add Seve to household', 'M2Scaving', () => {
                    s.m2scaving = 4;
                    s.adpos = 2;
                    s.cash -= 6530;
                  });
                } else {
                  html('<p class="usedpass">Add seve (no cash!)</p>');
                }
              }
              text(' ');
              if (s.action === 2 || s.action3 === true || s.closed === true) {
                html('<p class="usedpass">courses</p>');
              }
              text(' ');
              if (s.action <= 3) {
                text(' ');
                if (
                  s.aca_work !== 1 &&
                  s.aca_work !== 2 &&
                  s.aca_work !== 3 &&
                  s.aca_work !== 99 &&
                  s.action !== 3 &&
                  s.action3 !== true &&
                  s.wolf !== 1 &&
                  t.nogo !== true &&
                  t.goco !== true &&
                  t.closed !== true
                ) {
                  link('Apply for work', 'Academy', () => {
                    s.action = 3;
                    s.action3 = false;
                  });
                } else {
                  html('<p class="usedpass">Apply for work</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.action === 4) {
                text(' ');
                link('Apply', 'Academy', () => {
                  s.action = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.action === 5) {
                text(' ');
                link('Apply', 'Academy', () => {
                  s.action = 8;
                });
                text(' ');
              }
              text(' ');
              if (s.action === 6) {
                text(' ');
                link('Apply', 'Academy', () => {
                  s.action = 9;
                });
                text(' ');
              }
              text(' ');
              if (s.action >= 4 && s.action <= 6) {
                text(' ');
                link('Back', 'Academy', () => {
                  s.action = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action2 === true) {
              text(' ');
              if (s.event === 1) {
                text(' ');
                link('Scold him', 'Academy', () => {
                  s.event = 11;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 2) {
                text(' ');
                link('Duel genius', 'Academy', () => {
                  s.event = 22;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 3) {
                text(' ');
                link('Scold class', 'Academy', () => {
                  s.event = 33;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 4) {
                text(' ');
                link('Make effort', 'Academy', () => {
                  s.event = 44;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 6) {
                text(' ');
                link('Duel child', 'Academy', () => {
                  s.event = 66;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 7) {
                text(' ');
                link('Increase effort', 'Academy', () => {
                  s.event = 77;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 8) {
                text(' ');
                link('Scold bullies', 'Academy', () => {
                  s.event = 88;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 9) {
                text(' ');
                link('Scold class', 'Academy', () => {
                  s.event = 99;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action8 === true && s.action8b !== true && s.event !== 1) {
              text(' ');
              if (t.wolfaway !== true) {
                text(' ');
                if (s.event !== 1) {
                  link('Nadarian Wolf', 'Academy', () => {
                    s.event = 1;
                  });
                } else {
                  html('<p class="usedpass">Nadarian Wolf</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (s.event !== 1 && s.askedawolf !== true) {
                  link('Nadarian Wolf', 'MScaving', () => {
                    s.mscaving = 74;
                    s.adpos = 0;
                  });
                } else {
                  html('<p class="usedpass">Nadarian Wolf</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.event !== 2) {
                link('Carl Hemme', 'Scaving', () => {
                  s.scaving = 43;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
              } else {
                html('<p class="usedpass">Carl Hemme</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.action8b === true) {
              text(' ');
              if (s.quest_oldone <= 8) {
                text(' ');
                if (s.event === 11) {
                  text(' ');
                  link('I know about the prowler', 'Academy', () => {
                    s.event = 13;
                  });
                  text(' ');
                }
                text(' ');
                if (s.event === 13) {
                  text(' ');
                  link('No, tell me the truth!', 'Academy', () => {
                    s.event = 14;
                  });
                  text(' ');
                  link("Alright, it's not my business", 'Academy', () => {
                    s.event = 15;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.quest_oldone >= 9 && s.quest_oldone <= 11 && s.yidtalk !== true && s.wintontalk !== true) {
                text(' ');
                link('Sell pentacle', 'Academy', () => {
                  s.quest_oldone = 12;
                  s.event = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.yidtalk === true) {
              text(' ');
              t.nogo = true;
              text(' ');
              if (s.event === 76) {
                text(' ');
                link('Tell the whole story', 'Academy', () => {
                  s.event = 16;
                  s.disp_wolf = 2;
                });
                text(' ');
                link('No details', 'Academy', () => {
                  s.event = 17;
                  s.disp_wolf = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.event >= 73 && s.event !== 76) {
                text(' ');
                if (s.action5b !== true) {
                  link("What's happening underneath Ikaanos?", 'Academy', () => {
                    s.event = 74;
                    s.action5b = true;
                  });
                } else {
                  html('<p class="usedpass">What\'s happening underneath Ikaanos?</p>');
                }
                text(' ');
                if (s.action6b !== true) {
                  link('That book must be valuable!', 'Academy', () => {
                    s.event = 75;
                    s.action6b = true;
                  });
                } else {
                  html('<p class="usedpass">That book must be valuable!</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.event >= 16 && s.event !== 76 && s.action5b === true) {
                text(' ');
                link('Leave', 'Academy', () => {
                  s.event = 0;
                  s.action8 = false;
                  s.yidtalk = false;
                  s.action8b = false;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.wintontalk === true) {
              text(' ');
              if (s.event === 112) {
                text(' ');
                link('Tell the whole story', 'Academy', () => {
                  s.event = 113;
                });
                text(' ');
                link('Ask about Winton (discretely)', 'Academy', () => {
                  s.event = 114;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 114) {
                text(' ');
                link('Tell the whole story', 'Academy', () => {
                  s.event = 113;
                  s.action14 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.event === 113) {
                text(' ');
                link('Count me in!', 'Academy', () => {
                  s.event = 116;
                });
                text(' ');
                link("We'll have to see", 'Academy', () => {
                  s.event = 117;
                });
                text(' ');
              }
              text(' ');
              if (s.event >= 116) {
                text(' ');
                link('Leave', 'Academy', () => {
                  s.action8 = false;
                  s.event = 0;
                  s.action = 1;
                  s.action8b = false;
                  s.wintontalk = false;
                });
                text(' ');
              }
              text('  ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action2 !== true) {
              text(' ');
              if (s.action8 !== true) {
                text(' ');
                if (s.aca_work >= 1) {
                  text(' ');
                  if (s.daycount >= 69 && s.daycount <= 120 && s.action3 !== true && t.nogo !== true) {
                    text(' ');
                    if (s.aca >= 75) {
                      link('Tutor (Academics)', 'Academy', () => {
                        s.action2 = true;
                        s.action3 = false;
                        s.aca_work = 1;
                      });
                    }
                    text(' ');
                    if (s.tech >= 75) {
                      link('Tutor (Science)', 'Academy', () => {
                        s.action2 = true;
                        s.action3 = false;
                        s.aca_work = 2;
                      });
                    }
                    text(' ');
                  } else {
                    html('<p class="usedpass">Tutor (Academics)</p><p class="usedpass">Tutor (Science)</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.action3 === true) {
                text(' ');
                if (t.nogo !== true) {
                  text(' ');
                  link('Back', 'Academy', () => {
                    s.action3 = false;
                  });
                  text(' ');
                } else {
                  html('<p class="usedpass">back</p>');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.action8 !== true) {
                t.nogo = true;
                link('End class', 'Academy', () => {
                  s.action2b = true;
                  s.event = 0;
                });
              }
              text(' ');
            }
            text(' ');
            if (
              s.action2 !== true &&
              s.action3 !== true &&
              s.action8 !== true &&
              t.goco !== true &&
              t.closed !== true
            ) {
              text(' ');
              link('Talk to professors', 'Academy', () => {
                s.action8 = true;
                s.action = 0;
              });
              text(' ');
            }
            text(' ');
            if (t.goco === true && s.action8 !== true) {
              html('<p class="usedpass">Talk to professors</p>');
            }
            text(' ');
            if (s.action8 === true && t.nogo !== true) {
              text(' ');
              if (s.quest_oldone >= 6 && s.quest_oldone <= 12 && s.action8b !== true && s.event === 1) {
                link('About that pentacle', 'Academy', () => {
                  s.action8b = true;
                  s.event = 11;
                });
              }
              text(' ');
              if (s.quest_yid === 4 && s.action8b !== true && s.event === 1 && s.oldone3 !== 5) {
                link("About Mr. Amber's notes", 'Academy', () => {
                  s.quest_yid = 5;
                  s.yidtalk = true;
                  s.action8b = true;
                  s.event = 76;
                });
              }
              text(' ');
              if (s.oldone3 === 5 && s.action8b !== true && s.event === 1) {
                link('About Joseph Winton', 'Academy', () => {
                  s.oldone3 = 6;
                  s.wintontalk = true;
                  s.action8b = true;
                  s.event = 112;
                });
              }
              text(' ');
              link('Back', 'Academy', () => {
                s.action8 = false;
                s.event = 0;
                s.action = 1;
                s.action8b = false;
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
        delete s.showarielle;
      });
    });
  });
}
