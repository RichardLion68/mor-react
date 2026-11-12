// Migrated from Twine passage "M4Scaving" (tags: gray nobr no-transition menu).
import { el, html, image, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'M4Scaving', tags: ['gray', 'nobr', 'no-transition', 'menu'] };

export default function p_M4Scaving() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          t.nogo = true;
          if (t.ariahere === true && s.quest_aria >= 30 && s.quest_aria <= 98) {
            text(' ');
            t.ariach = true;
            text(' ');
          }
          t.nomenu = true;
          el('div', { class: 'headsign' }, () => {
            if (s.m4scaving === 1) {
              text("warrior's monument");
            }
            text(' ');
            if (s.m4scaving === 2) {
              text('odensborg');
            }
            text(' ');
            if (s.m4scaving === 3) {
              text('kanji gardens');
            }
            text(' ');
            if (s.m4scaving === 4) {
              text("SLOPPY MOE'S BAR");
            }
            text(' ');
            if (s.m4scaving === 5) {
              text('wright building');
            }
            text(' ');
            if (s.m4scaving === 6) {
              text('Review of ');
              show(s.npc.av55.girlname, '$npc.av55.girlname');
            }
            text(' ');
            if (s.m4scaving === 7) {
              text('Odensborg');
            }
            text(' ');
            if (s.m4scaving === 8) {
              show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
            }
            text(' ');
            if (s.m4scaving === 9) {
              text('Marston fort');
            }
          });
          include('M4ScavingTexts');
        });
        el('div', { class: 'pic' }, () => {
          if (s.m4scaving === 1) {
            text(' ');
            if (t.valkhere === true) {
              text(' ');
              if (s.npc.av55.armorwear === 'none' && s.npc.av55.wear === 'naked') {
                text(' ');
                image(s.imgpath + 'Exterior/warriorm_valknude.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Exterior/warriorm_valk.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/warriorm.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 2) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aes1.jpg');
              text(' ');
            } else if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aes1b.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/aes1c.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 3) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aes5.jpg');
              text(' ');
            } else if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aes6.jpg');
              text(' ');
            } else if (s.adpos === 2) {
              text(' ');
              if (s.adpos5 === undefined) {
                text(' ');
                if (s.adpos4 !== 1) {
                  text(' ');
                  image(s.imgpath + 'qpics/aes7.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'qpics/aes7b.jpg');
                  text(' ');
                }
                text(' ');
              } else if (s.adpos5 === 1 || t.failedcrystal === true) {
                text(' ');
                image(s.imgpath + 'qpics/aes7c.jpg');
                text(' ');
              } else if (s.adpos5 === 2 || t.savecrystal === true) {
                text(' ');
                image(s.imgpath + 'qpics/aes7d.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos === 3) {
              text(' ');
              if (s.action8 !== true) {
                text(' ');
                image(s.imgpath + 'qpics/aes8.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/aes8b.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/aes9.jpg');
              text(' ');
            } else if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/aes10.jpg');
              text(' ');
            } else if (s.adpos === 6) {
              text(' ');
              image(s.imgpath + 'qpics/aes11.jpg');
              text(' ');
            } else if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/aes12.jpg');
              text(' ');
            } else if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/aes13.jpg');
              text(' ');
            } else {
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 4) {
            text(' ');
            if (s.quest_aes3 === 2) {
              text(' ');
              image(s.imgpath + 'qpics/aes15.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/moes.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 5) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aes16.jpg');
              text(' ');
            } else if (s.adpos <= 2) {
              text(' ');
              image(s.imgpath + 'qpics/aes17.jpg');
              text(' ');
            } else if (s.adpos === 3) {
              text(' ');
              image(s.imgpath + 'qpics/aes17b.jpg');
              text(' ');
            } else if (s.adpos === 4) {
              text(' ');
              image(s.imgpath + 'qpics/aes18.jpg');
              text(' ');
            } else if (s.adpos === 5) {
              text(' ');
              image(s.imgpath + 'qpics/aes19.jpg');
              text(' ');
            } else if (s.adpos === 6) {
              text(' ');
              if (s.chance >= 1) {
                text(' ');
                image(s.imgpath + 'qpics/aes20.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/aes20b.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos === 7) {
              text(' ');
              image(s.imgpath + 'qpics/aes21.jpg');
              text(' ');
            } else if (s.adpos === 8) {
              text(' ');
              image(s.imgpath + 'qpics/aes22.jpg');
              text(' ');
            } else if (s.adpos === 9) {
              text(' ');
              image(s.imgpath + 'qpics/aes23.jpg');
              text(' ');
            } else if (s.adpos === 10 || s.adpos === 11) {
              text(' ');
              image(s.imgpath + 'qpics/aes24.jpg');
              text(' ');
            } else if (s.adpos === 15) {
              text(' ');
              image(s.imgpath + 'qpics/aes25.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 6) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              image(s.imgpath + 'qpics/aes26.jpg');
              text(' ');
            } else if (s.adpos === 1 || s.adpos === 2) {
              text(' ');
              if (t.valknude === true) {
                text(' ');
                image(s.imgpath + 'qpics/aes27b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/aes27.jpg');
                text(' ');
              }
              text(' ');
            } else if (s.adpos >= 3) {
              text(' ');
              image(s.imgpath + 'qpics/aes28.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 7) {
            text(' ');
            if (s.adpos === 0) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                image(s.imgpath + 'qpics/aes29.jpg');
                text('  ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/aes29b.jpg');
                text('  ');
              }
              text(' ');
            } else if (s.adpos === 1) {
              text(' ');
              image(s.imgpath + 'qpics/aes30.jpg');
              text('  ');
            } else if (s.adpos === 2) {
              text(' ');
              image(s.imgpath + 'qpics/aes30b.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 8) {
            text(' ');
            if (t.dark >= 1) {
              text(' ');
              image(s.imgpath + 'qpics/aes31b.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'qpics/aes31.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.m4scaving === 9) {
            text(' ');
            image(s.imgpath + 'qpics/marstonf.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.m4scaving === 1 && s.adpos !== 1) {
              link('Read inscription', 'M4Scaving', () => {
                s.adpos = 1;
              });
            }
            text(' ');
            if (s.m4scaving === 2) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('You need any help around here?', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                link('Alright', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 3) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 1;
                  s.music = 13;
                  s.break = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 1) {
                html('<p class="usedpass">continue</p>');
                link('begin journey', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 2 && s.adpos4 !== 1) {
                text(' ');
                link('set up camp', 'M4Scaving', () => {
                  s.adpos = 2;
                  s.adpos4 = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos >= 2 && s.adpos <= 4 && s.adpos4 === 1) {
                text(' ');
                if (s.adpos5 === undefined) {
                  html('<p class="usedpass">set up camp</p>');
                  link('ignore', 'M4Scaving', () => {
                    s.adpos5 = 1;
                  });
                  text(' ');
                  link('give the girl a break', 'M4Scaving', () => {
                    s.adpos5 = 2;
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (s.adpos === 3 && s.action8 !== true) {
                    text(' ');
                    link('cum!', 'M4Scaving', () => {
                      s.action8 = true;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    if (s.adpos2 !== 1 && s.crystalspec === undefined) {
                      link('Crystal (fuck)', 'M4Scaving', () => {
                        s.adpos = 3;
                        s.adpos2 = 1;
                      });
                    } else {
                      html('<p class="usedpass">crystal (fuck)</p>');
                    }
                    text(' ');
                    if (s.adpos3 !== 1) {
                      link('Crystal (interact)', 'M4Scaving', () => {
                        s.adpos = 4;
                        s.adpos3 = 1;
                      });
                    } else {
                      html('<p class="usedpass">crystal (interact)</p>');
                    }
                    text(' ');
                    link('continue journey', 'M4Scaving', () => {
                      s.adpos = 5;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos === 5) {
                text(' ');
                link('approach site', 'M4Scaving', () => {
                  s.adpos = 6;
                  s.break = true;
                  s.music = 5;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 6) {
                html('<p class="usedpass">approach site</p>');
                link('fight!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 25;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos === 7) {
                text(' ');
                link('start building project', 'M4Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 4 && s.chance <= 0) {
              text(' ');
              link('ask again', 'M4Scaving');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 4 && s.quest_aes3 === 2 && s.adpos === 0) {
              html('<p class="usedpass">ask again</p>');
              if (s.cash >= 50) {
                link("Here's some coin", 'M4Scaving', () => {
                  s.adpos = 1;
                  s.cash -= 50;
                });
              } else {
                html('<p class="usedpass">Insufficient funds</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 5) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('looking for someone', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              } else if (s.adpos === 1) {
                html('<p class="usedpass">looking for someone</p>');
                link('I said I was looking for someone', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              } else if (s.adpos === 2) {
                text(' ');
                link('attack!', 'CombatRoom', () => {
                  s.combat = 199;
                  s.neen = 26;
                });
                text(' ');
              } else if (s.adpos === 3) {
                text(' ');
                link('search building', 'M4Scaving', () => {
                  s.adpos = 4;
                });
                text(' ');
              } else if (s.adpos === 4) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 5;
                });
                text(' ');
              } else if (s.adpos === 5) {
                html('<p class="usedpass">continue</p>');
                link('overpower (STR)!', 'M4Scaving', () => {
                  s.adpos = 6;
                });
                text(' ');
              } else if (s.adpos === 6) {
                text(' ');
                if (s.chance >= 1) {
                  text(' ');
                  link('leave building', 'M4Scaving', () => {
                    s.adpos = 7;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('leave', 'Marston');
                  text(' ');
                }
                text(' ');
              } else if (s.adpos === 7) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 8;
                });
                text(' ');
              } else if (s.adpos === 8) {
                html('<p class="usedpass">continue</p>');
                if (s.adpos2 !== 1) {
                  link('Why did you leave Odensborg?', 'M4Scaving', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">why did you leave odensborg?</p>');
                }
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 9;
                });
                text(' ');
              } else if (s.adpos === 9) {
                text(' ');
                link('I could take her in', 'M4Scaving', () => {
                  s.adpos = 10;
                });
                text(' ');
                link('Send her away', 'M4Scaving', () => {
                  s.adpos = 11;
                });
                text(' ');
              } else if (s.adpos === 15) {
                text(' ');
                link('leave', 'Marston');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 6) {
              text(' ');
              if (s.adpos === 0) {
                text(' ');
                link('bring the valkyria', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              } else if (s.adpos === 1) {
                text(' ');
                link('continue', 'M4Scaving', () => {
                  s.adpos = 2;
                });
                text(' ');
              } else if (s.adpos === 2) {
                html('<p class="usedpass">continue</p>');
                link('end review', 'M4Scaving', () => {
                  s.adpos = 3;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 7) {
              text(' ');
              if (s.adpos2 !== 1 && t.mcmelee === true && t.mclowarm === true && s.followers <= 0) {
                text(' ');
                link('challenge!', 'M4Scaving', () => {
                  s.adpos2 = 1;
                });
                text(' ');
              }
              text(' ');
              if ((s.adpos2 !== 1 && t.mcmelee !== true) || t.mclowarm !== true) {
                text(' ');
                link('refresh armament', 'M4Scaving');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 8) {
              text(' ');
              if (s.chance <= 0) {
                text(' ');
                link('continue tracking', 'M4Scaving', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 9) {
              text(' ');
              if (s.adpos === 0 && s.cash >= t.req && s.marspro === undefined) {
                link('Pay protection fee', 'M4Scaving', () => {
                  s.adpos = 1;
                });
              }
              text(' ');
              if (s.adpos === 0 && s.cash < t.req) {
                html('<p class="usedpass">Insufficient funds!</p>');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.m4scaving === 9) {
              text(' ');
              link('leave', 'Marston');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 8) {
              text(' ');
              if (s.chance >= 1) {
                text(' ');
                link('attack!', 'CombatRoom');
                text(' ');
              }
              text(' ');
              if (t.noleave !== true) {
                text(' ');
                link('Leave', 'RanEngine');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 7) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                link('leave', 'Aes');
                text(' ');
              } else {
                text(' ');
                link('continue', 'CombatRoom');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 6 && s.adpos === 3) {
              text(' ');
              link('leave', 'Home');
              text(' ');
            }
            text(' ');
            if ((s.m4scaving === 5 && s.adpos === 10) || s.adpos === 11) {
              text(' ');
              link('leave', 'Oden');
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 4) {
              text(' ');
              link('leave', 'Marston', () => {
                s.break = true;
                s.music = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.m4scaving === 3 && s.adpos >= 8) {
              link('Leave', 'Maps', () => {
                s.wopos = 120;
              });
            }
            text(' ');
            if (s.m4scaving === 2 && s.adpos >= 2) {
              link('Leave', 'Oden');
            }
            text(' ');
            if (s.m4scaving === 1) {
              link('Leave', 'Myr');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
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
