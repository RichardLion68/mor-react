// Migrated from Twine passage "HouseR2" (tags: nobr).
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

export const meta = { name: 'HouseR2', tags: ['nobr'] };

export default function p_HouseR2() {
  if (s.hrulepage === undefined) {
    s.hrulepage = 1;
  }
  el('center', {}, () => {
    el('div', { class: 'storytop' }, () => {
      html('<br>');
      el('div', { class: 'row' }, () => {
        html('<div class="resholder"></div>');
        el('div', { class: 'resholder right' }, () => {
          html('<div class="tex5px"><br></div>');
          if (s.hrulepage >= 2) {
            el('div', { class: 'lighthover' }, () => {
              imageLink(s.imgpath + 'Butt/carrowleft.png', 'SMenu2', () => {
                s.hrulepage -= 1;
              });
            });
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/carrowleft.png');
            });
          }
        });
        html('<div class="resholderbig"></div><div class="resholderbig"></div>');
        el('div', { class: 'resholder left' }, () => {
          html('<div class="tex5px"><br></div>');
          if (s.hrulepage <= 1) {
            el('div', { class: 'lighthover' }, () => {
              imageLink(s.imgpath + 'Butt/carrowright.png', 'SMenu2', () => {
                s.hrulepage += 1;
              });
            });
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/carrowright.png');
            });
          }
        });
        html('<div class="resholder"></div>');
      });
    });
  });
  html('<div class="headsign"><div class="uppernocut">Houserules</div></div>');
  if (t.npc.sex === 1) {
    t.blockhsex = true;
  }
  if (t.npc.status >= 3 && t.npc.masterlove <= 74) {
    t.blockhsex = true;
  }
  if (t.npc.status >= 3 && t.npc.likesadist >= 70) {
    t.blockhsex = false;
  }
  if (t.npc.sex === 1) {
    t.blockhsex = true;
    t.man = true;
  }
  if (s.hrulepage === 1) {
    text('  ');
    t.rmast = 0;
    text(' ');
    t.rmastmax = 4;
    text('  ');
    if (s.mch.bedroom.furn7 <= 0) {
      t.rmastmax = 1;
    }
    text('  ');
    if (s.mch.bedroom.furn13 >= 1) {
      t.rmastmax = 8;
    }
    text(' ');
    if (s.mch.room1.type === 40) {
      t.r1 = 0;
      t.r1max = s.mch.room1.furn6;
      if (s.mch.room1.furn7 >= 1) {
        t.r1max += 2;
      }
    }
    text(' ');
    if (s.mch.room2.type === 40) {
      t.r2 = 0;
      t.r2max = s.mch.room2.furn6;
      if (s.mch.room2.furn7 >= 1) {
        t.r2max += 2;
      }
    }
    text(' ');
    if (s.mch.room3.type === 40) {
      t.r3 = 0;
      t.r3max = s.mch.room3.furn6;
      if (s.mch.room3.furn7 >= 1) {
        t.r3max += 2;
      }
    }
    text(' ');
    if (s.mch.room4.type === 40) {
      t.r4 = 0;
      t.r4max = s.mch.room4.furn6;
      if (s.mch.room4.furn7 >= 1) {
        t.r4max += 2;
      }
    }
    text(' ');
    if (s.mch.room5.type === 40) {
      t.r5 = 0;
      t.r5max = s.mch.room5.furn6;
      if (s.mch.room5.furn7 >= 1) {
        t.r5max += 2;
      }
    }
    text(' ');
    if (s.mch.room6.type === 40) {
      t.r6 = 0;
      t.r6max = s.mch.room6.furn6;
      if (s.mch.room6.furn7 >= 1) {
        t.r6max += 2;
      }
    }
    text(' ');
    if (s.mch.room7.type === 40) {
      t.r7 = 0;
      t.r7max = s.mch.room7.furn6;
      if (s.mch.room7.furn7 >= 1) {
        t.r7max += 2;
      }
    }
    text(' ');
    if (s.mch.room8.type === 40) {
      t.r8 = 0;
      t.r8max = s.mch.room8.furn6;
      if (s.mch.room8.furn7 >= 1) {
        t.r8max += 2;
      }
    }
    text(' ');
    for (t.whos of values(s.npc)) {
      text(' ');
      if (t.whos.state >= 1 && t.whos.sleep === 1) {
        t.rmast += 1;
      }
      text(' ');
      if (t.whos.state >= 1 && t.whos.sleep === 11) {
        t.r1 += 1;
      }
      text(' ');
      if (t.whos.state >= 1 && t.whos.sleep === 12) {
        t.r2 += 1;
      }
      text(' ');
      if (t.whos.state >= 1 && t.whos.sleep === 13) {
        t.r3 += 1;
      }
      text(' ');
      if (t.whos.state >= 1 && t.whos.sleep === 14) {
        t.r4 += 1;
      }
      text(' ');
      if (t.whos.state >= 1 && t.whos.sleep === 15) {
        t.r5 += 1;
      }
      text(' ');
      if (t.whos.state >= 1 && t.whos.sleep === 16) {
        t.r6 += 1;
      }
      text(' ');
      if (t.whos.state >= 1 && t.whos.sleep === 17) {
        t.r7 += 1;
      }
      text(' ');
      if (t.whos.state >= 1 && t.whos.sleep === 18) {
        t.r8 += 1;
      }
      text(' ');
    }
    text(' ');
    el('strong', {}, () => {
      el('div', { class: 'tutiruler' }, () => {
        html('<div class="tuti"> </div>');
        el('div', { class: 'tuti' }, () => {
          if (t.rmast >= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- Occupants -</strong></center>');
                for (t.sl of values(s.npc)) {
                  if (t.sl.sleep === 1) {
                    el('li', {}, () => {
                      show(t.sl.girlname, '_sl.girlname');
                      text(' ');
                      show(t.sl.last, '_sl.last');
                    });
                  }
                }
              },
              () => {
                text(' ');
                show(t.rmast, '_rmast');
                text('/');
                show(t.rmastmax, '_rmastmax');
                text(' ');
              },
            );
            text(' ');
          }
        });
        el('div', { class: 'tuti' }, () => {
          if (t.r1 >= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- Occupants -</strong></center>');
                for (t.sl of values(s.npc)) {
                  if (t.sl.sleep === 11) {
                    el('li', {}, () => {
                      show(t.sl.girlname, '_sl.girlname');
                      text(' ');
                      show(t.sl.last, '_sl.last');
                    });
                  }
                }
              },
              () => {
                text(' ');
                show(t.r1, '_r1');
                text('/');
                show(t.r1max, '_r1max');
                text(' ');
              },
            );
            text(' ');
          }
        });
        el('div', { class: 'tuti' }, () => {
          if (t.r2 >= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- Occupants -</strong></center>');
                for (t.sl of values(s.npc)) {
                  if (t.sl.sleep === 12) {
                    el('li', {}, () => {
                      show(t.sl.girlname, '_sl.girlname');
                      text(' ');
                      show(t.sl.last, '_sl.last');
                    });
                  }
                }
              },
              () => {
                text(' ');
                show(t.r2, '_r2');
                text('/');
                show(t.r2max, '_r2max');
                text(' ');
              },
            );
            text(' ');
          }
        });
        el('div', { class: 'tuti' }, () => {
          if (t.r3 >= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- Occupants -</strong></center>');
                for (t.sl of values(s.npc)) {
                  if (t.sl.sleep === 13) {
                    el('li', {}, () => {
                      show(t.sl.girlname, '_sl.girlname');
                      text(' ');
                      show(t.sl.last, '_sl.last');
                    });
                  }
                }
              },
              () => {
                text(' ');
                show(t.r3, '_r3');
                text('/');
                show(t.r3max, '_r3max');
                text(' ');
              },
            );
            text(' ');
          }
        });
        el('div', { class: 'tuti' }, () => {
          if (t.r4 >= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- Occupants -</strong></center>');
                for (t.sl of values(s.npc)) {
                  if (t.sl.sleep === 14) {
                    el('li', {}, () => {
                      show(t.sl.girlname, '_sl.girlname');
                      text(' ');
                      show(t.sl.last, '_sl.last');
                    });
                  }
                }
              },
              () => {
                text(' ');
                show(t.r4, '_r4');
                text('/');
                show(t.r4max, '_r4max');
                text(' ');
              },
            );
            text(' ');
          }
        });
        el('div', { class: 'tuti' }, () => {
          if (t.r5 >= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- Occupants -</strong></center>');
                for (t.sl of values(s.npc)) {
                  if (t.sl.sleep === 15) {
                    el('li', {}, () => {
                      show(t.sl.girlname, '_sl.girlname');
                      text(' ');
                      show(t.sl.last, '_sl.last');
                    });
                  }
                }
              },
              () => {
                text(' ');
                show(t.r5, '_r5');
                text('/');
                show(t.r5max, '_r5max');
                text(' ');
              },
            );
            text(' ');
          }
        });
        el('div', { class: 'tuti' }, () => {
          if (t.r6 >= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- Occupants -</strong></center>');
                for (t.sl of values(s.npc)) {
                  if (t.sl.sleep === 16) {
                    el('li', {}, () => {
                      show(t.sl.girlname, '_sl.girlname');
                      text(' ');
                      show(t.sl.last, '_sl.last');
                    });
                  }
                }
              },
              () => {
                text(' ');
                show(t.r6, '_r6');
                text('/');
                show(t.r6max, '_r6max');
                text(' ');
              },
            );
            text(' ');
          }
        });
        el('div', { class: 'tuti' }, () => {
          if (t.r7 >= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- Occupants -</strong></center>');
                for (t.sl of values(s.npc)) {
                  if (t.sl.sleep === 17) {
                    el('li', {}, () => {
                      show(t.sl.girlname, '_sl.girlname');
                      text(' ');
                      show(t.sl.last, '_sl.last');
                    });
                  }
                }
              },
              () => {
                text(' ');
                show(t.r7, '_r7');
                text('/');
                show(t.r7max, '_r7max');
                text(' ');
              },
            );
            text(' ');
          }
        });
        el('div', { class: 'tuti' }, () => {
          if (t.r8 >= 0) {
            text(' ');
            hovertip(
              () => {
                html('<center><strong>- Occupants -</strong></center>');
                for (t.sl of values(s.npc)) {
                  if (t.sl.sleep === 18) {
                    el('li', {}, () => {
                      show(t.sl.girlname, '_sl.girlname');
                      text(' ');
                      show(t.sl.last, '_sl.last');
                    });
                  }
                }
              },
              () => {
                text(' ');
                show(t.r8, '_r8');
                text('/');
                show(t.r8max, '_r8max');
                text(' ');
              },
            );
            text(' ');
          }
        });
      });
    });
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft ulsmall' }, () => {
        html('<div class="signvendor">SLEEP</div><div class="tex2px"><br></div>');
        if (t.npc.dayblock === 17) {
          text(' ');
          if (t.npc.sleep !== 10) {
            link("captain's room", 'SMenu2', () => {
              t.npc.sleep = 10;
            });
          } else {
            html('<p class="ulsmallselect">captain\'s room</p>');
          }
          text('  ');
        } else {
          text(' ');
          if (t.npc.sleep !== 0) {
            link('Dorms', 'SMenu2', () => {
              t.npc.sleep = 0;
            });
          } else {
            html('<p class="ulsmallselect">Dorms</p>');
          }
          text('  ');
        }
        html('<div class="tex5px"><br></div>');
        if (t.blockhsex !== true && t.blocksex !== true) {
          text(' ');
          if (t.npc.sleep !== 3) {
            link("Master's floor", 'SMenu2', () => {
              t.npc.sleep = 3;
            });
          } else {
            html('<p class="ulsmallselect">Master\'s floor</p>');
          }
          html('<div class="tex5px"><br></div>');
          if (t.rmast < t.rmastmax || t.npc.sleep === 1) {
            text(' ');
            if (t.npc.sleep !== 1) {
              link("Master's bed", 'SMenu2', () => {
                t.npc.sleep = 1;
              });
            } else {
              html('<p class="ulsmallselect">Master\'s bed</p>');
            }
            text(' ');
          } else {
            html('<p class="ulsmallused"> Bed full! </p>');
          }
          text(' ');
        } else {
          html(
            '<p class="ulsmallused">Master\'s floor</p><div class="tex5px"><br></div><p class="ulsmallused">' +
              "Master's bed</p>",
          );
        }
        text('  ');
        if (s.mch.room1.type === 40) {
          html('<div class="tex7px"><br></div>');
          t.occ = 0;
          for (t.occc of values(s.npc)) {
            text(' ');
            if (t.occc.sleep === 11 && t.occc.state >= 1) {
              text(' ');
              t.occ += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.npc.sleep !== 11) {
            text(' ');
            if (s.mch.room1.occ > t.occ) {
              text(' ');
              link(
                () => show('' + s.mch.room1.name, '""+$mch.room1.name'),
                'SMenu2',
                () => {
                  t.npc.sleep = 11;
                },
              );
              text(' ');
            } else {
              html('<p class="ulsmallused">Room full!</p>');
            }
            text(' ');
          } else {
            el('p', { class: 'ulsmallselect' }, () => {
              show(s.mch.room1.name, '$mch.room1.name');
            });
          }
          text(' ');
        } else {
          html('<div class="tex7px"><br></div>');
          el('p', { class: 'ulsmallused' }, () => {
            show(s.mch.room1.name, '$mch.room1.name');
          });
        }
        text('   ');
        if (s.mch.room2.type === 40) {
          html('<div class="tex5px"><br></div>');
          t.occ = 0;
          for (t.occc of values(s.npc)) {
            text(' ');
            if (t.occc.sleep === 12 && t.occc.state >= 1) {
              text(' ');
              t.occ += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.npc.sleep !== 12) {
            text(' ');
            if (s.mch.room2.occ > t.occ) {
              text(' ');
              link(
                () => show('' + s.mch.room2.name, '""+$mch.room2.name'),
                'SMenu2',
                () => {
                  t.npc.sleep = 12;
                },
              );
              text(' ');
            } else {
              html('<p class="ulsmallused">Room full!</p>');
            }
            text(' ');
          } else {
            el('p', { class: 'ulsmallselect' }, () => {
              show(s.mch.room2.name, '$mch.room2.name');
            });
          }
          text(' ');
        } else {
          html('<div class="tex5px"><br></div>');
          el('p', { class: 'ulsmallused' }, () => {
            show(s.mch.room2.name, '$mch.room2.name');
          });
        }
        text('   ');
        if (s.mch.room3.type === 40) {
          html('<div class="tex5px"><br></div>');
          t.occ = 0;
          for (t.occc of values(s.npc)) {
            text(' ');
            if (t.occc.sleep === 13 && t.occc.state >= 1) {
              text(' ');
              t.occ += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.npc.sleep !== 13) {
            text(' ');
            if (s.mch.room3.occ > t.occ) {
              text(' ');
              link(
                () => show('' + s.mch.room3.name, '""+$mch.room3.name'),
                'SMenu2',
                () => {
                  t.npc.sleep = 13;
                },
              );
              text(' ');
            } else {
              html('<p class="ulsmallused">Room full!</p>');
            }
            text(' ');
          } else {
            el('p', { class: 'ulsmallselect' }, () => {
              show(s.mch.room3.name, '$mch.room3.name');
            });
          }
          text(' ');
        } else {
          html('<div class="tex5px"><br></div>');
          el('p', { class: 'ulsmallused' }, () => {
            show(s.mch.room3.name, '$mch.room3.name');
          });
        }
        text('   ');
        if (s.mch.room4.type === 40) {
          html('<div class="tex5px"><br></div>');
          t.occ = 0;
          for (t.occc of values(s.npc)) {
            text(' ');
            if (t.occc.sleep === 14 && t.occc.state >= 1) {
              text(' ');
              t.occ += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.npc.sleep !== 14) {
            text(' ');
            if (s.mch.room4.occ > t.occ) {
              text(' ');
              link(
                () => show('' + s.mch.room4.name, '""+$mch.room4.name'),
                'SMenu2',
                () => {
                  t.npc.sleep = 14;
                },
              );
              text(' ');
            } else {
              html('<p class="ulsmallused">Room full!</p>');
            }
            text(' ');
          } else {
            el('p', { class: 'ulsmallselect' }, () => {
              show(s.mch.room4.name, '$mch.room4.name');
            });
          }
          text(' ');
        } else {
          html('<div class="tex5px"><br></div>');
          el('p', { class: 'ulsmallused' }, () => {
            show(s.mch.room4.name, '$mch.room4.name');
          });
        }
        text('   ');
        if (s.mch.room5.type === 40) {
          html('<div class="tex5px"><br></div>');
          t.occ = 0;
          for (t.occc of values(s.npc)) {
            text(' ');
            if (t.occc.sleep === 15 && t.occc.state >= 1) {
              text(' ');
              t.occ += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.npc.sleep !== 15) {
            text(' ');
            if (s.mch.room5.occ > t.occ) {
              text(' ');
              link(
                () => show('' + s.mch.room5.name, '""+$mch.room5.name'),
                'SMenu2',
                () => {
                  t.npc.sleep = 15;
                },
              );
              text(' ');
            } else {
              html('<p class="ulsmallused">Room full!</p>');
            }
            text(' ');
          } else {
            el('p', { class: 'ulsmallselect' }, () => {
              show(s.mch.room5.name, '$mch.room5.name');
            });
          }
          text(' ');
        } else {
          html('<div class="tex5px"><br></div>');
          el('p', { class: 'ulsmallused' }, () => {
            show(s.mch.room5.name, '$mch.room5.name');
          });
        }
        text('   ');
        if (s.mch.room6.type === 40) {
          html('<div class="tex5px"><br></div>');
          t.occ = 0;
          for (t.occc of values(s.npc)) {
            text(' ');
            if (t.occc.sleep === 16 && t.occc.state >= 1) {
              text(' ');
              t.occ += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.npc.sleep !== 16) {
            text(' ');
            if (s.mch.room6.occ > t.occ) {
              text(' ');
              link(
                () => show('' + s.mch.room6.name, '""+$mch.room6.name'),
                'SMenu2',
                () => {
                  t.npc.sleep = 16;
                },
              );
              text(' ');
            } else {
              html('<p class="ulsmallused">Room full!</p>');
            }
            text(' ');
          } else {
            el('p', { class: 'ulsmallselect' }, () => {
              show(s.mch.room6.name, '$mch.room6.name');
            });
          }
          text(' ');
        } else {
          html('<div class="tex5px"><br></div>');
          el('p', { class: 'ulsmallused' }, () => {
            show(s.mch.room6.name, '$mch.room6.name');
          });
        }
        text('   ');
        if (s.mch.room7.type === 40) {
          html('<div class="tex5px"><br></div>');
          t.occ = 0;
          for (t.occc of values(s.npc)) {
            text(' ');
            if (t.occc.sleep === 17 && t.occc.state >= 1) {
              text(' ');
              t.occ += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.npc.sleep !== 17) {
            text(' ');
            if (s.mch.room7.occ > t.occ) {
              text(' ');
              link(
                () => show('' + s.mch.room7.name, '""+$mch.room7.name'),
                'SMenu2',
                () => {
                  t.npc.sleep = 17;
                },
              );
              text(' ');
            } else {
              html('<p class="ulsmallused">Room full!</p>');
            }
            text(' ');
          } else {
            el('p', { class: 'ulsmallselect' }, () => {
              show(s.mch.room7.name, '$mch.room7.name');
            });
          }
          text(' ');
        } else {
          html('<div class="tex5px"><br></div>');
          el('p', { class: 'ulsmallused' }, () => {
            show(s.mch.room7.name, '$mch.room7.name');
          });
        }
        text('   ');
        if (s.mch.room8.type === 40) {
          html('<div class="tex5px"><br></div>');
          t.occ = 0;
          for (t.occc of values(s.npc)) {
            text(' ');
            if (t.occc.sleep === 18 && t.occc.state >= 1) {
              text(' ');
              t.occ += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.npc.sleep !== 18) {
            text(' ');
            if (s.mch.room8.occ > t.occ) {
              text(' ');
              link(
                () => show('' + s.mch.room8.name, '""+$mch.room8.name'),
                'SMenu2',
                () => {
                  t.npc.sleep = 18;
                },
              );
              text(' ');
            } else {
              html('<p class="ulsmallused">Room full!</p>');
            }
            text(' ');
          } else {
            el('p', { class: 'ulsmallselect' }, () => {
              show(s.mch.room8.name, '$mch.room8.name');
            });
          }
          text(' ');
        } else {
          html('<div class="tex5px"><br></div>');
          el('p', { class: 'ulsmallused' }, () => {
            show(s.mch.room8.name, '$mch.room8.name');
          });
        }
        text('    ');
        if (s.ownannex2) {
          html('<div class="tex5px"><br></div>');
          if (t.npc.sleep !== 66) {
            text(' ');
            link('The annex', 'SMenu2', () => {
              t.npc.sleep = 66;
            });
            text(' ');
          } else {
            html('<p class="ulsmallselect">the annex</p>');
          }
          text(' ');
        }
      });
      el('div', { class: 'vendorleft' }, () => {
        if (t.blocksex !== true) {
          html('<div class="signvendor">Call master</div>');
          el('center', {}, () => {
            text('"');
            el('strong', {}, () => {
              show(t.npc.callname, '_npc.callname');
            });
            text('"');
          });
          html('<div class="tex5px"><br></div>');
          el('div', { class: 'ulsmall' }, () => {
            link('Change', 'SMenu2', () => {
              s.changecall = true;
              s.inputname = true;
            });
          });
        }
        html('<br>');
        if (
          (setup.raanaModuleEnabledV16146('house_rules') &&
            t.npc.age >= 18 &&
            t.npc.sex === 0 &&
            t.blocksex !== true &&
            (t.npc.mychild === true || (t.blockhsex !== true && t.blocksex2 !== true))) ||
          (!setup.raanaModuleEnabledV16146('house_rules') &&
            t.blocksex !== true &&
            t.blockhsex !== true &&
            t.blocksex2 !== true)
        ) {
          html('<div class="signvendor">SHAVE</div>');
          el('div', { class: 'ulsmall' }, () => {
            if (t.npc.shave !== 1) {
              link('Daily', 'SMenu2', () => {
                t.npc.shave = 1;
              });
            } else {
              html('<p class="ulsmallselect">Daily</p>');
            }
            html('<div class="tex7px"><br></div>');
            if (t.npc.shave !== 2) {
              link('Once a week', 'SMenu2', () => {
                t.npc.shave = 2;
              });
            } else {
              html('<p class="ulsmallselect">Once a week</p>');
            }
            html('<div class="tex7px"><br></div>');
            if (t.npc.shave !== 3) {
              link('Never', 'SMenu2', () => {
                t.npc.shave = 3;
              });
            } else {
              html('<p class="ulsmallselect">Never</p>');
            }
          });
          html('<br><div class="signvendor">Totalube(™)</div>');
          if (t.npc.girlid === 39 && t.npc.willpower >= 1 && t.npc.status !== 10) {
            text(' ');
            t.totmar = true;
            text(' ');
          }
          if (t.totmar === true) {
            html('<br>');
            el('strong', {}, () => {
              text('You have to marry ');
              show(t.girlname, '_girlname');
              html(' to <br> enable this feature! ');
            });
          } else {
            el('div', { class: 'ulsmall' }, () => {
              if (t.npc.lube === true) {
                link('OFF', 'SMenu2', () => {
                  t.npc.lube = false;
                });
              } else {
                html('<p class="ulsmallselect">off</p>');
              }
              html('<div class="tex7px"><br></div>');
              if (t.npc.lube !== true) {
                link('on', 'SMenu2', () => {
                  t.npc.lube = true;
                });
              } else {
                html('<p class="ulsmallselect">on</p>');
              }
            });
          }
          html('<br>');
        } else {
          html('<br><br>');
          el('center', {}, () => {
            el('strong', {}, () => {
              html('OPTIONS UNAVAILABLE! <br><br>');
              el('em', {}, () => {
                text(' ');
                if (t.blocksex !== true && t.blocksex2 !== true) {
                  text(' ');
                  if (t.man === true) {
                    text('Female sex undefined!');
                  } else {
                    html(
                      "Raise this NPC's Affection (Loving+)<br> or Corruption (70+) to unlock <br> more house rules!",
                    );
                  }
                }
              });
            });
          });
          html('<br>');
        }
      });
    });
  }
  text(' ');
  if (s.hrulepage === 2) {
    if (s.salbutt === undefined) {
      s.salbutt = 5;
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorleft' }, () => {
        el('div', { class: 'signvendor' }, () => {
          if (t.chancellor === true) {
            text('state donation');
          } else {
            text(' ');
            action('Salary', () => {
              text(' ');
              goto('SMenu2');
              text(' ');
              if (s.salbutt === 5) {
                text(' ');
                s.salbutt = 50;
                text(' ');
              } else if (s.salbutt === 50) {
                text(' ');
                s.salbutt = 100;
                text(' ');
              } else if (s.salbutt === 100) {
                text(' ');
                s.salbutt = 500;
                text(' ');
              } else if (s.salbutt === 500) {
                text(' ');
                s.salbutt = 1;
                text(' ');
              } else {
                text(' ');
                s.salbutt = 5;
                text(' ');
              }
              text(' ');
            });
            html('<br><br><strong>REQUIRED:</strong> ');
            if (t.npc.salarynow > t.npc.salary) {
              el('div', { class: 'green' }, () => {
                text('$');
                print(setup.formatNumber(t.npc.salary));
              });
            } else if (t.npc.salarynow < t.npc.salary) {
              el('div', { class: 'red' }, () => {
                text('$');
                print(setup.formatNumber(t.npc.salary));
              });
            } else {
              text('$');
              print(setup.formatNumber(t.npc.salary));
            }
            text(' ');
          }
        });
        include('SalScript');
        if (t.npc.salarynow < 0) {
          t.npc.salarynow = 0;
        }
        html('<br>');
        el('div', { class: 'row ulexsmall padd40left padd40right' }, () => {
          el('div', { class: 'resholder3' }, () => {
            html('<div class="tex4px"><br></div>');
            if (t.npc.salarynow >= 1) {
              action(
                () => {
                  text('-$');
                  show(s.salbutt, '$salbutt');
                },
                () => {
                  goto('SMenu2');
                  t.npc.salarynow -= s.salbutt;
                },
              );
            } else {
              el('p', { class: 'ulexsmallused' }, () => {
                text('-$');
                show(s.salbutt, '$salbutt');
              });
            }
          });
          el('div', { class: 'resholder3' }, () => {
            html('<div class="tex7px"><br></div>');
            el('div', { class: 'tex16px' }, () => {
              if (t.npc.salarynow <= t.paysal2) {
                text('$');
                print(setup.formatNumber(t.npc.salarynow));
              } else {
                hovertip('Insufficient funds!', () => {
                  el('div', { class: 'red' }, () => {
                    text('$');
                    print(setup.formatNumber(t.npc.salarynow));
                  });
                });
              }
            });
          });
          el('div', { class: 'resholder3' }, () => {
            html('<div class="tex4px"><br></div>');
            action(
              () => {
                text('+$');
                show(s.salbutt, '$salbutt');
              },
              () => {
                goto('SMenu2');
                t.npc.salarynow += s.salbutt;
              },
            );
          });
        });
        html('<br>');
        el('div', { class: 'padd80left left' }, () => {
          html('<strong>Affection:</strong> ');
          if (t.affgain >= 0) {
            text('+');
          }
          hovertip(
            () => {
              html('<strong>Cap:</strong> Loving');
            },
            () => {
              show(t.affgain, '_affgain');
              text('/day.');
            },
          );
          html('<br><strong>Happiness:</strong> ');
          if (t.happgain >= 0) {
            text('+');
          }
          hovertip(
            () => {
              html('<strong>Cap:</strong> 80');
            },
            () => {
              show(t.happgain, '_happgain');
              text('/day.');
            },
          );
          html('<br><strong>Anger:</strong> ');
          if (t.angergain >= 0) {
            text('+');
          }
          show(t.angergain, '_angergain');
          text('/day. ');
        });
        html('<div class="tex11px"><br></div>');
        el('div', { class: 'signvendor' }, () => {
          action('Use F. crawlers', () => {
            text(' ');
            s.tutorial = 317;
            text('      ');
            popup('QuestTexts');
            text(' ');
          });
        });
        t.yes = false;
        if (s.likesadist >= 50 || s.traitnymfo >= 75 || s.traitperv >= 51) {
          t.yes = true;
        }
        if (s.likesadist >= 25 && t.npc.sex === 1) {
          t.yes = true;
        }
        if (t.age <= 17) {
          t.yes = false;
        }
        el('center', {}, () => {
          el('em', {}, () => {
            text(' ');
            if (t.yes === true) {
              html('<div class="green">WILL USE</div>');
            }
            text(' ');
            if (t.yes !== true) {
              html('<div class="red">WILL NOT USE</div>');
            }
            text(' ');
          });
        });
        html('<div class="tex3px"><br></div>');
        el('div', { class: 'ulsmall' }, () => {
          if (t.npc.usecrawl === 1) {
            link('not allowed', 'SMenu2', () => {
              t.npc.usecrawl = 0;
            });
          } else {
            html('<p class="ulsmallselect">not allowed</p>');
          }
          html('<div class="tex3px"><br></div>');
          if (t.npc.usecrawl === 0) {
            link('allowed', 'SMenu2', () => {
              t.npc.usecrawl = 1;
            });
          } else {
            html('<p class="ulsmallselect">allowed</p>');
          }
        });
        html('<br><div class="tex7px"><br></div>');
        if (t.blocksex === true || t.blockhsex === true || t.blocksex2 === true) {
          t.blockmbj = true;
        }
        if (s.c_npc === s.mbjgirl) {
          t.blockmbj = false;
        }
        if (t.blockmbj !== true && t.mychild !== true) {
          if (s.cancombj === true) {
            text(' ');
            if (s.addblow === true) {
              text(' ');
              s.mbjid.push(t.npc.actnpc);
              text(' ');
              if (t.npc.sleep === 1) {
                text(' ');
                s.mbjid.push(t.npc.actnpc);
                text(' ');
              }
              text(' ');
              if (t.npc.sleep === 3) {
                text(' ');
                s.mbjid.push(t.npc.actnpc);
                text(' ');
              }
              text(' ');
              if (t.npc.likesadist >= 90) {
                text(' ');
                s.mbjid.push(t.npc.actnpc);
                text(' ');
              }
              text(' ');
              delete s.addblow;
              text(' ');
            }
            text(' ');
            if (s.delblow === true) {
              text(' ');
              delete s.mbjgirl;
              text(' ');
              delete s.delblow;
              text(' ');
              s.mbjid.delete(t.npc.actnpc);
              text(' ');
            }
            text('  ');
          } else {
            text(' ');
            if (s.addblow === true) {
              text(' ');
              t.final = t.npc.actnpc;
              text(' ');
              t.final += 1;
              text(' ');
              s.mbjgirl = 'av' + t.final;
              text(' ');
              delete s.addblow;
              text(' ');
            }
            text(' ');
            if (s.delblow === true) {
              text(' ');
              delete s.mbjgirl;
              text(' ');
              delete s.delblow;
              text(' ');
            }
            text(' ');
          }
          el('div', { class: 'signvendor' }, () => {
            hovertip(
              () => {
                html('<center><strong>- ASSIGNED GIRLS -</strong></center>');
                for (t.asd2 of values(s.npc)) {
                  text(' ');
                  if (t.asd2.morningblow === true) {
                    el('li', {}, () => {
                      show(t.asd2.girlname, '_asd2.girlname');
                      text(' ');
                      show(t.asd2.last, '_asd2.last');
                    });
                  }
                  text(' ');
                }
                text(' ');
              },
              () => {
                html('<div class="red">Morning blowjob</div>');
              },
            );
            html('<br><div class="tex5px"><br></div>');
            el('div', { class: 'row padd5right' }, () => {
              html('<div class="resholdersmall"></div>');
              el('div', { class: 'resholdersmall opac' }, () => {
                image(s.imgpath + 'Butt/job_empty.png');
              });
              el('div', { class: 'resholdersmall' }, () => {
                if (s.quickmbj !== true) {
                  hovertip(
                    () => {
                      html('<center>quick morning blowjobs<br>status: off</center>');
                    },
                    () => {
                      el('div', { class: 'opac' }, () => {
                        imageLink(s.imgpath + 'Butt/changer_time.png', 'SMenu2', () => {
                          s.quickmbj = true;
                        });
                      });
                    },
                  );
                } else {
                  text(' ');
                  hovertip(
                    () => {
                      html('<center>quick morning blowjobs<br>status: on</center>');
                    },
                    () => {
                      imageLink(s.imgpath + 'Butt/changer_time.png', 'SMenu2', () => {
                        s.quickmbj = false;
                      });
                    },
                  );
                  text(' ');
                }
              });
              el('div', { class: 'resholdersmall opac' }, () => {
                image(s.imgpath + 'Butt/job_empty.png');
              });
              html('<div class="resholdersmall"></div>');
            });
          });
          t.okblow = false;
          if (s.willpower <= 19 || s.likesadist >= 50 || s.likeoral >= 75 || t.catspec1 === true || s.afraid >= 20) {
            t.okblow = true;
          }
          if (s.willpower >= 20 && s.masterlove >= 75 && s.likesadist <= 49 && s.likeoral <= 74) {
            t.okblow = true;
          }
          if (s.girlid === 13 && s.masterlove >= 20 && s.scarefactor <= 2 && s.quest_cat <= 18) {
            t.okblow = true;
          }
          if (s.willpower >= 10 && s.afraid <= 19) {
            text(' ');
            if (s.scarefactor >= 3 || s.masterlove <= 9) {
              text(' ');
              t.okblow = false;
              text(' ');
            }
            text(' ');
          }
          if (t.npc.traitaddict === 66 && t.npc.traitaddictstr >= 1 && s.scarefactor <= 24) {
            t.okblow = true;
          }
          el('center', {}, () => {
            el('em', {}, () => {
              html('<div class="tex8px"><br></div>');
              if (t.okblow === true) {
                html('<div class="green">ACCEPTING</div>');
              }
              text(' ');
              if (t.okblow !== true) {
                html('<div class="red">REFUSES!</div>');
              }
              text(' ');
            });
          });
          html('<div class="tex5px"><br></div>');
          if (s.cancombj === true) {
            text(' ');
            if (s.mbjidtemp === undefined) {
              text(' ');
              s.mbjid = [];
              text(' ');
              s.mbjidtemp = true;
              text(' ');
              t.npc.morningblow = false;
              text(' ');
              delete s.mbjgirl;
              text(' ');
            }
            text(' ');
            if (t.okblow === true || t.npc.morningblow === true) {
              text(' ');
              if (t.npc.morningblow === true) {
                el('div', { class: 'ulsmall' }, () => {
                  link('unassign', 'SMenu2', () => {
                    t.npc.morningblow = false;
                    s.delblow = true;
                  });
                });
              } else {
                text(' ');
                if (s.mbjgirl === undefined) {
                  html('<p class="ulsmallselect">unassigned</p>');
                }
                text(' ');
                if (s.mbjgirl !== undefined) {
                  text(' ');
                  if (t.npc.morningblow !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('assign', 'SMenu2', () => {
                        t.npc.morningblow = true;
                        s.addblow = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">assigned</p>');
                  }
                  text('  ');
                }
                html('<div class="tex3px"><br></div>');
                if (s.mbjgirl === undefined || t.npc.morningblow === true) {
                  text(' ');
                  if (t.npc.morningblow !== true) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('assign', 'SMenu2', () => {
                        t.npc.morningblow = true;
                        s.addblow = true;
                      });
                    });
                  } else {
                    html('<p class="ulsmallselect">assigned</p>');
                  }
                  text('  ');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
          } else {
            text(' ');
            if (t.npc.morningblow === true) {
              link('unassign', 'SMenu2', () => {
                t.npc.morningblow = false;
                s.delblow = true;
              });
            } else {
              if (s.mbjgirl === undefined) {
                html('<p class="ulsmallselect">unassigned</p>');
              }
              if (s.mbjgirl !== undefined) {
                el('center', {}, () => {
                  html('<em><strong>Task occupied!</strong></em><br>');
                  for (t.asd2 of values(s.npc)) {
                    if (t.asd2.morningblow === true) {
                      el('em', {}, () => {
                        text('(');
                        show(t.asd2.girlname, '_asd2.girlname');
                        text(' ');
                        show(t.asd2.last, '_asd2.last');
                        text(')');
                      });
                    }
                  }
                });
              }
            }
            html('<div class="tex7px"><br></div>');
            if (s.mbjgirl === undefined || t.npc.morningblow === true) {
              text(' ');
              if (t.npc.morningblow !== true) {
                link('assign', 'SMenu2', () => {
                  t.npc.morningblow = true;
                  s.addblow = true;
                });
              } else {
                html('<p class="ulsmallselect">assigned</p>');
              }
              text('  ');
            }
            text(' ');
          }
          text(' ');
        }
      });
      el('div', { class: 'vendorleft ulsmall' }, () => {
        t.assigned1 = 0;
        t.assigned2 = 0;
        t.assigned3 = 0;
        t.assigned4 = 0;
        for (t.master of values(s.npc)) {
          text(' ');
          delete t.stopmas;
          text(' ');
          if (t.master.dayblock === 19) {
            text(' ');
            if (t.mastname1 === undefined) {
              text(' ');
              t.mastname1 = t.master.girlname;
              text(' ');
              t.mast1 = t.master.actnpc;
              text(' ');
              t.mast1ass = t.master.actnpc;
              text(' ');
              t.stopmas = true;
              text(' ');
            }
            text(' ');
            if (t.mastname2 === undefined && t.stopmas !== true) {
              text(' ');
              t.mastname2 = t.master.girlname;
              text(' ');
              t.mast2 = t.master.actnpc;
              text(' ');
              t.mast2ass = t.master.actnpc;
              text(' ');
              t.stopmas = true;
              text(' ');
            }
            text(' ');
            if (t.mastname3 === undefined && t.stopmas !== true) {
              text(' ');
              t.mastname3 = t.master.girlname;
              text(' ');
              t.mast3 = t.master.actnpc;
              text(' ');
              t.mast3ass = t.master.actnpc;
              text(' ');
              t.stopmas = true;
              text(' ');
            }
            text(' ');
            if (t.mastname4 === undefined && t.stopmas !== true) {
              text(' ');
              t.mastname4 = t.master.girlname;
              text(' ');
              t.mast4 = t.master.actnpc;
              text(' ');
              t.mast4ass = t.master.actnpc;
              text(' ');
              t.stopmas = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        for (t.ass of values(s.npc)) {
          text(' ');
          if (t.ass.assigned === t.mast1ass && t.ass.assigned >= 0) {
            t.assigned1 += 1;
          }
          text(' ');
          if (t.ass.assigned === t.mast2ass && t.ass.assigned >= 0) {
            t.assigned2 += 1;
          }
          text(' ');
          if (t.ass.assigned === t.mast3ass && t.ass.assigned >= 0) {
            t.assigned3 += 1;
          }
          text(' ');
          if (t.ass.assigned === t.mast4ass && t.ass.assigned >= 0) {
            t.assigned4 += 1;
          }
          text(' ');
        }
        text(' ');
        if (t.npc.assigned >= 0 || t.npc.status <= 4 || t.npc.status >= 9) {
          t.showma = true;
        }
        text('  ');
        if (t.npc.status === 5 && (t.npc.willpower <= 14 || t.npc.respect >= 30)) {
          text(' ');
          t.showma = true;
          text(' ');
        }
        text(' ');
        if (t.showma === true && t.npc.dayblock !== 19) {
          text('   ');
        }
        text(' ');
        if (t.npc.dayblock === 19) {
          html('<div class="signvendor">Assigned npcs</div><div class="tex7px"><br></div>');
          el('div', { class: 'center' }, () => {
            for (t.chesl of values(s.npc)) {
              text(' ');
              if (t.chesl.assigned === t.npc.actnpc) {
                text(' ');
                el('strong', {}, () => {
                  hovertip(
                    () => {
                      html('<strong>DISCIPLINE:</strong> ');
                      show(t.chesl.discipline, '_chesl.discipline');
                      html('<br><strong>STRENGTH:</strong> ');
                      show(t.chesl.str, '_chesl.str');
                      html('<br><strong>DEXTERITY:</strong> ');
                      show(t.chesl.dex, '_chesl.dex');
                      html('<br><strong>WILLPOWER:</strong> ');
                      show(t.chesl.willpower, '_chesl.willpower');
                      html('<br><strong>CORRUPTION: </strong>');
                      show(t.chesl.likesadist, '_chesl.likesadist');
                    },
                    () => {
                      show(t.chesl.girlname, '_chesl.girlname');
                      text(' ');
                      show(t.chesl.last, '_chesl.last');
                    },
                  );
                });
                html('<br>');
              }
              text(' ');
            }
          });
        }
        text(' ');
        if (t.showma === true && t.npc.dayblock !== 19) {
          t.breakbelow = true;
          html(
            '<div class="signvendor">avail. educators</div><div class="tex7px"><br></div><strong><em>' +
              'Assign to</em></strong>',
          );
          el('div', { class: 'ulsmall' }, () => {
            html('<div class="tex6px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 9991;
                  html('<div class="tex1px"><br></div>');
                  el('strong', {}, () => {
                    text(' ');
                    if (t.assigned1 >= 1) {
                      text(' ');
                      t.pen = -4;
                      text(' ');
                      t.pen += t.assigned1;
                      text(' ');
                      t.pen *= 2;
                      text(' ');
                      hovertip(
                        () => {
                          if (t.assigned1 > 4) {
                            text('Crowd penalty active (-');
                            show(t.pen, '_pen');
                            html(')!<br><br>');
                          }
                          html('<strong>ASSIGNED NPCS:</strong><br>');
                          for (t.as1 of values(s.npc)) {
                            if (t.as1.assigned === t.mast1ass && t.as1.state >= 1) {
                              text('- ');
                              show(t.as1.girlname, '_as1.girlname');
                              html('<br>');
                            }
                          }
                        },
                        () => {
                          text(' ');
                          if (t.assigned1 > 4) {
                            el('div', { class: 'red' }, () => {
                              show(t.assigned1, '_assigned1');
                              text('/4');
                            });
                          } else {
                            show(t.assigned1, '_assigned1');
                            text('/4');
                          }
                          text(' ');
                        },
                      );
                      text(' ');
                    } else {
                      text(' ');
                      show(t.assigned1, '_assigned1');
                      text('/4 ');
                    }
                    text(' ');
                  });
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.mast1 !== undefined) {
                    if (t.npc.assigned !== t.mast1) {
                      link(
                        () => show('' + t.mastname1, '""+_mastname1'),
                        'SMenu2',
                        () => {
                          t.npc.assigned = t.mast1;
                        },
                      );
                    } else {
                      el('p', { class: 'ulsmallselect' }, () => {
                        show(t.mastname1, '_mastname1');
                      });
                    }
                  } else {
                    html('<p class="ulsmallused">Vacant slot</p>');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  t.masttemp = t.mast1;
                  include('JobEX');
                });
              });
            });
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 9991;
                  html('<div class="tex1px"><br></div>');
                  el('strong', {}, () => {
                    text(' ');
                    if (t.assigned2 >= 1) {
                      text(' ');
                      t.pen2 = -4;
                      text(' ');
                      t.pen2 += t.assigned2;
                      text(' ');
                      t.pen2 *= 2;
                      text(' ');
                      hovertip(
                        () => {
                          if (t.assigned2 > 4) {
                            text('Crowd penalty active (-');
                            show(t.pen2, '_pen2');
                            html(')!<br><br>');
                          }
                          html('<strong>ASSIGNED NPCS:</strong><br>');
                          for (t.as2 of values(s.npc)) {
                            if (t.as2.assigned === t.mast2ass && t.as2.state >= 1) {
                              text('- ');
                              show(t.as2.girlname, '_as2.girlname');
                              html('<br>');
                            }
                          }
                        },
                        () => {
                          text(' ');
                          if (t.assigned2 > 4) {
                            el('div', { class: 'red' }, () => {
                              show(t.assigned2, '_assigned2');
                              text('/4');
                            });
                          } else {
                            show(t.assigned2, '_assigned2');
                            text('/4');
                          }
                          text(' ');
                        },
                      );
                      text(' ');
                    } else {
                      text(' ');
                      show(t.assigned2, '_assigned2');
                      text('/4 ');
                    }
                    text(' ');
                  });
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.mast2 !== undefined) {
                    if (t.npc.assigned !== t.mast2) {
                      link(
                        () => show('' + t.mastname2, '""+_mastname2'),
                        'SMenu2',
                        () => {
                          t.npc.assigned = t.mast2;
                        },
                      );
                    } else {
                      el('p', { class: 'ulsmallselect' }, () => {
                        show(t.mastname2, '_mastname2');
                      });
                    }
                  } else {
                    html('<p class="ulsmallused">Vacant slot</p>');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  t.masttemp = t.mast2;
                  include('JobEX');
                });
              });
            });
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 9991;
                  html('<div class="tex1px"><br></div>');
                  el('strong', {}, () => {
                    text(' ');
                    if (t.assigned3 >= 1) {
                      text(' ');
                      t.pen3 = -4;
                      text(' ');
                      t.pen3 += t.assigned3;
                      text(' ');
                      t.pen3 *= 2;
                      text(' ');
                      hovertip(
                        () => {
                          if (t.assigned3 > 4) {
                            text('Crowd penalty active (-');
                            show(t.pen3, '_pen3');
                            html(')!<br><br>');
                          }
                          html('<strong>ASSIGNED NPCS:</strong><br>');
                          for (t.as3 of values(s.npc)) {
                            if (t.as3.assigned === t.mast3ass && t.as3.state >= 1) {
                              text('- ');
                              show(t.as3.girlname, '_as3.girlname');
                              html('<br>');
                            }
                          }
                        },
                        () => {
                          text(' ');
                          if (t.assigned3 > 4) {
                            el('div', { class: 'red' }, () => {
                              show(t.assigned3, '_assigned3');
                              text('/4');
                            });
                          } else {
                            show(t.assigned3, '_assigned3');
                            text('/4');
                          }
                          text(' ');
                        },
                      );
                      text(' ');
                    } else {
                      text(' ');
                      show(t.assigned3, '_assigned3');
                      text('/4 ');
                    }
                    text(' ');
                  });
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.mast3 !== undefined) {
                    if (t.npc.assigned !== t.mast3) {
                      link(
                        () => show('' + t.mastname3, '""+_mastname3'),
                        'SMenu2',
                        () => {
                          t.npc.assigned = t.mast3;
                        },
                      );
                    } else {
                      el('p', { class: 'ulsmallselect' }, () => {
                        show(t.mastname3, '_mastname3');
                      });
                    }
                  } else {
                    html('<p class="ulsmallused">Vacant slot</p>');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  t.masttemp = t.mast3;
                  include('JobEX');
                });
              });
            });
            html('<div class="tex3px"><br></div>');
            el('div', { class: 'abholder' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'ab1 lighthover' }, () => {
                  t.jobb = 9991;
                  html('<div class="tex1px"><br></div>');
                  el('strong', {}, () => {
                    text(' ');
                    if (t.assigned4 >= 1) {
                      text(' ');
                      t.pen4 = -4;
                      text(' ');
                      t.pen4 += t.assigned4;
                      text(' ');
                      t.pen4 *= 2;
                      text(' ');
                      hovertip(
                        () => {
                          if (t.assigned4 > 4) {
                            text('Crowd penalty active (-');
                            show(t.pen4, '_pen4');
                            html(')!<br><br>');
                          }
                          html('<strong>ASSIGNED NPCS:</strong><br>');
                          for (t.as4 of values(s.npc)) {
                            if (t.as4.assigned === t.mast4ass && t.as4.state >= 1) {
                              text('- ');
                              show(t.as4.girlname, '_as4.girlname');
                              html('<br>');
                            }
                          }
                        },
                        () => {
                          text(' ');
                          if (t.assigned4 > 4) {
                            el('div', { class: 'red' }, () => {
                              show(t.assigned4, '_assigned4');
                              text('/4');
                            });
                          } else {
                            show(t.assigned4, '_assigned4');
                            text('/4');
                          }
                          text(' ');
                        },
                      );
                      text(' ');
                    } else {
                      text(' ');
                      show(t.assigned4, '_assigned4');
                      text('/4 ');
                    }
                    text(' ');
                  });
                });
                el('div', { class: 'ab2 ulsmall' }, () => {
                  if (t.mast4 !== undefined) {
                    if (t.npc.assigned !== t.mast4) {
                      link(
                        () => show('' + t.mastname4, '""+_mastname4'),
                        'SMenu2',
                        () => {
                          t.npc.assigned = t.mast4;
                        },
                      );
                    } else {
                      el('p', { class: 'ulsmallselect' }, () => {
                        show(t.mastname4, '_mastname4');
                      });
                    }
                  } else {
                    html('<p class="ulsmallused">Vacant slot</p>');
                  }
                });
                el('div', { class: 'ab3' }, () => {
                  t.masttemp = t.mast4;
                  include('JobEX');
                });
              });
            });
          });
        }
        html('<br>');
        if (t.npc.assigned >= 0) {
          link('Clear', 'SMenu2', () => {
            t.npc.assigned = -1;
          });
        }
        if (s.addmain === true) {
          text(' ');
          s.mainatter = t.npc.actnpc;
          text(' ');
          delete s.addmain;
          text(' ');
        }
        if (t.npc.mychild === true && t.sex === 0 && t.npc.mainatt >= 1) {
          text(' ');
          t.npc.mainatt = 0;
          text(' ');
          s.delmain = true;
          text(' ');
        }
        if (s.delmain === true) {
          text(' ');
          delete s.mainatter;
          text(' ');
          delete s.delmain;
          text(' ');
        }
        el('div', { class: 'mainatholder' }, () => {
          if (t.blocksex !== true && t.sex === 0 && t.npc.mychild !== true) {
            text(' ');
            if (t.breakbelow === true) {
              html('<br>');
            }
            html('<div class="signvendor">Main attraction</div>');
            t.okmain = false;
            if (t.npc.status !== 5 && t.npc.ostatus !== 5) {
              text(' ');
              if (s.willpower <= 9 || s.likesadist >= 50 || t.npc.traitnymfo >= 70) {
                t.okmain = true;
              }
              text(' ');
            } else {
              text(' ');
              if (s.willpower <= 0 || s.likesadist >= 80) {
                t.okmain = true;
              }
              text(' ');
            }
            el('center', {}, () => {
              hovertip(
                'An assigned main attraction will be the centerpiece of all parties and events - if she is not busy, imprisoned or unconscious.',
                () => {
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (t.okmain === true) {
                      html('<div class="green">ACCEPTING</div>');
                    }
                    text(' ');
                    if (t.okmain !== true) {
                      html('<div class="red">REFUSES!</div>');
                    }
                    text(' ');
                  });
                  text(' ');
                },
              );
            });
            html('<div class="tex7px"><br></div>');
            if (t.npc.mainatt === 1) {
              link('unassign', 'SMenu2', () => {
                t.npc.mainatt = 0;
                s.delmain = true;
              });
            } else {
              if (s.mainatter === undefined) {
                html('<p class="ulsmallselect">unassigned</p>');
              }
              if (s.mainatter !== undefined) {
                el('center', {}, () => {
                  html('<em><strong>Task occupied!</strong></em><br>');
                  for (t.asd of values(s.npc)) {
                    if (t.asd.mainatt === 1) {
                      el('em', {}, () => {
                        text('(');
                        show(t.asd.girlname, '_asd.girlname');
                        text(' ');
                        show(t.asd.last, '_asd.last');
                        text(')');
                      });
                    }
                  }
                });
              }
            }
            html('<div class="tex7px"><br></div>');
            if (s.mainatter === undefined || t.npc.mainatt === 1) {
              text(' ');
              if (t.okmain === true) {
                text(' ');
                if (t.npc.mainatt !== 1) {
                  link('assign', 'SMenu2', () => {
                    t.npc.mainatt = 1;
                    s.addmain = true;
                  });
                } else {
                  html('<p class="ulsmallselect">assigned</p>');
                }
                text('  ');
              } else {
                html('<p class="ulsmallused">assign</p>');
              }
              text(' ');
            }
            text(' ');
          }
        });
      });
    });
  }
}
