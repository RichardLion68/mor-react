// Migrated from Twine passage "SlaveMiss" (tags: nobr).
import { el, goto, html, include, link, print, s, setup, show, t, text, timed } from '../../api';

export const meta = { name: 'SlaveMiss', tags: ['nobr'] };

export default function p_SlaveMiss() {
  t.selling = true;
  if (s.slavemiss === 99) {
    html('<br>');
    el('div', { class: 'tex17px' }, () => {
      el('center', {}, () => {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' has been removed from your household!');
        });
      });
    });
    s.removebutt = true;
    s.cash += s.slavecash;
    if (s.ver >= 10830) {
      text(' ');
      delete s.activeslot;
      text(' ');
      t.npc.state = 0;
      text(' ');
      if (t.npc.masterlove >= 75) {
        t.npc.happiness += 5;
      }
      text(' ');
      t.clearslot = t.npc.actnpc;
      text(' ');
      t.clearslot += 1;
      text(' ');
      include('ClearSlot');
      text(' ');
    } else {
      text(' ');
      include('SlaveDel');
      text(' ');
    }
    text(' ');
    include('CAuto');
    text(' ');
    delete s.slavecash;
    text(' ');
    if (s.wopos === 91 && t.girlid !== 353) {
      s.huntslave += 1;
    }
    text(' ');
    delete s.slavemiss;
    text(' ');
    t.stop = true;
    text(' ');
    timed('2s', () => {
      text(' ');
      goto(s.passa);
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (s.wopos === 91) {
    text(' ');
    if (t.girlid === 353) {
      t.prow = true;
      t.price = 7500;
    }
    text(' ');
    if (s.huntslave === undefined) {
      text(' ');
      s.huntslave = 1;
      text(' ');
      t.stop = true;
      text(' ');
      t.con = true;
      html(
        " You ask HRF's chief-engineer, Doctor Colton, about the need for additional staff. <br><br><strong>" +
          'You:</strong> <em>' +
          'I\'ll get right to the point, Doctor. I\'m in the "human business" department, with means to get you anything you need in terms of personality traits, skillsets and physical attributes. My question to you is therefore - are you searching for able-bodied girls or male convicts?</em>' +
          '<br><br><strong>Engineer:</strong> <em>' +
          "(Laughter) Ah. I see I'm dealing with a sophisticated man. I know very well what you're talking about. That's a tricky profession, demanding a unique ability to tune another person's mind without the use of drugs or established, scientific methods. <br>" +
          "<br> I'm going to be honest with you.  <br><br>" +
          " (Whisper) I am actually looking for a set of girls - or young women. They are more easily mold... they are nicer to work with, physically, if you understand what I mean. They should want to come here, of course. Having a docile mind assures that. They also need to carry physical features that border to perfection. I'm not talking solely on good looks here. That is of second nature. They need to be agile, strong and enduring. I'll pay you in polished gold coins directly from The Mastersphere's machines if you get me what I need. </em>" +
          '<br><br><br>',
      );
      el('center', {}, () => {
        if (s.ver >= 10830) {
          text(' ');
          s.justsold = true;
          text(' ');
        }
        if (s.huntslave === 1) {
          html('<div class="blink_me"><strong>TASK ADDED: "PROJECT EREBOS" (NPC Menu &gt; Actions) </strong></div>');
        }
      });
    }
    text(' ');
    if (s.huntslave >= 4 && t.stop !== true && t.npc.girlid !== 353) {
      html(
        ' <strong>Engineer:</strong> <em>' +
          "I am very pleased with the objects you've supplied so far. At the moment, I am in no urgent need of more young women. Thank you.</em>" +
          ' ',
      );
      t.stop = true;
      text(' ');
    }
    text(' ');
    if (s.huntslave >= 1 && s.huntslave <= 3) {
      text(' ');
      t.schar = 50;
      text(' ');
      t.sbea = 50;
      text(' ');
      if (s.huntslave === 1) {
        t.head = 'TASK I';
        t.sname = 'Hyperion';
        t.sage = 20;
        t.swill = 0;
        t.sstr = 75;
        t.sdex = 90;
        t.sstam = 100;
        t.sacro = 90;
        t.price = 75000;
      }
      text(' ');
      if (s.huntslave === 2) {
        t.head = 'TASK II';
        t.sname = 'Infinity';
        t.sage = 20;
        t.swill = 0;
        t.sstr = 75;
        t.sdex = 95;
        t.sstam = 110;
        t.sacro = 80;
        t.sint = 85;
        t.price = 195000;
      }
      text(' ');
      if (s.huntslave === 3) {
        t.head = 'TASK III';
        t.sname = 'Altoria';
        t.sage = 19;
        t.swill = 5;
        t.sstr = 75;
        t.sint = 85;
        t.sdex = 80;
        t.sstam = 110;
        t.sacro = 80;
        t.price = 350000;
        t.virgina = true;
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 353) {
      t.price = 7500;
    }
    text('  ');
    if (t.girlid === 353 && s.justsold !== true && s.slavemiss === undefined) {
      html('<br><br><strong>Doctor Colton:</strong> ');
      el('em', {}, () => {
        text(
          "This specimen is very interesting. I'm willing to pay you $7,500 for it. No strings attached. It'll benefit humanity, and science, in ways you can't imagine. ",
        );
        t.price = 7500;
        text(' ');
        t.good = true;
        text(' ');
        t.prow = true;
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.stop !== true) {
    text(' ');
    if (t.girlid !== 353) {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft' }, () => {
          el('center', {}, () => {
            el('div', { class: 'tex15px' }, () => {
              el('strong', {}, () => {
                show(t.head, '_head');
              });
              html('<br>');
              el('strong', {}, () => {
                text('"');
                show(t.sname, '_sname');
                text('"');
              });
            });
            html('<br>');
          });
          el('div', { class: 'left padd80left' }, () => {
            html('<strong>Maximum Age:</strong> ');
            show(t.sage, '_sage');
            html('<br><strong>Maximum WILLPOWER:</strong> ');
            show(t.swill, '_swill');
            html('<br><strong>Required Charisma:</strong> ');
            show(t.schar, '_schar');
            html('+<br><strong>Required Beauty:</strong> ');
            show(t.sbea, '_sbea');
            html('+<br>');
            if (t.sstam >= 1) {
              html('<strong>Required Stamina:</strong> ');
              show(t.sstam, '_sstam');
              html('+<br>');
            }
            text(' ');
            if (t.sdex >= 1) {
              html('<strong>Required Dexterity:</strong> ');
              show(t.sdex, '_sdex');
              html('+<br>');
            }
            text(' ');
            if (t.sstr >= 1) {
              html('<strong>Required Strength:</strong> ');
              show(t.sstr, '_sstr');
              html('+<br>');
            }
            text(' ');
            if (t.sint >= 1) {
              html('<strong>Required Intelligence:</strong> ');
              show(t.sint, '_sint');
              html('+<br>');
            }
            text(' ');
            if (t.sfuck >= 1) {
              html('<strong>Required Vaginal skill:</strong> ');
              show(t.sfuck, '_sfuck');
              html('+<br>');
            }
            text(' ');
            if (t.soral >= 1) {
              html('<strong>Required Oral skill:</strong> ');
              show(t.soral, '_soral');
              html('+<br>');
            }
            text(' ');
            if (t.virgina === true) {
              html('<strong>Must be a virgin!</strong><br>');
            }
            text(' ');
            if (t.scor >= 1) {
              html('<strong>Required Corruption:</strong> ');
              show(t.scor, '_scor');
              html('+<br>');
            }
            text(' ');
            if (t.sacro >= 1) {
              html('<strong>Required Acrobatic skill:</strong> ');
              show(t.sacro, '_sacro');
              html('+<br>');
            }
            text(' ');
            if (t.sdance >= 1) {
              html('<strong>Required Dancing skill:</strong> ');
              show(t.sdance, '_sdance');
              html('+<br>');
            }
            text(' ');
            if (t.sper >= 1) {
              html('<strong>Required Performance skill:</strong> ');
              show(t.sper, '_sper');
              html('+<br>');
            }
          });
        });
        if (s.ver >= 10830) {
          if (s.gonnahunt === true) {
            t.good = true;
          }
          text(' ');
        }
        el('div', { class: 'vendorleft' }, () => {
          if (s.justsold !== true && t.good === true) {
            el('center', {}, () => {
              el('strong', {}, () => {
                html('CURRENT ACTIVE SLAVE <br>');
                show(s.girlname, '$girlname');
                text(' ');
                show(s.last, '$last');
              });
            });
            html('<br>');
            el('div', { class: 'left padd80left' }, () => {
              html('<strong>Age:</strong> ');
              if (s.age <= t.sage) {
                el('div', { class: 'green' }, () => {
                  show(s.age, '$age');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(s.age, '$age');
                });
                t.stop = true;
              }
              html('<br><strong>WILLPOWER:</strong>  ');
              if (s.willpower <= t.swill) {
                el('div', { class: 'green' }, () => {
                  show(s.willpower, '$willpower');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(s.willpower, '$willpower');
                });
                t.stop = true;
              }
              html('<br><strong>Charisma:</strong>  ');
              if (s.charisma >= t.schar) {
                el('div', { class: 'green' }, () => {
                  show(s.charisma, '$charisma');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(s.charisma, '$charisma');
                });
                t.stop = true;
              }
              html('<br><strong>Beauty:</strong> ');
              if (s.beauty >= t.sbea) {
                el('div', { class: 'green' }, () => {
                  show(s.beauty, '$beauty');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(s.beauty, '$beauty');
                });
                t.stop = true;
              }
              html('<br>');
              if (t.sstam >= 1) {
                html('<strong>STAMINA:</strong> ');
                if (s.maxstamina >= t.sstam) {
                  el('div', { class: 'green' }, () => {
                    show(s.maxstamina, '$maxstamina');
                  });
                } else {
                  el('div', { class: 'red' }, () => {
                    show(s.maxstamina, '$maxstamina');
                  });
                  t.stop = true;
                }
                html('<br>');
              }
              text(' ');
              if (t.sdex >= 1) {
                html('<strong>DEXTERITY:</strong> ');
                if (s.av_dex >= t.sdex) {
                  el('div', { class: 'green' }, () => {
                    show(s.av_dex, '$av_dex');
                  });
                } else {
                  el('div', { class: 'red' }, () => {
                    show(s.av_dex, '$av_dex');
                  });
                  t.stop = true;
                }
                html('<br>');
              }
              text(' ');
              if (t.sstr >= 1) {
                html('<strong>STRENGTH:</strong> ');
                if (s.av_str >= t.sstr) {
                  el('div', { class: 'green' }, () => {
                    show(s.av_str, '$av_str');
                  });
                } else {
                  el('div', { class: 'red' }, () => {
                    show(s.av_str, '$av_str');
                  });
                  t.stop = true;
                }
                html('<br>');
              }
              text(' ');
              if (t.sint >= 1) {
                html('<strong>INTELLIGENCE:</strong> ');
                if (s.av_int >= t.sint) {
                  el('div', { class: 'green' }, () => {
                    show(s.av_int, '$av_int');
                  });
                } else {
                  el('div', { class: 'red' }, () => {
                    show(s.av_int, '$av_int');
                  });
                  t.stop = true;
                }
                html('<br>');
              }
              text(' ');
              if (t.sfuck >= 1) {
                html('<strong>Vaginal skill:</strong> ');
                if (s.pussyxp >= t.sfuck) {
                  el('div', { class: 'green' }, () => {
                    show(s.pussyxp, '$pussyxp');
                  });
                } else {
                  el('div', { class: 'red' }, () => {
                    show(s.pussyxp, '$pussyxp');
                  });
                  t.stop = true;
                }
                html('<br>');
              }
              text(' ');
              if (t.soral >= 1) {
                html('<strong>Oral skill:</strong> ');
                if (s.oralxp >= t.soral) {
                  el('div', { class: 'green' }, () => {
                    show(s.oralxp, '$oralxp');
                  });
                } else {
                  el('div', { class: 'red' }, () => {
                    show(s.oralxp, '$oralxp');
                  });
                  t.stop = true;
                }
                html('<br>');
              }
              text(' ');
              if (t.virgina === true) {
                html('<strong>Virgin:</strong> ');
                if (s.virgin === true) {
                  html('<div class="green">Yes</div>');
                } else {
                  html('<div class="red">NO!</div>');
                  t.stop = true;
                }
                html('<br>');
              }
              text(' ');
              if (t.scor >= 1) {
                html('<strong>Corruption:</strong> ');
                if (s.likesadist >= t.scor) {
                  el('div', { class: 'green' }, () => {
                    show(s.likesadist, '$likesadist');
                  });
                } else {
                  el('div', { class: 'red' }, () => {
                    show(s.likesadist, '$likesadist');
                  });
                  t.stop = true;
                }
                html('<br>');
              }
              text(' ');
              if (t.sacro >= 1) {
                html('<strong>Acrobatic skill:</strong> ');
                if (s.av_acro >= t.sacro) {
                  el('div', { class: 'green' }, () => {
                    show(s.av_acro, '$av_acro');
                  });
                } else {
                  el('div', { class: 'red' }, () => {
                    show(s.av_acro, '$av_acro');
                  });
                  t.stop = true;
                }
                html('<br>');
              }
              text(' ');
              if (t.sdance >= 1) {
                html('<strong>Dancing skill:</strong> ');
                if (s.av_dancing >= t.sdance) {
                  el('div', { class: 'green' }, () => {
                    show(s.av_dancing, '$av_dancing');
                  });
                } else {
                  el('div', { class: 'red' }, () => {
                    show(s.av_dancing, '$av_dancing');
                  });
                  t.stop = true;
                }
                html('<br>');
              }
              text(' ');
              if (t.sper >= 1) {
                html('<strong>Performance skill:</strong> ');
                if (s.av_per >= t.sper) {
                  el('div', { class: 'green' }, () => {
                    show(s.av_per, '$av_per');
                  });
                } else {
                  el('div', { class: 'red' }, () => {
                    show(s.av_per, '$av_per');
                  });
                  t.stop = true;
                }
                html('<br>');
              }
            });
            html('<br><br>');
          }
        });
      });
    }
    el('div', { class: 'storybottomlow' }, () => {
      if (s.slavemiss !== 90) {
        el('center', {}, () => {
          html('<strong>OFFERED PRICE:</strong> $');
          print(setup.formatNumber(t.price));
        });
      }
      text(' ');
      if (t.stop !== true) {
        el('div', { class: 'ulsmall' }, () => {
          if (s.slavemiss === 90) {
            link('Confirm!', s.passa, () => {
              s.slavemiss = 99;
              s.slavecash = t.price;
            });
          }
          text(' ');
          if (s.slavemiss !== 90 && s.justsold !== true && t.good === true) {
            link('Sell!', s.passa, () => {
              s.slavemiss = 90;
            });
          } else {
            html('<p class="ulsmallused">Sell!</p>');
          }
        });
      } else {
        html('<p class="ulsmallused">Sell!</p>');
      }
    });
  }
}
