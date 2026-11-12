// Migrated from Twine passage "Groups" (tags: nobr).
import {
  action,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  link,
  replace,
  s,
  show,
  t,
  text,
  textbox,
  values,
} from '../../api';

export const meta = { name: 'Groups', tags: ['nobr'] };

export default function p_Groups() {
  el('div', { class: 'row' }, () => {
    el('div', { class: 'tellbox3' }, () => {
      if (s.changegr1 === true) {
        el('center', {}, () => {
          html('<div class="tex18px"> <br> <strong>ENTER GROUP NAME</strong><br> </div><br>');
          el('div', { class: 'nudge40right' }, () => {
            textbox('$newcall', '');
          });
          html('<br><br>');
          el('div', { class: 'ulsmall' }, () => {
            action('Continue', () => {
              text(' \t');
              s.gr1.name = s.newcall.trim();
              text(' \t');
              if (s.newcall === '') {
                text(' \t\t');
                replace('#input-error', () => {
                  html('<center>Please enter at least <br>one character.</center>');
                });
                text(' \t');
              } else {
                text(' \t\t');
                goto('Followers');
                text('         ');
                delete s.changegr1;
                text(' ');
                delete s.newcall;
                text(' \t');
              }
              text(' ');
            });
          });
          html('<span id="input-error"></span>');
        });
      } else {
        t.num1 = 0;
        html('<div class="tex8px"><br></div>');
        el('center', {}, () => {
          el('div', { class: 'tex19px uppernocut' }, () => {
            hovertip('rename group', () => {
              text('- ');
              link(
                () => show('' + s.gr1.name, '""+$gr1.name'),
                'Followers',
                () => {
                  s.changegr1 = true;
                },
              );
              text(' -');
            });
          });
        });
        html('<div class="tex5px"><br></div>');
        for (t.gr1 of values(s.npc)) {
          text(' ');
          if (t.gr1.group1 === 1) {
            el('li', {}, () => {
              hovertip(
                () => {
                  show(t.gr1.health, '_gr1.health');
                  text('/');
                  show(t.gr1.toughness, '_gr1.toughness');
                },
                () => {
                  el('strong', {}, () => {
                    show(t.gr1.girlname, '_gr1.girlname');
                    text(' ');
                    show(t.gr1.last, '_gr1.last');
                  });
                },
              );
            });
            t.num1 += 1;
          }
          text(' ');
        }
        if (t.num1 === 0) {
          s.gr1.state = 0;
        }
        el('div', { class: 'grbot' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'resholdersmall' }, () => {
              if (s.gr1.state === 0 && s.followers >= 1) {
                hovertip('assign current followers', () => {
                  imageLink(s.imgpath + 'Butt/gr1butt.png', 'Followers', () => {
                    s.groadd = 1;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr1butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num1 >= 1) {
                hovertip('assign group as followers', () => {
                  imageLink(s.imgpath + 'Butt/gr2butt.png', 'Followers', () => {
                    s.groass = 1;
                    s.followers = 0;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr2butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num1 >= 1) {
                hovertip('clear group', () => {
                  imageLink(s.imgpath + 'Butt/gr3butt.png', 'Followers', () => {
                    s.cleargroup = 1;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr3butt.png');
                });
              }
            });
          });
        });
      }
    });
    el('div', { class: 'tellbox3' }, () => {
      if (s.changegr2 === true) {
        el('center', {}, () => {
          html('<div class="tex18px"> <br> <strong>ENTER GROUP NAME</strong><br> </div><br>');
          el('div', { class: 'nudge40right' }, () => {
            textbox('$newcall2', '');
          });
          html('<br><br>');
          el('div', { class: 'ulsmall' }, () => {
            action('Continue', () => {
              text(' \t');
              s.gr2.name = s.newcall2.trim();
              text(' \t');
              if (s.newcall2 === '') {
                text(' \t\t');
                replace('#input-error', () => {
                  html('<center>Please enter at least <br>one character.</center>');
                });
                text(' \t');
              } else {
                text(' \t\t');
                goto('Followers');
                text('         ');
                delete s.changegr2;
                text(' ');
                delete s.newcall2;
                text(' \t');
              }
              text(' ');
            });
          });
          html('<span id="input-error"></span>');
        });
      } else {
        t.num2 = 0;
        html('<div class="tex8px"><br></div>');
        el('center', {}, () => {
          el('div', { class: 'tex19px uppernocut' }, () => {
            hovertip('rename group', () => {
              text('- ');
              link(
                () => show('' + s.gr2.name, '""+$gr2.name'),
                'Followers',
                () => {
                  s.changegr2 = true;
                },
              );
              text(' -');
            });
          });
        });
        html('<div class="tex5px"><br></div>');
        for (t.gr2 of values(s.npc)) {
          text(' ');
          if (t.gr2.group2 === 1) {
            el('li', {}, () => {
              hovertip(
                () => {
                  show(t.gr2.health, '_gr2.health');
                  text('/');
                  show(t.gr2.toughness, '_gr2.toughness');
                },
                () => {
                  el('strong', {}, () => {
                    show(t.gr2.girlname, '_gr2.girlname');
                    text(' ');
                    show(t.gr2.last, '_gr2.last');
                  });
                },
              );
            });
            t.num2 += 1;
          }
          text(' ');
        }
        if (t.num2 === 0) {
          s.gr2.state = 0;
        }
        el('div', { class: 'grbot' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'resholdersmall' }, () => {
              if (s.gr2.state === 0 && s.followers >= 1) {
                hovertip('assign current followers', () => {
                  imageLink(s.imgpath + 'Butt/gr1butt.png', 'Followers', () => {
                    s.groadd = 2;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr1butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num2 >= 1) {
                hovertip('assign group as followers', () => {
                  imageLink(s.imgpath + 'Butt/gr2butt.png', 'Followers', () => {
                    s.groass = 2;
                    s.followers = 0;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr2butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num2 >= 1) {
                hovertip('clear group', () => {
                  imageLink(s.imgpath + 'Butt/gr3butt.png', 'Followers', () => {
                    s.cleargroup = 2;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr3butt.png');
                });
              }
            });
          });
        });
      }
    });
    el('div', { class: 'tellbox3' }, () => {
      if (s.changegr3 === true) {
        el('center', {}, () => {
          html('<div class="tex18px"> <br> <strong>ENTER GROUP NAME</strong><br> </div><br>');
          el('div', { class: 'nudge40right' }, () => {
            textbox('$newcall3', '');
          });
          html('<br><br>');
          el('div', { class: 'ulsmall' }, () => {
            action('Continue', () => {
              text(' \t');
              s.gr3.name = s.newcall3.trim();
              text(' \t');
              if (s.newcall3 === '') {
                text(' \t\t');
                replace('#input-error', () => {
                  html('<center>Please enter at least <br>one character.</center>');
                });
                text(' \t');
              } else {
                text(' \t\t');
                goto('Followers');
                text('         ');
                delete s.changegr3;
                text(' ');
                delete s.newcall3;
                text(' \t');
              }
              text(' ');
            });
          });
          html('<span id="input-error"></span>');
        });
      } else {
        t.num3 = 0;
        html('<div class="tex8px"><br></div>');
        el('center', {}, () => {
          el('div', { class: 'tex19px uppernocut' }, () => {
            hovertip('rename group', () => {
              text('- ');
              link(
                () => show('' + s.gr3.name, '""+$gr3.name'),
                'Followers',
                () => {
                  s.changegr3 = true;
                },
              );
              text(' -');
            });
          });
        });
        html('<div class="tex5px"><br></div>');
        for (t.gr3 of values(s.npc)) {
          text(' ');
          if (t.gr3.group3 === 1) {
            el('li', {}, () => {
              hovertip(
                () => {
                  show(t.gr3.health, '_gr3.health');
                  text('/');
                  show(t.gr3.toughness, '_gr3.toughness');
                },
                () => {
                  el('strong', {}, () => {
                    show(t.gr3.girlname, '_gr3.girlname');
                    text(' ');
                    show(t.gr3.last, '_gr3.last');
                  });
                },
              );
            });
            t.num3 += 1;
          }
          text(' ');
        }
        if (t.num3 === 0) {
          s.gr3.state = 0;
        }
        el('div', { class: 'grbot' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'resholdersmall' }, () => {
              if (s.gr3.state === 0 && s.followers >= 1) {
                hovertip('assign current followers', () => {
                  imageLink(s.imgpath + 'Butt/gr1butt.png', 'Followers', () => {
                    s.groadd = 3;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr1butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num3 >= 1) {
                hovertip('assign group as followers', () => {
                  imageLink(s.imgpath + 'Butt/gr2butt.png', 'Followers', () => {
                    s.groass = 3;
                    s.followers = 0;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr2butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num3 >= 1) {
                hovertip('clear group', () => {
                  imageLink(s.imgpath + 'Butt/gr3butt.png', 'Followers', () => {
                    s.cleargroup = 3;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr3butt.png');
                });
              }
            });
          });
        });
      }
    });
  });
  html('<br><br>');
  el('div', { class: 'row' }, () => {
    el('div', { class: 'tellbox3' }, () => {
      if (s.changegr4 === true) {
        el('center', {}, () => {
          html('<div class="tex18px"> <br> <strong>ENTER GROUP NAME</strong><br> </div><br>');
          el('div', { class: 'nudge40right' }, () => {
            textbox('$newcall4', '');
          });
          html('<br><br>');
          el('div', { class: 'ulsmall' }, () => {
            action('Continue', () => {
              text(' \t');
              s.gr4.name = s.newcall4.trim();
              text(' \t');
              if (s.newcall4 === '') {
                text(' \t\t');
                replace('#input-error', () => {
                  html('<center>Please enter at least <br>one character.</center>');
                });
                text(' \t');
              } else {
                text(' \t\t');
                goto('Followers');
                text('         ');
                delete s.changegr4;
                text(' ');
                delete s.newcall4;
                text(' \t');
              }
              text(' ');
            });
          });
          html('<span id="input-error"></span>');
        });
      } else {
        t.num4 = 0;
        html('<div class="tex8px"><br></div>');
        el('center', {}, () => {
          el('div', { class: 'tex19px uppernocut' }, () => {
            hovertip('rename group', () => {
              text('- ');
              link(
                () => show('' + s.gr4.name, '""+$gr4.name'),
                'Followers',
                () => {
                  s.changegr4 = true;
                },
              );
              text(' -');
            });
          });
        });
        html('<div class="tex5px"><br></div>');
        for (t.gr4 of values(s.npc)) {
          text(' ');
          if (t.gr4.group4 === 1) {
            el('li', {}, () => {
              hovertip(
                () => {
                  show(t.gr4.health, '_gr4.health');
                  text('/');
                  show(t.gr4.toughness, '_gr4.toughness');
                },
                () => {
                  el('strong', {}, () => {
                    show(t.gr4.girlname, '_gr4.girlname');
                    text(' ');
                    show(t.gr4.last, '_gr4.last');
                  });
                },
              );
            });
            t.num4 += 1;
          }
          text(' ');
        }
        if (t.num4 === 0) {
          s.gr4.state = 0;
        }
        el('div', { class: 'grbot' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'resholdersmall' }, () => {
              if (s.gr4.state === 0 && s.followers >= 1) {
                hovertip('assign current followers', () => {
                  imageLink(s.imgpath + 'Butt/gr1butt.png', 'Followers', () => {
                    s.groadd = 4;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr1butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num4 >= 1) {
                hovertip('assign group as followers', () => {
                  imageLink(s.imgpath + 'Butt/gr2butt.png', 'Followers', () => {
                    s.groass = 4;
                    s.followers = 0;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr2butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num4 >= 1) {
                hovertip('clear group', () => {
                  imageLink(s.imgpath + 'Butt/gr3butt.png', 'Followers', () => {
                    s.cleargroup = 4;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr3butt.png');
                });
              }
            });
          });
        });
      }
    });
    el('div', { class: 'tellbox3' }, () => {
      if (s.changegr5 === true) {
        el('center', {}, () => {
          html('<div class="tex18px"> <br> <strong>ENTER GROUP NAME</strong><br> </div><br>');
          el('div', { class: 'nudge40right' }, () => {
            textbox('$newcall5', '');
          });
          html('<br><br>');
          el('div', { class: 'ulsmall' }, () => {
            action('Continue', () => {
              text(' \t');
              s.gr5.name = s.newcall5.trim();
              text(' \t');
              if (s.newcall5 === '') {
                text(' \t\t');
                replace('#input-error', () => {
                  html('<center>Please enter at least <br>one character.</center>');
                });
                text(' \t');
              } else {
                text(' \t\t');
                goto('Followers');
                text('         ');
                delete s.changegr5;
                text(' ');
                delete s.newcall5;
                text(' \t');
              }
              text(' ');
            });
          });
          html('<span id="input-error"></span>');
        });
      } else {
        t.num5 = 0;
        html('<div class="tex8px"><br></div>');
        el('center', {}, () => {
          el('div', { class: 'tex19px uppernocut' }, () => {
            hovertip('rename group', () => {
              text('- ');
              link(
                () => show('' + s.gr5.name, '""+$gr5.name'),
                'Followers',
                () => {
                  s.changegr5 = true;
                },
              );
              text(' -');
            });
          });
        });
        html('<div class="tex5px"><br></div>');
        for (t.gr5 of values(s.npc)) {
          text(' ');
          if (t.gr5.group5 === 1) {
            el('li', {}, () => {
              hovertip(
                () => {
                  show(t.gr5.health, '_gr5.health');
                  text('/');
                  show(t.gr5.toughness, '_gr5.toughness');
                },
                () => {
                  el('strong', {}, () => {
                    show(t.gr5.girlname, '_gr5.girlname');
                    text(' ');
                    show(t.gr5.last, '_gr5.last');
                  });
                },
              );
            });
            t.num5 += 1;
          }
          text(' ');
        }
        if (t.num5 === 0) {
          s.gr5.state = 0;
        }
        el('div', { class: 'grbot' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'resholdersmall' }, () => {
              if (s.gr5.state === 0 && s.followers >= 1) {
                hovertip('assign current followers', () => {
                  imageLink(s.imgpath + 'Butt/gr1butt.png', 'Followers', () => {
                    s.groadd = 5;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr1butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num5 >= 1) {
                hovertip('assign group as followers', () => {
                  imageLink(s.imgpath + 'Butt/gr2butt.png', 'Followers', () => {
                    s.groass = 5;
                    s.followers = 0;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr2butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num5 >= 1) {
                hovertip('clear group', () => {
                  imageLink(s.imgpath + 'Butt/gr3butt.png', 'Followers', () => {
                    s.cleargroup = 5;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr3butt.png');
                });
              }
            });
          });
        });
      }
    });
    el('div', { class: 'tellbox3' }, () => {
      if (s.changegr6 === true) {
        el('center', {}, () => {
          html('<div class="tex18px"> <br> <strong>ENTER GROUP NAME</strong><br> </div><br>');
          el('div', { class: 'nudge40right' }, () => {
            textbox('$newcall6', '');
          });
          html('<br><br>');
          el('div', { class: 'ulsmall' }, () => {
            action('Continue', () => {
              text(' \t');
              s.gr6.name = s.newcall6.trim();
              text(' \t');
              if (s.newcall6 === '') {
                text(' \t\t');
                replace('#input-error', () => {
                  html('<center>Please enter at least <br>one character.</center>');
                });
                text(' \t');
              } else {
                text(' \t\t');
                goto('Followers');
                text('         ');
                delete s.changegr6;
                text(' ');
                delete s.newcall6;
                text(' \t');
              }
              text(' ');
            });
          });
          html('<span id="input-error"></span>');
        });
      } else {
        t.num6 = 0;
        html('<div class="tex8px"><br></div>');
        el('center', {}, () => {
          el('div', { class: 'tex19px uppernocut' }, () => {
            hovertip('rename group', () => {
              text('- ');
              link(
                () => show('' + s.gr6.name, '""+$gr6.name'),
                'Followers',
                () => {
                  s.changegr6 = true;
                },
              );
              text(' -');
            });
          });
        });
        html('<div class="tex5px"><br></div>');
        for (t.gr6 of values(s.npc)) {
          text(' ');
          if (t.gr6.group6 === 1) {
            el('li', {}, () => {
              hovertip(
                () => {
                  show(t.gr6.health, '_gr6.health');
                  text('/');
                  show(t.gr6.toughness, '_gr6.toughness');
                },
                () => {
                  el('strong', {}, () => {
                    show(t.gr6.girlname, '_gr6.girlname');
                    text(' ');
                    show(t.gr6.last, '_gr6.last');
                  });
                },
              );
            });
            t.num6 += 1;
          }
          text(' ');
        }
        if (t.num6 === 0) {
          s.gr6.state = 0;
        }
        el('div', { class: 'grbot' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'resholdersmall' }, () => {
              if (s.gr6.state === 0 && s.followers >= 1) {
                hovertip('assign current followers', () => {
                  imageLink(s.imgpath + 'Butt/gr1butt.png', 'Followers', () => {
                    s.groadd = 6;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr1butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num6 >= 1) {
                hovertip('assign group as followers', () => {
                  imageLink(s.imgpath + 'Butt/gr2butt.png', 'Followers', () => {
                    s.groass = 6;
                    s.followers = 0;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr2butt.png');
                });
              }
            });
            el('div', { class: 'resholdersmall' }, () => {
              if (t.num6 >= 1) {
                hovertip('clear group', () => {
                  imageLink(s.imgpath + 'Butt/gr3butt.png', 'Followers', () => {
                    s.cleargroup = 6;
                  });
                });
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Butt/gr3butt.png');
                });
              }
            });
          });
        });
      }
    });
  });
}
