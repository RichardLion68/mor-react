// Migrated from Twine passage "AcaSlots" (tags: nobr).
import { action, el, goto, hovertip, html, image, include, link, popup, s, t, text } from '../../api';

export const meta = { name: 'AcaSlots', tags: ['nobr'] };

export default function p_AcaSlots() {
  if (s.showstudy === undefined && s.showteach === undefined) {
    html('<div class="tex3px"><br></div>');
    el('div', { class: 'abholder' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'ab1 lighthover' }, () => {
          t.jobb = 666;
          hovertip("Click 'Student' to select program!", () => {
            text(' ');
            image(s.imgpath + 'Butt/info.png');
            text(' ');
          });
        });
        el('div', { class: 'ab2 ulsmall' }, () => {
          if (s.noacaslave === undefined) {
            text(' ');
            link('student', 'SMenu2', () => {
              s.showstudy = true;
            });
            text(' ');
          } else {
            text(' ');
            if (t.npc.dayblock === 6) {
              html('<p class="ulsmallselect">student</p>');
            } else {
              html('<p class="ulsmallused">undiscovered</p>');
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
          t.jobb = 777;
          hovertip("Click 'Teacher' to select faculty!", () => {
            text(' ');
            image(s.imgpath + 'Butt/info.png');
            text(' ');
          });
        });
        el('div', { class: 'ab2 ulsmall' }, () => {
          if (s.noacaslave === undefined) {
            text(' ');
            link('teacher', 'SMenu2', () => {
              s.showteach = true;
            });
            text(' ');
          } else {
            text(' ');
            if (t.npc.dayblock === 7) {
              html('<p class="ulsmallselect">teacher</p>');
            } else {
              html('<p class="ulsmallused">undiscovered</p>');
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
  if (s.showstudy === true) {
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
              s.tutorial = 324;
              popup('QuestTexts');
              text(' ');
            },
          );
        });
        el('div', { class: 'ab2 ulsmall' }, () => {
          if (t.npc.dayblock === 0 && t.npc.age >= 13) {
            text(' ');
            if (t.npc.title !== 901) {
              link('Science ($60)', 'SMenu2', () => {
                t.npc.dayblock = 6;
                t.npc.program = 1;
              });
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.program === 1) {
              html('<p class="ulsmallselect">Science</p>');
            } else {
              html('<p class="ulsmallused">Science</p>');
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
          t.jobb = 26;
          action(
            () => {
              image(s.imgpath + 'Butt/info.png');
            },
            () => {
              text(' ');
              s.tutorial = 325;
              popup('QuestTexts');
              text(' ');
            },
          );
        });
        el('div', { class: 'ab2 ulsmall' }, () => {
          if (t.npc.dayblock === 0 && t.npc.age >= 13) {
            text(' ');
            if (t.npc.title !== 901) {
              link('History ($60)', 'SMenu2', () => {
                t.npc.dayblock = 6;
                t.npc.program = 2;
              });
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.program === 2) {
              html('<p class="ulsmallselect">history</p>');
            } else {
              html('<p class="ulsmallused">history</p>');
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
          t.jobb = 26;
          action(
            () => {
              image(s.imgpath + 'Butt/info.png');
            },
            () => {
              text(' ');
              s.tutorial = 326;
              popup('QuestTexts');
              text(' ');
            },
          );
        });
        el('div', { class: 'ab2 ulsmall' }, () => {
          if (t.npc.dayblock === 0 && t.npc.age >= 13) {
            text(' ');
            if (t.npc.title !== 901) {
              link('Domestic ($60)', 'SMenu2', () => {
                t.npc.dayblock = 6;
                t.npc.program = 3;
              });
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.program === 3) {
              html('<p class="ulsmallselect">domestic</p>');
            } else {
              html('<p class="ulsmallused">domestic</p>');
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
          t.jobb = 26;
          action(
            () => {
              image(s.imgpath + 'Butt/info.png');
            },
            () => {
              text(' ');
              s.tutorial = 327;
              popup('QuestTexts');
              text(' ');
            },
          );
        });
        el('div', { class: 'ab2 ulsmall' }, () => {
          if (t.npc.dayblock === 0 && t.npc.age >= 13) {
            text(' ');
            if (t.npc.title !== 901) {
              link('gymnastics ($80)', 'SMenu2', () => {
                t.npc.dayblock = 6;
                t.npc.program = 4;
              });
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.program === 4) {
              html('<p class="ulsmallselect">gymnastics</p>');
            } else {
              html('<p class="ulsmallused">gymnastics</p>');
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
  if (s.showteach === true) {
    text(' ');
    if (t.age >= 21) {
      t.okage = true;
    }
    text(' ');
    if (s.credit >= 6000) {
      t.okage = true;
    }
    html('  <strong>- ACADEMICS - </strong>');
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
              s.tutorial = 328;
              popup('QuestTexts');
              text(' ');
            },
          );
        });
        el('div', { class: 'ab2 ulsmall' }, () => {
          if (t.npc.dayblock === 0 && t.npc.age >= 15 && t.npc.aca >= 40 && s.maxpro >= 1) {
            text(' ');
            if (t.npc.title !== 901) {
              link('lecturer', 'SMenu2', () => {
                t.npc.dayblock = 7;
                t.npc.teacher = 1;
                s.maxpro -= 1;
              });
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.teacher === 1) {
              html('<p class="ulsmallselect">lecturer</p>');
            } else {
              html('<p class="ulsmallused">lecturer</p>');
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
          t.jobb = 26;
          action(
            () => {
              image(s.imgpath + 'Butt/info.png');
            },
            () => {
              text(' ');
              s.tutorial = 329;
              popup('QuestTexts');
              text(' ');
            },
          );
        });
        el('div', { class: 'ab2 ulsmall' }, () => {
          if (t.npc.dayblock === 0 && t.okage === true && t.npc.aca >= 70 && t.npc.age >= 15 && s.maxpro >= 1) {
            text(' ');
            if (t.npc.title !== 901) {
              link('professor', 'SMenu2', () => {
                t.npc.dayblock = 7;
                t.npc.teacher = 3;
                s.maxpro -= 1;
              });
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.teacher === 3) {
              html('<p class="ulsmallselect">professor</p>');
            } else {
              html('<p class="ulsmallused">professor</p>');
            }
            text(' ');
          }
        });
        el('div', { class: 'ab3' }, () => {
          include('JobEX');
        });
      });
    });
    html('<br><strong>- SCIENCE - </strong>');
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
              s.tutorial = 330;
              popup('QuestTexts');
              text(' ');
            },
          );
        });
        el('div', { class: 'ab2 ulsmall' }, () => {
          if (t.npc.dayblock === 0 && t.npc.age >= 15 && t.npc.tech >= 40 && s.maxpro >= 1) {
            text(' ');
            if (t.npc.title !== 901) {
              link('lecturer', 'SMenu2', () => {
                t.npc.dayblock = 7;
                t.npc.teacher = 2;
                s.maxpro -= 1;
              });
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.teacher === 2) {
              html('<p class="ulsmallselect">lecturer</p>');
            } else {
              html('<p class="ulsmallused">lecturer</p>');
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
          t.jobb = 26;
          action(
            () => {
              image(s.imgpath + 'Butt/info.png');
            },
            () => {
              text(' ');
              s.tutorial = 331;
              popup('QuestTexts');
              text(' ');
            },
          );
        });
        el('div', { class: 'ab2 ulsmall' }, () => {
          if (t.npc.dayblock === 0 && t.okage === true && t.npc.tech >= 70 && t.npc.age >= 15 && s.maxpro >= 1) {
            text(' ');
            if (t.npc.title !== 901) {
              link('professor', 'SMenu2', () => {
                t.npc.dayblock = 7;
                t.npc.teacher = 4;
                s.maxpro -= 1;
              });
            }
            text(' ');
          } else {
            text(' ');
            if (t.npc.teacher === 4) {
              html('<p class="ulsmallselect">professor</p>');
            } else {
              html('<p class="ulsmallused">professor</p>');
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
  if (s.showstudy === true || s.showteach === true) {
    html('<br>');
    el('div', { class: 'ulsmall' }, () => {
      action('back', () => {
        text(' ');
        delete s.showstudy;
        text(' ');
        delete s.showteach;
        text(' ');
        goto('SMenu2');
        text(' ');
      });
    });
  }
}
