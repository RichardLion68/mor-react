// Migrated from Twine passage "AgeCho2" (tags: nobr no-transition gray).
import { el, html, image, imageLink, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'AgeCho2', tags: ['nobr', 'no-transition', 'gray'] };

export default function p_AgeCho2() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      s.event3 = true;
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft ulexsmall' }, () => {
          html('<br><br><br><br><div class="signvendor">MC Age</div><div class="tex7px"><br></div>');
          el('div', { class: 'row padd80left padd80right' }, () => {
            if (s.masterage !== 18) {
              link('18', 'AgeCho2', () => {
                s.masterage = 18;
              });
            } else {
              html('<p class="ulexsmallselect">18</p>');
            }
            text(' ');
            if (s.masterage !== 22) {
              link('22', 'AgeCho2', () => {
                s.masterage = 22;
              });
            } else {
              html('<p class="ulexsmallselect">22</p>');
            }
          });
          html('<div class="tex5px"><br></div>');
          el('div', { class: 'row padd80left padd80right' }, () => {
            if (s.masterage !== 25) {
              link('25', 'AgeCho2', () => {
                s.masterage = 25;
              });
            } else {
              html('<p class="ulexsmallselect">25</p>');
            }
            text(' ');
            if (s.masterage !== 28) {
              link('28', 'AgeCho2', () => {
                s.masterage = 28;
              });
            } else {
              html('<p class="ulexsmallselect">28</p>');
            }
          });
          html('<div class="tex5px"><br></div>');
          el('div', { class: 'row padd80left padd80right' }, () => {
            if (s.masterage !== 33) {
              link('33', 'AgeCho2', () => {
                s.masterage = 33;
              });
            } else {
              html('<p class="ulexsmallselect">33</p>');
            }
            text(' ');
            if (s.masterage !== 38) {
              link('38', 'AgeCho2', () => {
                s.masterage = 38;
              });
            } else {
              html('<p class="ulexsmallselect">38</p>');
            }
          });
          html('<div class="tex5px"><br></div>');
          el('div', { class: 'row padd80left padd80right' }, () => {
            if (s.masterage !== 45) {
              link('45', 'AgeCho2', () => {
                s.masterage = 45;
              });
            } else {
              html('<p class="ulexsmallselect">45</p>');
            }
            text(' ');
            if (s.masterage !== 58) {
              link('58', 'AgeCho2', () => {
                s.masterage = 58;
              });
            } else {
              html('<p class="ulexsmallselect">58</p>');
            }
          });
          html('<br><div class="tex7px"><br></div>');
          el('div', { class: 'ulsmall' }, () => {
            html('<div class="signvendor">AGE EFFECTS</div>');
            t.inteff = 0;
            t.willeff = 0;
            t.dexeff = 0;
            t.acaeff = 0;
            t.techeff = 0;
            t.dexeff = 0;
            t.sedeff = 0;
            t.medeff = 0;
            t.stealtheff = 0;
            if (s.masterage === 18) {
              t.inteff = -3;
              t.acaeff = -3;
              t.dexeff = 5;
              t.stealtheff = 3;
              t.willeff = -3;
            }
            if (s.masterage >= 38) {
              t.inteff = 2;
              t.willeff = 2;
              t.dexeff = -1;
            }
            if (s.masterage >= 45) {
              t.dexeff = -2;
              t.acaeff = 3;
            }
            if (s.masterage >= 58) {
              t.dexeff = -5;
              t.inteff = 5;
              t.willeff = 3;
              t.acaeff = 5;
              t.tech = 5;
            }
            if (s.masterage <= 24) {
              t.sedeff = 5;
            }
            if (s.masterage >= 40) {
              t.sedeff = -3;
            }
            if (s.masterage >= 50) {
              t.sedeff = -5;
            }
            el('div', { class: 'row left padd40left' }, () => {
              el('div', { class: 'nameholder1' }, () => {
                if (t.inteff !== 0) {
                  html('<strong>INTELLIGENCE:</strong><br>');
                }
                text(' ');
                if (t.willeff !== 0) {
                  html('<strong>WILLPOWER:</strong><br>');
                }
                text(' ');
                if (t.dexeff !== 0) {
                  html('<strong>DEXTERITY:</strong><br>');
                }
                text(' ');
                if (t.acaeff !== 0) {
                  html('<strong>Academics:</strong><br>');
                }
                text(' ');
                if (t.techeff !== 0) {
                  html('<strong>Science:</strong><br>');
                }
                text(' ');
                if (t.medeff !== 0) {
                  html('<strong>Medicine:</strong><br>');
                }
                text(' ');
                if (t.stealtheff !== 0) {
                  html('<strong>Stealth:</strong><br>');
                }
                text(' ');
                if (t.sedeff !== 0) {
                  html('<strong>Seduce effect:</strong><br>');
                }
              });
              el('div', { class: 'valueholder padd40right right' }, () => {
                if (t.inteff !== 0) {
                  if (t.inteff >= 1) {
                    text('+');
                  }
                  show(t.inteff, '_inteff');
                  html('<br>');
                }
                text(' ');
                if (t.willeff !== 0) {
                  if (t.willeff >= 1) {
                    text('+');
                  }
                  show(t.willeff, '_willeff');
                  html('<br>');
                }
                text(' ');
                if (t.dexeff !== 0) {
                  if (t.dexeff >= 1) {
                    text('+');
                  }
                  show(t.dexeff, '_dexeff');
                  html('<br>');
                }
                text(' ');
                if (t.acaeff !== 0) {
                  if (t.acaeff >= 1) {
                    text('+');
                  }
                  show(t.acaeff, '_acaeff');
                  html('<br>');
                }
                text(' ');
                if (t.techeff !== 0) {
                  if (t.techeff >= 1) {
                    text('+');
                  }
                  show(t.techeff, '_techeff');
                  html('<br>');
                }
                text(' ');
                if (t.medeff !== 0) {
                  if (t.medeff >= 1) {
                    text('+');
                  }
                  show(t.medeff, '_medeff');
                  html('<br>');
                }
                text(' ');
                if (t.stealtheff !== 0) {
                  if (t.stealtheff >= 1) {
                    text('+');
                  }
                  show(t.stealtheff, '_stealtheff');
                  html('<br>');
                }
                text(' ');
                if (t.sedeff !== 0) {
                  if (t.sedeff >= 1) {
                    text('+');
                  }
                  show(t.sedeff, '_sedeff');
                  html('<br>');
                }
              });
            });
          });
        });
        el('div', { class: 'slavesides' }, () => {
          if (s.charpage === undefined) {
            s.charpage = 1;
          }
          html('<br><br>');
          el('center', {}, () => {
            el('div', { class: 'storytop' }, () => {
              el('div', { class: 'row' }, () => {
                html('<div class="resholder"></div>');
                el('div', { class: 'resholder right' }, () => {
                  html('<div class="tex7px"><br></div><br>');
                  if (s.charpage >= 2) {
                    el('div', { class: 'lighthover' }, () => {
                      imageLink(s.imgpath + 'Butt/carrowleft.png', 'AgeCho2', () => {
                        s.charpage -= 1;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/carrowleft.png');
                    });
                  }
                });
                html('<div class="headsign">CUSTOMIZE CHARACTER</div>');
                el('div', { class: 'resholder left' }, () => {
                  html('<div class="tex7px"><br></div><br>');
                  if (s.charpage <= 2) {
                    el('div', { class: 'lighthover' }, () => {
                      imageLink(s.imgpath + 'Butt/carrowright.png', 'AgeCho2', () => {
                        s.charpage += 1;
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
          html('<br><br><br>');
          if (s.charpage === 1) {
            el('div', { class: 'row' }, () => {
              t.charid = 1;
              include('AgeChoBox');
              t.charid = 2;
              include('AgeChoBox');
              t.charid = 3;
              include('AgeChoBox');
            });
            html('<br><br>');
            el('div', { class: 'row' }, () => {
              t.charid = 4;
              include('AgeChoBox');
              t.charid = 5;
              include('AgeChoBox');
              t.charid = 6;
              include('AgeChoBox');
            });
          }
          text(' ');
          if (s.charpage === 2) {
            el('div', { class: 'row' }, () => {
              t.charid = 7;
              include('AgeChoBox');
              t.charid = 8;
              include('AgeChoBox');
              t.charid = 9;
              include('AgeChoBox');
            });
            html('<br><br>');
            el('div', { class: 'row' }, () => {
              t.charid = 10;
              include('AgeChoBox');
              t.charid = 11;
              include('AgeChoBox');
              t.charid = 12;
              include('AgeChoBox');
            });
          }
          text(' ');
          if (s.charpage === 3) {
            el('div', { class: 'row' }, () => {
              t.charid = 13;
              include('AgeChoBox');
              t.charid = 14;
              include('AgeChoBox');
              t.charid = 15;
              include('AgeChoBox');
            });
            html('<br><br>');
            el('div', { class: 'row' }, () => {
              t.charid = 16;
              include('AgeChoBox');
              t.charid = 17;
              include('AgeChoBox');
              t.charid = 18;
              include('AgeChoBox');
            });
          }
        });
        el('div', { class: 'vendorleft ulsmall higher' }, () => {
          html('<br><br><br><br><div class="signvendor">Difficulty</div><div class="tex7px"><br></div>');
          if (s.diff !== 1) {
            link('Sandbox', 'AgeCho2', () => {
              s.diff = 1;
            });
          } else {
            html('<p class="ulsmallselect">Sandbox</p>');
          }
          html('<div class="tex5px"><br></div>');
          if (s.diff !== 2) {
            link('Normal', 'AgeCho2', () => {
              s.diff = 2;
            });
          } else {
            html('<p class="ulsmallselect">Normal</p>');
          }
          html('<div class="tex5px"><br></div>');
          if (s.diff !== 3) {
            link('Grimdark', 'AgeCho2', () => {
              s.diff = 3;
            });
          } else {
            html('<p class="ulsmallselect">Grimdark</p>');
          }
          html(
            '<div class="tex5px"><br></div><p class="ulsmallused">Ironman (wip)</p><div class="tex5px"><br></div>' +
              '<br><div class="signvendor">Dice rolls</div><div class="tex7px"><br></div>',
          );
          if (s.dice !== 1) {
            link('1D100', 'AgeCho2', () => {
              s.dice = 1;
            });
          } else {
            html('<p class="ulsmallselect">1D100</p>');
          }
          html('<div class="tex5px"><br></div>');
          if (s.dice !== 2) {
            link('2D50', 'AgeCho2', () => {
              s.dice = 2;
            });
          } else {
            html('<p class="ulsmallselect">2D50</p>');
          }
          html('<div class="tex5px"><br></div>');
          if (s.dice !== 3) {
            link('5D20', 'AgeCho2', () => {
              s.dice = 3;
            });
          } else {
            html('<p class="ulsmallselect">5D20</p>');
          }
          html('<br><div class="tex5px"><br></div>');
          el('div', { class: 'ulsmall' }, () => {
            html('<div class="signvendor">ENHANCED (WIP)</div><div class="tex7px"><br></div>');
            if (s.masterage >= 28888) {
              text(' ');
              if (s.famstart !== 1) {
                link("Daddy's girl", 'AgeCho2', () => {
                  s.famstart = 1;
                });
              } else {
                html('<p class="ulsmallselect">Daddy\'s girl</p>');
              }
              text(' ');
            } else {
              html('<p class="ulsmallused">Daddy\'s girl</p>');
            }
            html('<div class="tex5px"><br></div>');
            if (s.masterage >= 28888) {
              text(' ');
              if (s.famstart !== 2) {
                link('Family man', 'AgeCho2', () => {
                  s.famstart = 2;
                });
              } else {
                html('<p class="ulsmallselect">Family man</p>');
              }
              text(' ');
            } else {
              html('<p class="ulsmallused">Family man</p>');
            }
            html('<div class="tex5px"><br></div>');
            el('div', { class: 'higher' }, () => {
              if (s.worldstart !== 1) {
                link('A dying world', 'AgeCho2', () => {
                  s.worldstart = 1;
                });
              } else {
                html('<p class="ulsmallselect">A dying world</p>');
                el('div', { class: 'scale70' }, () => {
                  link('reset', 'AgeCho2', () => {
                    s.worldstart = 0;
                  });
                });
              }
            });
          });
        });
      });
      el('div', { class: 'storybottomlow' }, () => {
        el('center', {}, () => {
          el('div', { class: 'ulvendor' }, () => {
            link('Continue', 'Creation2');
          });
        });
      });
    });
  });
}
