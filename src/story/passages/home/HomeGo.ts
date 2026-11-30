// Migrated from Twine passage "HomeGo".
import {
  UI,
  action,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  passage,
  popup,
  print,
  s,
  setup,
  t,
  text,
} from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'HomeGo', tags: [] };

export default function p_HomeGo() {
  if (s.scaving === 58) {
    t.nogo = false;
  }
  text(' ');
  if (s.interacting !== true && s.intalk !== true && s.warning !== true && t.nogo !== true) {
    text('  ');
    hovertip('drugs & stimulants', () => {
      el('div', { class: 'homebutt' }, () => {
        if (s.wopos === 1 && t.indrugs === undefined) {
          el('div', { class: 'lighthover' }, () => {
            imageLink(s.imgpath + 'Butt/drugsmall.png', 'Drugs');
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Butt/drugsmall.png');
          });
        }
      });
    });
    text(' ');
    hovertip(
      () => {
        text('tendstims (');
        print(setup.formatNumber(s.ownstimb));
        text(')');
      },
      () => {
        el('div', { class: 'homebutt' }, () => {
          if (
            s.masterhealth < s.mastermaxhealth &&
            s.ownstimb >= 1 &&
            t.nogo !== true &&
            s.intalk !== true &&
            s.interacting !== true &&
            t.nostuff !== true &&
            s.mctraitstima !== 100
          ) {
            el('div', { class: 'lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/tendsmall.png');
                },
                () => {
                  text(' ');
                  goto(passage());
                  text(' ');
                  if (s.medicine <= 35) {
                    text(' ');
                    s.masterhealth += 20;
                    text(' ');
                  } else {
                    text(' ');
                    s.masterhealth += 30;
                    text(' ');
                  }
                  text(' ');
                  s.ownstimb -= 1;
                  text(' ');
                  s.stimmed = true;
                  text(' ');
                  s.noclick = true;
                  text(' ');
                },
              );
            });
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/tendsmall.png');
            });
          }
        });
      },
    );
    text(' ');
    hovertip(
      () => {
        text('Rations (');
        print(setup.formatNumber(s.foodstuff));
        text(')');
      },
      () => {
        el('div', { class: 'homebutt' }, () => {
          if (
            s.masterhunger <= 90 &&
            s.foodstuff >= 1 &&
            t.nogo !== true &&
            s.intalk !== true &&
            s.interacting !== true &&
            t.nostuff !== true &&
            t.noeat !== true
          ) {
            el('div', { class: 'lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/rationsmall.png');
                },
                () => {
                  text(' ');
                  goto(passage());
                  text(' ');
                  s.masterhunger += 20;
                  text(' ');
                  s.foodstuff -= 1;
                  text(' ');
                  s.eat = true;
                  text(' ');
                  s.noclick = true;
                  text(' ');
                  addmins(12);
                  text(' ');
                  s.daycount += 2;
                  text(' ');
                },
              );
            });
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/rationsmall.png');
            });
          }
        });
      },
    );
    html('<div class="homebutt"></div><div class="homebutt"></div><div class="homebutt"></div>');
    if (s.diff !== 5) {
      text(' ');
      hovertip('Save game', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          action(
            () => {
              image(s.imgpath + 'Butt/save.png');
            },
            () => {
              UI.saves();
            },
          );
        });
      });
      text(' ');
    } else {
      el('div', { class: 'homebutt opac' }, () => {
        image(s.imgpath + 'Butt/save.png');
      });
    }
    text(' ');
    hovertip('Options', () => {
      el('div', { class: 'homebutt lighthover' }, () => {
        if (s.wopos === 1 || s.inside === false) {
          text(' ');
          action(
            () => {
              image(s.imgpath + 'Butt/opt.png');
            },
            () => {
              text(' ');
              if (s.ver >= 10830) {
                text(' ');
                goto('OptionsMenu2');
                text(' ');
              } else {
                text(' ');
                goto('OptionsMenu');
                text(' ');
              }
              text(' ');
            },
          );
          text(' ');
        } else {
          text(' ');
          action(
            () => {
              image(s.imgpath + 'Butt/opt.png');
            },
            () => {
              text(' ');
              s.history = 21;
              text('      ');
              popup('History');
              text(' ');
            },
          );
          text(' ');
        }
      });
    });
    text(' ');
    if (s.wopos === 1 && s.inside === true) {
      text(' ');
      hovertip('Exit house', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          if (setup.raanaNinaSkyguardDueV1640()) {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'RaanaNinaSkyguardVisit', () => {
              s.noclick = true;
              s.dooropen1 = true;
              s.comesfromhouse = true;
              s.comesfromhouse2 = true;
              s.raanaNinaSkyguardExitPending = true;
            });
            text(' ');
          } else {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Red', () => {
              s.noclick = true;
              s.dooropen1 = true;
              s.comesfromhouse = true;
              s.comesfromhouse2 = true;
            });
            text(' ');
          }
        });
      });
      text(' ');
    }
    text('  ');
    if (
      s.wopos === 3 ||
      s.wopos === 10 ||
      s.wopos === 20 ||
      s.wopos === 30 ||
      s.wopos === 40 ||
      s.wopos === 50 ||
      s.wopos === 50 ||
      s.wopos === 60 ||
      s.wopos === 65 ||
      s.wopos === 70 ||
      s.wopos === 75 ||
      s.wopos === 85 ||
      s.wopos === 92 ||
      s.wopos === 55 ||
      s.wopos === 58 ||
      s.wopos === 59 ||
      s.wopos === 80 ||
      s.wopos === 96 ||
      s.wopos === 45 ||
      s.wopos === 25 ||
      s.wopos === 29 ||
      s.wopos === 76
    ) {
      text(' ');
      if (t.atms !== true) {
        text(' ');
        hovertip('Return Home', () => {
          el('div', { class: 'homebutt lighthover' }, () => {
            imageLink(s.imgpath + 'Butt/home.png', 'Home', () => {
              s.inside = true;
              s.comesfromout = true;
            });
          });
        });
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.wopos >= 4 && s.wopos <= 9) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          if (s.wopos === 6 || s.wopos === 7 || s.wopos === 9) {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Red', () => {
              s.break = true;
              s.music = 1;
            });
            text(' ');
          } else {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Red');
            text(' ');
          }
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 11 && s.wopos <= 17) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          if (s.wopos === 15 || s.wopos === 17) {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'West', () => {
              s.break = true;
              s.music = 1;
            });
            text(' ');
          } else {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'West');
            text(' ');
          }
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 21 && s.wopos <= 24) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          if (s.wopos === 21) {
            text(' ');
            if (s.state === 0) {
              text(' ');
              imageLink('Pics/Butt/out.png', 'Hamilton', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            } else {
              text(' ');
              imageLink('Pics/Butt/out.png', 'Hamilton', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.state === 0) {
              text(' ');
              imageLink('Pics/Butt/out.png', 'Hamilton');
              text(' ');
            } else {
              text(' ');
              imageLink('Pics/Butt/out.png', 'Hamilton');
              text(' ');
            }
            text(' ');
          }
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 26 && s.wopos <= 28) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/out.png', 'Reds');
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 31 && s.wopos <= 39) {
      text(' ');
      if (s.wopos !== 34) {
        text(' ');
        hovertip('Exit', () => {
          el('div', { class: 'homebutt lighthover' }, () => {
            if (s.state === 0) {
              text(' ');
              imageLink('Pics/Butt/out.png', 'Whitehaven');
              text(' ');
            } else {
              text(' ');
              imageLink('Pics/Butt/out.png', 'Whitehaven');
              text(' ');
            }
          });
        });
        text(' ');
      } else {
        el('div', { class: 'homebutt opac' }, () => {
          image(s.imgpath + 'Butt/out.png');
        });
      }
      text(' ');
    }
    text(' ');
    if (s.wopos >= 41 && s.wopos <= 44) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          if (s.state === 0) {
            text(' ');
            imageLink('Pics/Butt/out.png', 'Crows');
            text(' ');
          } else {
            text(' ');
            imageLink('Pics/Butt/out.png', 'Crows');
            text(' ');
          }
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 46 && s.wopos <= 49) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/out.png', 'Procoms');
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 51 && s.wopos <= 54) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          if (s.wopos !== 51) {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Docks');
            text(' ');
          } else {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Docks', () => {
              s.break = true;
              s.music = 1;
            });
            text(' ');
          }
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 56 && s.wopos <= 57) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/out.png', 'Swamps', () => {
            s.wopos = 55;
          });
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 61 && s.wopos <= 64) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          if (s.wopos === 61) {
            text(' ');
            if (s.state === 0) {
              text(' ');
              imageLink('Pics/Butt/out.png', 'Watery', () => {
                s.break = true;
                s.music = 2;
              });
              text(' ');
            } else {
              text(' ');
              imageLink('Pics/Butt/out.png', 'Watery', () => {
                s.break = true;
                s.music = 2;
              });
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.state === 0) {
              text(' ');
              imageLink('Pics/Butt/out.png', 'Watery');
              text(' ');
            } else {
              text(' ');
              imageLink('Pics/Butt/out.png', 'Watery');
              text(' ');
            }
            text(' ');
          }
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 66 && s.wopos <= 69) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          if (s.wopos !== 66) {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Marston');
            text(' ');
          } else {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Marston', () => {
              s.break = true;
              s.music = 1;
            });
            text(' ');
          }
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 71 && s.wopos <= 74) {
      text(' ');
      hovertip('Exit', () => {
        text(' ');
        if (s.wopos !== 73) {
          el('div', { class: 'homebutt lighthover' }, () => {
            imageLink(s.imgpath + 'Butt/out.png', 'Stokke');
          });
        } else {
          text(' ');
          if (t.isinfen === true) {
            el('div', { class: 'homebutt lighthover' }, () => {
              imageLink(s.imgpath + 'Butt/out.png', 'Maps', () => {
                s.break = true;
                s.music = 5;
              });
            });
          } else {
            el('div', { class: 'homebutt opac' }, () => {
              image(s.imgpath + 'Butt/out.png');
            });
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text('  ');
    if (s.wopos >= 77 && s.wopos <= 79) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          if (s.wopos === 77) {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Myr', () => {
              s.break = true;
              s.music = 1;
            });
            text(' ');
          } else {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Myr');
            text(' ');
          }
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 81 && s.wopos <= 84) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/out.png', 'Raikan');
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 86 && s.wopos <= 91) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          if (s.wopos !== 89 && s.wopos !== 88 && s.wopos !== 90) {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Crystal');
            text(' ');
          } else {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Crystal', () => {
              s.break = true;
              s.music = 1;
            });
            text(' ');
          }
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 93 && s.wopos <= 94) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/out.png', 'Heights');
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos >= 97 && s.wopos <= 98) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/out.png', 'Palace');
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos === 99) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/out.png', 'Palace', () => {
            s.break = true;
            s.music = 1;
          });
        });
      });
      text(' ');
    }
    text('  ');
    if (s.wopos === 113) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/out.png', 'Maps', () => {
            s.wopos = 112;
            s.break = true;
            s.music = 13;
          });
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos === 131 || s.wopos === 132) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          if (s.wopos === 131) {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Maps', () => {
              s.wopos = 130;
              s.break = true;
              s.music = 13;
            });
            text(' ');
          } else {
            text(' ');
            imageLink(s.imgpath + 'Butt/out.png', 'Maps', () => {
              s.wopos = 130;
            });
            text(' ');
          }
        });
      });
      text(' ');
    }
    text(' ');
    if (s.wopos === 171) {
      text(' ');
      hovertip('Exit', () => {
        el('div', { class: 'homebutt lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/out.png', 'Maps', () => {
            s.wopos = 170;
            s.break = true;
            s.music = 1;
          });
        });
      });
      text(' ');
    }
    text(' ');
    if (
      s.wopos === 100 ||
      s.wopos === 105 ||
      s.wopos === 110 ||
      s.wopos >= 200 ||
      s.wopos === 112 ||
      s.wopos === 115 ||
      s.wopos === 120 ||
      s.wopos === 125 ||
      s.wopos === 130 ||
      s.wopos === 135 ||
      s.wopos === 136 ||
      s.wopos === 140 ||
      s.wopos === 160 ||
      s.wopos === 170 ||
      t.atms === true ||
      t.nogohome === true
    ) {
      text(' ');
      if (t.travel >= 1 && s.wopos <= 110 && t.atms !== true && t.nogohome !== true) {
        text(' ');
        hovertip('Return Home', () => {
          el('div', { class: 'homebutt lighthover' }, () => {
            imageLink(s.imgpath + 'Butt/home.png', 'Home', () => {
              s.inside = true;
              s.comesfromout = true;
              s.longtravel = true;
            });
          });
        });
        text(' ');
      } else {
        el('div', { class: 'homebutt opac' }, () => {
          image(s.imgpath + 'Butt/home.png');
        });
      }
      text(' ');
    }
    html('<div class="homebutt"></div>');
  } else {
    text(' ');
    include('LockedPark');
    text(' ');
  }
  text(' ');
  if (s.masterhealth >= s.mastermaxhealth) {
    s.masterhealth = s.mastermaxhealth;
  }
}
