// Migrated from Twine passage "CraftingStation" (tags: gray no-transition menu).
import { action, el, goto, hovertip, html, image, imageLink, include, link, popup, s, t, text } from '../../api';

export const meta = { name: 'CraftingStation', tags: ['gray', 'no-transition', 'menu'] };

export default function p_CraftingStation() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'wrapper' }, () => {
      if (s.pro === undefined) {
        s.pro = [0, 0, 0, 0, 0, 0];
      }
      t.expandres = true;
      if (s.artisan === undefined) {
        text(' ');
        s.blacksmith = 25;
        text(' ');
        s.artisan = 20;
        text(' ');
      }
      if (s.craftpage === undefined) {
        s.craftpage = 1;
      }
      if (s.wopos === 125) {
        t.nocraft = true;
      }
      if (s.addcommand >= 1) {
        text(' ');
        if (s.pro[0] === 0) {
          s.pro[0] = s.addcommand;
          s.pro[1] = 0;
          t.stop = true;
        }
        text(' ');
        if (t.stop !== true && s.pro[2] === 0) {
          s.pro[2] = s.addcommand;
          s.pro[3] = 0;
          t.stop = true;
        }
        text(' ');
        if (t.stop !== true && s.pro[4] === 0) {
          s.pro[4] = s.addcommand;
          s.pro[5] = 0;
          t.stop = true;
        }
        text(' ');
        delete s.addcommand;
        text(' ');
      }
      if (s.pro[0] >= 1 && s.pro[2] >= 1 && s.pro[4] >= 1) {
        t.nocraft = true;
      }
      el('div', { class: 'row' }, () => {
        el('div', { class: 'slavesides' }, () => {
          el('div', { class: 'craftinfo lighthover' }, () => {
            el('div', { class: 'zoom' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/question.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 206;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
          });
          if (s.crafta >= 1 || s.newammocraft === true) {
            text(' ');
            include('Res');
            text(' ');
          } else {
            el('div', { class: 'paddstory2' }, () => {
              el('div', { class: 'headsign' }, () => {
                html('Schematics <br><div class="tex12px"><br></div>');
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'resholderbig' }, () => {
                    if (s.craftpage >= 2) {
                      el('div', { class: 'lighthover' }, () => {
                        imageLink(s.imgpath + 'Butt/carrowleft.png', 'CraftingStation', () => {
                          s.craftpage -= 1;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/carrowleft.png');
                      });
                    }
                  });
                  el('div', { class: 'resholderbig tex14px' }, () => {
                    if (s.craftpage === 1) {
                      text('GUNS & AMMO');
                    }
                    text(' ');
                    if (s.craftpage === 2) {
                      text('WEARABLES');
                    }
                    text(' ');
                    if (s.craftpage === 3) {
                      text('TECH');
                    }
                  });
                  el('div', { class: 'resholderbig' }, () => {
                    if (s.craftpage <= 2) {
                      el('div', { class: 'lighthover' }, () => {
                        imageLink(s.imgpath + 'Butt/carrowright.png', 'CraftingStation', () => {
                          s.craftpage += 1;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/carrowright.png');
                      });
                    }
                  });
                });
              });
            });
            html('<br>');
            if (s.craftpage === 1) {
              el('div', { class: 'row padd40right' }, () => {
                el('div', { class: 'resholder' }, () => {
                  if (t.nocraft !== true && s.blacksmith >= 10) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Combat knife', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/knifebutt.png', 'CraftingStation', () => {
                          s.addcommand = 1;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Stuff/buttempty.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (t.nocraft !== true && s.blacksmith >= 25 && s.ownsmith >= 1 && s.wopos === 1) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Sword', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/swordbutt.png', 'CraftingStation', () => {
                          s.addcommand = 2;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/swordbutt.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (t.nocraft !== true && s.blacksmith >= 25 && s.artisan >= 10 && s.ownsmith >= 1 && s.wopos === 1) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Crossbow', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/crossbowbutt.png', 'CraftingStation', () => {
                          s.addcommand = 3;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/crossbowbutt.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (t.nocraft !== true && s.blacksmith >= 30 && s.ownsmith >= 1 && s.wopos === 1 && s.tech >= 20) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('9mm pistol', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/pistolbutt.png', 'CraftingStation', () => {
                          s.addcommand = 4;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/pistolbutt.png');
                    });
                  }
                });
              });
              html('<br>');
              el('div', { class: 'row padd40right' }, () => {
                el('div', { class: 'resholder' }, () => {
                  if (
                    t.nocraft !== true &&
                    s.blacksmith >= 40 &&
                    s.artisan >= 20 &&
                    s.ownsmith >= 1 &&
                    s.wopos === 1 &&
                    s.tech >= 20
                  ) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('30-06 Rifle', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/riflebutt.png', 'CraftingStation', () => {
                          s.addcommand = 5;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/riflebutt.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (
                    t.nocraft !== true &&
                    s.blacksmith >= 40 &&
                    s.artisan >= 15 &&
                    s.ownsmith >= 1 &&
                    s.wopos === 1 &&
                    s.tech >= 20
                  ) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Shotgun', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/shotgunbutt.png', 'CraftingStation', () => {
                          s.addcommand = 6;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/shotgunbutt.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (
                    t.nocraft !== true &&
                    s.blacksmith >= 60 &&
                    s.artisan >= 30 &&
                    s.ranged >= 35 &&
                    s.ownsmith >= 1 &&
                    s.wopos === 1
                  ) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Automatic rifle', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/autobutt.png', 'CraftingStation', () => {
                          s.addcommand = 7;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/autobutt.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (
                    t.nocraft !== true &&
                    s.blacksmith >= 70 &&
                    s.artisan >= 30 &&
                    s.ranged >= 35 &&
                    s.tech >= 35 &&
                    s.ownsmith >= 1 &&
                    s.wopos === 1
                  ) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Coilgun', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/coilbutt.png', 'CraftingStation', () => {
                          s.addcommand = 8;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/coilbutt.png');
                    });
                  }
                });
              });
              html('<br>');
              el('div', { class: 'row padd40right' }, () => {
                el('div', { class: 'resholder' }, () => {
                  if (
                    t.nocraft !== true &&
                    s.blacksmith >= 75 &&
                    s.artisan >= 30 &&
                    s.ranged >= 35 &&
                    s.tech >= 75 &&
                    s.ownsmith >= 1 &&
                    s.ownlab >= 1 &&
                    s.wopos === 1
                  ) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Plasma rifle', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/plasmabutt.png', 'CraftingStation', () => {
                          s.addcommand = 9;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/plasmabutt.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (
                    t.nocraft !== true &&
                    s.ownsmith >= 1 &&
                    s.blacksmith >= 85 &&
                    s.artisan >= 40 &&
                    s.tech >= 50 &&
                    s.wopos === 1
                  ) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Power katana', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/katanabutt.png', 'CraftingStation', () => {
                          s.addcommand = 10;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/katanabutt.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (t.nocraft !== true && s.ownsmith >= 1 && s.blacksmith >= 25 && s.wopos === 1) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Pipe gun', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/priflebutt.png', 'CraftingStation', () => {
                          s.addcommand = 11;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/priflebutt.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (t.nocraft !== true && s.ownsmith >= 1 && s.blacksmith >= 85 && s.wopos === 1 && s.artisan >= 30) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Great sword', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/gswordbutt.png', 'CraftingStation', () => {
                          s.addcommand = 12;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/gswordbutt.png');
                    });
                  }
                });
              });
              html('<br>');
              el('div', { class: 'row padd40right' }, () => {
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
                el('div', { class: 'resholder' }, () => {
                  if (s.artisan >= 10 && t.nocraft !== true) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Whipping cane', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Stuff/canebutt.png', 'CraftingStation', () => {
                          s.addcommand = 39;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Stuff/canebutt.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (s.blacksmith >= 20 && t.nocraft !== true) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('Spear', () => {
                        text(' ');
                        imageLink(s.imgpath + '/Weapons/spearbutt.png', 'CraftingStation', () => {
                          s.addcommand = 42;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + '/Weapons/spearbutt.png');
                    });
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (s.artisan >= 10 && t.nocraft !== true) {
                    el('div', { class: 'lighthover' }, () => {
                      hovertip('combat staff', () => {
                        text(' ');
                        imageLink(s.imgpath + 'Weapons/staffbutt.png', 'CraftingStation', () => {
                          s.addcommand = 45;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Weapons/staffbutt.png');
                    });
                  }
                });
              });
              html('<br>');
              el('div', { class: 'row padd40right' }, () => {
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
              });
              html('<br>');
              el('div', { class: 'row padd40right' }, () => {
                el('div', { class: 'resholder' }, () => {
                  if (s.blacksmith >= 20 && s.ownbrack === 1 && s.wopos === 1) {
                    el('div', { class: 'lighthover' }, () => {
                      imageLink(s.imgpath + 'Weapons/ammobutt.png', 'CraftingStation', () => {
                        s.newammocraft = true;
                      });
                    });
                  } else {
                    text(' ');
                    hovertip('requires blacksmithing 20+', () => {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Weapons/ammobutt.png');
                      });
                    });
                    text(' ');
                  }
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Stuff/buttempty.png');
                });
              });
            }
            text(' ');
            if (s.craftpage === 2) {
              text(' ');
              include('Armor');
              text(' ');
            }
            text(' ');
            if (s.craftpage === 3) {
              text(' ');
              include('Tech');
              text(' ');
            }
            text('  ');
          }
          el('div', { class: 'lowbottom2 ulsmall padd20left' }, () => {
            if (s.crafta >= 1 && s.wopos !== 125) {
              text(' ');
              action('Return', () => {
                text(' ');
                goto('CraftingStation');
                text(' ');
                delete s.crafta;
                text(' ');
              });
              text(' ');
            } else {
              text(' ');
              if (s.wopos === 1) {
                el('div', { class: 'row' }, () => {
                  action('Return', () => {
                    text(' ');
                    goto('Crafting');
                    text(' ');
                    delete s.crafta;
                    text(' ');
                    delete s.newammocraft;
                    text(' ');
                  });
                });
              } else {
                text(' ');
                if (s.comesfromcamp2 !== true) {
                  text(' ');
                  action(
                    'Return',
                    () => {
                      text(' ');
                      delete s.crafta;
                      text(' ');
                      delete s.newammocraft;
                      text(' ');
                    },
                    s.return,
                  );
                  text(' ');
                } else {
                  el('div', { class: 'row' }, () => {
                    action('Return', () => {
                      text(' ');
                      delete s.crafta;
                      text(' ');
                      goto('Camp');
                      text(' ');
                      delete s.newammocraft;
                      text(' ');
                    });
                  });
                }
                text(' ');
              }
              text(' ');
            }
          });
        });
        el('div', { class: 'slavesides center' }, () => {
          if (s.crafta >= 1) {
            text(' ');
            include('Crafta');
            text(' ');
          } else if (s.newammocraft === true) {
            text(' ');
            include('NewAm');
            text(' ');
          } else {
            html('<div class="headsign">Current projects</div><br>');
            el('center', {}, () => {
              el('div', { class: 'craftholder' }, () => {
                if (s.pro[0] === 0) {
                  html('<br><strong>FREE</strong> ');
                } else {
                  text(' ');
                  if (s.pro[1] === 0) {
                    el('div', { class: 'xcraft lighthover' }, () => {
                      imageLink(s.imgpath + 'Butt/cancel.png', 'CraftingStation', () => {
                        s.pro[0] = 0;
                      });
                    });
                  }
                  html('<div class="tex10px"><br></div>');
                  el('div', { class: 'future tex18px' }, () => {
                    t.call = s.pro[0];
                    include('CallCraft');
                  });
                  html('<div class="tex2px"><br></div>');
                  el('div', { class: 'wearholder left padd10left' }, () => {
                    el('progress', { class: 'wearmeter', value: String(s.pro[1]), min: '0', max: '100' });
                  });
                  html('<div class="tex16px"><br></div>');
                  el('div', { class: 'ulsmall' }, () => {
                    if (s.pro[1] === 0) {
                      text(' ');
                      link('Start!', 'CraftingStation', () => {
                        s.crafta = 1;
                        s.what = s.pro[0];
                      });
                      text(' ');
                    } else {
                      text(' ');
                      link('Continue', 'CraftingStation', () => {
                        s.crafta = 1;
                        s.what = s.pro[0];
                      });
                      text(' ');
                    }
                  });
                }
              });
              html('<br><br>');
              el('div', { class: 'craftholder' }, () => {
                if (s.pro[2] === 0) {
                  html('<br><strong>FREE</strong> ');
                } else {
                  text(' ');
                  if (s.pro[3] === 0) {
                    el('div', { class: 'xcraft2 lighthover' }, () => {
                      imageLink(s.imgpath + 'Butt/cancel.png', 'CraftingStation', () => {
                        s.pro[2] = 0;
                      });
                    });
                  }
                  html('<div class="tex10px"><br></div>');
                  el('div', { class: 'future tex18px' }, () => {
                    t.call = s.pro[2];
                    include('CallCraft');
                  });
                  html('<div class="tex2px"><br></div>');
                  el('div', { class: 'wearholder left padd10left' }, () => {
                    el('progress', { class: 'wearmeter', value: String(s.pro[3]), min: '0', max: '100' });
                  });
                  html('<div class="tex16px"><br></div>');
                  el('div', { class: 'ulsmall' }, () => {
                    if (s.pro[3] === 0) {
                      text(' ');
                      link('Start!', 'CraftingStation', () => {
                        s.crafta = 2;
                        s.what = s.pro[2];
                      });
                      text(' ');
                    } else {
                      text(' ');
                      link('Continue', 'CraftingStation', () => {
                        s.crafta = 2;
                        s.what = s.pro[2];
                      });
                      text(' ');
                    }
                  });
                }
              });
              html('<br><br>');
              el('div', { class: 'craftholder' }, () => {
                if (s.pro[4] === 0) {
                  html('<br><strong>FREE</strong> ');
                } else {
                  text(' ');
                  if (s.pro[5] === 0) {
                    el('div', { class: 'xcraft3 lighthover' }, () => {
                      imageLink(s.imgpath + 'Butt/cancel.png', 'CraftingStation', () => {
                        s.pro[4] = 0;
                      });
                    });
                  }
                  html('<div class="tex10px"><br></div>');
                  el('div', { class: 'future tex18px' }, () => {
                    t.call = s.pro[4];
                    include('CallCraft');
                  });
                  html('<div class="tex2px"><br></div>');
                  el('div', { class: 'wearholder left padd10left' }, () => {
                    el('progress', { class: 'wearmeter', value: String(s.pro[5]), min: '0', max: '100' });
                  });
                  html('<div class="tex16px"><br></div>');
                  el('div', { class: 'ulsmall' }, () => {
                    if (s.pro[5] === 0) {
                      text(' ');
                      link('Start!', 'CraftingStation', () => {
                        s.crafta = 3;
                        s.what = s.pro[4];
                      });
                      text(' ');
                    } else {
                      text(' ');
                      link('Continue', 'CraftingStation', () => {
                        s.crafta = 3;
                        s.what = s.pro[4];
                      });
                      text(' ');
                    }
                  });
                }
              });
            });
          }
        });
      });
    });
  });
}
