// Migrated from Twine passage "TalkTraits2" (tags: nobr).
import { action, el, hovertip, html, image, imageLink, include, popup, s, show, t, text } from '../../api';

export const meta = { name: 'TalkTraits2', tags: ['nobr'] };

export default function p_TalkTraits2() {
  el('div', { class: 'row' }, () => {
    el('div', { class: 'talktraitpic' }, () => {
      el('div', { class: 'alignleft' }, () => {
        t.happiness = t.npc.happiness;
        t.masterlove = t.npc.masterlove;
        t.hygiene = t.npc.hygiene;
        t.tempstamina = t.npc.tempstamina;
        t.hunger = t.npc.hunger;
        t.respect = t.npc.respect;
        t.scarefactor = t.npc.scarefactor;
        t.defcount = t.npc.defcount;
        t.afraid = t.npc.afraid;
        if (t.happiness <= 0) {
          t.hap = 'Depressed';
        }
        if (t.happiness <= 9 && t.happiness >= 1) {
          t.hap = 'Miserable';
        }
        if (t.happiness >= 10 && t.happiness <= 19) {
          t.hap = 'Sad';
        }
        if (t.happiness >= 20 && t.happiness <= 34) {
          t.hap = 'Low';
        }
        if (t.happiness >= 35 && t.happiness <= 59) {
          t.hap = 'Normal';
        }
        if (t.happiness >= 50 && t.happiness <= 69) {
          t.hap = 'Happy';
        }
        if (t.happiness >= 70 && t.happiness <= 89) {
          t.hap = 'Amazing';
        }
        if (t.happiness >= 90 && t.happiness <= 110) {
          t.hap = 'Ecstatic';
        }
        if (t.happiness >= 111) {
          t.hap = 'Godly';
        }
        if (t.masterlove <= 4) {
          t.aff = 'Venomous';
        }
        if (t.masterlove >= 5 && t.masterlove <= 9) {
          t.aff = 'Abhorred';
        }
        if (t.masterlove >= 10 && t.masterlove <= 14) {
          t.aff = 'Despising';
        }
        if (t.masterlove >= 15 && t.masterlove <= 19) {
          t.aff = 'Unfriendly';
        }
        if (t.masterlove >= 20 && t.masterlove <= 29) {
          t.aff = 'Uninterested';
        }
        if (t.masterlove >= 30 && t.masterlove <= 49) {
          t.aff = 'Neutral';
        }
        if (t.masterlove >= 50 && t.masterlove <= 59) {
          t.aff = 'Friendly';
        }
        if (t.masterlove >= 60 && t.masterlove <= 74) {
          t.aff = 'Amiable';
        }
        if (t.masterlove >= 75 && t.masterlove <= 89) {
          t.aff = 'Loving';
        }
        if (t.masterlove >= 90 && t.masterlove <= 109) {
          t.aff = 'Soulmate';
        }
        if (t.masterlove >= 110) {
          t.aff = 'Undying';
        }
        if (t.willpower <= 0) {
          if (s.happiness <= 34) {
            t.will = 'Broken';
          } else {
            t.will = 'Devoted';
          }
        }
        if (t.willpower >= 1 && t.willpower <= 9) {
          t.will = 'Inferior';
        }
        if (t.willpower >= 10 && t.willpower <= 19) {
          t.will = 'Poor';
        }
        if (t.willpower >= 20 && t.willpower <= 29) {
          t.will = 'Weak';
        }
        if (t.willpower >= 30 && t.willpower <= 39) {
          t.will = 'Normal';
        }
        if (t.willpower >= 40 && t.willpower <= 59) {
          t.will = 'Feisty';
        }
        if (t.willpower >= 60 && t.willpower <= 79) {
          t.will = 'Strong';
        }
        if (t.willpower >= 80 && t.willpower <= 89) {
          t.will = 'Adamant';
        }
        if (t.willpower >= 90) {
          t.will = 'Unbreakable';
        }
        if (t.likesadist <= 0 || t.likesadist === 1) {
          t.bdsm = 'Pure';
        }
        if (t.likesadist >= 2 && t.likesadist <= 5) {
          t.bdsm = 'None';
        }
        if (t.likesadist >= 6 && t.likesadist <= 9) {
          t.bdsm = 'Minimal';
        }
        if (t.likesadist >= 10 && t.likesadist <= 19) {
          t.bdsm = 'Neutral';
        }
        if (t.likesadist >= 20 && t.likesadist <= 39) {
          t.bdsm = 'Wavering';
        }
        if (t.likesadist >= 40 && t.likesadist <= 59) {
          t.bdsm = 'Substantial';
        }
        if (t.likesadist >= 60 && t.likesadist <= 79) {
          t.bdsm = 'Large';
        }
        if (t.likesadist >= 80 && t.likesadist <= 99) {
          t.bdsm = 'Massive';
        }
        if (t.likesadist >= 100 && t.likesadist <= 129) {
          t.bdsm = 'Demonic';
        }
        if (t.likesadist >= 130) {
          t.bdsm = 'Unfathomable';
        }
        if (t.discipline <= 10) {
          t.dic = 'Procrastinator';
        }
        if (t.discipline >= 11 && t.discipline <= 39) {
          t.dic = 'Lazy';
        }
        if (t.discipline >= 40 && t.discipline <= 59) {
          t.dic = 'Normal';
        }
        if (t.discipline >= 60 && t.discipline <= 74) {
          t.dic = 'Efficient';
        }
        if (t.discipline >= 75 && t.discipline <= 89) {
          t.dic = 'Military';
        }
        if (t.discipline >= 90) {
          t.dic = 'Gulag';
        }
        include('SlavePics');
        text(' ');
        if (t.endok === true && t.doing !== true && t.nightblock >= 1 && t.turnok === true && t.naked === true) {
          el('div', { class: 'turn lighthover' }, () => {
            hovertip('Turn around', () => {
              text(' ');
              if (s.showbe !== 1) {
                text(' ');
                if (t.isinwife !== true) {
                  text(' ');
                  imageLink(s.imgpath + 'Butt/turn.png', 'Interact', () => {
                    s.showbe = 1;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Butt/turn.png', 'WInt', () => {
                    s.showbe = 1;
                  });
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (t.isinwife !== true) {
                  text(' ');
                  imageLink(s.imgpath + 'Butt/turn.png', 'Interact', () => {
                    s.showbe = 0;
                  });
                  text(' ');
                } else {
                  text(' ');
                  imageLink(s.imgpath + 'Butt/turn.png', 'WInt', () => {
                    s.showbe = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            });
          });
        }
        if (s.defcount <= 0) {
          s.defcount = 0;
        }
      });
    });
    el('div', { class: 'picstats tex14px' }, () => {
      if (s.duck1 !== 1) {
        el('div', { class: 'talkbars padd40left' }, () => {
          html('<div class="tex2px"><br></div>');
          el('div', { class: 'wearholder bondhealth radius2' }, () => {
            hovertip(
              () => {
                text('Health: ');
                show(t.npc.health, '_npc.health');
                text('/');
                show(t.npc.toughness, '_npc.toughness');
              },
              () => {
                el('meter', {
                  class: 'bondhealth',
                  value: String(t.npc.health),
                  min: '0',
                  max: String(t.npc.toughness),
                });
              },
            );
          });
          el('div', { class: 'wearholder stamina' }, () => {
            hovertip(
              () => {
                text('Stamina: ');
                show(t.npc.tempstamina, '_npc.tempstamina');
                text('/');
                show(t.npc.maxstamina, '_npc.maxstamina');
              },
              () => {
                el('meter', {
                  class: 'stamina',
                  value: String(t.npc.tempstamina),
                  min: '0',
                  max: String(t.npc.maxstamina),
                });
              },
            );
          });
        });
        html('<br><br><div class="tex5px"><br></div>');
      } else {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'traitholder padd30left' }, () => {
            html('<strong>HEALTH</strong><br>');
            show(t.npc.health, '_npc.health');
            text('/');
            show(t.npc.toughness, '_npc.toughness');
          });
          el('div', { class: 'traitholder padd30right' }, () => {
            html('<strong>STAMINA </strong><br>');
            show(t.npc.tempstamina, '_npc.tempstamina');
            text('/');
            show(t.npc.maxstamina, '_npc.maxstamina');
          });
        });
      }
      el('div', { class: 'row' }, () => {
        el('div', { class: 'traitholder padd30left' }, () => {
          html('<strong>HAPPINESS</strong><br>');
          el('div', { class: 'green' }, () => {
            if (t.happiness >= 60) {
              if (s.shownum === true) {
                show(t.happiness, '_happiness');
                text('/100');
              } else {
                show(t.hap, '_hap');
              }
            }
          });
          if (t.happiness >= 20 && t.happiness <= 59) {
            if (s.shownum === true) {
              show(t.happiness, '_happiness');
              text('/100');
            } else {
              show(t.hap, '_hap');
            }
          }
          el('div', { class: 'red' }, () => {
            if (t.happiness <= 19) {
              if (s.shownum === true) {
                show(t.happiness, '_happiness');
                text('/100');
              } else {
                show(t.hap, '_hap');
              }
            }
          });
        });
        el('div', { class: 'traitholder padd30right' }, () => {
          html('<strong>AFFECTION </strong><br>');
          el('div', { class: 'green' }, () => {
            if (t.masterlove >= 60) {
              show(t.aff, '_aff');
            }
          });
          if (t.masterlove >= 15 && t.masterlove <= 59) {
            show(t.aff, '_aff');
          }
          el('div', { class: 'red' }, () => {
            if (t.masterlove <= 14) {
              show(t.aff, '_aff');
            }
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'traitholder padd30left' }, () => {
          html('<strong>WILLPOWER</strong><br>');
          if (t.npc.willpower >= 60) {
            if (s.shownum === true) {
              show(t.npc.willpower, '_npc.willpower');
            } else {
              el('div', { class: 'green' }, () => {
                show(t.will, '_will');
              });
            }
          }
          text(' ');
          if (t.npc.willpower >= 20 && t.npc.willpower <= 59) {
            if (s.shownum === true) {
              show(t.npc.willpower, '_npc.willpower');
            } else {
              show(t.will, '_will');
            }
          }
          text(' ');
          if (t.npc.willpower <= 19) {
            if (s.shownum === true) {
              show(t.npc.willpower, '_npc.willpower');
            } else {
              el('div', { class: 'red' }, () => {
                show(t.will, '_will');
              });
            }
          }
        });
        el('div', { class: 'traitholder padd30right' }, () => {
          html('<strong>CORRUPTION </strong><br>');
          if (t.smraria === true) {
            text(' ');
            t.cap = 150;
            text(' ');
          } else if (t.npc.traitkali >= 100) {
            text(' ');
            t.cap = 130;
            text(' ');
          } else {
            text(' ');
            t.cap = 100;
            text(' ');
          }
          el('div', { class: 'green' }, () => {
            if (t.npc.likesadist >= 60) {
              if (s.shownum === true) {
                show(t.npc.likesadist, '_npc.likesadist');
                text('/');
                show(t.cap, '_cap');
              } else {
                show(t.bdsm, '_bdsm');
              }
            }
          });
          if (t.npc.likesadist >= 20 && t.npc.likesadist <= 59) {
            if (s.shownum === true) {
              show(t.npc.likesadist, '_npc.likesadist');
              text('/');
              show(t.cap, '_cap');
            } else {
              show(t.bdsm, '_bdsm');
            }
          }
          text(' ');
          if (t.npc.likesadist <= 19) {
            if (s.shownum === true) {
              show(t.npc.likesadist, '_npc.likesadist');
              text('/');
              show(t.cap, '_cap');
            } else {
              show(t.bdsm, '_bdsm');
            }
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'traitholder padd30left' }, () => {
          html('<strong>HYGIENE </strong><br>');
          if (t.hygiene <= 0) {
            html('<div class="red">Extremely filthy!</div>');
          }
          text(' ');
          if (t.hygiene >= 1 && t.hygiene <= 19) {
            text('Very dirty');
          }
          text(' ');
          if (t.hygiene >= 20 && t.hygiene <= 39) {
            text('Dirty');
          }
          text(' ');
          if (t.hygiene >= 40 && t.hygiene <= 69) {
            text('Normal');
          }
          text(' ');
          if (t.hygiene >= 70) {
            html('<div class="green">Fantastic!</div>');
          }
          html('<br><div class="tex10px"><br></div>');
        });
        el('div', { class: 'traitholder padd30right' }, () => {
          html('<strong>DISCIPLINE</strong><br>');
          if (s.shownum !== true) {
            text(' ');
            show(t.dic, '_dic');
            text(' ');
          } else {
            text(' ');
            show(t.npc.discipline, '_npc.discipline');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'traitholder padd30left' }, () => {
          html('<strong>HUNGER </strong><br>');
          if (t.hunger >= 86) {
            html('<div class="red">Glutted!</div>');
          }
          text(' ');
          if (t.hunger >= 70 && t.hunger <= 85) {
            html('<div class="green">Stuffed</div>');
          }
          text(' ');
          if (t.hunger >= 35 && t.hunger <= 69) {
            html('<div class="green">Well-fed</div>');
          }
          text(' ');
          if (t.hunger >= 20 && t.hunger <= 34) {
            text('Peckish');
          }
          text(' ');
          if (t.hunger >= 1 && t.hunger <= 19) {
            text('Hungry!');
          }
          text(' ');
          if (t.hunger <= 0) {
            html('<div class="red">Starving!</div>');
          }
        });
        el('div', { class: 'traitholder padd30right' }, () => {
          html('<strong>RESPECT </strong><br>');
          if (t.respect <= -10) {
            el('div', { class: 'red' }, () => {
              if (s.shownum !== true) {
                text('Very low!');
              } else {
                show(t.respect, '_respect');
                text('/100');
              }
            });
          }
          text(' ');
          if (t.respect >= -9 && t.respect <= 0) {
            if (s.shownum !== true) {
              text('Low');
            } else {
              show(t.respect, '_respect');
              text('/100');
            }
          }
          text(' ');
          if (t.respect >= 1 && t.respect <= 2) {
            if (s.shownum !== true) {
              text('Normal');
            } else {
              show(t.respect, '_respect');
              text('/100');
            }
          }
          text(' ');
          if (t.respect >= 3 && t.respect <= 9) {
            if (s.shownum !== true) {
              text('Good');
            } else {
              show(t.respect, '_respect');
              text('/100');
            }
          }
          el('div', { class: 'green' }, () => {
            if (t.respect >= 10 && t.respect <= 19) {
              if (s.shownum !== true) {
                text('Impressed');
              } else {
                show(t.respect, '_respect');
                text('/100');
              }
            }
            text(' ');
            if (t.respect >= 20 && t.respect <= 29) {
              if (s.shownum !== true) {
                text('Very high!');
              } else {
                show(t.respect, '_respect');
                text('/100');
              }
            }
            text(' ');
            if (t.respect >= 30) {
              if (s.shownum !== true) {
                text('Praising!');
              } else {
                show(t.respect, '_respect');
                text('/100');
              }
            }
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'traitholder padd30left' }, () => {
          if (t.isinwife === true || t.showpreg === true) {
            html(' <strong>PREGNANT</strong><br>');
            if (s.pregnant === undefined && t.lube === true) {
              el('div', { class: 'padd40left' }, () => {
                el('div', { class: 'row' }, () => {
                  text('No  ');
                  if (t.lube === true) {
                    text(' ');
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        text(' ');
                        s.tutorial = 177;
                        text('      ');
                        popup('QuestTexts');
                        text(' ');
                      },
                    );
                    text(' ');
                  }
                });
              });
            } else {
              text(' ');
              if (t.lube === false && s.pregnant === undefined) {
                text('No');
              }
              text(' ');
              if (s.pregnant >= 0) {
                el('div', { class: 'green' }, () => {
                  show(s.pregnant, '$pregnant');
                  text('/280');
                });
              }
            }
            text(' ');
          } else {
            text(' ');
            el('strong', {}, () => {
              if (t.npc.status >= 3) {
                text('WITHDRAW RISK');
              } else {
                text('ESCAPE RISK');
              }
            });
            html('<br>');
            include('EscCalc');
            el('div', { class: 'green' }, () => {
              if (t.esc1 <= 0) {
                text('None');
              }
              text(' ');
              if (t.esc1 >= 1 && t.esc1 <= 5) {
                text('Low (');
                show(t.esc1, '_esc1');
                text('%)');
              }
            });
            if (t.esc1 >= 6 && t.esc1 <= 9) {
              text('Medium (');
              show(t.esc1, '_esc1');
              text('%)');
            }
            el('div', { class: 'red' }, () => {
              if (t.esc1 >= 10 && t.esc1 <= 24) {
                text('High! (');
                show(t.esc1, '_esc1');
                text('%)');
              }
              text(' ');
              if (t.esc1 >= 25) {
                text('Imminent! (');
                show(t.esc1, '_esc1');
                text('%)');
              }
            });
          }
        });
        html('<br><div class="tex5px"><br></div>');
        el('div', { class: 'traitholder padd30right' }, () => {
          html('<strong>ANGER </strong><br>');
          el('div', { class: 'green' }, () => {
            if (t.scarefactor <= 0) {
              if (s.shownum !== true) {
                text('None');
              } else {
                show(t.scarefactor, '_scarefactor');
                text('/30');
              }
            }
          });
          if (t.scarefactor === 1) {
            if (s.shownum !== true) {
              text('Annoyed');
            } else {
              show(t.scarefactor, '_scarefactor');
              text('/30');
            }
          }
          text(' ');
          if (t.scarefactor === 2) {
            if (s.shownum !== true) {
              text('Upset');
            } else {
              show(t.scarefactor, '_scarefactor');
              text('/30');
            }
          }
          el('div', { class: 'red' }, () => {
            if (t.scarefactor >= 3 && t.scarefactor <= 5) {
              if (s.shownum !== true) {
                text('Displeased');
              } else {
                show(t.scarefactor, '_scarefactor');
                text('/30');
              }
            }
            text(' ');
            if (t.scarefactor >= 6 && t.scarefactor <= 9) {
              if (s.shownum !== true) {
                text('Resenting');
              } else {
                show(t.scarefactor, '_scarefactor');
                text('/30');
              }
            }
            text(' ');
            if (t.scarefactor >= 10 && t.scarefactor <= 24) {
              if (s.shownum !== true) {
                text('Enraged!');
              } else {
                show(t.scarefactor, '_scarefactor');
                text('/30');
              }
            }
            text(' ');
            if (t.scarefactor >= 25) {
              if (s.shownum !== true) {
                text('Furious!');
              } else {
                show(t.scarefactor, '_scarefactor');
                text('/30');
              }
            }
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'traitholder padd30left' }, () => {
          html('<strong>DEFIANCE</strong><br>');
          el('div', { class: 'green' }, () => {
            t.defcount = t.npc.defcount;
            if (t.defcount <= 0) {
              if (s.shownum !== true) {
                text('None');
              } else {
                show(t.defcount, '_defcount');
                text('/50');
              }
            }
            text(' ');
            if (t.defcount >= 1 && t.defcount <= 5) {
              if (s.shownum !== true) {
                text('Low');
              } else {
                show(t.defcount, '_defcount');
                text('/50');
              }
            }
          });
          if (t.defcount >= 6 && t.defcount <= 9) {
            if (s.shownum !== true) {
              text('Smug');
            } else {
              show(t.defcount, '_defcount');
              text('/50');
            }
          }
          el('div', { class: 'red' }, () => {
            if (t.defcount >= 10 && t.defcount <= 24) {
              if (s.shownum !== true) {
                text('Arrogant!');
              } else {
                show(t.defcount, '_defcount');
                text('/50');
              }
            }
            text(' ');
            if (t.defcount >= 25) {
              if (s.shownum !== true) {
                text('Bitchy!');
              } else {
                show(t.defcount, '_defcount');
                text('/50');
              }
            }
          });
        });
        el('div', { class: 'traitholder padd30right' }, () => {
          html('<strong>FEAR</strong><br>');
          el('div', { class: 'green' }, () => {
            if (s.afraid <= 0) {
              if (s.shownum !== true) {
                text('None');
              } else {
                show(s.afraid, '$afraid');
                text('/100');
              }
            }
          });
          if (s.afraid >= 1 && s.afraid <= 5) {
            if (s.shownum !== true) {
              text('Uneasy');
            } else {
              show(s.afraid, '$afraid');
              text('/100');
            }
          }
          text(' ');
          if (s.afraid >= 6 && s.afraid <= 9) {
            if (s.shownum !== true) {
              text('Worried');
            } else {
              show(s.afraid, '$afraid');
              text('/100');
            }
          }
          el('div', { class: 'red' }, () => {
            if (s.afraid >= 10 && s.afraid <= 24) {
              if (s.shownum !== true) {
                text('Scared!');
              } else {
                show(s.afraid, '$afraid');
                text('/100');
              }
            }
            text(' ');
            if (s.afraid >= 25 && s.afraid <= 49) {
              if (s.shownum !== true) {
                text('Terrified!');
              } else {
                show(s.afraid, '$afraid');
                text('/100');
              }
            }
            text(' ');
            if (s.afraid >= 50) {
              if (s.shownum !== true) {
                text('Petrified!');
              } else {
                show(s.afraid, '$afraid');
                text('/100');
              }
            }
          });
        });
      });
    });
    el('div', { class: 'shownumholder lighthover' }, () => {
      el('center', {}, () => {
        if (t.endok === true && t.doing !== true) {
          text(' ');
          if (s.shownum !== true) {
            text(' ');
            imageLink(s.imgpath + 'Butt/changer.png', 'Interact', () => {
              s.shownum = true;
              s.showethnu = true;
            });
            text(' ');
          } else {
            text(' ');
            imageLink(s.imgpath + 'Butt/changer2.png', 'Interact', () => {
              s.shownum = false;
              s.showethnu = true;
            });
            text(' ');
          }
          text(' ');
        }
      });
    });
  });
}
