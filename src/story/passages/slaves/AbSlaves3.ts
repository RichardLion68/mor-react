// Migrated from Twine passage "AbSlaves3" (tags: nobr).
import {
  action,
  el,
  goto,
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
import { unmetRequirements } from '../../lib/spy';

export const meta = { name: 'AbSlaves3', tags: ['nobr'] };

export default function p_AbSlaves3() {
  if (s.jobpage === undefined) {
    s.jobpage = 1;
  }
  if (s.jobpage === 3 && s.mch === undefined) {
    s.jobpage = 2;
  }
  t.wscap = 9;
  if (s.oldworkshop === undefined) {
    t.wscap = 6;
  }
  t.test = t.dayblock;
  if (t.girlid === 2 && t.masterlove >= 50 && s.rebbus >= 1) {
    t.rebbusok = true;
  }
  if (t.chancellor === true || t.npc.girlid === 49) {
    text(' ');
    t.block = true;
    text(' ');
    t.guardblock = 1;
    text(' ');
  }
  if (t.npc.girlid === 49) {
    t.guardblock = 2;
    t.blocktitles = true;
    t.blockherald = true;
    s.jobpage = 1;
  }
  if (t.npc.willpower <= 9 || t.npc.likesadist >= 50) {
    t.okdevi = true;
  }
  if (t.npc.sex === 1) {
    t.okdevi = false;
  }
  if (t.npc.age <= 17) {
    t.okdevi = false;
  }
  if (t.npc.age >= 27 && t.npc.beauty <= 79) {
    t.okdevi = false;
  }
  if (s.faction.ikaanos.control <= 19 && s.facen.e9 >= 1) {
    t.nikaclosed = true;
  }
  if (t.beauty >= 60 && t.charisma >= 60 && t.traitextro >= 25 && (t.npc.per >= 70 || t.npc.dancing >= 70)) {
    t.okdragon = true;
  }
  if (s.maxmasters <= 3) {
    t.slavemasterok = true;
  } else {
    t.slavemasterok = false;
  }
  t.statre = 3;
  if (t.npc.sex === 0) {
    t.sertit = 'house maid';
  } else {
    t.sertit = 'footman';
  }
  if (t.npc.sex === 1) {
    t.statre = 4;
  }
  t.arenaok = false;
  if (t.npc.age <= 59 && t.npc.age >= 13 && t.npc.sex === 0 && t.npc.bondage <= 0) {
    t.arenaok = 1;
  }
  if (t.npc.age <= 59 && t.npc.age >= 13 && t.npc.sex === 0 && t.npc.bondage <= 0) {
    t.arenaok = 1;
  }
  if (s.arenanpcs < s.maxarenanpcs && t.arenablock !== true) {
    t.arenaok = 1;
  } else {
    t.arenaok = 2;
  }
  if (t.sex === 1 || t.age < 13) {
    t.arenaok = 2;
  }
  if (t.npc.girlid === 39) {
    t.arenaok = 3;
  }
  if (t.npc.willpower >= 15) {
    text(' ');
    if (t.npc.girlid === 51 || t.npc.girlid === 52) {
      t.arenaok = false;
    }
    text(' ');
  }
  if (t.npc.sex === 0 && t.npc.status >= 4 && t.npc.traitrel === 5 && t.npc.devotion >= 60) {
    t.devote = true;
  }
  if (
    t.npc.sex === 0 &&
    t.npc.bondage === 0 &&
    t.block !== true &&
    (t.npc.status <= 3 || t.npc.willpower <= 19 || t.npc.status >= 9 || t.devote === true)
  ) {
    t.monaok = true;
  }
  t.wscap = 7;
  t.tasksok = true;
  if (t.npc.busy >= 1) {
    delete t.tasksok;
  }
  if (t.npc.bondage >= 1) {
    delete t.tasksok;
  }
  if (t.npc.dayblock === 999 && t.npc.bondage === 0) {
    t.tasksok = true;
  }
  if (t.npc.dayblock === 25 || t.npc.dayblock === 26) {
    delete t.tasksok;
  }
  if (t.block === true) {
    delete t.tasksok;
  }
  el('div', { class: 'headsign' }, () => {
    el('div', { class: 'uppernocut' }, () => {
      show(t.girlname, '_girlname');
      text(' ');
      if (t.npc.status === 10) {
        show(s.pcLastName, '$pcLastName');
      } else {
        show(t.npc.last, '_npc.last');
      }
    });
  });
  t.day = t.npc.dayblock;
  delete t.intit;
  el('div', { class: 'row' }, () => {
    el('div', { class: 'vendorleft' }, () => {
      el('div', { class: 'signvendor' }, () => {
        if (t.chancellor !== true) {
          text(' ');
          if (s.jobpage === 1) {
            text('House jobs');
          }
          text(' ');
          if (s.jobpage === 2) {
            text('Stores');
          }
          text(' ');
          if (s.jobpage === 3) {
            text('city assignments');
          }
          text(' ');
          if (s.jobpage === 4) {
            text('city properties');
          }
          text(' ');
          if (s.jobpage === 5) {
            text('colonial');
          }
          text('  ');
        } else {
          text(' Chancellor ');
        }
      });
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          html('<div class="resholdersmall"></div>');
          el('div', { class: 'resholdersmall' }, () => {
            if (s.jobpage !== 1) {
              hovertip('House jobs', () => {
                imageLink(s.imgpath + 'Butt/job1.png', 'SMenu2', () => {
                  s.jobpage = 1;
                });
              });
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/job1.png');
              });
            }
          });
          el('div', { class: 'resholdersmall' }, () => {
            if (s.jobpage !== 2) {
              hovertip('stores', () => {
                imageLink(s.imgpath + 'Butt/job2.png', 'SMenu2', () => {
                  s.jobpage = 2;
                });
              });
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/job2.png');
              });
            }
          });
          el('div', { class: 'resholdersmall' }, () => {
            if (s.jobpage !== 3) {
              hovertip('city assignments', () => {
                imageLink(s.imgpath + 'Butt/job3.png', 'SMenu2', () => {
                  s.jobpage = 3;
                });
              });
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/job3.png');
              });
            }
          });
          el('div', { class: 'resholdersmall' }, () => {
            if (s.jobpage !== 4) {
              hovertip('city properties', () => {
                imageLink(s.imgpath + 'Butt/job4.png', 'SMenu2', () => {
                  s.jobpage = 4;
                });
              });
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/job4.png');
              });
            }
          });
          el('div', { class: 'resholdersmall' }, () => {
            if (s.jobpage !== 5) {
              hovertip('colonial properties', () => {
                imageLink(s.imgpath + 'Butt/job5.png', 'SMenu2', () => {
                  s.jobpage = 5;
                });
              });
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/job5.png');
              });
            }
          });
          html('<div class="resholdersmall"></div>');
        });
      });
      html('<div class="tex5px"><br></div>');
      if (s.jobpage === 1) {
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 5;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 52;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (
                t.block !== true &&
                t.npc.dayblock === 0 &&
                (t.npc.status <= t.statre || t.npc.status === 9 || t.npc.status === 10)
              ) {
                text(' ');
                if (t.npc.title !== 901) {
                  link(
                    () => show(t.sertit, '_sertit'),
                    'SMenu2',
                    () => {
                      s.workchange = 5;
                    },
                  );
                } else {
                  el('p', { class: 'ulsmallused' }, () => {
                    show(t.sertit, '_sertit');
                  });
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 5) {
                  el('p', { class: 'ulsmallselect' }, () => {
                    show(t.sertit, '_sertit');
                  });
                } else {
                  el('p', { class: 'ulsmallused' }, () => {
                    show(t.sertit, '_sertit');
                  });
                }
                text(' ');
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 12;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 53;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (s.gardenskill === undefined && t.npc.dayblock === 0 && t.block !== true) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('gardener', 'SMenu2', () => {
                    s.workchange = 12;
                  });
                } else {
                  html('<p class="ulsmallused">gardener</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 12) {
                  html('<p class="ulsmallselect">gardener</p>');
                } else {
                  html('<p class="ulsmallused">gardener</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 14;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 55;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.npc.dayblock === 0 && t.block !== true) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('janitor', 'SMenu2', () => {
                    s.workchange = 14;
                  });
                } else {
                  html('<p class="ulsmallused">janitor</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 14) {
                  html('<p class="ulsmallselect">janitor</p>');
                } else {
                  html('<p class="ulsmallused">janitor</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 15;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 56;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.npc.dayblock === 0 && t.block !== true && s.accountskill === undefined && t.npc.masterlove >= 15) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('accountant', 'SMenu2', () => {
                    s.workchange = 15;
                  });
                } else {
                  html('<p class="ulsmallused">accountant</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 15) {
                  html('<p class="ulsmallselect">accountant</p>');
                } else {
                  html('<p class="ulsmallused">accountant</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        if (t.npc.masterlove >= 20) {
          t.gok = true;
        }
        if (t.npc.willpower <= 4) {
          t.gok = true;
        }
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 16;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 57;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.npc.status >= 1 && t.gok === true && t.npc.dayblock === 0 && t.guardblock !== 1) {
                text(' ');
                link('guard', 'SMenu2', () => {
                  s.workchange = 16;
                });
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 16) {
                  html('<p class="ulsmallselect">guard</p>');
                } else {
                  html('<p class="ulsmallused">guard</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 17;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 58;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (
                t.npc.status >= 1 &&
                s.captainskill === undefined &&
                t.npc.masterlove >= 20 &&
                t.npc.dayblock === 0 &&
                t.block !== true
              ) {
                text(' ');
                link('captain', 'SMenu2', () => {
                  s.workchange = 17;
                });
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 17) {
                  html('<p class="ulsmallselect">captain</p>');
                } else {
                  html('<p class="ulsmallused">captain</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 18;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 115;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (
                t.npc.status >= 1 &&
                s.heraldskill === undefined &&
                t.npc.masterlove >= 20 &&
                t.npc.dayblock === 0 &&
                t.blockherald !== true
              ) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('herald', 'SMenu2', () => {
                    s.workchange = 18;
                  });
                } else {
                  html('<p class="ulsmallused">herald</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 18) {
                  html('<p class="ulsmallselect">herald</p>');
                } else {
                  html('<p class="ulsmallused">herald</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 13;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 54;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (
                t.npc.dayblock === 0 &&
                t.block !== true &&
                t.npc.masterlove >= 20 &&
                (t.npc.status <= 4 || t.npc.willpower <= 4 || t.npc.status >= 9)
              ) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('scavenger', 'SMenu2', () => {
                    s.workchange = 13;
                  });
                } else {
                  html('<p class="ulsmallused">scavenger</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 13) {
                  html('<p class="ulsmallselect">scavenger</p>');
                } else {
                  html('<p class="ulsmallused">scavenger</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 31;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 338;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (
                t.npc.dayblock === 0 &&
                t.block !== true &&
                t.npc.masterlove >= 20 &&
                (t.npc.status <= 4 || t.npc.willpower <= 4 || t.npc.status >= 9)
              ) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('hunter', 'SMenu2', () => {
                    s.workchange = 31;
                  });
                } else {
                  html('<p class="ulsmallused">hunter</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 31) {
                  html('<p class="ulsmallselect">hunter</p>');
                } else {
                  html('<p class="ulsmallused">hunter</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 19;
              hovertip(
                () => {
                  if (t.npc.age <= 17) {
                    html('<center>Assignment unavailable!<br> (Required age 18+)</center>');
                  } else {
                    text('enter educator menu');
                  }
                },
                () => {
                  text(' ');
                  if (t.npc.age >= 18) {
                    text(' ');
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        text(' ');
                        goto('SMenu2');
                        text(' ');
                        s.eduset = true;
                        text(' ');
                      },
                    );
                    text(' ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/info.png');
                    });
                  }
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.block !== true && t.npc.dayblock === 0 && t.slavemasterok === true && t.npc.age >= 18) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('educator', 'SMenu2', () => {
                    s.workchange = 19;
                  });
                } else {
                  html('<p class="ulsmallused">educator</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 19) {
                  html('<p class="ulsmallselect">educator</p>');
                } else {
                  html('<p class="ulsmallused">educator</p>');
                }
                text(' ');
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        if (setup.raanaModuleEnabledV16146('classroom')) {
          text(' ');
          if (s.mch !== undefined) {
            text(' ');
            if (s.mch.classroom !== undefined && s.mch.classroom.level >= 1) {
              text(' ');
              t.classStudentCount = 0;
              text(' ');
              t.classTeacherCount = 0;
              text(' ');
              for (t.classJobNpc of values(s.npc)) {
                text(' ');
                if (t.classJobNpc.dayblock === 200) {
                  t.classStudentCount += 1;
                }
                text(' ');
                if (t.classJobNpc.dayblock === 201) {
                  t.classTeacherCount += 1;
                }
                text(' ');
              }
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'ab1 lighthover' }, () => {
                    t.jobb = 200;
                    hovertip('Attends lessons in the Household classroom.', () => {
                      text(' ');
                      image(s.imgpath + 'Butt/info.png');
                      text(' ');
                    });
                  });
                  el('div', { class: 'ab2 ulsmall' }, () => {
                    if (t.npc.dayblock === 200) {
                      html('<p class="ulsmallselect">student</p>');
                    } else if (t.npc.dayblock === 0 && t.block !== true && t.classStudentCount < s.mch.classroom.occ) {
                      text(' ');
                      if (t.npc.title !== 901) {
                        link('student', 'SMenu2', () => {
                          s.workchange = 200;
                        });
                      } else {
                        html('<p class="ulsmallused">student</p>');
                      }
                      text(' ');
                    } else {
                      html('<p class="ulsmallused">student</p>');
                    }
                  });
                  el('div', { class: 'ab3' }, () => {
                    hovertip(
                      () => {
                        html('<center><strong>- CLASSROOM STUDENTS -</strong></center>');
                        for (t.cs of values(s.npc)) {
                          if (t.cs.dayblock === 200) {
                            el('li', {}, () => {
                              show(t.cs.girlname, '_cs.girlname');
                              text(' ');
                              show(t.cs.last, '_cs.last');
                            });
                          }
                        }
                      },
                      () => {
                        text(' ');
                        image(s.imgpath + 'Butt/occli.png');
                        text(' ');
                      },
                    );
                  });
                });
              });
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'ab1 lighthover' }, () => {
                    t.jobb = 201;
                    hovertip('Teaches pupils in the Household classroom.', () => {
                      text(' ');
                      image(s.imgpath + 'Butt/info.png');
                      text(' ');
                    });
                  });
                  el('div', { class: 'ab2 ulsmall' }, () => {
                    if (t.npc.dayblock === 201) {
                      html('<p class="ulsmallselect">teacher</p>');
                    } else if (t.npc.dayblock === 0 && t.block !== true && t.classTeacherCount === 0) {
                      text(' ');
                      if (t.npc.title !== 901) {
                        link('teacher', 'SMenu2', () => {
                          s.workchange = 201;
                        });
                      } else {
                        html('<p class="ulsmallused">teacher</p>');
                      }
                      text(' ');
                    } else {
                      html('<p class="ulsmallused">teacher</p>');
                    }
                  });
                  el('div', { class: 'ab3' }, () => {
                    hovertip(
                      () => {
                        html('<center><strong>- CLASSROOM TEACHER -</strong></center>');
                        for (t.ct of values(s.npc)) {
                          if (t.ct.dayblock === 201) {
                            el('li', {}, () => {
                              show(t.ct.girlname, '_ct.girlname');
                              text(' ');
                              show(t.ct.last, '_ct.last');
                            });
                          }
                        }
                      },
                      () => {
                        text(' ');
                        image(s.imgpath + 'Butt/occli.png');
                        text(' ');
                      },
                    );
                  });
                });
              });
            }
            text(' ');
          }
          text(' ');
        }
        text('   ');
        if (t.npc.girlid === 7) {
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                t.jobb = 8;
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (
                  t.npc.girlid === 7 &&
                  s.officetime === true &&
                  t.npc.masterlove >= 60 &&
                  s.nicpower >= -2000 &&
                  t.npc.dayblock === 0
                ) {
                  text(' ');
                  if (t.npc.title !== 901) {
                    link('news reporter', 'SMenu2', () => {
                      s.workchange = 8;
                    });
                  } else {
                    html('<p class="ulsmallused">news reporter</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.npc.dayblock === 8) {
                    html('<p class="ulsmallselect">news reporter</p>');
                  } else {
                    html('<p class="ulsmallused">news reporter</p>');
                  }
                }
              });
              el('div', { class: 'ab3' }, () => {
                include('JobEX');
              });
            });
          });
        }
        text('   ');
        if (t.npc.girlid === 45) {
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                t.jobb = 32;
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 313;
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (t.npc.dayblock === 0) {
                  text(' ');
                  if (t.npc.title !== 901) {
                    link('relic hunter', 'SMenu2', () => {
                      s.workchange = 32;
                    });
                  } else {
                    html('<p class="ulsmallused">relic hunter</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.npc.dayblock === 32) {
                    html('<p class="ulsmallselect">relic hunter</p>');
                  } else {
                    html('<p class="ulsmallused">relic hunter</p>');
                  }
                }
              });
              el('div', { class: 'ab3' }, () => {
                include('JobEX');
              });
            });
          });
        }
        text('  ');
      }
      text('   ');
      if (s.jobpage === 2) {
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 1;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 45;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (
                t.npc.sex === 0 &&
                t.npc.age >= 18 &&
                t.npc.age <= 19 &&
                s.workroo === 0 &&
                t.npc.dayblock === 0 &&
                t.npc.status <= 3 &&
                t.block !== true
              ) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('general store', 'SMenu2', () => {
                    s.workchange = 1;
                  });
                } else {
                  html('<p class="ulsmallused">general store</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 1) {
                  html('<p class="ulsmallselect">general store</p>');
                } else {
                  html('<p class="ulsmallused">general store</p>');
                }
                text(' ');
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 2;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 46;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.okdevi === true && s.workdevi === 0 && t.npc.dayblock === 0 && t.block !== true) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('devious tools', 'SMenu2', () => {
                    s.workchange = 2;
                  });
                } else {
                  html('<p class="ulsmallused">devious tools</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 2) {
                  html('<p class="ulsmallselect">devious tools</p>');
                } else {
                  html('<p class="ulsmallused">devious tools</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 3;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 47;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (s.workbook === 0 && t.npc.dayblock === 0 && t.block !== true && t.npc.age >= 18 && t.npc.sex === 0) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('book store', 'SMenu2', () => {
                    s.workchange = 3;
                  });
                } else {
                  html('<p class="ulsmallused">book store</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 3) {
                  html('<p class="ulsmallselect">book store</p>');
                } else {
                  html('<p class="ulsmallused">book store</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 4;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 48;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (s.workwalton === 0 && s.walthire >= 2 && t.npc.dayblock === 0 && t.block !== true) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('weapon store', 'SMenu2', () => {
                    s.workchange = 4;
                  });
                } else {
                  html('<p class="ulsmallused">weapon store</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 4) {
                  html('<p class="ulsmallselect">weapon store</p>');
                } else {
                  html('<p class="ulsmallused">weapon store</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 9;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 49;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (
                s.worknika === 0 &&
                t.npc.dayblock === 0 &&
                t.block !== true &&
                t.npc.sex === 0 &&
                t.nikaclosed !== true
              ) {
                text(' ');
                if (t.npc.title !== 901) {
                  link("Nika's Clothes", 'SMenu2', () => {
                    s.workchange = 9;
                  });
                } else {
                  html('<p class="ulsmallused">Nika\'s Clothes</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 9) {
                  html('<p class="ulsmallselect">Nika\'s Clothes</p>');
                } else if (t.nikaclosed === true) {
                  html('<p class="ulsmallused">Closed!</p>');
                } else {
                  html('<p class="ulsmallused">Nika\'s Clothes</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 30;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 1063;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (s.workcarp === 0 && t.npc.dayblock === 0 && t.block !== true && t.npc.age >= 12) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('carpenter', 'SMenu2', () => {
                    s.workchange = 30;
                  });
                } else {
                  html('<p class="ulsmallused">carpenter</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 30) {
                  html('<p class="ulsmallselect">carpenter</p>');
                } else {
                  html('<p class="ulsmallused">carpenter</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.jobb = 10;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 50;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (
                s.workgolden === 0 &&
                t.npc.dayblock === 0 &&
                t.block !== true &&
                t.npc.age >= 16 &&
                t.okdragon === true
              ) {
                text(' ');
                if (t.npc.title !== 901) {
                  link('golden dragon', 'SMenu2', () => {
                    s.workchange = 10;
                  });
                } else {
                  html('<p class="ulsmallused">golden dragon</p>');
                }
                text(' ');
              } else {
                text(' ');
                if (t.npc.dayblock === 10) {
                  html('<p class="ulsmallselect">golden dragon</p>');
                } else {
                  html('<p class="ulsmallused">golden dragon</p>');
                }
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
      }
      text('   ');
      if (s.jobpage === 3) {
        text(' ');
        if (s.showstudy === undefined && s.showteach === undefined) {
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                t.jobb = 25;
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 59;
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (s.sawarena >= 1 && t.arenaok === 1 && s.cash >= 125 && t.npc.dayblock === 0 && t.block !== true) {
                  text(' ');
                  link('the arena ($125)', 'SMenu2', () => {
                    s.workchange = 25;
                    s.cash -= 125;
                    s.removebutt = true;
                    s.arenanpcs += 1;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (t.npc.dayblock === 25) {
                    html('<p class="ulsmallselect">the arena</p>');
                  } else if (t.arenaok === 3) {
                    html('<p class="ulsmallused">banned!</p>');
                  } else if (t.arenaok === 2) {
                    html('<p class="ulsmallused">unavailable</p>');
                  } else {
                    html('<p class="ulsmallused">the arena ($125)</p>');
                  }
                }
              });
              el('div', { class: 'ab3' }, () => {
                include('JobEX');
              });
            });
          });
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                t.jobb = 26;
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 298;
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (s.sawmona >= 1 && t.monaok === true && s.cash >= 95 && t.npc.dayblock === 0 && t.block !== true) {
                  text(' ');
                  if (t.npc.title !== 901) {
                    link('the abbey ($95)', 'SMenu2', () => {
                      s.workchange = 26;
                      s.cash -= 95;
                      s.removebutt = true;
                    });
                  } else {
                    html('<p class="ulsmallused">the abbey ($95)</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.npc.dayblock === 26) {
                    html('<p class="ulsmallselect">the abbey</p>');
                  } else {
                    html('<p class="ulsmallused">the abbey ($95)</p>');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'ab3' }, () => {
                include('JobEX');
              });
            });
          });
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                t.jobb = 667;
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 365;
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (
                  t.npc.devotion >= 60 &&
                  t.npc.dayblock === 0 &&
                  t.block !== true &&
                  t.npc.traitrel !== 12 &&
                  t.npc.age >= 15
                ) {
                  text(' ');
                  if (t.npc.title !== 901) {
                    link('preacher', 'SMenu2', () => {
                      s.workchange = 36;
                    });
                  } else {
                    html('<p class="ulsmallused">preacher</p>');
                  }
                  text(' ');
                } else if (t.npc.dayblock === 36) {
                  html('<p class="ulsmallselect">preacher</p>');
                } else if (t.npc.traitrel === 12) {
                  html('<p class="ulsmallused">Unavailable</p>');
                } else {
                  html('<p class="ulsmallused">preacher</p>');
                }
              });
              el('div', { class: 'ab3' }, () => {
                include('JobEX');
              });
            });
          });
          if (
            t.npc.traitmayor >= 50 &&
            t.npc.girlid === 52 &&
            t.npc.aca >= 90 &&
            t.npc.admin >= 120 &&
            t.npc.int >= 90 &&
            s.hawaii !== 3
          ) {
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 345;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 354;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.npc.dayblock === 0) {
                    text(' ');
                    if (t.npc.title !== 901) {
                      link('Mayor', 'SMenu2', () => {
                        s.workchange = 35;
                        t.npc.traitmayor = 100;
                      });
                    } else {
                      html('<p class="ulsmallused">Mayor</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.dayblock === 35) {
                      html('<p class="ulsmallselect">Mayor</p>');
                    } else {
                      html('<p class="ulsmallused">Mayor</p>');
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
          }
          text(' ');
          if (t.npc.traitsky >= 1) {
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 345;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 345;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.npc.dayblock === 0) {
                    text(' ');
                    if (t.npc.title !== 901) {
                      link('SGPD officer', 'SMenu2', () => {
                        s.workchange = 34;
                      });
                    } else {
                      html('<p class="ulsmallused">SGPD officer</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.dayblock === 34) {
                      html('<p class="ulsmallselect">SGPD officer</p>');
                    } else {
                      html('<p class="ulsmallused">SGPD officer</p>');
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
          }
          text(' ');
          if (s.sawhospital >= 1) {
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 668;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 401;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.npc.med >= 70 && t.npc.dayblock === 0 && t.npc.age >= 18 && s.maxdoc >= 1) {
                    text(' ');
                    if (t.npc.title !== 901) {
                      link('doctor', 'SMenu2', () => {
                        s.workchange = 33;
                        s.maxdoc -= 1;
                      });
                    } else {
                      html('<p class="ulsmallused">doctor</p>');
                    }
                    text(' ');
                  } else if (t.npc.dayblock === 33) {
                    html('<p class="ulsmallselect">doctor</p>');
                  } else if (t.npc.traitrel === 129999) {
                    html('<p class="ulsmallused">Unavailable</p>');
                  } else {
                    html('<p class="ulsmallused">doctor</p>');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 669;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 402;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.npc.med >= 35 && t.npc.dayblock === 0 && t.npc.age >= 16 && s.maxnurse >= 1) {
                    text(' ');
                    if (t.npc.title !== 901) {
                      link('nurse', 'SMenu2', () => {
                        s.workchange = 29;
                        s.maxnurse -= 1;
                      });
                    } else {
                      html('<p class="ulsmallused">nurse</p>');
                    }
                    text(' ');
                  } else if (t.npc.dayblock === 29) {
                    html('<p class="ulsmallselect">nurse</p>');
                  } else if (t.npc.traitrel === 129999) {
                    html('<p class="ulsmallused">Unavailable</p>');
                  } else {
                    html('<p class="ulsmallused">nurse</p>');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
          }
          text('  ');
        }
        text('  ');
        if (setup.raanaModuleEnabledV16146('street_criminal')) {
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    s.raanaInfoNpc = t.npc.actnpc;
                    popup('RaanaStreetCriminalInfo');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (t.npc.dayblock === 706) {
                  html('<p class="ulsmallselect">street criminal</p>');
                } else if (
                  t.npc.dayblock === 0 &&
                  (t.npc.status === 2 || t.npc.status === 1) &&
                  t.npc.age >= 18 &&
                  t.block !== true
                ) {
                  if (t.npc.title !== 901) {
                    link('street criminal', 'SMenu2', () => {
                      s.workchange = 706;
                    });
                  } else {
                    html('<p class="ulsmallused">street criminal</p>');
                  }
                } else {
                  html('<p class="ulsmallused">street criminal</p>');
                }
              });
              el('div', { class: 'ab3' }, () => {
                hovertip(
                  '20:00-24:00. Survival determines daily income; Dexterity determines the chance of escaping detection.',
                  () => {
                    image(s.imgpath + 'Butt/occli.png');
                  },
                );
              });
            });
          });
          html('<div class="tex3px"><br></div>');
        }
        text('  ');
        include('AcaSlots');
        text(' ');
      }
      text('   ');
      if (s.jobpage === 4) {
        text(' ');
        if (s.workchange2 === undefined) {
          el('div', { class: 'raana-city-jobs-scroll-v1682' }, () => {
            html('<strong>- THE YARD -</strong>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 21;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 1061;
                      s.slote = 1;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (
                    t.npc.dayblock === 0 &&
                    t.block !== true &&
                    s.mch.yardslot1.type === 3 &&
                    (s.mch.yardslot1.other2 < t.wscap || s.mch.yardslot1.other3 === 0)
                  ) {
                    text(' ');
                    if (t.npc.title !== 901) {
                      link('workshop (I)', 'SMenu2', () => {
                        s.workchange2 = 21;
                      });
                    } else {
                      html('<p class="ulsmallused">workshop (I)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.dayblock === 21 || t.npc.dayblock === 210) {
                      html('<p class="ulsmallselect">workshop (I)</p>');
                    } else {
                      html('<p class="ulsmallused">workshop (I)</p>');
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 22;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 1061;
                      s.slote = 2;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (
                    t.npc.dayblock === 0 &&
                    t.block !== true &&
                    s.mch.yardslot2.type === 3 &&
                    (s.mch.yardslot2.other2 < t.wscap || s.mch.yardslot2.other3 === 0)
                  ) {
                    text(' ');
                    if (t.npc.title !== 901) {
                      link('workshop (II)', 'SMenu2', () => {
                        s.workchange2 = 22;
                      });
                    } else {
                      html('<p class="ulsmallused">workshop (II)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.dayblock === 22 || t.npc.dayblock === 220) {
                      html('<p class="ulsmallselect">workshop (II)</p>');
                    } else {
                      html('<p class="ulsmallused">workshop (II)</p>');
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 23;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 1061;
                      s.slote = 3;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (
                    t.npc.dayblock === 0 &&
                    t.block !== true &&
                    s.mch.yardslot3.type === 3 &&
                    (s.mch.yardslot3.other2 < t.wscap || s.mch.yardslot3.other3 === 0)
                  ) {
                    text(' ');
                    if (t.npc.title !== 901) {
                      link('workshop (III)', 'SMenu2', () => {
                        s.workchange2 = 23;
                      });
                    } else {
                      html('<p class="ulsmallused">workshop (III)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.dayblock === 23 || t.npc.dayblock === 230) {
                      html('<p class="ulsmallselect">workshop (III)</p>');
                    } else {
                      html('<p class="ulsmallused">workshop (III)</p>');
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 24;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 1061;
                      s.slote = 4;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (
                    t.npc.dayblock === 0 &&
                    t.block !== true &&
                    s.mch.yardslot4.type === 3 &&
                    (s.mch.yardslot4.other2 < t.wscap || s.mch.yardslot4.other3 === 0)
                  ) {
                    text(' ');
                    if (t.npc.title !== 901) {
                      link('workshop (IV)', 'SMenu2', () => {
                        s.workchange2 = 24;
                      });
                    } else {
                      html('<p class="ulsmallused">workshop (IV)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.dayblock === 24 || t.npc.dayblock === 240) {
                      html('<p class="ulsmallselect">workshop (IV)</p>');
                    } else {
                      html('<p class="ulsmallused">workshop (IV)</p>');
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
            html('<br><strong>- REDHAVEN -</strong>   ');
            if (setup.raanaCommanderQuartersBuiltV1653() === true) {
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'ab1 lighthover' }, () => {
                    hovertip(
                      'Appoint an experienced member of your Household to oversee the garrison and its operations.',
                      () => {
                        text(' ');
                        image(s.imgpath + 'Butt/info.png');
                        text(' ');
                      },
                    );
                  });
                  el('div', { class: 'ab2 ulsmall' }, () => {
                    if (t.npc.dayblock === 811) {
                      html('<p class="ulsmallselect">Garrison Cmdr</p> &nbsp; ');
                      link('quarters', 'RaanaCommander');
                      text('   ');
                      link('relieve', 'SMenu2', () => {
                        s.workchange = 99;
                      });
                      text(' ');
                    } else if (setup.raanaCommanderCanOfferV1653(t.npc.actnpc + 1) === true) {
                      text(' ');
                      link('Garrison Cmdr', 'RaanaCommanderRole', () => {
                        s.raanaCommanderCandidate = t.npc.actnpc + 1;
                      });
                      text(' ');
                    } else {
                      html('<p class="ulsmallused">Garrison Cmdr</p>');
                    }
                  });
                  html('<div class="ab3"></div>');
                });
              });
            }
            text('   ');
            if (setup.raanaGarrisonYardBuiltV1646() === true) {
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'ab1 lighthover' }, () => {
                    hovertip('Leads training drills at the Garrison yard.', () => {
                      image(s.imgpath + 'Butt/info.png');
                    });
                  });
                  el('div', { class: 'ab2 ulsmall' }, () => {
                    if (t.npc.raanaGarrisonYardTeacherV1646 === 1 || t.npc.raanaGarrisonYardTeacherV1646 === 2) {
                      el('p', { class: 'ulsmallselect' }, () => {
                        text('TY Instr. ');
                        print(t.npc.raanaGarrisonYardTeacherV1646);
                      });
                      action('relieve', () => {
                        setup.raanaGarrisonYardUnassignV1646(
                          'teacher',
                          Number(t.npc.raanaGarrisonYardTeacherV1646),
                          t.npc.actnpc,
                        );
                        goto('SMenu2');
                      });
                      text(' ');
                    } else if (t.npc.raanaGarrisonYardStudentV1646 === 1 || t.npc.raanaGarrisonYardStudentV1646 === 2) {
                      html('<p class="ulsmallused">TY Instructor</p>');
                    } else {
                      text(' ');
                      if (setup.raanaGarrisonRoleAvailableV1676('teacher', 1, t.npc.actnpc)) {
                        text(' ');
                        action('TY Instr. I', () => {
                          setup.raanaGarrisonYardAssignV1646('teacher', 1, t.npc.actnpc);
                          goto('SMenu2');
                        });
                        html('<br>');
                      }
                      text(' ');
                      if (setup.raanaGarrisonRoleAvailableV1676('teacher', 2, t.npc.actnpc)) {
                        text(' ');
                        action('TY Instr. II', () => {
                          setup.raanaGarrisonYardAssignV1646('teacher', 2, t.npc.actnpc);
                          goto('SMenu2');
                        });
                        text(' ');
                      }
                      text(' ');
                      if (
                        !setup.raanaGarrisonRoleAvailableV1676('teacher', 1, t.npc.actnpc) &&
                        !setup.raanaGarrisonRoleAvailableV1676('teacher', 2, t.npc.actnpc)
                      ) {
                        html('<p class="ulsmallused">TY Instructor</p>');
                      }
                      text(' ');
                    }
                  });
                  el('div', { class: 'ab3' }, () => {
                    hovertip('Training Yard instructors', () => {
                      image(s.imgpath + 'Butt/occli.png');
                    });
                  });
                });
              });
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'ab1 lighthover' }, () => {
                    hovertip('Trains with an instructor at the Garrison yard.', () => {
                      image(s.imgpath + 'Butt/info.png');
                    });
                  });
                  el('div', { class: 'ab2 ulsmall' }, () => {
                    if (t.npc.raanaGarrisonYardStudentV1646 === 1 || t.npc.raanaGarrisonYardStudentV1646 === 2) {
                      el('p', { class: 'ulsmallselect' }, () => {
                        text('TY Trainee ');
                        print(t.npc.raanaGarrisonYardStudentV1646);
                      });
                      action('leave', () => {
                        setup.raanaGarrisonYardUnassignV1646(
                          'student',
                          Number(t.npc.raanaGarrisonYardStudentV1646),
                          t.npc.actnpc,
                        );
                        goto('SMenu2');
                      });
                      text(' ');
                    } else if (t.npc.raanaGarrisonYardTeacherV1646 === 1 || t.npc.raanaGarrisonYardTeacherV1646 === 2) {
                      html('<p class="ulsmallused">TY Trainee</p>');
                    } else {
                      text(' ');
                      if (setup.raanaGarrisonRoleAvailableV1676('student', 1, t.npc.actnpc)) {
                        text(' ');
                        action('TY Trainee I', () => {
                          setup.raanaGarrisonYardAssignV1646('student', 1, t.npc.actnpc);
                          goto('SMenu2');
                        });
                        html('<br>');
                      }
                      text(' ');
                      if (setup.raanaGarrisonRoleAvailableV1676('student', 2, t.npc.actnpc)) {
                        text(' ');
                        action('TY Trainee II', () => {
                          setup.raanaGarrisonYardAssignV1646('student', 2, t.npc.actnpc);
                          goto('SMenu2');
                        });
                        text(' ');
                      }
                      text(' ');
                      if (
                        !setup.raanaGarrisonRoleAvailableV1676('student', 1, t.npc.actnpc) &&
                        !setup.raanaGarrisonRoleAvailableV1676('student', 2, t.npc.actnpc)
                      ) {
                        html('<p class="ulsmallused">TY Trainee</p>');
                      }
                      text(' ');
                    }
                  });
                  el('div', { class: 'ab3' }, () => {
                    hovertip('Training Yard trainees', () => {
                      image(s.imgpath + 'Butt/occli.png');
                    });
                  });
                });
              });
            }
            text('  ');
            if (setup.raanaGarrisonInfirmaryBuiltV1648() === true) {
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'ab1 lighthover' }, () => {
                    hovertip('Tends patients in the Garrison infirmary.', () => {
                      image(s.imgpath + 'Butt/info.png');
                    });
                  });
                  el('div', { class: 'ab2 ulsmall' }, () => {
                    if (t.npc.raanaGarrisonInfirmaryMedicV1648 === true) {
                      html('<p class="ulsmallselect">Infirm. Medic</p>');
                      action('relieve', () => {
                        setup.raanaGarrisonInfirmaryUnassignV1648(t.npc.actnpc + 1);
                        goto('SMenu2');
                      });
                      text(' ');
                    } else if (setup.raanaGarrisonRoleAvailableV1676('medic', 0, t.npc.actnpc)) {
                      text(' ');
                      if (t.npc.title !== 901) {
                        action('Infirm. Medic', () => {
                          setup.raanaGarrisonInfirmaryAssignV1648(t.npc.actnpc + 1);
                          goto('SMenu2');
                        });
                      } else {
                        html('<p class="ulsmallused">Infirm. Medic</p>');
                      }
                      text(' ');
                    } else {
                      html('<p class="ulsmallused">Infirm. Medic</p>');
                    }
                  });
                  el('div', { class: 'ab3' }, () => {
                    hovertip('Infirmary staff', () => {
                      image(s.imgpath + 'Butt/occli.png');
                    });
                  });
                });
              });
            }
            text('   ');
            if (s.mch.yardslot7.type === 3) {
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'ab1 lighthover' }, () => {
                    t.jobb = 27;
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        text(' ');
                        s.tutorial = 1061;
                        s.slote = 7;
                        popup('QuestTexts');
                        text(' ');
                      },
                    );
                  });
                  el('div', { class: 'ab2 ulsmall' }, () => {
                    if (
                      t.npc.dayblock === 0 &&
                      t.block !== true &&
                      s.mch.yardslot7.type === 3 &&
                      (s.mch.yardslot7.other2 < t.wscap || s.mch.yardslot7.other3 === 0)
                    ) {
                      text(' ');
                      if (t.npc.title !== 901) {
                        link('workshop (V)', 'SMenu2', () => {
                          s.workchange2 = 27;
                        });
                      } else {
                        html('<p class="ulsmallused">workshop (V)</p>');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (t.npc.dayblock === 27 || t.npc.dayblock === 270) {
                        html('<p class="ulsmallselect">workshop (V)</p>');
                      } else {
                        html('<p class="ulsmallused">workshop (V)</p>');
                      }
                      text(' ');
                    }
                  });
                  el('div', { class: 'ab3' }, () => {
                    include('JobEX');
                  });
                });
              });
            } else {
              text(' ');
            }
            text('   ');
            if (s.mch.yardslot8.type === 3) {
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'ab1 lighthover' }, () => {
                    t.jobb = 28;
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        text(' ');
                        s.tutorial = 1061;
                        s.slote = 8;
                        popup('QuestTexts');
                        text(' ');
                      },
                    );
                  });
                  el('div', { class: 'ab2 ulsmall' }, () => {
                    if (
                      t.npc.dayblock === 0 &&
                      t.block !== true &&
                      s.mch.yardslot8.type === 3 &&
                      (s.mch.yardslot8.other2 < t.wscap || s.mch.yardslot8.other3 === 0)
                    ) {
                      text(' ');
                      if (t.npc.title !== 901) {
                        link('workshop (VI)', 'SMenu2', () => {
                          s.workchange2 = 28;
                        });
                      } else {
                        html('<p class="ulsmallused">workshop (VI)</p>');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (t.npc.dayblock === 28 || t.npc.dayblock === 280) {
                        html('<p class="ulsmallselect">workshop (VI)</p>');
                      } else {
                        html('<p class="ulsmallused">workshop (VI)</p>');
                      }
                      text(' ');
                    }
                  });
                  el('div', { class: 'ab3' }, () => {
                    include('JobEX');
                  });
                });
              });
            } else {
              text(' ');
            }
            text('  ');
            if (s.mch.yardslot7.type === 14) {
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'ab1 lighthover' }, () => {
                    t.jobb = 37;
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        text(' ');
                        s.tutorial = 1061;
                        s.slote = 7;
                        popup('QuestTexts');
                        text(' ');
                      },
                    );
                  });
                  el('div', { class: 'ab2 ulsmall' }, () => {
                    if (
                      t.npc.dayblock === 0 &&
                      t.block !== true &&
                      s.mch.yardslot7.type === 14 &&
                      (s.mch.yardslot7.other2 < t.wscap || s.mch.yardslot7.other3 === 0)
                    ) {
                      text(' ');
                      if (t.npc.title !== 901) {
                        link('tavern (I)', 'SMenu2', () => {
                          s.workchange2 = 37;
                        });
                      } else {
                        html('<p class="ulsmallused">tavern (I)</p>');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (t.npc.dayblock === 37 || t.npc.dayblock === 370) {
                        html('<p class="ulsmallselect">tavern (I)</p>');
                      } else {
                        html('<p class="ulsmallused">tavern (I)</p>');
                      }
                      text(' ');
                    }
                  });
                  el('div', { class: 'ab3' }, () => {
                    include('JobEX');
                  });
                });
              });
            }
            text('  ');
            if (s.mch.yardslot8.type === 14) {
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'ab1 lighthover' }, () => {
                    t.jobb = 38;
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        text(' ');
                        s.tutorial = 1061;
                        s.slote = 8;
                        popup('QuestTexts');
                        text(' ');
                      },
                    );
                  });
                  el('div', { class: 'ab2 ulsmall' }, () => {
                    if (
                      t.npc.dayblock === 0 &&
                      t.block !== true &&
                      s.mch.yardslot8.type === 14 &&
                      (s.mch.yardslot8.other2 < t.wscap || s.mch.yardslot8.other3 === 0)
                    ) {
                      text(' ');
                      if (t.npc.title !== 901) {
                        link('tavern (II)', 'SMenu2', () => {
                          s.workchange2 = 38;
                        });
                      } else {
                        html('<p class="ulsmallused">tavern (II)</p>');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (t.npc.dayblock === 38 || t.npc.dayblock === 380) {
                        html('<p class="ulsmallselect">tavern (II)</p>');
                      } else {
                        html('<p class="ulsmallused">tavern (II)</p>');
                      }
                      text(' ');
                    }
                  });
                  el('div', { class: 'ab3' }, () => {
                    include('JobEX');
                  });
                });
              });
            }
            text('   ');
            if (s.mch.yardslot7.type <= 0) {
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="ab1 lighthover"> </div><div class="ab2 ulsmall"> <p class="ulsmallused">Baker\'s lot.</p>' +
                      ' </div>',
                  );
                  el('div', { class: 'ab3' }, () => {
                    include('JobEX');
                  });
                });
              });
            }
            text(' ');
            if (s.mch.yardslot8.type <= 0) {
              html('<div class="tex3px"><br></div>');
              el('div', { class: 'abholder' }, () => {
                el('div', { class: 'row' }, () => {
                  html(
                    '<div class="ab1 lighthover"> </div><div class="ab2 ulsmall"> <p class="ulsmallused">' +
                      "Speaker's sq.</p> </div>",
                  );
                  el('div', { class: 'ab3' }, () => {
                    include('JobEX');
                  });
                });
              });
            }
          });
        }
        text('  ');
        if (s.workchange2 >= 1) {
          html('<br>');
          if (s.workchange2 <= 28) {
            if (s.workchange2 === 21) {
              t.checkwork = s.mch.yardslot1.other2;
              t.checkforeman = s.mch.yardslot1.other3;
            }
            if (s.workchange2 === 22) {
              t.checkwork = s.mch.yardslot2.other2;
              t.checkforeman = s.mch.yardslot2.other3;
            }
            if (s.workchange2 === 23) {
              t.checkwork = s.mch.yardslot3.other2;
              t.checkforeman = s.mch.yardslot3.other3;
            }
            if (s.workchange2 === 24) {
              t.checkwork = s.mch.yardslot4.other2;
              t.checkforeman = s.mch.yardslot4.other3;
            }
            if (s.workchange2 === 27) {
              t.checkwork = s.mch.yardslot7.other2;
              t.checkforeman = s.mch.yardslot7.other3;
            }
            if (s.workchange2 === 28) {
              t.checkwork = s.mch.yardslot8.other2;
              t.checkforeman = s.mch.yardslot8.other3;
            }
            el('div', { class: 'ulsmall' }, () => {
              if (t.checkwork < t.wscap) {
                text(' ');
                action('worker', () => {
                  text(' ');
                  goto('SMenu2');
                  text(' ');
                  s.workchange = s.workchange2;
                  text(' ');
                  delete s.workchange2;
                  text(' ');
                });
                text(' ');
              } else {
                html('<p class="ulsmallused">worker</p>');
              }
              html('<div class="tex3px"><br></div>');
              if (t.checkforeman === 0) {
                text(' ');
                action('foreman', () => {
                  text(' ');
                  goto('SMenu2');
                  text(' ');
                  s.workchange = s.workchange2;
                  text(' ');
                  s.workchange *= 10;
                  text(' ');
                  delete s.workchange2;
                  text(' ');
                });
                text(' ');
              } else {
                html('<p class="ulsmallused">foreman</p>');
              }
              html('<div class="tex3px"><br></div>');
              action('cancel', () => {
                text(' ');
                goto('SMenu2');
                text(' ');
                delete s.workchange2;
                text(' ');
              });
            });
          }
          text('   ');
          if (s.workchange2 >= 37) {
            if (s.workchange2 === 37) {
              t.checkwork = s.mch.yardslot7.other2;
              t.checkforeman = s.mch.yardslot7.other3;
            }
            if (s.workchange2 === 38) {
              t.checkwork = s.mch.yardslot8.other2;
              t.checkforeman = s.mch.yardslot8.other3;
            }
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 37;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 308;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.checkwork < t.wscap && t.npc.age >= 12 && t.npc.status <= 3) {
                    text(' ');
                    action('worker', () => {
                      text(' ');
                      goto('SMenu2');
                      text(' ');
                      s.workchange = s.workchange2;
                      text(' ');
                      delete s.workchange2;
                      text(' ');
                      t.npc.reserved1 = 0;
                      text(' ');
                    });
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.reserved1 === 0 && (t.npc.dayblock === 37 || t.npc.dayblock === 38)) {
                      html('<p class="ulsmallselect">worker</p>');
                    } else {
                      html('<p class="ulsmallused">worker</p>');
                    }
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 37;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 309;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (
                    t.checkwork < t.wscap &&
                    t.npc.age >= 16 &&
                    t.block !== true &&
                    (t.npc.status <= 4 || t.npc.status >= 9)
                  ) {
                    text(' ');
                    action('bouncer', () => {
                      text(' ');
                      goto('SMenu2');
                      text(' ');
                      s.workchange = s.workchange2;
                      text(' ');
                      delete s.workchange2;
                      text(' ');
                      t.npc.reserved1 = 1;
                      text(' ');
                    });
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.reserved1 === 1 && (t.npc.dayblock === 37 || t.npc.dayblock === 38)) {
                      html('<p class="ulsmallselect">bouncer</p>');
                    } else {
                      html('<p class="ulsmallused">bouncer</p>');
                    }
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 37;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 310;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.checkwork < t.wscap && t.npc.age >= 16) {
                    text(' ');
                    action('performer', () => {
                      text(' ');
                      goto('SMenu2');
                      text(' ');
                      s.workchange = s.workchange2;
                      text(' ');
                      delete s.workchange2;
                      text(' ');
                      t.npc.reserved1 = 2;
                      text(' ');
                    });
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.reserved1 === 2 && (t.npc.dayblock === 37 || t.npc.dayblock === 38)) {
                      html('<p class="ulsmallselect">performer</p>');
                    } else {
                      html('<p class="ulsmallused">performer</p>');
                    }
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 37;
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.tutorial = 311;
                      popup('QuestTexts');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.checkforeman === 0 && t.npc.age >= 18) {
                    text(' ');
                    action('barkeeper', () => {
                      text(' ');
                      goto('SMenu2');
                      text(' ');
                      s.workchange = s.workchange2;
                      text(' ');
                      s.workchange *= 10;
                      text(' ');
                      delete s.workchange2;
                      text(' ');
                    });
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.dayblock === 370 || t.npc.dayblock === 380) {
                      html('<p class="ulsmallselect">barkeeper</p>');
                    } else {
                      html('<p class="ulsmallused">barkeeper</p>');
                    }
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                html('<div class="ab1 lighthover"> </div>');
                el('div', { class: 'ab2 ulsmall' }, () => {
                  action('cancel', () => {
                    text(' ');
                    goto('SMenu2');
                    text(' ');
                    delete s.workchange2;
                    text(' ');
                  });
                });
                el('div', { class: 'ab3' }, () => {
                  include('JobEX');
                });
              });
            });
          }
          text('  ');
        }
        text('  ');
      }
      text('   ');
      if (s.jobpage === 5) {
        text('  ');
        include('RaanaManhunterInit');
        text(' ');
        if (s.manout.built === 1) {
          text(' ');
          t.mhJobCount = 0;
          t.mhLeaderCount = 0;
          text(' ');
          for (t.mhJobNpc of values(s.npc)) {
            if (t.mhJobNpc.dayblock === 703) {
              t.mhJobCount += 1;
            }
            if (t.mhJobNpc.dayblock === 704) {
              t.mhLeaderCount += 1;
            }
          }
          t.mhJobCap = 4;
          if (s.manout.dorm >= 1) {
            t.mhJobCap = 8;
          }
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    text(' ');
                    s.raanaInfoNpc = t.npc.actnpc;
                    text(' ');
                    popup('RaanaManhunterInfo');
                    text(' ');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (t.npc.dayblock === 703) {
                  html('<p class="ulsmallselect">manhunter</p>');
                } else if (t.npc.dayblock === 0 && t.block !== true && t.mhJobCount < t.mhJobCap) {
                  link('manhunter', 'SMenu2', () => {
                    s.workchange = 703;
                  });
                  text(' ');
                } else {
                  html('<p class="ulsmallused">manhunter</p>');
                }
              });
              el('div', { class: 'ab3' }, () => {
                hovertip(
                  () => {
                    text('Assigned: ');
                    show(t.mhJobCount, '_mhJobCount');
                    text('/');
                    show(t.mhJobCap, '_mhJobCap');
                  },
                  () => {
                    image(s.imgpath + 'Butt/occli.png');
                  },
                );
              });
            });
          });
          if (s.manout.leaderroom === 1) {
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Butt/info.png');
                    },
                    () => {
                      text(' ');
                      s.raanaInfoNpc = t.npc.actnpc;
                      text(' ');
                      popup('RaanaManhunterLeaderInfo');
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.npc.dayblock === 704) {
                    html('<p class="ulsmallselect">manhunter leader</p>');
                  } else if (t.npc.dayblock === 0 && t.block !== true && t.mhLeaderCount === 0) {
                    link('manhunter leader', 'SMenu2', () => {
                      s.workchange = 704;
                    });
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">manhunter leader</p>');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  hovertip('Only one leader can be assigned.', () => {
                    image(s.imgpath + 'Butt/occli.png');
                  });
                });
              });
            });
          }
          html('<div class="tex3px"><br></div>');
        }
        text('  ');
        include('RaanaManhunterInit');
        text(' ');
        if (s.manout.built === 1 && s.manout.infirmary === 1) {
          text(' ');
          t.mhNurseCount = 0;
          for (t.mhNurseNpc of values(s.npc)) {
            if (t.mhNurseNpc.dayblock === 705) {
              t.mhNurseCount += 1;
            }
          }
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    s.raanaInfoNpc = t.npc.actnpc;
                    popup('RaanaManhunterNurseInfo');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (t.npc.dayblock === 705) {
                  html('<p class="ulsmallselect">outpost nurse</p>');
                } else if (t.npc.dayblock === 0 && t.block !== true && t.mhNurseCount === 0) {
                  if (t.npc.title !== 901) {
                    link('outpost nurse', 'SMenu2', () => {
                      s.workchange = 705;
                    });
                  } else {
                    html('<p class="ulsmallused">outpost nurse</p>');
                  }
                } else {
                  html('<p class="ulsmallused">outpost nurse</p>');
                }
              });
              el('div', { class: 'ab3' }, () => {
                hovertip('18:00-24:00. Only one Nurse can be assigned.', () => {
                  image(s.imgpath + 'Butt/occli.png');
                });
              });
            });
          });
          html('<div class="tex3px"><br></div>');
        }
        text('  ');
        if (s.quest_ave >= 3) {
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                t.jobb = 409;
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 1061;
                    s.slote = 9;
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (s.mch.yardslot9.other7 === 0 && t.block !== true && t.npc.dayblock === 0 && t.npc.age >= 18) {
                  text(' ');
                  if (t.npc.title !== 901) {
                    link('foreman (Zap)', 'SMenu2', () => {
                      s.workchange = 409;
                    });
                  } else {
                    html('<p class="ulsmallused">foreman (Zap)</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.npc.dayblock === 409) {
                    html('<p class="ulsmallselect">foreman (zap)</p>');
                  } else {
                    html('<p class="ulsmallused">foreman (zap)</p>');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'ab3' }, () => {
                include('JobEX');
              });
            });
          });
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                hovertip(
                  () => {
                    text('Send ');
                    show(t.npc.girlname, '_npc.girlname');
                    html(' off to work at Zapin Fields.<br><br>Note! This will permanently remove ');
                    if (t.npc.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    html(' from the game!<br><br><strong>Required status:</strong> Servant or less.');
                  },
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (
                  t.npc.status <= 3 &&
                  t.npc.bondage <= 0 &&
                  t.npc.girlid !== 353 &&
                  s.quest_ave >= 3 &&
                  t.tasksok === true
                ) {
                  text(' ');
                  if (s.mch.yardslot9.other5 <= 49) {
                    text(' ');
                    link('send off! (Zap)', 'MScaving', () => {
                      s.mscaving = 1004;
                      s.adpos = 0;
                    });
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">Zapin (full!)</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Send off! (Zap)</p>');
                }
              });
              el('div', { class: 'ab3' }, () => {
                t.jobb = 4090;
                include('JobEX');
              });
            });
          });
        } else {
          text(' ');
        }
        text('   ');
        if (s.mch.yardslot10.type === 16) {
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                t.jobb = 413;
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 1061;
                    s.slote = 10;
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (s.mch.yardslot10.other7 === 0 && t.block !== true && t.npc.dayblock === 0 && t.npc.age >= 18) {
                  text(' ');
                  if (t.npc.title !== 901) {
                    link('foreman (Kah)', 'SMenu2', () => {
                      s.workchange = 413;
                    });
                  } else {
                    html('<p class="ulsmallused">foreman (Kah)</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.npc.dayblock === 413) {
                    html('<p class="ulsmallselect">foreman (kah)</p>');
                  } else {
                    html('<p class="ulsmallused">foreman (kah)</p>');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'ab3' }, () => {
                include('JobEX');
              });
            });
          });
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                hovertip(
                  () => {
                    text('Send ');
                    show(t.npc.girlname, '_npc.girlname');
                    html(' off to work at the Kahill mines.<br><br>Note! This will permanently remove ');
                    if (t.npc.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    html(' from the game!<br><br><strong>Required status:</strong> Servant or less.');
                  },
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (t.npc.status <= 3 && t.npc.bondage <= 0 && t.npc.girlid !== 353 && t.tasksok === true) {
                  text(' ');
                  if (s.mch.yardslot10.other5 <= 74) {
                    text(' ');
                    link('send off! (kah)', 'MScaving', () => {
                      s.mscaving = 1005;
                      s.adpos = 0;
                    });
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">kahill (full!)</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Send off! (kah)</p>');
                }
              });
              el('div', { class: 'ab3' }, () => {
                t.jobb = 4130;
                include('JobEX');
              });
            });
          });
        } else {
          text(' ');
        }
        text('   ');
        if (s.mch.yardslot11.type === 16 && s.silfen5 === undefined) {
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                t.jobb = 414;
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 1061;
                    s.slote = 11;
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (s.mch.yardslot11.other7 === 0 && t.block !== true && t.npc.dayblock === 0 && t.npc.age >= 18) {
                  text(' ');
                  if (t.npc.title !== 901) {
                    link('foreman (silf)', 'SMenu2', () => {
                      s.workchange = 414;
                    });
                  } else {
                    html('<p class="ulsmallused">foreman (silf)</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.npc.dayblock === 414) {
                    html('<p class="ulsmallselect">foreman (silf)</p>');
                  } else {
                    html('<p class="ulsmallused">foreman (silf)</p>');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'ab3' }, () => {
                include('JobEX');
              });
            });
          });
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                hovertip(
                  () => {
                    text('Send ');
                    show(t.npc.girlname, '_npc.girlname');
                    html(' off to work at silfren mine.<br><br>Note! This will permanently remove ');
                    if (t.npc.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    html(' from the game!<br><br><strong>Required status:</strong> Servant or less.');
                  },
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (t.npc.status <= 3 && t.npc.bondage <= 0 && t.npc.girlid !== 353 && t.tasksok === true) {
                  text(' ');
                  if (s.mch.yardslot11.other5 <= 74) {
                    text(' ');
                    link('send off! (silf)', 'MScaving', () => {
                      s.mscaving = 1006;
                      s.adpos = 0;
                    });
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">silfren (full!)</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Send off! (silf)</p>');
                }
              });
              el('div', { class: 'ab3' }, () => {
                t.jobb = 4140;
                include('JobEX');
              });
            });
          });
        } else {
          text(' ');
        }
        text('   ');
        if (s.mch.yardslot20.type === 17 || s.mch.yardslot20.type === 15) {
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                t.jobb = 600;
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 1061;
                    s.slote = 20;
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (s.mch.yardslot20.other7 === 0 && t.block !== true && t.npc.dayblock === 0 && t.npc.age >= 18) {
                  text(' ');
                  if (s.mch.yardslot20.type === 17) {
                    text(' ');
                    t.workdark = 600;
                    text(' ');
                  }
                  text(' ');
                  if (s.mch.yardslot20.type === 15) {
                    text(' ');
                    t.workdark = 610;
                    text(' ');
                  }
                  text(' ');
                  if (t.npc.title !== 901) {
                    link('foreman (dar)', 'SMenu2', () => {
                      s.workchange = t.workdark;
                    });
                  } else {
                    html('<p class="ulsmallused">foreman (dar)</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.npc.dayblock === 600 || t.npc.dayblock === 610) {
                    html('<p class="ulsmallselect">foreman (dar)</p>');
                  } else {
                    html('<p class="ulsmallused">foreman (dar)</p>');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'ab3' }, () => {
                include('JobEX');
              });
            });
          });
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                hovertip(
                  () => {
                    text('Send ');
                    show(t.npc.girlname, '_npc.girlname');
                    html(' off to work at Darkmere.<br><br>Note! This will permanently remove ');
                    if (t.npc.sex === 0) {
                      text('her');
                    } else {
                      text('him');
                    }
                    html(' from the game!<br><br><strong>Required status:</strong> Servant or less.');
                  },
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (t.npc.status <= 3 && t.npc.bondage <= 0 && t.npc.girlid !== 353 && t.tasksok === true) {
                  text(' ');
                  if (s.mch.yardslot20.other5 <= 74) {
                    text(' ');
                    link('send off! (dar)', 'MScaving', () => {
                      s.mscaving = 1007;
                      s.adpos = 0;
                    });
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">dark (full!)</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Send off! (dar)</p>');
                }
              });
              el('div', { class: 'ab3' }, () => {
                t.jobb = 6000;
                include('JobEX');
              });
            });
          });
        } else {
          text(' ');
        }
        text('  ');
      }
      el('div', { class: 'clearnpc' }, () => {
        if (s.diff >= 3 && t.npc.busy >= 1) {
          text(' ');
          if (
            t.dayblock === 1 ||
            t.dayblock === 2 ||
            t.dayblock === 3 ||
            t.dayblock === 4 ||
            t.dayblock === 7 ||
            t.dayblock === 6 ||
            t.dayblock === 9 ||
            t.dayblock === 10 ||
            t.dayblock === 11 ||
            t.dayblock === 13 ||
            t.dayblock === 18 ||
            t.dayblock === 29 ||
            t.dayblock === 30 ||
            t.dayblock === 33 ||
            (t.dayblock >= 37 && t.dayblock <= 380)
          ) {
            text(' ');
            t.dayblocked2 = true;
          }
          text(' ');
        }
        if (t.dayblock === 5 && t.npc.title === 1) {
          t.dayblocked5 = true;
        }
        if (t.dayblock !== 0 && t.dayblock !== 999) {
          text(' ');
          if (t.dayblocked2 === true) {
            html('<p class="ulsmallused">At work!</p>');
          } else if (t.dayblocked5 === true) {
            html('<p class="ulsmallused">Title locked!</p>');
          } else {
            el('div', { class: 'ulsmall' }, () => {
              link('Clear', 'SMenu2', () => {
                s.workchange = 99;
                s.checkbef = 1;
              });
            });
          }
          text(' ');
        }
      });
    });
    el('div', { class: 'vendorleft' }, () => {
      delete t.jobb;
      t.intit = true;
      if (t.title === 0) {
        t.titled = 'No title';
      }
      if (t.title === 1) {
        t.titled = '<<if _sex is 0>>Head maid<<else>>Butler<</if>>';
      }
      if (t.title === 2) {
        t.titled = 'Pantry girl';
      }
      if (t.title === 3) {
        t.titled = 'Quartermaster';
      }
      if (t.title === 4) {
        if (t.npc.sex === 1) {
          t.titled = 'Manny';
        } else {
          t.titled = 'Nanny';
        }
      }
      if (t.title === 5) {
        t.titled = 'Floor crawler';
      }
      if (t.title === 6) {
        t.titled = 'Skulduggerist';
      }
      if (t.title === 7) {
        t.titled = 'Head chef';
      }
      if (t.title === 8) {
        t.titled = 'Nurse';
      }
      if (t.title === 10) {
        t.titled = 'Slave mistress';
      }
      if (t.title === 11) {
        t.titled = 'Herald';
      }
      if (t.title === 12) {
        t.titled = 'Stewardess';
      }
      if (t.title === 13) {
        t.titled = 'Skulduggerist';
      }
      if (t.title === 901) {
        t.titled = 'Heir';
      }
      if (t.title === 14) {
        t.titled = 'Spy chief';
      }
      el('div', { class: 'signvendor' }, () => {
        show(t.titled, '_titled');
      });
      html('<div class="row"><div class="resholdersmall"></div></div><div class="tex5px"><br></div>');
      if (t.npc.likesadist >= 40 || t.npc.willpower <= 24) {
        t.crawlok = true;
      }
      if (t.npc.title === 5) {
        text(' ');
        if (t.npc.likesadist >= 80 || t.npc.willpower <= 0) {
          t.crawlok = true;
        } else {
          t.crawlok = false;
        }
        text(' ');
      }
      if (t.blocksex === true) {
        t.crawlok = false;
      }
      if (t.sex === 1) {
        t.crawlok = false;
      }
      if (setup.raanaLaraPendingV1699(t.npc)) {
        t.crawlok = false;
      }
      if (t.npc.status >= 9 || t.npc.status <= 4) {
        t.duties1 = true;
      }
      if (t.npc.status >= 9 || t.npc.status <= 3) {
        t.duties2 = true;
      }
      t.tit = 'Head Maid';
      if (t.npc.sex === 1) {
        t.tit = 'Butler';
      }
      t.bedcheck = true;
      if (t.npc.scarefactor >= 3 && t.npc.willpower >= 20) {
        delete t.bedcheck;
      }
      if (t.npc.masterlove <= 19 && t.npc.willpower >= 20) {
        delete t.bedcheck;
      }
      if (t.blocktitles !== true) {
        text('  ');
        if (setup.raanaModuleEnabledV16146('heir')) {
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1' }, () => {
                hovertip(
                  'One heir. Household child, age 18, 200 Fame, 35 Prestige, no other title or marriage, military occupation or Unemployed. Daily Happiness, Affection, business income and diplomatic opportunities.',
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (t.npc.title === 901) {
                  link('Revoke Heir', 'SMenu2', () => {
                    s.titlechange = 0;
                  });
                  text(' ');
                } else if (setup.raanaHeirReasonV16143(t.npc) === '') {
                  link('Heir', 'SMenu2', () => {
                    s.titlechange = 901;
                  });
                  text(' ');
                } else {
                  t.raanaHeirReason = setup.raanaHeirReasonV16143(t.npc);
                  hovertip(
                    () => show(t.raanaHeirReason),
                    () => {
                      html('<p class="ulsmallused">Heir</p>');
                    },
                  );
                }
              });
              el('div', { class: 'ab3' }, () => {
                if (t.npc.title === 901) {
                  print(setup.raanaHeirChanceV16143(t.npc));
                  text('%');
                }
              });
            });
          });
        }
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.title2 = 1;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 111;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.npc.title === 0 && t.npc.dayblock === 5 && t.duties1 === true) {
                text(' ');
                if (t.npc.sex === 0) {
                  text(' ');
                  if (s.headmaid === 0) {
                    link(
                      () => show(t.tit, '_tit'),
                      'SMenu2',
                      () => {
                        s.titlechange = 1;
                      },
                    );
                  } else {
                    el('p', { class: 'ulsmallused' }, () => {
                      show(t.tit, '_tit');
                    });
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.butler === 0) {
                    link(
                      () => show(t.tit, '_tit'),
                      'SMenu2',
                      () => {
                        s.titlechange = 1;
                      },
                    );
                  } else {
                    el('p', { class: 'ulsmallused' }, () => {
                      show(t.tit, '_tit');
                    });
                  }
                  text(' ');
                }
                text(' ');
              } else if (t.npc.title === 1) {
                text(' ');
                link('Revoke title', 'SMenu2', () => {
                  s.titlechange = 0;
                });
                text(' ');
              } else {
                el('p', { class: 'ulsmallused' }, () => {
                  show(t.tit, '_tit');
                });
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.title2 = 2;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 112;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.title === 0 && s.pantry === 0 && t.npc.sex === 0 && t.duties2 === true) {
                text(' ');
                link('Pantry girl', 'SMenu2', () => {
                  s.titlechange = 2;
                });
                text(' ');
              } else if (t.title === 2) {
                text(' ');
                link('Revoke title', 'SMenu2', () => {
                  s.titlechange = 0;
                });
                text(' ');
              } else {
                html('<p class="ulsmallused">pantry girl</p>');
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.title2 = 3;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 113;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.title === 0 && s.quarter === 0) {
                text(' ');
                link('Quartermaster', 'SMenu2', () => {
                  s.titlechange = 3;
                });
                text(' ');
              } else if (t.title === 3) {
                text(' ');
                link('Revoke title', 'SMenu2', () => {
                  s.titlechange = 0;
                });
                text(' ');
              } else {
                html('<p class="ulsmallused">Quartermaster</p>');
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.title2 = 14;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  popup('SpyTexts');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              const unmet = unmetRequirements(t.npc);
              if (t.title === 0 && !s.spychief && unmet.length === 0) {
                link('spy chief', 'SMenu2', () => {
                  s.titlechange = 14;
                });
              } else if (t.title === 14) {
                link('Revoke title', 'SMenu2', () => {
                  s.titlechange = 0;
                });
              } else {
                hovertip(
                  () => {
                    if (t.title !== 0) html('<center>Already has another title.</center>');
                    else if (s.spychief) html('<center>The Spy Chief position is already filled.</center>');
                    else
                      html(
                        '<center>Requirements not met:<br>' +
                          unmet.map((u) => `${u.label} ${u.have}/${u.min}`).join('<br>') +
                          '</center>',
                      );
                  },
                  () => {
                    html('<p class="ulsmallused">spy chief</p>');
                  },
                );
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        t.statusok = false;
        if (t.npc.status <= 3) {
          t.statusok = true;
        }
        if (t.npc.status >= 8) {
          t.statusok = true;
        }
        if (t.npc.girlid === 51) {
          t.statusok = true;
        }
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.title2 = 4;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 117;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.title === 0 && t.statusok === true) {
                text(' ');
                if (t.npc.sex === 0) {
                  text(' ');
                  link('nanny', 'SMenu2', () => {
                    s.titlechange = 4;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (setup.raanaModuleEnabledV16146('npc_titles')) {
                    link('manny', 'SMenu2', () => {
                      s.titlechange = 4;
                    });
                  } else {
                    html('<p class="ulsmallused">nanny</p>');
                  }
                  text(' ');
                }
                text(' ');
              } else if (t.title === 4) {
                text(' ');
                link('Revoke title', 'SMenu2', () => {
                  s.titlechange = 0;
                });
                text(' ');
              } else {
                el('p', { class: 'ulsmallused' }, () => {
                  if (t.npc.sex === 0) {
                    text('nanny');
                  } else {
                    text('manny');
                  }
                });
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.title2 = 7;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 249;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.title === 0 && s.headchef === undefined) {
                text(' ');
                link('head chef', 'SMenu2', () => {
                  s.titlechange = 7;
                });
                text(' ');
              } else if (t.title === 7) {
                text(' ');
                link('Revoke title', 'SMenu2', () => {
                  s.titlechange = 0;
                });
                text(' ');
              } else {
                html('<p class="ulsmallused">head chef</p>');
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.title2 = 8;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 248;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.title === 0 && t.npc.med >= 25) {
                text(' ');
                link('nurse', 'SMenu2', () => {
                  s.titlechange = 8;
                });
                text(' ');
              } else if (t.title === 8) {
                text(' ');
                link('Revoke title', 'SMenu2', () => {
                  s.titlechange = 0;
                });
                text(' ');
              } else {
                html('<p class="ulsmallused">nurse</p>');
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.title2 = 4;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 118;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.title === 0 && t.crawlok === true) {
                text(' ');
                link('floor crawler', 'SMenu2', () => {
                  s.titlechange = 5;
                });
                text(' ');
              } else if (t.title === 5) {
                text(' ');
                link('Revoke title', 'SMenu2', () => {
                  s.titlechange = 0;
                });
                text(' ');
              } else {
                html('<p class="ulsmallused">floor crawler</p>');
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        if (t.rebbusok === true) {
          html('<div class="tex3px"><br></div>');
          el('div', { class: 'abholder' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'ab1 lighthover' }, () => {
                t.title2 = 6;
                action(
                  () => {
                    image(s.imgpath + 'Butt/info.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 119;
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
              el('div', { class: 'ab2 ulsmall' }, () => {
                if (t.title === 0) {
                  text(' ');
                  link('skulduggerist', 'SMenu2', () => {
                    s.titlechange = 6;
                    s.rebbus2 = 1;
                  });
                  text(' ');
                } else if (t.title === 6) {
                  text(' ');
                  link('Revoke title', 'SMenu2', () => {
                    s.titlechange = 0;
                    s.rebbus2 = 0;
                  });
                  text(' ');
                } else {
                  html('<p class="ulsmallused">skulduggerist</p>');
                }
              });
              el('div', { class: 'ab3' }, () => {
                include('JobEX');
              });
            });
          });
        }
        html(
          '<br><div class="tex8px"><br></div><div class="signvendor">unique titles</div><div class="tex3px">' +
            '<br></div>',
        );
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.title2 = 20;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 306;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (t.npc.title !== 901 && t.npc.status === 10 && s.firstwife === undefined) {
                text(' ');
                link('first wife', 'SMenu2', () => {
                  s.firstwife = t.npc.actnpc;
                });
                text(' ');
              } else if (s.firstwife === t.npc.actnpc) {
                text(' ');
                action('first wife [del]', () => {
                  text(' ');
                  goto('SMenu2');
                  text(' ');
                  delete s.firstwife;
                  text(' ');
                  if (s.broway !== 12 && t.npc.girlid !== 14) {
                    text(' ');
                    t.npc.traitloyal = 0;
                    text(' ');
                  }
                  text(' ');
                  if (t.npc.girlid !== 39) {
                    text(' ');
                    t.npc.salary = 0;
                    text(' ');
                    t.npc.salarynow = 0;
                    text(' ');
                  }
                  text(' ');
                });
                text(' ');
              } else {
                html('<p class="ulsmallused">first wife</p>');
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'abholder' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'ab1 lighthover' }, () => {
              t.title2 = 21;
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 307;
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            el('div', { class: 'ab2 ulsmall' }, () => {
              if (
                t.npc.title !== 901 &&
                t.blocksex !== true &&
                s.bedslave === undefined &&
                t.bedcheck === true &&
                t.npc.sex === 0 &&
                t.mychild !== true &&
                (t.npc.masterlove >= 90 ||
                  t.npc.likesadist >= 70 ||
                  t.npc.traitnymfo >= 51 ||
                  t.npc.willpower <= 4 ||
                  (t.npc.masterlove >= 60 && t.npc.likesadist >= 60))
              ) {
                text(' ');
                link('bed partner', 'SMenu2', () => {
                  s.bedslave = t.npc.actnpc;
                });
                text(' ');
              } else if (s.bedslave === t.npc.actnpc) {
                text(' ');
                action('bed part. [del]', () => {
                  text(' ');
                  goto('SMenu2');
                  text(' ');
                  delete s.bedslave;
                  text(' ');
                });
                text(' ');
              } else {
                html('<p class="ulsmallused">bed partner</p>');
              }
            });
            el('div', { class: 'ab3' }, () => {
              include('JobEX');
            });
          });
        });
      }
    });
  });
}
