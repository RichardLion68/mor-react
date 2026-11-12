// Migrated from Twine passage "EduSet" (tags: nobr).
import { el, hovertip, html, image, imageLink, link, s, show, t, text } from '../../api';

export const meta = { name: 'EduSet', tags: ['nobr'] };

export default function p_EduSet() {
  el('div', { class: 'headsign' }, () => {
    el('div', { class: 'uppernocut' }, () => {
      show(t.girlname, '_girlname');
      text(' (Educator)');
    });
  });
  t.temp = 0;
  if (t.npc.template1 === true) {
    t.temp += 1;
  }
  if (t.npc.template2 === true) {
    t.temp += 1;
  }
  if (t.npc.template3 === true) {
    t.temp += 1;
  }
  if (t.npc.template4 === true) {
    t.temp += 1;
  }
  if (t.npc.template5 === true) {
    t.temp += 1;
  }
  if (t.npc.template6 === true) {
    t.temp += 1;
  }
  if (t.npc.template7 === true) {
    t.temp += 1;
  }
  if (t.npc.template8 === true) {
    t.temp += 1;
  }
  if (t.npc.template9 === true) {
    t.temp += 1;
  }
  if (t.npc.template10 === true) {
    t.temp += 1;
  }
  if (t.npc.template11 === true) {
    t.temp += 1;
  }
  if (t.traitrel <= 1) {
    t.rel = 'Atheist';
  }
  if (t.traitrel === 2 || t.traitrel === 3) {
    t.rel = 'CTM';
  }
  if (t.traitrel === 4) {
    t.rel = 'Aesir';
  }
  if (t.traitrel === 5) {
    t.rel = 'Christian';
  }
  if (t.traitrel === 6) {
    t.rel = 'Elder Cult';
  }
  if (t.traitrel === 7) {
    t.rel = 'Buddhist';
  }
  if (t.traitrel === 8) {
    t.rel = 'Muslim';
  }
  if (t.traitrel === 9) {
    t.rel = 'Red Tide';
  }
  if (t.traitrel === 10) {
    t.rel = 'Hindu';
  }
  if (t.traitrel === 11) {
    t.rel = 'Adem';
  }
  if (t.traitrel === 12) {
    t.rel = 'Hellenist';
  }
  el('div', { class: 'shownum3' }, () => {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'lighthover' }, () => {
        hovertip('Close educator menu', () => {
          text(' ');
          imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
            s.eduset = false;
          });
          text(' ');
        });
      });
    });
  });
  el('div', { class: 'row' }, () => {
    el('div', { class: 'vendorleft' }, () => {
      html('<div class="signvendor">templates</div>');
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover' }, () => {
            hovertip(
              () => {
                html('<center><strong>- AFFECTED SKILLS &amp; ATTRIBUTES -</strong></center><br> Melee combat (Cap: ');
                if (t.npc.melee >= 131) {
                  text('130');
                } else {
                  show(t.npc.melee, '_npc.melee');
                }
                html(').<br> Ranged combat  (Cap: ');
                if (t.npc.ranged >= 131) {
                  text('130');
                } else {
                  show(t.npc.ranged, '_npc.ranged');
                }
                html(
                  ').<br><br><strong>Brawler</strong>' +
                    ' (if educator has the brawler trait. Also Requires Physical school).<br><strong>Warrior</strong>' +
                    ' (if educator has the warrior trait. also Requires Physical school).<br>',
                );
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.template1 !== true) {
              text(' ');
              link('combat', 'SMenu2', () => {
                t.npc.template1 = true;
              });
              text(' ');
            } else {
              html('<p class="ulsmallselect">combat</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.template1 === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.template1 = false;
              });
              text(' ');
            }
          });
        });
      });
      html('<div class="tex3px"><br></div>');
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover' }, () => {
            hovertip(
              () => {
                html(
                  '<center><strong>- AFFECTED SKILLS &amp; ATTRIBUTES -</strong></center><br> DEXTERITY (Cap: 130).<br>' +
                    ' STRENGTH (Cap: 130).<br> STAMINA (Cap: 120).<br> Acrobatics: (Cap: ',
                );
                if (t.npc.acro >= 131) {
                  text('130');
                } else {
                  show(t.npc.acro, '_npc.acro');
                }
                html(
                  ')<br><br> Note that individual caps based to age, body type and traits might apply for some NPCs. ',
                );
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.template2 !== true) {
              text(' ');
              link('physical', 'SMenu2', () => {
                t.npc.template2 = true;
              });
              text(' ');
            } else {
              html('<p class="ulsmallselect">physical</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.template2 === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.template2 = false;
              });
              text(' ');
            }
          });
        });
      });
      html('<div class="tex3px"><br></div>');
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover' }, () => {
            hovertip(
              () => {
                html('<center><strong>- AFFECTED ATTRIBUTES &amp; TRAITS -</strong></center><br> WILLPOWER (Cap: ');
                if (t.npc.willpower >= 131) {
                  text('130');
                } else {
                  show(t.npc.willpower, '_npc.willpower');
                }
                html(
                  ').<br><br><strong>Extrovert</strong>' +
                    ' (if educator has the Extrovert trait and assigned NPC is not Shy).<br><strong>Pure</strong>' +
                    ' (if educator has the Pure trait and assigned NPC is not Malevolent). ',
                );
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.template3 !== true) {
              text(' ');
              link('free thinking', 'SMenu2', () => {
                t.npc.template3 = true;
              });
              text(' ');
            } else {
              html('<p class="ulsmallselect">free thinking</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.template3 === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.template3 = false;
              });
              text(' ');
            }
          });
        });
      });
      html('<div class="tex3px"><br></div>');
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover' }, () => {
            hovertip(
              () => {
                html('<center><strong>- AFFECTED ATTRIBUTES -</strong></center><br> INTELLIGENCE (Cap: ');
                if (t.npc.int >= 101) {
                  text('100');
                } else {
                  show(t.npc.int, '_npc.int');
                }
                html(').<br>');
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.template4 !== true) {
              text(' ');
              link('mental', 'SMenu2', () => {
                t.npc.template4 = true;
              });
              text(' ');
            } else {
              html('<p class="ulsmallselect">mental</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.template4 === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.template4 = false;
              });
              text(' ');
            }
          });
        });
      });
      html('<div class="tex3px"><br></div>');
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover' }, () => {
            hovertip(
              () => {
                html('<center><strong>- AFFECTED SKILLS &amp; TRAITS -</strong></center><br> Academics (Cap: ');
                if (t.npc.aca >= 131) {
                  text('130');
                } else {
                  show(t.npc.aca, '_npc.aca');
                }
                html(').<br> Science (Cap: ');
                if (t.npc.tech >= 131) {
                  text('130');
                } else {
                  show(t.npc.tech, '_npc.tech');
                }
                html(').<br> Administration (Cap: ');
                if (t.npc.admin >= 101) {
                  text('100');
                } else {
                  show(t.npc.admin, '_npc.admin');
                }
                html(
                  ').<br><br><strong>Nerd</strong>' +
                    ' (if educator has the nerd trait and assigned NPC has 80+ in Academics and Science). ',
                );
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.template5 !== true) {
              text(' ');
              link('education', 'SMenu2', () => {
                t.npc.template5 = true;
              });
              text(' ');
            } else {
              html('<p class="ulsmallselect">education</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.template5 === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.template5 = false;
              });
              text(' ');
            }
          });
        });
      });
      html('<div class="tex3px"><br></div>');
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover' }, () => {
            hovertip(
              () => {
                html('<center><strong>- AFFECTED SKILLS -</strong></center><br> Medicine (Cap: ');
                if (t.npc.med >= 131) {
                  text('130');
                } else {
                  show(t.npc.med, '_npc.med');
                  text(')');
                }
                html('.<br>');
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.template6 !== true) {
              text(' ');
              link('medicine', 'SMenu2', () => {
                t.npc.template6 = true;
              });
              text(' ');
            } else {
              html('<p class="ulsmallselect">medicine</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.template6 === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.template6 = false;
              });
              text(' ');
            }
          });
        });
      });
      html('<div class="tex3px"><br></div>');
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover' }, () => {
            hovertip(
              () => {
                html('<center><strong>- AFFECTED SKILLS &amp; TRAITS -</strong></center><br> Performance (Cap: ');
                if (t.npc.per >= 101) {
                  text('100');
                } else {
                  show(t.npc.per, '_npc.per');
                }
                html(').<br> Dancing (Cap: ');
                if (t.npc.dancing >= 131) {
                  text('130');
                } else {
                  show(t.npc.dancing, '_npc.dancing');
                }
                html(').<br> Singing (Cap: 80).<br> Charisma (cap: ');
                if (t.npc.charisma >= 101) {
                  text('100');
                } else {
                  show(t.npc.charisma, '_npc.charisma');
                }
                text(').');
                if (t.npc.girlid !== 352) {
                  text(' Requires Free thinking, pupil Happiness 60+ and that the educator has Extrovert trait.');
                }
                html('<br><br><strong>Starlet trait</strong> ');
                if (t.npc.girlid !== 352) {
                  text('(if educator has the Starlet and Extrovert trait and assigned NPC has the Extrovert trait)');
                }
                text('. ');
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.template7 !== true) {
              text(' ');
              link('performance', 'SMenu2', () => {
                t.npc.template7 = true;
              });
              text(' ');
            } else {
              html('<p class="ulsmallselect">performance</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.template7 === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.template7 = false;
              });
              text(' ');
            }
          });
        });
      });
      html('<div class="tex3px"><br></div>');
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover' }, () => {
            hovertip(
              () => {
                html(
                  '<center><strong>- AFFECTED STATES -</strong></center><br><strong>Kindness (cap 80)</strong>' +
                    '. If Educator has either the Pure trait or Kindness 80+.<br><br>',
                );
                if (t.npc.traitrel !== 12) {
                  html(' <strong>Target religion:</strong>  ');
                  show(t.rel, '_rel');
                  html('.<br> Devotion (Cap: ');
                  show(t.npc.devotion, '_npc.devotion');
                  html(').<br>');
                } else {
                  text(' ');
                  show(t.npc.girlname, '_npc.girlname');
                  text(" won't try to convert others to Hellenism! ");
                }
                text(' ');
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.template8 !== true) {
              text(' ');
              link('spiritual', 'SMenu2', () => {
                t.npc.template8 = true;
              });
              text(' ');
            } else {
              html('<p class="ulsmallselect">spiritual</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.template8 === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.template8 = false;
              });
              text(' ');
            }
          });
        });
      });
      html('<div class="tex3px"><br></div>');
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover' }, () => {
            hovertip(
              () => {
                html(
                  '<center><strong>- AFFECTED SKILLS &amp; TRAITS -</strong></center><br>' +
                    ' Has a small daily chance to bring back Merchandise (loot).  <br><br> Survival  (cap: ',
                );
                if (t.npc.survival >= 101) {
                  text('100');
                } else {
                  show(t.npc.survival, '_npc.survival');
                }
                html(
                  ').<br><br><strong>Scavenger</strong>' +
                    ' (if educator has the Scavenger trait and assigned npc has Survival 60+).<br>',
                );
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.template9 !== true) {
              text(' ');
              link('adventures', 'SMenu2', () => {
                t.npc.template9 = true;
              });
              text(' ');
            } else {
              html('<p class="ulsmallselect">adventures</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.template9 === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.template9 = false;
              });
              text(' ');
            }
          });
        });
      });
      html('<div class="tex3px"><br></div>');
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover' }, () => {
            hovertip(
              () => {
                html('<center><strong>- AFFECTED SKILLS -</strong></center><br> Domestic (Cap: ');
                if (t.npc.domestic >= 131) {
                  text('130');
                } else {
                  show(t.npc.domestic, '_npc.domestic');
                }
                html(').<br> Gardening (Cap: ');
                if (t.npc.garden >= 131) {
                  text('130');
                } else {
                  show(t.npc.garden, '_npc.garden');
                }
                html(
                  ').<br><br><strong>Perfectionist</strong>' +
                    ' (if educator has the perfectionist trait. also Requires Mental school and Discipline 80+ for assigned NPCs).<br>',
                );
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.template10 !== true) {
              text(' ');
              link('domestic', 'SMenu2', () => {
                t.npc.template10 = true;
              });
              text(' ');
            } else {
              html('<p class="ulsmallselect">domestic</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.template10 === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.template10 = false;
              });
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'clearnpc' }, () => {
        el('div', { class: 'ulsmall' }, () => {
          link('close menu', 'SMenu2', () => {
            s.eduset = false;
          });
        });
      });
    });
    t.pstress = 0;
    t.pstam = 0;
    t.pstam += t.temp;
    t.pstam += t.temp;
    if (t.temp >= 5) {
      t.pstress += 1;
    }
    if (t.temp >= 6) {
      t.pstress += 1;
    }
    if (t.temp >= 7) {
      t.pstress += 1;
    }
    if (t.temp >= 8) {
      t.pstress += 1;
    }
    if (t.npc.traitpure <= 24) {
      t.pstress += 2;
      t.pstam += 2;
    }
    if (t.npc.edudom === true) {
      t.pstress += 1;
      t.pstam += 2;
    }
    if (t.npc.edusex === true) {
      t.pstress += 1;
      t.pstam += 2;
    }
    if (t.npc.traitwork >= 75) {
      t.pstam += 3;
    }
    if (t.npc.template1 === true) {
      t.pstam += 5;
    }
    if (t.npc.template2 === true) {
      t.pstam += 5;
    }
    if (t.npc.template7 === true) {
      t.pstam += 2;
    }
    if (t.npc.template9 === true) {
      t.pstam += 2;
    }
    t.skill = t.npc.int;
    t.skill += t.npc.discipline;
    t.skill /= 2;
    t.famemod = 0;
    if (t.npc.warfame >= 50) {
      t.famemod += 1;
    }
    if (t.npc.warfame >= 150) {
      t.famemod += 5;
    }
    if (t.npc.warfame >= 500) {
      t.famemod += 4;
    }
    if (t.npc.warfame >= 1000) {
      t.famemod += 10;
    }
    t.skill = Math.round(t.skill);
    el('div', { class: 'vendorleft' }, () => {
      html('<div class="signvendor">Effects</div>');
      el('div', { class: 'row left padd40left' }, () => {
        html('<div class="nameholder1"> <strong>Base chance:</strong> </div>');
        el('div', { class: 'valueholder right' }, () => {
          hovertip('(Intelligence+Discipline)/2', () => {
            show(t.skill, '_skill');
          });
        });
      });
      t.pen = 0;
      if (t.temp >= 3) {
        t.pen += 10;
      }
      if (t.temp >= 4) {
        t.pen += 15;
      }
      if (t.temp >= 5) {
        t.pen += 15;
      }
      if (t.temp >= 6) {
        t.pen += 15;
      }
      if (t.temp >= 7) {
        t.pen += 15;
      }
      if (t.temp >= 8) {
        t.pen += 15;
      }
      if (t.temp >= 9) {
        t.pen += 15;
      }
      if (t.temp >= 10) {
        t.pen += 15;
      }
      el('div', { class: 'row left padd40left' }, () => {
        html('<div class="nameholder1"> <strong>Templates:</strong> </div>');
        el('div', { class: 'valueholder right' }, () => {
          show(t.temp, '_temp');
          text(' ');
          if (t.temp === 1) {
            html('<div class="green">(+10)</div>');
          } else if (t.temp >= 3) {
            el('div', { class: 'red' }, () => {
              text('(-');
              show(t.pen, '_pen');
              text(')');
            });
          }
        });
      });
      el('div', { class: 'row left padd40left' }, () => {
        html('<div class="nameholder1"> <strong>Dominant trait:</strong> </div>');
        el('div', { class: 'valueholder right' }, () => {
          if (t.npc.traitdom >= 51) {
            text('Yes');
            t.yes = true;
            t.pstress += 1;
          } else {
            text('No');
          }
          text(' ');
          if (t.yes === true) {
            html('<div class="green">(+10)</div>');
          }
        });
      });
      el('div', { class: 'row left padd40left' }, () => {
        html('<div class="nameholder1"> <strong>Workaholic trait:</strong> </div>');
        el('div', { class: 'valueholder right' }, () => {
          if (t.npc.traitwork >= 75) {
            text('Yes');
            t.yes2 = true;
            t.pstress += 2;
          } else {
            text('No');
          }
          text(' ');
          if (t.yes2 === true) {
            html('<div class="green">(+10)</div>');
          }
        });
      });
      el('div', { class: 'row left padd40left' }, () => {
        html('<div class="nameholder1"> <strong>Pure trait:</strong> </div>');
        el('div', { class: 'valueholder right' }, () => {
          if (t.npc.traitpure >= 75) {
            hovertip(
              () => {
                el('center', {}, () => {
                  html('Reduces Corruption<br> (-1/day, 15% chance, if ');
                  show(t.npc.girlnames, '_npc.girlnames');
                  text(" WILLPOWER is greater than the assigned pupil's.)");
                });
              },
              () => {
                html('<div class="red">Yes</div>');
              },
            );
          } else {
            text('No');
          }
        });
      });
      el('div', { class: 'row left padd40left' }, () => {
        html('<div class="nameholder1"> <strong>Age modifier:</strong> </div>');
        el('div', { class: 'valueholder right' }, () => {
          if (t.npc.age >= 35) {
            hovertip(
              () => {
                show(t.npc.girlnames, '_npc.girlnames');
                text(' age is 35+');
              },
              () => {
                html('<div class="green">+10</div>');
              },
            );
          } else if (t.npc.age <= 20) {
            hovertip(
              () => {
                show(t.npc.girlnames, '_npc.girlnames');
                text(' age is 20 or less');
              },
              () => {
                html('<div class="red">-5</div>');
              },
            );
          } else {
            text('+0');
          }
        });
      });
      el('div', { class: 'row left padd40left' }, () => {
        html('<div class="nameholder1"> <strong>Fame modifier:</strong> </div>');
        el('div', { class: 'valueholder right' }, () => {
          if (t.famemod >= 1) {
            hovertip(
              () => {
                show(t.npc.girlname, '_npc.girlname');
                text(' has many adventures under ');
                if (t.npc.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' belt and others tend to listen when ');
                if (t.npc.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text(' is giving orders.');
              },
              () => {
                el('div', { class: 'green' }, () => {
                  text('+');
                  show(t.famemod, '_famemod');
                });
              },
            );
          } else {
            text('+0');
          }
        });
      });
      el('div', { class: 'row left padd40left' }, () => {
        html('<div class="nameholder1"> <strong>Affection modifier:</strong> </div>');
        el('div', { class: 'valueholder right' }, () => {
          if (t.npc.masterlove >= 90) {
            html('<div class="green">+5</div>');
          } else if (t.npc.masterlove <= 39) {
            html('<div class="red">-5</div>');
          } else if (t.npc.masterlove <= 19) {
            html('<div class="red">-25</div>');
          } else {
            text('+0');
          }
        });
      });
      if (t.npc.traitsky >= -1000 || t.npc.girlid === 50) {
        el('div', { class: 'row left padd40left' }, () => {
          html('<div class="nameholder1"> <strong>Police Academy:</strong> </div>');
          el('div', { class: 'valueholder right' }, () => {
            hovertip(
              () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    text('- Professional specialization (');
                    show(t.npc.girlname, '_npc.girlname');
                    text(') -');
                  });
                });
                html(
                  '<br><strong>Strength increase chance:</strong> +5.<br><strong>stamina increase chance:</strong>' +
                    ' +5.<br><strong>Discipline increase chance:</strong> +5.<br>',
                );
              },
              () => {
                html('<div class="green">+5</div>');
              },
            );
          });
        });
      }
      html('<br>');
      el('div', { class: 'row left padd40left' }, () => {
        html('<div class="nameholder1"> <strong>Target Discipline:</strong> </div>');
        el('div', { class: 'valueholder right' }, () => {
          if (t.npc.discipline >= 101) {
            text('100');
          } else {
            show(t.npc.discipline, '_npc.discipline');
          }
        });
      });
      el('div', { class: 'row left padd40left' }, () => {
        html('<div class="nameholder1"> <strong>Stress (pupils):</strong> </div>');
        el('div', { class: 'valueholder right' }, () => {
          if (t.pstress <= 0) {
            html('<div class="green">+0/day</div>');
          } else {
            hovertip(
              () => {
                html(
                  '<strong>Accumulated Stress modifiers:</strong><br><strong>Stress (5+):</strong> -20.<br><strong>' +
                    'Stress (8+):</strong> -20.<br>',
                );
              },
              () => {
                el('div', { class: 'red' }, () => {
                  text('+');
                  show(t.pstress, '_pstress');
                  text('/day');
                });
              },
            );
          }
        });
      });
      el('div', { class: 'row left padd40left' }, () => {
        html('<div class="nameholder1"> <strong>STAMINA (pupils):</strong> </div>');
        el('div', { class: 'valueholder right' }, () => {
          if (t.pstam <= 0) {
            html('<div class="green">+0/day</div>');
          } else {
            hovertip(
              () => {
                html(
                  '<strong>Low Stamina modifiers:</strong><br><strong>Stamina (9 or less):</strong> -20.<br><strong>' +
                    'Stamina (4 or less):</strong> -20.<br>',
                );
              },
              () => {
                el('div', { class: 'red' }, () => {
                  text('-');
                  show(t.pstam, '_pstam');
                  text('/day');
                });
              },
            );
          }
        });
      });
      html('<br><div class="signvendor">Settings</div>');
      if (t.npc.likesadist >= 60 || t.npc.traitdom >= 51 || t.npc.traitpure <= 24 || t.npc.kind <= 24) {
        text(' ');
        t.domok = true;
        text(' ');
      }
      if (t.npc.sex === 1 && t.npc.likesadist >= 25) {
        t.sexok = true;
        text(' ');
      }
      if (t.npc.sex === 0 && t.npc.likesadist >= 60) {
        t.sexok = true;
        text(' ');
      }
      if (t.npc.traitnymfo >= 51 || t.npc.traitperv >= 51) {
        t.sexok = true;
        text(' ');
      }
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover' }, () => {
            hovertip(
              () => {
                text(' Instruct your educator to use drastic disciplinary actions when interacting with ');
                if (t.npc.sex === 1) {
                  text('his');
                } else {
                  text('her');
                }
                html(' assigned NPCs. <br><br><strong>Available:</strong>  ');
                if (t.npc.likesadist >= 60 || t.npc.traitdom >= 51 || t.npc.traitpure <= 24 || t.npc.kind <= 24) {
                  text(' Yes. ');
                } else {
                  text(' No (requires Corruption 60+, Dominant trait or Malevolent trait). ');
                }
                html('<br><strong>Target WILLPOWER:</strong> 0.<br><strong>(Increase) Submissive trait.</strong><br>');
                if (t.npc.traitpure <= 24) {
                  html('<strong>(Decrease) Pure trait.</strong>');
                }
                html(' <strong>Might decrease Happiness!</strong> ');
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.edudom !== true && t.domok === true) {
              text(' ');
              link('Dominate!', 'SMenu2', () => {
                t.npc.edudom = true;
              });
              text(' ');
            } else if (t.domok !== true) {
              html('<p class="ulsmallused">Dominate!</p>');
            } else {
              html('<p class="ulsmallselect">Dominate!</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.edudom === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.edudom = false;
              });
              text(' ');
            }
          });
        });
      });
      html('<div class="tex3px"><br></div>');
      el('div', { class: 'abholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'ab1 lighthover highest' }, () => {
            hovertip(
              () => {
                html(
                  ' Allow an educator to have sexual relationships with his or her non-blocked assigned NPCs.<br><br>' +
                    '<strong>Available:</strong>  ',
                );
                if (t.npc.sex === 1 && t.npc.likesadist >= 25) {
                  t.yess = true;
                }
                text(' ');
                if (t.npc.sex === 0 && t.npc.likesadist >= 60) {
                  t.yess = true;
                }
                text(' ');
                if (t.yess === true || t.npc.traitnymfo >= 51 || t.npc.traitperv >= 51) {
                  text(' Yes. ');
                } else {
                  text(' No (requires Corruption ');
                  if (t.npc.sex === 1) {
                    text('25');
                  } else {
                    text('60');
                  }
                  text('+, Nymphomaniac trait or Perverted trait). ');
                }
                html(
                  '<br><strong>Vaginal skill</strong> (cap: 100 for male and cap: 70 for female educators).<br><strong>' +
                    'Oral skill</strong> (cap: 100).<br><strong>Anal skill</strong>' +
                    ' (cap: 100, if male educator has Corruption 90+).<br><strong>Kissing skill</strong> (cap: 100).<br>' +
                    '<strong>Corruption:</strong> ',
                );
                if (t.npc.likesadist <= 69) {
                  text('No (requires Educator Corruption 70+)');
                } else {
                  text('+1/day (15% chance)');
                }
                html(
                  '.<br><strong>Vanilla trait:</strong> -1/day (33% chance) if educator has Corruption 60+.<br><strong>' +
                    'Happiness (educator):</strong> +2/day.<br><strong>Affection (educator):</strong>' +
                    ' +2/day (Amiable).<br><br>' +
                    ' Assigned NPCs that are Servants+ will block sexual interactions if their WILLPOWER is 5+ and Corruption is below 40 <em>' +
                    'unless</em> the educator is a female with Beauty 40+ <em>and</em>' +
                    ' the assigned NPC is either a male or has Lesbian Devotion 40+. <br><br> Female educators <strong>' +
                    'will not</strong>' +
                    ' use female pupils sexually unless their Corruption is 80+ or their Lesbian devotion is 40+, in addition to the normal prerequisities.  ',
                );
              },
              () => {
                text(' ');
                image(s.imgpath + 'Butt/info.png');
                text(' ');
              },
            );
          });
          el('div', { class: 'ab2 ulsmall' }, () => {
            if (t.npc.edusex !== true && t.sexok === true) {
              text(' ');
              link('allow sex', 'SMenu2', () => {
                t.npc.edusex = true;
              });
              text(' ');
            } else if (t.sexok !== true) {
              html('<p class="ulsmallused">allow sex</p>');
            } else {
              html('<p class="ulsmallselect">sex allowed!</p>');
            }
          });
          el('div', { class: 'ab3' }, () => {
            if (t.npc.edusex === true) {
              text(' ');
              imageLink(s.imgpath + 'Butt/cancel.png', 'SMenu2', () => {
                t.npc.edusex = false;
              });
              text(' ');
            }
          });
        });
      });
    });
  });
}
