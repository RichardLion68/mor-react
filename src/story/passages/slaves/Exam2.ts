// Migrated from Twine passage "Exam2".
import { action, el, hovertip, html, image, include, popup, print, s, setup, show, t, text } from '../../api';

export const meta = { name: 'Exam2', tags: [] };

export default function p_Exam2() {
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
  include('Race');
  el('div', { class: 'row padd70left' }, () => {
    el('div', { class: 'nopright' }, () => {
      el('div', { class: 'divipadd' }, () => {
        html('<b>Race:</b> ');
        show(t.race, '_race');
        html('<br><b>Age:</b> ');
        if (t.npc.realage >= 1) {
          hovertip(
            () => {
              html('<strong>Real age:</strong> ');
              show(t.npc.realage, '_npc.realage');
              text(' (+');
              show(t.npc.realagedays, '_npc.realagedays');
              html(' days).<br><strong>revital active days:</strong> ');
              print(setup.formatNumber(t.npc.revitaluses));
              text('.');
            },
            () => {
              show(t.age, '_age');
            },
          );
        } else {
          show(t.age, '_age');
        }
        html('<br>');
      });
    });
    el('div', { class: 'nopleft' }, () => {
      el('div', { class: 'divipadd' }, () => {
        if (s.measure === 1) {
          text(' ');
          t.showw = '_aw kg';
          text(' ');
          t.showh = '_ah cm';
          text(' ');
        } else {
          text(' ');
          t.showlbs1 = t.aw;
          text(' ');
          t.showlbs2 = t.showlbs1 *= 2.2;
          text(' ');
          t.showw = t.showlbs2;
          text(' ');
          if (t.ah === 150) {
            t.showh = 59;
          }
          text(' ');
          if (t.ah === 155) {
            t.showh = 61;
          }
          text(' ');
          if (t.ah === 160) {
            t.showh = 63;
          }
          text(' ');
          if (t.ah === 165) {
            t.showh = 65;
          }
          text(' ');
          if (t.ah === 170) {
            t.showh = 67;
          }
          text(' ');
          if (t.ah === 178) {
            t.showh = 70;
          }
          text(' ');
          t.showh = Math.round(t.ah * 0.3937);
          text(' ');
        }
        html('<strong>Weight:</strong> ');
        if (s.measure === 2) {
          print(t.showw.toFixed(0));
          text(' lbs');
        } else {
          show(t.showw, '_showw');
        }
        html('<br><strong>Height:</strong> ');
        if (s.measure === 1) {
          show(t.showh, '_showh');
        } else {
          text(' ');
          print(Math.floor(t.showh / 12));
          text('′');
          print(t.showh % 12);
          html('″<br>');
        }
      });
    });
  });
  html('<br>');
  el('div', { class: 'row padd70left' }, () => {
    el('div', { class: 'nopright' }, () => {
      html('<div class="signvendor">BODY</div>');
      el('div', { class: 'padd30left' }, () => {
        t.in = 1;
        html('<b>Frame:</b>  ');
        hovertip(
          () => {
            html(' <strong>Whip marks:</strong> ');
            show(t.npc.whipmarks, '_npc.whipmarks');
            html('<br>');
            if (t.npc.whipmarkstot >= 1) {
              html(' <strong>Total lashes received:</strong> ');
              print(setup.formatNumber(t.npc.whipmarkstot));
              html('.<br>');
            }
            text(' ');
            if (t.npc.orgtoday >= 0) {
              html('<strong>Orgasms had (today):</strong> ');
              show(t.npc.orgtoday, '_npc.orgtoday');
              html('.<br>');
            }
            text(' ');
            if (t.npc.orgtot >= 0) {
              html('<strong>Orgasms had (total):</strong> ');
              print(setup.formatNumber(t.npc.orgtot));
              html('.<br>');
            }
            text(' ');
          },
          () => {
            text(' ');
            if (t.body === 1) {
              text('Very petite');
            }
            if (t.body === 2) {
              text('Petite');
            }
            if (t.body === 3) {
              text('Normal');
            }
            if (t.body === 4) {
              if (t.npc.str >= 70) {
                text('Well-built');
              } else {
                text('Curvy');
              }
            }
            if (t.body === 5) {
              if (t.npc.str >= 70) {
                text('Muscular');
              } else {
                text('Plump');
              }
            }
            if (t.body === 6) {
              text('Normal');
            }
            if (t.body === 7) {
              text('Muscular');
            }
            if (t.body === 8) {
              text('Herculean');
            }
            if (t.body === 9) {
              text('Titan');
            }
            text(' ');
          },
        );
        html('<br>');
        if (t.npc.sex === 0 && t.blocksex !== true) {
          html(' <b>Pregnant:</b> ');
          if (t.npc.pregnant === 0) {
            text('No');
          } else {
            el('div', { class: 'green' }, () => {
              text('Yes! (day ');
              show(t.npc.pregnant, '_npc.pregnant');
              text(')');
            });
          }
          html('<br>');
        } else {
          html(' <strong>Scars:</strong> 0.<br>');
        }
        text(' ');
        if (t.blocksex !== true) {
          html(' <b>Pierced nipples:</b> ');
          if (t.npc.nipchain >= 1) {
            text('Chains');
          } else {
            if (t.nipir >= 1) {
              text('Yes');
            } else {
              text('No');
            }
          }
          html('<br><b>Pierced navel:</b> ');
          if (t.npc.clitpir >= 1) {
            text('Yes');
          } else {
            text('No');
          }
          html('<br><b>Collar:</b> ');
          if (t.collared >= 1) {
            text('Yes');
          } else {
            text('No');
          }
          html('<br><b>Nipple wear:</b> ');
          include('SexDesc');
          text(' ');
        }
        html('<div class="tex5px"><br></div>');
      });
      html('<br>');
      if (t.blocksex !== true && t.npc.sex === 0) {
        html('<div class="signvendor">ORAL STATUS</div>');
        el('div', { class: 'padd30left' }, () => {
          if (s.measure === 1) {
            text(' ');
            t.showsperm = t.semenswallowed;
            text(' ');
          } else {
            text(' ');
            t.calcsperm1 = t.semenswallowed;
            text(' ');
            t.calcsperm2 = t.calcsperm1 * 0.0338;
            text(' ');
            t.showsperm = t.calcsperm2;
            text(' ');
          }
          t.semencal = t.semenswallowed;
          t.semencal *= 3;
          t.semencal = Math.round(t.semencal);
          t.oload = t.npc.cummouth;
          t.oload += t.npc.cumthroat;
          t.oload += t.npc.cumface;
          html('<b>Swallowed semen:</b> ');
          hovertip(
            () => {
              print(setup.formatNumber(t.semencal));
              text(' calories');
            },
            () => {
              if (s.measure === 1) {
                text(' ');
                print(setup.formatNumber(t.showsperm));
                text(' ml.');
              } else {
                print(t.showsperm.toFixed(2));
                text(' fl. oz');
              }
            },
          );
          html('<br><b>Pierced tongue:</b> ');
          if (t.npc.topir === 1) {
            text('Yes');
          } else {
            text('No');
          }
          html('<br><b>Pierced lips:</b> No<br><strong>Loads taken:</strong> ');
          hovertip(
            () => {
              html('<strong>In mouth:</strong> ');
              print(setup.formatNumber(t.npc.cummouth));
              html('<br><strong>In throat:</strong> ');
              print(setup.formatNumber(t.npc.cumthroat));
              html('<br><strong>Over face:</strong> ');
              print(setup.formatNumber(t.npc.cumface));
            },
            () => {
              show(t.oload, '_oload');
            },
          );
          html('<br><strong>Wear: </strong>');
          t.in = 2;
          text(' ');
          include('SexDesc');
          html('<div class="tex5px"><br></div>');
        });
      }
    });
    el('div', { class: 'nopleft' }, () => {
      if (t.blocksex !== true) {
        el('div', { class: 'signvendor' }, () => {
          if (t.npc.sex === 0) {
            text('VAGINAL');
          } else {
            text('SEXUAL');
          }
          text(' STATUS');
        });
        if (t.npc.sex === 0) {
          el('div', { class: 'padd30left' }, () => {
            html('<strong>Vaginal state:</strong>   ');
            if (t.virgin === true) {
              text('Virgin ');
            } else if (t.npc.traitdelicate >= 50) {
              text('Very tight  ');
            } else if (t.pussyxp < 10) {
              text('Very tight ');
            } else if (t.pussyxp < 30) {
              text('Tight ');
            } else if (t.pussyxp < 100) {
              text('Normal ');
            } else if (t.pussyxp < 130) {
              text('Flexible ');
            } else {
              text('Very flexible ');
            }
            html('<br><b>Pubic presence:</b> ');
            if (t.shave === 1) {
              text('Hairless');
            }
            if (t.shave === 2) {
              text('Well-trimmed');
            }
            if (t.shave === 3) {
              text('Natural');
            }
            html('<br><b>Fertility:</b> ');
            show(t.npc.fertility, '_npc.fertility');
            html('<br><b>Pierced clit:</b> ');
            if (t.clitpir >= 1) {
              text('Yes');
            } else {
              text('No');
            }
            html('<br><strong>Loads taken:</strong> ');
            print(setup.formatNumber(t.npc.cumpussy));
            html('<br><strong>Wear: </strong>');
            t.in = 3;
            text(' ');
            include('SexDesc');
            html('<div class="tex5px"><br></div><br>');
          });
        } else {
          text(' ');
          if (t.npc.sex === 0) {
            text(' ');
          } else {
            el('div', { class: 'padd30left' }, () => {
              html('<strong>Penis size:</strong> ');
              if (t.npc.girlid === 30) {
                text('Small');
              } else if (t.girlid === 26) {
                text('Horse');
              } else if (t.girlid === 23) {
                text('Well-hung');
              } else if (t.girlid === 34) {
                text('Well-hung');
              } else if (t.npc.girlid === 362) {
                text('Very small');
              } else if (t.npc.body === 8) {
                text('Well-hung');
              } else if (t.npc.body >= 9) {
                text('Horse');
              } else {
                text('Normal');
              }
              html('<br><strong>Genital piercing:</strong> None<br>');
            });
          }
          html('<br><br><br><br><div class="tex5px"><br></div>');
        }
        text(' ');
      }
      text(' ');
      if (t.blocksex !== true && t.npc.sex === 0) {
        html('<div class="signvendor">ANAL STATUS</div>');
        el('div', { class: 'padd30left' }, () => {
          html('<b>Anal state:</b>  ');
          if (t.analvirgin === true) {
            text('Virgin ');
          } else if (t.npc.traitdelicate >= 50) {
            text('Very tight  ');
          } else {
            text(' ');
            if (t.analxp <= 9) {
              text('Incredibly tight');
            }
            text(' ');
            if (t.analxp >= 10 && t.analxp <= 29) {
              text('Tight');
            }
            text(' ');
            if (t.analxp >= 30 && t.analxp <= 69) {
              text('Normal');
            }
            text(' ');
            if (t.analxp >= 70 && t.analxp <= 129) {
              text('Flexible');
            }
            text(' ');
            if (t.analxp >= 130) {
              text('Very flexible');
            }
            text(' ');
          }
          html('<br><b>Anal plug:</b> ');
          if (s.nightblock === 1) {
            text('Small');
          } else if (s.nightblock === 2) {
            text('Large');
          } else if (s.nightblock === 3) {
            text('Goliath');
          } else if (s.nightblock === 4) {
            text('Embryl');
          } else {
            text('No');
          }
          html('<br><b>Back tattoo:</b> No<br><strong>Loads taken:</strong> ');
          print(setup.formatNumber(t.npc.cumass));
          html('<br><strong>Wear: </strong>');
          if (t.npc.sex === 0) {
            t.in = 4;
            text(' ');
            include('SexDesc');
          } else {
            html('Unknown<br>');
          }
          html('<div class="tex5px"><br></div>');
        });
      }
    });
  });
  el('div', { class: 'tex16px center' }, () => {
    el('em', {}, () => {
      el('strong', {}, () => {
        text(' ');
        show(t.girlname, '_girlname');
        text(' ');
        if (t.masterlove <= 24) {
          text('has endured');
        }
        if (t.masterlove >= 25 && t.masterlove <= 69) {
          text('has spent');
        }
        if (t.masterlove >= 70) {
          text('has thrived');
        }
        text(' ');
        show(t.daysa, '_daysa');
        text(' ');
        if (t.daysa === 1) {
          text('day');
        } else {
          text('days');
        }
        html(' in your household.<br>');
        t.birth = 365;
        t.birth -= t.agedays;
        if (t.agedays === 0) {
          if (t.npc.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          text(' birthday is today!');
        } else {
          if (t.npc.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          text(' birthday is in ');
          show(t.birth, '_birth');
          text(' days.');
        }
        text(' ');
      });
    });
  });
  if (t.npc.status <= 2 && t.npc.girlid !== 353) {
    el('div', { class: 'docu lighthover' }, () => {
      hovertip(
        () => {
          show(t.girlname, '_girlname');
          text("'s contract");
        },
        () => {
          text(' ');
          action(
            () => {
              image(s.imgpath + 'Butt/cluenote.png');
            },
            () => {
              s.tutorial = 4;
              popup('QuestTexts');
            },
          );
          text(' ');
        },
      );
    });
  }
}
