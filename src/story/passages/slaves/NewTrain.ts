// Migrated from Twine passage "NewTrain" (tags: gray nobr no-transition menu).
import { either, el, html, image, include, link, s, show, t, text, values } from '../../api';

export const meta = { name: 'NewTrain', tags: ['gray', 'nobr', 'no-transition', 'menu'] };

export default function p_NewTrain() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.nointer = true;
          include('MelCheck');
          text('   ');
          t.focash = 1;
          text(' ');
          if (s.ranged >= 40) {
            t.focash += 1;
          }
          text(' ');
          if (s.ranged >= 70) {
            t.focash += 1;
          }
          text(' ');
          if (s.ranged >= 100) {
            t.focash += 1;
          }
          text(' ');
          if (s.faction.ikaanos.control <= 9 && s.faction.ikaanos.prosperity <= 9) {
            t.focash += 1;
          }
          text('  ');
          for (t.foranged of values(s.npc)) {
            text(' ');
            if (t.foranged.health >= 5 && t.foranged.dayblock === 999 && t.foranged.tempstamina >= 1) {
              text(' ');
              t.focash += 1;
              text(' ');
              if (t.foranged.ranged >= 40) {
                t.focash += 1;
              }
              text(' ');
              if (t.foranged.ranged >= 70) {
                t.focash += 1;
              }
              text(' ');
              if (t.foranged.ranged >= 100) {
                t.focash += 1;
              }
              text(' ');
              if (s.faction.ikaanos.control <= 9 && s.faction.ikaanos.prosperity <= 9) {
                t.focash += 1;
              }
              text(' ');
            }
            text(' ');
          }
          if (s.masterstamina <= 3) {
            s.masterstamina = 3;
          }
          el('div', { class: 'headsign' }, () => {
            text('training ');
            if (s.adpos2 >= 1) {
              text('(');
              if (s.adpos2 === 1) {
                text('Strength');
              }
              if (s.adpos2 === 2) {
                text('Stamina');
              }
              if (s.adpos2 === 3) {
                text('Dexterity');
              }
              if (s.adpos2 === 4) {
                text('Melee');
              }
              if (s.adpos2 === 5) {
                text('Ranged');
              }
              if (s.adpos2 === 6) {
                text('Philosophy');
              }
              text(')');
            }
          });
          if (s.adpos === 0) {
            text(' ');
            if (s.daycount <= 200 && s.daycount >= 50) {
              text(' ');
              include('LoadFollow');
              text(
                ' Your spacious yard offers a perfect place for tuning physical attributes - either alone or together with assigned followers. ',
              );
            } else {
              html("<center> <strong>It's too late to initiate a training session right now!</strong> </center>");
              t.notraining = true;
            }
            html('<br><br>');
            if (s.trained <= 1) {
              text(' ');
              if (s.adpos2 === 0) {
                el('div', { class: 'row ulvendor padd30right' }, () => {
                  el('div', { class: 'resholderbig' }, () => {
                    link('Strength', 'NewTrain', () => {
                      s.adpos2 = 1;
                    });
                  });
                  el('div', { class: 'resholderbig' }, () => {
                    link('Stamina', 'NewTrain', () => {
                      s.adpos2 = 2;
                    });
                  });
                  el('div', { class: 'resholderbig' }, () => {
                    link('Dexterity', 'NewTrain', () => {
                      s.adpos2 = 3;
                    });
                  });
                });
                el('div', { class: 'row ulvendor padd30right' }, () => {
                  el('div', { class: 'resholderbig' }, () => {
                    link('Melee combat', 'NewTrain', () => {
                      s.adpos2 = 4;
                    });
                  });
                  el('div', { class: 'resholderbig' }, () => {
                    if (s.cash >= t.focash) {
                      link('Ranged combat', 'NewTrain', () => {
                        s.adpos2 = 5;
                      });
                    } else {
                      html('<p class="ulvendorown">No cash!</p>');
                    }
                  });
                  el('div', { class: 'resholderbig' }, () => {
                    if (s.followers >= 1) {
                      link('Philosophy', 'NewTrain', () => {
                        s.adpos2 = 6;
                      });
                    } else {
                      html('<p class="opac ulvendorown">Philosophy</p>');
                    }
                  });
                });
              }
              text(' ');
            } else {
              html(
                '<br><br><div class="tex16px"> <center><strong>' +
                  'You cannot arrange any more training sessions today!</strong></center> </div>',
              );
            }
            text(' ');
            if (s.adpos2 >= 1) {
              el('div', { class: 'row ulvendor padd30right' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  if (s.adpos3 === 0) {
                    if (s.cash >= 90 && s.adpos2 !== 6) {
                      link('Hire trainer ($90)', 'NewTrain', () => {
                        s.adpos3 = 1;
                        s.cash -= 90;
                      });
                    } else {
                      html('<p class="ulvendorown">Hire trainer ($90)</p>');
                    }
                  }
                  if (s.adpos3 === 1) {
                    html('<p class="ulvendoriown">Trainer hired!</p>');
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  if (s.adpos4 === 0 && s.adpos2 !== 6) {
                    link('Push it!', 'NewTrain', () => {
                      s.adpos4 = 1;
                    });
                  }
                  if (s.adpos4 === 1) {
                    html('<p class="ulvendoriown">Push it!</p>');
                  }
                  if (s.adpos2 === 6) {
                    html('<p class="ulvendorown">Push it!</p>');
                  }
                });
                el('div', { class: 'resholderbig' }, () => {
                  link('WIP', 'NewTrain');
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.adpos >= 1) {
            text(' ');
            if (s.repeatcom === true) {
              text(' ');
              if (s.adpos3 === 1) {
                s.cash -= 90;
              }
              text(' ');
            }
            text(' ');
            include('NewTrainTexts');
            text(' ');
            delete s.repeatcom;
            text(' ');
          }
          t.melboost = s.melboost;
          t.trainboost = s.trainboost;
          if (t.melboost === undefined) {
            t.melboost = -5;
          }
          if (t.trainboost === undefined) {
            t.trainboost = -5;
          }
          if (s.artcombat >= 1) {
            t.artc = s.artcombat;
            if (t.artc >= 15) {
              t.artc = 15;
            }
            t.trainboost += t.artc;
          }
          el('div', { class: 'storybottom padd40left padd40right' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholderbig tex16px' }, () => {
                html('<strong>MELEE BONUS</strong><br>');
                if (t.melboost >= 1) {
                  text('+');
                }
                show(t.melboost, '_melboost');
              });
              el('div', { class: 'resholderbig ulsmall' }, () => {
                el('center', {}, () => {
                  if (s.trained <= 1) {
                    if (s.adpos2 >= 1) {
                      if (s.adpos >= 1) {
                        link('Repeat', 'NewTrain', () => {
                          s.trained += 1;
                          s.repeatcom = true;
                        });
                      } else {
                        if (t.notraining !== true) {
                          link('Start!', 'NewTrain', () => {
                            s.adpos = 1;
                            s.trained += 1;
                          });
                        } else {
                          html('<p class="ulsmallused">Start!</p>');
                        }
                      }
                    }
                  } else {
                    html('<br><div class="tex4px"><br></div>');
                  }
                  link('Reset', 'NewTrain', () => {
                    s.adpos = 0;
                    s.adpos2 = 0;
                    s.adpos3 = 0;
                    s.adpos4 = 0;
                  });
                });
              });
              el('div', { class: 'resholderbig tex16px' }, () => {
                html('<strong>GENERAL BONUS</strong><br>');
                if (t.trainboost >= 1) {
                  text('+');
                }
                show(t.trainboost, '_trainboost');
              });
            });
          });
        });
        el('div', { class: 'pic' }, () => {
          if (s.adpos === 0) {
            text(' ');
            if (s.followers >= 3) {
              text(' ');
              image(s.imgpath + 'Player/1b.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Player/1.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.adpos >= 1) {
            text(' ');
            if (s.tpic === undefined) {
              text(' ');
              t.who = either(1, 22, 16, 99);
              text(' ');
              for (t.pick of values(s.npc)) {
                text(' ');
                if (t.pick.dayblock === 999 && t.pick.girlid === t.who) {
                  text(' ');
                  s.tpic = t.pick.girlid;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.tpic === 22) {
              text(' ');
              image(s.imgpath + 'Home/train_22.jpg');
              text(' ');
            } else if (s.tpic === 1) {
              text(' ');
              image(s.imgpath + 'Home/train_1.jpg');
              text(' ');
            } else if (s.tpic === 16) {
              text(' ');
              image(s.imgpath + 'Home/train_16.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Home/train_99.jpg');
              text(' ');
            }
            text('  ');
            delete s.tpic;
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.mch !== undefined && s.comesfromyard === true) {
              link('Back (Yard)', 'House', () => {
                s.action = 0;
              });
            }
            text(' ');
            link('Back (Home)', 'Home');
          });
          el('div', { class: 'alt3' }, () => {
            el('div', { class: 'interactbox' }, () => {
              html('<strong>- ACTIVE PARTICIPANTS -</strong><br>');
              el('div', { class: 'written tex16px left padd70left' }, () => {
                if (s.adpos3 === 1) {
                  text(' ');
                  if (s.descroll5 === 1) {
                    text('Phil Rose');
                  }
                  text(' ');
                  if (s.descroll5 === 2) {
                    text('Terry McKenna');
                  }
                  text(' ');
                  if (s.descroll5 === 3) {
                    text('Adamant Storm');
                  }
                  text(' ');
                  if (s.descroll5 === 4) {
                    text('Leslie Wrangler');
                  }
                  text(' ');
                  if (s.descroll5 === 5) {
                    text('Rodomaz Donar');
                  }
                  text(' ');
                  if (s.descroll5 === 6) {
                    text('Ludwig Henna');
                  }
                  text(' ');
                  if (s.descroll5 === 7) {
                    text('Marius Cham');
                  }
                  text(' ');
                  if (s.descroll5 === 8) {
                    text('Brock Steel');
                  }
                  text(' ');
                  if (s.descroll5 === 9) {
                    text('Cena Fork');
                  }
                  text(' ');
                  if (s.descroll5 === 10) {
                    text('Rumpan Dole');
                  }
                  html(' <strong>(Instructor)</strong><br>');
                }
                text(' ');
                show(s.pcFirstName, '$pcFirstName');
                if (s.adpos3 === 0) {
                  html(' <strong>(Instructor)</strong>');
                }
                html('<br>');
                if (s.cslot1 >= 1) {
                  show(s.cs1_name, '$cs1_name');
                  html('<br>');
                }
                text(' ');
                if (s.cslot2 >= 1) {
                  show(s.cs2_name, '$cs2_name');
                  html('<br>');
                }
                text(' ');
                if (s.cslot3 >= 1) {
                  show(s.cs3_name, '$cs3_name');
                  html('<br>');
                }
                text(' ');
                if (s.cslot4 >= 1) {
                  show(s.cs4_name, '$cs4_name');
                  html('<br>');
                }
              });
            });
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
      });
    });
  });
}
