// Migrated from Twine passage "JobEX" (tags: nobr).
import { capture, el, hovertip, html, image, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'JobEX', tags: ['nobr'] };

export default function p_JobEX() {
  capture([], () => {
    text(' ');
    if (
      (t.jobb !== 5 &&
        t.jobb !== 13 &&
        t.jobb !== 14 &&
        t.jobb !== 16 &&
        t.jobb !== 19 &&
        t.jobb <= 20 &&
        t.intit !== true) ||
      t.jobb >= 409 ||
      t.jobb === 30
    ) {
      text('  ');
      for (t.jobba of values(s.npc)) {
        text(' ');
        if (t.jobba.dayblock === t.jobb) {
          text(' ');
          hovertip(
            () => {
              el('center', {}, () => {
                html('Task Occupied!<br>(');
                show(t.jobba.girlname, '_jobba.girlname');
                text(')');
              });
            },
            () => {
              text(' ');
              image(s.imgpath + 'Butt/occ.png');
              text(' ');
            },
          );
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.intit === true && t.title2 !== 4 && t.title2 !== 8) {
      text(' ');
      for (t.titti of values(s.npc)) {
        text(' ');
        if (t.titti.title === t.title2 && t.title2 !== 1) {
          text(' ');
          hovertip(
            () => {
              el('center', {}, () => {
                html('title Occupied!<br>(');
                show(t.titti.girlname, '_titti.girlname');
                text(')');
              });
            },
            () => {
              text(' ');
              image(s.imgpath + 'Butt/occt.png');
              text(' ');
            },
          );
          text(' ');
        } else if (t.title2 === 1 && t.npc.sex === 1 && t.titti.title === 1 && t.titti.sex === 1) {
          text(' ');
          hovertip(
            () => {
              el('center', {}, () => {
                html('title Occupied!<br>(');
                show(t.titti.girlname, '_titti.girlname');
                text(')');
              });
            },
            () => {
              text(' ');
              image(s.imgpath + 'Butt/occt.png');
              text(' ');
            },
          );
          text(' ');
        } else if (t.title2 === 1 && t.npc.sex === 0 && t.titti.title === 1 && t.titti.sex === 0) {
          text(' ');
          hovertip(
            () => {
              el('center', {}, () => {
                html('title Occupied!<br>(');
                show(t.titti.girlname, '_titti.girlname');
                text(')');
              });
            },
            () => {
              text(' ');
              image(s.imgpath + 'Butt/occt.png');
              text(' ');
            },
          );
          text(' ');
        } else if (t.title2 === 20 && t.titti.actnpc === s.firstwife) {
          text(' ');
          hovertip(
            () => {
              el('center', {}, () => {
                html('title Occupied!<br>(');
                show(t.titti.girlname, '_titti.girlname');
                text(')');
              });
            },
            () => {
              text(' ');
              image(s.imgpath + 'Butt/occt.png');
              text(' ');
            },
          );
          text(' ');
        } else if (t.title2 === 21 && t.titti.actnpc === s.bedslave) {
          text(' ');
          hovertip(
            () => {
              el('center', {}, () => {
                html('title Occupied!<br>(');
                show(t.titti.girlname, '_titti.girlname');
                text(')');
              });
            },
            () => {
              text(' ');
              image(s.imgpath + 'Butt/occt.png');
              text(' ');
            },
          );
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (t.jobb === 4090) {
      text(' ');
      if (setup.raanaModuleEnabledV16146('zapin')) {
        text(' ');
        hovertip(
          () => {
            html('<strong>Workers:</strong> ');
            show(s.mch.yardslot9.other5, '$mch.yardslot9.other5');
            html('/50.<br><strong>Guards:</strong> ');
            show(s.mch.yardslot9.other8, '$mch.yardslot9.other8');
            html('.<br><strong>Stability:</strong> ');
            show(s.mch.yardslot9.other6, '$mch.yardslot9.other6');
            text('.');
          },
          () => {
            text(' ');
            image(s.imgpath + 'Butt/occli.png');
            text(' ');
          },
        );
        text(' ');
      } else {
        text(' ');
        hovertip(
          () => {
            html('<strong>Workers:</strong> ');
            show(s.mch.yardslot9.other5, '$mch.yardslot9.other5');
            html('/50.<br><strong>Stability:</strong> ');
            show(s.mch.yardslot9.other6, '$mch.yardslot9.other6');
            text('.');
          },
          () => {
            text(' ');
            image(s.imgpath + 'Butt/occli.png');
            text(' ');
          },
        );
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.jobb === 4130) {
      text(' ');
      hovertip(
        () => {
          html('<strong>Workers:</strong> ');
          show(s.mch.yardslot10.other5, '$mch.yardslot10.other5');
          text('/75.');
        },
        () => {
          text(' ');
          image(s.imgpath + 'Butt/occli.png');
          text(' ');
        },
      );
      text(' ');
    }
    text('  ');
    if (t.jobb === 4140) {
      text(' ');
      hovertip(
        () => {
          html('<strong>Workers:</strong> ');
          show(s.mch.yardslot11.other5, '$mch.yardslot11.other5');
          text('/75.');
        },
        () => {
          text(' ');
          image(s.imgpath + 'Butt/occli.png');
          text(' ');
        },
      );
      text(' ');
    }
    text('  ');
    if (t.jobb === 6000) {
      text(' ');
      hovertip(
        () => {
          html('<strong>Workers:</strong> ');
          show(s.mch.yardslot20.other5, '$mch.yardslot20.other5');
          text('/75.');
        },
        () => {
          text(' ');
          image(s.imgpath + 'Butt/occli.png');
          text(' ');
        },
      );
      text(' ');
    }
    text('  ');
    if (t.jobb === 666) {
      text(' ');
      hovertip(
        () => {
          html('<center><strong>- STUDENTS -</strong></center>');
          for (t.te of values(s.npc)) {
            text(' ');
            if (t.te.dayblock === 6) {
              el('li', {}, () => {
                show(t.te.girlname, '_te.girlname');
                text(' ');
                show(t.te.last, '_te.last');
                text(' (');
                if (t.te.program === 1) {
                  text('Science program');
                } else if (t.te.program === 2) {
                  text('History program');
                } else if (t.te.program === 3) {
                  text('Domestic program');
                } else {
                  text('Gymnastics program');
                }
                text(').');
              });
            }
            text(' ');
          }
          text(' ');
        },
        () => {
          text(' ');
          image(s.imgpath + 'Butt/occli.png');
          text(' ');
        },
      );
      text(' ');
    }
    text('  ');
    if (t.jobb === 667) {
      text(' ');
      hovertip(
        () => {
          html('<center><strong>- PREACHERS -</strong></center>');
          for (t.te of values(s.npc)) {
            text(' ');
            if (t.te.dayblock === 36) {
              el('li', {}, () => {
                show(t.te.girlname, '_te.girlname');
                text(' ');
                show(t.te.last, '_te.last');
                text(' (');
                if (t.te.traitrel <= 1) {
                  text('Atheist');
                } else if (t.te.trairel <= 3) {
                  text('Moon Faith');
                } else if (t.te.traitrel === 4) {
                  text('Aesir');
                } else if (t.te.traitrel === 5) {
                  text('Christian');
                } else if (t.te.traitrel === 6) {
                  text('COTE');
                } else if (t.te.traitrel === 7) {
                  text('buddhist');
                } else if (t.te.traitrel === 8) {
                  text('Muslim');
                } else if (t.te.traitrel === 9) {
                  text('Red tide');
                } else if (t.te.traitrel === 8) {
                } else if (t.te.traitrel === 10) {
                  text('hindu');
                } else if (t.te.traitrel === 11) {
                  text('adem');
                } else if (t.te.traitrel === 12) {
                  text('hellenism');
                } else {
                  text('inactive!');
                }
                text(').');
              });
            }
            text(' ');
          }
          text(' ');
        },
        () => {
          text(' ');
          image(s.imgpath + 'Butt/occli.png');
          text(' ');
        },
      );
      text(' ');
    }
    text('  ');
    if (t.jobb === 668) {
      text(' ');
      t.slott = 6;
      text(' ');
      t.slott -= s.maxdoc;
      text(' ');
      hovertip(
        () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              text('- DOCTORS (');
              show(t.slott, '_slott');
              text('/6) -');
            });
          });
          for (t.te of values(s.npc)) {
            text(' ');
            if (t.te.dayblock === 33) {
              text('• ');
              show(t.te.girlname, '_te.girlname');
              text(' ');
              show(t.te.last, '_te.last');
              html('.<br>');
            }
            text(' ');
          }
          text(' ');
        },
        () => {
          text(' ');
          image(s.imgpath + 'Butt/occli.png');
          text(' ');
        },
      );
      text(' ');
    }
    text('  ');
    if (t.jobb === 669) {
      text(' ');
      t.slott = 10;
      text(' ');
      t.slott -= s.maxnurse;
      text(' ');
      hovertip(
        () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              text('- NURSES (');
              show(t.slott, '_slott');
              text('/10) -');
            });
          });
          for (t.te of values(s.npc)) {
            text(' ');
            if (t.te.dayblock === 29) {
              text('• ');
              show(t.te.girlname, '_te.girlname');
              text(' ');
              show(t.te.last, '_te.last');
              html('.<br>');
            }
            text(' ');
          }
          text(' ');
        },
        () => {
          text(' ');
          image(s.imgpath + 'Butt/occli.png');
          text(' ');
        },
      );
      text(' ');
    }
    text('  ');
    if (t.jobb === 777) {
      text(' ');
      t.slott = 8;
      text(' ');
      t.slott -= s.maxpro;
      text(' ');
      hovertip(
        () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              text('- TEACHERS (');
              show(t.slott, '_slott');
              text('/8) -');
            });
          });
          for (t.te of values(s.npc)) {
            text(' ');
            if (t.te.dayblock === 7) {
              el('li', {}, () => {
                show(t.te.girlname, '_te.girlname');
                text(' ');
                show(t.te.last, '_te.last');
                text(' (');
                if (t.te.teacher === 1) {
                  text('Aca Lecturer');
                } else if (t.te.teacher === 2) {
                  text('Science Lecturer');
                } else if (t.te.teacher === 3) {
                  text('Aca Professor');
                } else {
                  text('Science Professor');
                }
                text(').');
              });
            }
            text(' ');
          }
          text(' ');
        },
        () => {
          text(' ');
          image(s.imgpath + 'Butt/occli.png');
          text(' ');
        },
      );
      text(' ');
    }
    text('  ');
    if (t.jobb === 9991) {
      text(' ');
      hovertip(
        () => {
          html('<center><strong>- TEMPLATES -</strong></center>');
          for (t.te of values(s.npc)) {
            text(' ');
            if (t.te.dayblock === 19 && t.te.actnpc === t.masttemp) {
              text(' ');
              if (t.te.template1 === true) {
                html('<li>Combat school</li>');
              }
              text(' ');
              if (t.te.template2 === true) {
                html('<li>Physical school</li>');
              }
              text(' ');
              if (t.te.template3 === true) {
                html('<li>Free thinking</li>');
              }
              text(' ');
              if (t.te.template4 === true) {
                html('<li>Mental</li>');
              }
              text(' ');
              if (t.te.template5 === true) {
                html('<li>Education</li>');
              }
              text(' ');
              if (t.te.template6 === true) {
                html('<li>Medicine</li>');
              }
              text(' ');
              if (t.te.template7 === true) {
                html('<li>Performance</li>');
              }
              text(' ');
              if (t.te.template8 === true) {
                html('<li>Spiritual lectures</li>');
              }
              text(' ');
              if (t.te.template9 === true) {
                html('<li>Adventures</li>');
              }
              text(' ');
              if (t.te.template10 === true) {
                html('<li>Domestic school</li>');
              }
              text(' ');
              if (t.te.edudom === true) {
                html('<li>Dominate!</li>');
              }
              text(' ');
              if (t.te.edusex === true) {
                html('<li>Sexual use allowed</li>');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        },
        () => {
          text(' ');
          image(s.imgpath + 'Butt/occli.png');
          text(' ');
        },
      );
      text(' ');
    }
    text(' ');
  });
}
