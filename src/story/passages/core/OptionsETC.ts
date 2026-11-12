// Migrated from Twine passage "OptionsETC".
import { action, el, hovertip, html, image, popup, s, t, text } from '../../api';

export const meta = { name: 'OptionsETC', tags: [] };

export default function p_OptionsETC() {
  el('div', { class: 'row' }, () => {
    el('div', { class: 'stateholder padd10left' }, () => {
      html('<div class="tex6px"><br></div>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'states' }, () => {
          if (s.plimp !== undefined) {
            text(' ');
            if (s.plimp[0] >= 1) {
              el('div', { class: 'lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + 'Butt/healimp.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 174;
                    text('      ');
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/buttsmall.png');
              });
            }
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/buttsmall.png');
            });
          }
        });
        el('div', { class: 'states' }, () => {
          if (s.s3 === undefined) {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/buttsmall.png');
            });
          } else {
            text(' ');
            hovertip('Stryker V3 implant', () => {
              el('div', { class: 'lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + 'Butt/s3implant.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 243;
                    text(' ');
                    t.trait = 33;
                    text(' ');
                    t.traitname = 'Stryker V3 implant';
                    text('      ');
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
            });
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'states' }, () => {
          if (s.plimp !== undefined) {
            text(' ');
            if (s.plimp[1] >= 1) {
              el('div', { class: 'lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + 'Butt/healthimp.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 175;
                    text('      ');
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
            } else {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/buttsmall.png');
              });
            }
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/buttsmall.png');
            });
          }
        });
        el('div', { class: 'states' }, () => {
          if (s.aca_daria <= 6) {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/buttsmall.png');
            });
          } else {
            el('div', { class: 'lighthover' }, () => {
              if (s.masterint <= 69) {
                text(' ');
                hovertip("Daria's gift", () => {
                  el('div', { class: 'opac' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/darias.png');
                      },
                      () => {
                        text(' ');
                        s.history = 29;
                        text('      ');
                        popup('History');
                        text(' ');
                      },
                    );
                  });
                });
                text(' ');
              } else {
                text(' ');
                hovertip("Daria's gift", () => {
                  text(' ');
                  action(
                    () => {
                      image(s.imgpath + 'Butt/darias.png');
                    },
                    () => {
                      text(' ');
                      s.history = 29;
                      text('      ');
                      popup('History');
                      text(' ');
                    },
                  );
                  text(' ');
                });
                text(' ');
              }
            });
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'states' }, () => {
          if (s.plimp[2] <= 0) {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/buttsmall.png');
            });
          } else {
            text(' ');
            hovertip('Evercock implant', () => {
              el('div', { class: 'lighthover' }, () => {
                action(
                  () => {
                    image(s.imgpath + 'Butt/everimplant.png');
                  },
                  () => {
                    text(' ');
                    s.tutorial = 178;
                    text('      ');
                    popup('QuestTexts');
                    text(' ');
                  },
                );
              });
            });
            text(' ');
          }
        });
        el('div', { class: 'states' }, () => {
          if (s.plimp[4] <= 0) {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/buttsmall.png');
            });
          } else {
            el('div', { class: 'lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/5htpimp.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 218;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'states' }, () => {
          if (s.plimp[3] <= 0) {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/buttsmall.png');
            });
          } else {
            el('div', { class: 'lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/sureimp.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 180;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
          }
        });
        if (s.plimp[5] <= 0) {
          el('div', { class: 'states opac' }, () => {
            image(s.imgpath + 'Butt/buttsmall.png');
          });
        } else {
          text(' ');
          hovertip('Touch of adonis', () => {
            el('div', { class: 'states lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/adonis.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 219;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
          });
          text(' ');
        }
      });
    });
    el('div', { class: 'stateholder' }, () => {
      el('div', { class: 'padd20right' }, () => {
        if (s.tut !== 1 && s.tut !== 2) {
          el('div', { class: 'lighthover highest' }, () => {
            if (t.travel >= 1) {
              text(' ');
              hovertip('Character sheet', () => {
                text(' ');
                action(
                  () => {
                    image(s.imgpath + 'Butt/chr2.png');
                  },
                  () => {
                    text('    ');
                    popup('ChrSheet');
                    text(' ');
                  },
                );
                text(' ');
              });
              text(' ');
            } else {
              text(' ');
              hovertip('Character sheet', () => {
                text(' ');
                action(
                  () => {
                    image(s.imgpath + 'Butt/chr.png');
                  },
                  () => {
                    text('    ');
                    popup('ChrSheet');
                    text(' ');
                  },
                );
                text(' ');
              });
              text(' ');
            }
          });
        }
        html('<div class="tex1px"><br></div>');
        el('em', {}, () => {
          el('strong', {}, () => {
            text(' ');
            if (s.masterhealth <= 2) {
              html('<div class="red">Critically injured!</div><br>');
            }
            text(' ');
            if (s.masterhealth >= 3 && s.masterhealth <= 9) {
              html('<div class="red">Injured!</div><br>');
            }
            text(' ');
            if (s.masterhealth >= 10 && s.masterhealth <= 49) {
              html('Bruised<br>');
            }
            text(' ');
            if (s.masterhealth >= 50) {
              html('Normal health<br>');
            }
            text(' ');
            if (s.stampoints <= 2 || s.tired === true) {
              html('<div class="red">Tired!</div><br>');
            }
            text(' ');
            if (s.stampoints >= 3 && s.stampoints <= 15 && s.tired === false && s.drunk <= 1) {
              html('Winded<br>');
            }
            text(' ');
            if (s.stampoints >= 16 && s.tired === false && s.drunk <= 1) {
              html('Normal alertness<br>');
            }
            text(' ');
            if (s.drunk >= 2 && s.drunk <= 3 && s.stampoints >= 3 && s.tired === false) {
              html('Tipsy<br>');
            }
            text(' ');
            if (s.drunk >= 4 && s.drunk <= 7 && s.stampoints >= 3 && s.tired === false) {
              html('Drunk!<br>');
            }
            text(' ');
            if (s.drunk >= 8 && s.stampoints >= 3 && s.tired === false) {
              html('<div class="red">Wasted!</div><br>');
            }
            text(' ');
            if (s.masterfilth >= 50) {
              text('Fresh and clean');
            }
            if (s.masterfilth <= 49 && s.masterfilth >= 25) {
              text('Dirty');
            }
            if (s.masterfilth <= 24 && s.masterfilth >= 5) {
              text('Filthy');
            }
            if (s.masterfilth <= 4) {
              text('Extremely filthy!');
            }
            html('<br>');
            if (s.masterhunger >= 70) {
              text('Over-fed!');
            }
            if (s.masterhunger <= 69 && s.masterhunger >= 40) {
              text('Well-fed');
            }
            if (s.masterhunger <= 39 && s.masterhunger >= 20) {
              text('Peckish');
            }
            if (s.masterhunger <= 19 && s.masterhunger >= 1) {
              html('<div class="red">Hungry!</div><br>');
            }
            if (s.masterhunger <= 0) {
              html('<div class="red">Starving!</div><br>');
            }
            text(' ');
            if (s.masterhunger >= 20) {
              html('<br>');
            }
            text(' ');
            if (s.cumbuild <= 0) {
              html(' Sexually depleted<br>');
            }
            text(' ');
            if (s.cumbuild >= 1 && s.cumbuild <= 2) {
              html('Satisfied<br>');
            }
            text(' ');
            if (s.cumbuild >= 3 && s.cumbuild <= 8) {
              html(' Normal craving<br>');
            }
            text(' ');
            if (s.cumbuild >= 9 && s.cumbuild <= 12) {
              html(' Strong craving<br>');
            }
            text(' ');
            if (s.cumbuild >= 13 && s.cumbuild <= 18) {
              html(' Huge craving!<br>');
            }
            text(' ');
            if (s.cumbuild >= 19 && s.cumbuild <= 24) {
              html('<div class="red">Constant hardon!</div><br>');
            }
            text(' ');
            if (s.cumbuild >= 25 && s.cumbuild <= 29) {
              html('<div class="red">Extreme craving!</div><br>');
            }
            text(' ');
            if (s.cumbuild >= 30) {
              html('<div class="red">Throbbing!</div>');
            }
            text(' ');
          });
        });
      });
    });
  });
}
